"use client";

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { PageHero, Surface } from '@/components/TemplateUI';

export default function RateNgoPage() {
  const params = useParams() as { id?: string };
  const ngoId = params?.id || '';
  const router = useRouter();
  const { authHeader } = useAuth();
  const [otp, setOtp] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch(`/api/ngos/${ngoId}/rate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeader },
        body: JSON.stringify({ otp, rating: Number(rating) }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed');
      setMessage('Rating submitted. Thank you!');
      setOtp('');
      setRating(5);
      router.refresh();
    } catch (err: any) {
      setMessage(err?.message || 'Failed to submit rating');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="space-y-6 py-4">
      <PageHero
        eyebrow="Rating"
        title="Validate the OTP and submit your rating"
        description="This is the public rating screen. Enter the NGO's OTP, choose a score, and submit."
        chips={["OTP required", "1–5 rating", "Average updates live"]}
      />

      <Surface className="mx-auto max-w-2xl p-6 sm:p-8">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">OTP (6-digit)</label>
            <input value={otp} onChange={(e) => setOtp(e.target.value)} required maxLength={6} className="mt-1 w-full rounded-2xl border border-slate-300 px-4 py-3 tracking-[0.35em] outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Rating (1-5)</label>
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="mt-1 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100">
              <option value={5}>5</option>
              <option value={4}>4</option>
              <option value={3}>3</option>
              <option value={2}>2</option>
              <option value={1}>1</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-300 disabled:opacity-60">
            {loading ? 'Submitting...' : 'Submit Rating'}
          </button>
        </form>
        {message && <p className="mt-4 text-sm text-slate-700">{message}</p>}
      </Surface>
    </main>
  );
}
