"use client";

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useParams } from 'next/navigation';
import { PageHero, Surface } from '@/components/TemplateUI';

export default function NgoOtpPage() {
  const params = useParams() as { id?: string };
  const ngoId = params?.id || '';
  const { authHeader } = useAuth();
  const [hours, setHours] = useState(24);
  const [otp, setOtp] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOtp(null);
    setError(null);

    try {
      const res = await fetch(`/api/ngos/${ngoId}/otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeader },
        body: JSON.stringify({ hours }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to generate OTP');
      setOtp(data.otp.code);
    } catch (err: any) {
      setError(err?.message || 'Failed to generate OTP');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="space-y-6 py-4">
      <PageHero
        eyebrow="OTP"
        title="Generate a time-limited OTP"
        description="Owners can generate a one-time code for users to validate their rating."
        chips={["Owner only", "24 hour default", "Used once"]}
      />

      <Surface className="mx-auto max-w-2xl p-6 sm:p-8">
        <form onSubmit={generate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Valid for (hours)</label>
            <input
              type="number"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              min={1}
              className="mt-1 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            />
          </div>
          <button type="submit" disabled={loading} className="rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-300 disabled:opacity-60">
            {loading ? 'Generating...' : 'Generate OTP'}
          </button>
        </form>

        {otp && (
          <div className="mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">OTP</h3>
            <p className="mt-2 text-3xl font-bold tracking-[0.35em] text-slate-950">{otp}</p>
            <p className="mt-2 text-sm text-slate-700">Share this OTP with users who should be able to rate this NGO (valid for {hours} hours).</p>
          </div>
        )}

        {error && <p className="mt-4 text-sm text-rose-600">{error}</p>}
      </Surface>
    </main>
  );
}
