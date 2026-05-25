import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/jwt';

// POST /api/ngos/[id]/rate - Submit a rating for an NGO using a valid OTP
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const ngoId = parseInt(id, 10);

    if (isNaN(ngoId)) {
      return NextResponse.json({ error: 'Invalid NGO ID' }, { status: 400 });
    }

    const body = await request.json();
    const { otp: otpCode, rating } = body;

    if (!otpCode || typeof rating !== 'number') {
      return NextResponse.json({ error: 'OTP code and numeric rating are required' }, { status: 400 });
    }

    // Verify user (rating must come from authenticated user)
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '') || request.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    // Find matching OTP for this NGO
    const otp = await prisma.otp.findFirst({
      where: { ngoId, code: otpCode, used: false },
    });

    if (!otp) {
      return NextResponse.json({ error: 'Invalid or already used OTP' }, { status: 400 });
    }

    const now = new Date();
    if (otp.expiresAt < now) {
      return NextResponse.json({ error: 'OTP has expired' }, { status: 400 });
    }

    // Create rating and mark OTP used in a transaction
    const created = await prisma.$transaction(async (tx) => {
      const r = await tx.rating.create({
        data: {
          value: Math.max(1, Math.min(5, Math.trunc(rating))),
          userId: payload.userId,
          ngoId,
        },
      });

      await tx.otp.update({ where: { id: otp.id }, data: { used: true } });

      // Recompute avg
      const agg = await tx.rating.aggregate({
        where: { ngoId },
        _avg: { value: true },
        _count: { id: true },
      });

      return { r, avg: agg._avg.value ?? null, count: agg._count.id };
    });

    return NextResponse.json({ message: 'Rating recorded', rating: created.r, average: created.avg, count: created.count });
  } catch (error) {
    console.error('Failed to submit rating:', error);
    return NextResponse.json({ error: 'Failed to submit rating' }, { status: 500 });
  }
}
