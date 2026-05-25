"use client";
import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { NgoInfo } from "@/context/AuthContext";
import { PageHero, SectionHeading, Surface } from "@/components/TemplateUI";

export default function MyNgoPage() {
  const { user, isAuthenticated, loading: authLoading, authHeader } = useAuth();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [description, setDescription] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  if (authLoading) return <div className="py-12 text-slate-500">Loading...</div>;

  if (!isAuthenticated || !user) {
    return (
      <Surface className="mx-auto max-w-xl p-8 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">Login Required</h1>
        <Link href="/login" className="mt-6 inline-flex rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300">Login</Link>
      </Surface>
    );
  }

  if (user.role !== "ngo") {
    return (
      <Surface className="mx-auto max-w-xl p-8 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">NGO Account Required</h1>
        <p className="mt-2 text-slate-600">This page is only for NGO accounts.</p>
        <Link href="/dashboard" className="mt-6 inline-flex rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300">Go to Dashboard</Link>
      </Surface>
    );
  }

  const ngos = user.ngos || [];

  if (ngos.length === 0) {
    return (
      <Surface className="mx-auto max-w-xl p-8 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">No Locations</h1>
        <p className="mt-2 text-slate-600">You haven&apos;t registered any locations yet.</p>
        <Link href="/ngo/claim" className="mt-6 inline-flex rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300">Claim Your First Location</Link>
      </Surface>
    );
  }

  function handleEdit(ngo: NgoInfo) {
    setDescription(ngo.description || "");
    setContactNumber(ngo.contactNumber || "");
    setEditingId(ngo.id);
    setMessage(null);
  }

  async function handleSave(ngoId: number) {
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch(`/api/ngos/${ngoId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...authHeader },
        body: JSON.stringify({ description, contactNumber }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to update");
      }

      setMessage({ type: "success", text: "Updated! Refresh to see changes." });
      setEditingId(null);
    } catch (err) {
      setMessage({ type: "error", text: (err as Error).message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="space-y-6 py-4">
      <PageHero
        eyebrow="My NGO"
        title="Manage your locations and generate OTPs"
        description="Update contact details, edit descriptions, and create verification codes for your public ratings flow."
        chips={[`${ngos.length} location(s)`, "Owner tools", "Verified ratings"]}
        actions={[{ href: "/ngo/claim", label: "+ Add Location" }]}
      />

      {message && (
        <div className={`rounded-3xl px-4 py-3 text-sm ${message.type === "success" ? "border border-emerald-200 bg-emerald-50 text-emerald-800" : "border border-rose-200 bg-rose-50 text-rose-700"}`}>
          {message.text}
        </div>
      )}

      <div className="space-y-4">
        {ngos.map((ngo) => (
          <Surface key={ngo.id} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{ngo.name}</h2>
                <p className="text-sm text-slate-600">{ngo.location}</p>
              </div>
                {editingId !== ngo.id && (
                  <div className="flex gap-3 items-center">
                    <button onClick={() => handleEdit(ngo)} className="text-sm font-medium text-amber-600 hover:underline">Edit</button>
                    <Link href={`/ngo/${ngo.id}/otp`} className="rounded-full bg-slate-950 px-3 py-1.5 text-sm text-white hover:bg-slate-800">Generate OTP</Link>
                  </div>
                )}
            </div>

            {editingId === ngo.id ? (
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Contact</label>
                  <input
                    type="tel"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                    className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave(ngo.id)}
                    disabled={saving}
                    className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300 disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save"}
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-3 text-sm text-slate-600">
                <p><strong>Contact:</strong> {ngo.contactNumber || "Not set"}</p>
                <p><strong>Description:</strong> {ngo.description || "Not set"}</p>
              </div>
            )}
          </Surface>
        ))}
      </div>

      <p className="mt-6 text-sm">
        <Link href="/dashboard" className="text-amber-600 hover:underline">← Dashboard</Link>
        {" · "}
        <Link href="/ngo/list" className="text-amber-600 hover:underline">Browse NGOs</Link>
      </p>
    </main>
  );
}
