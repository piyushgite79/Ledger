import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/jwt';

// POST /api/ngos/[id]/otp - Generate a one-time OTP for an NGO (owner-only)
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

    // Verify authentication
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '') || request.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    // Ensure NGO exists and caller is the owner
    const ngo = await prisma.ngo.findUnique({ where: { id: ngoId } });
    if (!ngo) {
      return NextResponse.json({ error: 'NGO not found' }, { status: 404 });
    }

    if (ngo.accountOwnerId !== payload.userId && payload.role !== 'admin') {
      return NextResponse.json({ error: 'Only the NGO owner can generate an OTP' }, { status: 403 });
    }

    const body = await request.json().catch(() => ({}));
    const hours = Number(body.hours) || 24; // default 24 hours

    // Generate a 6-digit numeric OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + hours * 60 * 60 * 1000);

    const otp = await prisma.otp.create({
      data: {
        code,
        ngoId: ngo.id,
        expiresAt,
      },
    });

    // Return the OTP to the owner so they can share it with users
    return NextResponse.json({ message: 'OTP generated', otp: { code: otp.code, expiresAt: otp.expiresAt } }, { status: 201 });
  } catch (error) {
    console.error('Failed to generate OTP:', error);
    return NextResponse.json({ error: 'Failed to generate OTP' }, { status: 500 });
  }
}
