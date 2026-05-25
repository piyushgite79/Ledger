"use client";
import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import LocationInput from "@/components/LocationInput";
import { PageHero, Surface } from "@/components/TemplateUI";

export default function ClaimLocationPage() {
  const router = useRouter();
  const { user, isAuthenticated, loading: authLoading, authHeader } = useAuth();

  const [ngoName, setNgoName] = useState("");
  const [location, setLocation] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  if (authLoading) return <div className="py-12 text-slate-500">Loading...</div>;

  if (!isAuthenticated || !user) {
    return (
      <Surface className="mx-auto max-w-xl p-8 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">Login Required</h1>
        <p className="mt-2 text-slate-600">Please login to claim a location.</p>
        <Link href="/login" className="mt-6 inline-flex rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300">Login</Link>
      </Surface>
    );
  }

  if (user.role !== "ngo") {
    return (
      <Surface className="mx-auto max-w-xl p-8 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">NGO Account Required</h1>
        <p className="mt-2 text-slate-600">Only NGO accounts can claim locations.</p>
        <Link href="/ngo/register" className="mt-6 inline-flex rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300">Register as NGO</Link>
      </Surface>
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/ngo/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeader },
        body: JSON.stringify({ ngoName, location, contactNumber, description }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to claim location");
        return;
      }

      setSuccess(true);
      setTimeout(() => router.push("/ngo/my"), 1500);
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const existingCount = user.ngos?.length || 0;

  return (
    <main className="space-y-6 py-4">
      <PageHero
        eyebrow="Location claim"
        title={existingCount > 0 ? "Add another location" : "Claim your first location"}
        description={existingCount > 0 ? `You currently manage ${existingCount} location(s). Add a new one below.` : "Register your first NGO location and bring it into the public directory."}
        chips={["Owner only", "Unique location lock", "Public directory"]}
      />

      <Surface className="mx-auto max-w-2xl p-6 sm:p-8">
        {success ? (
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">Location claimed! Redirecting...</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">NGO Name</label>
            <input
              type="text"
              value={ngoName}
              onChange={(e) => setNgoName(e.target.value)}
              required
              className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            />
          </div>
          <LocationInput value={location} onChange={setLocation} required />
          <div>
            <label className="block text-sm font-medium mb-1">Contact Number (optional)</label>
            <input
              type="tel"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description (optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-amber-400 py-3 font-semibold text-slate-950 hover:bg-amber-300 disabled:opacity-50"
          >
            {loading ? "Claiming..." : "Claim Location"}
          </button>
        </form>
        )}

        <p className="mt-5 text-sm">
          <Link href="/ngo/my" className="text-amber-600 hover:underline">← Back to My NGOs</Link>
        </p>
      </Surface>
    </main>
  );
}
