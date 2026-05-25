"use client";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { PageHero, SectionHeading, StatPill, Surface } from "@/components/TemplateUI";

export default function Dashboard() {
  const { user, isAuthenticated, loading, logout } = useAuth();

  if (loading) return <div className="py-12 text-slate-500">Loading...</div>;

  if (!isAuthenticated || !user) {
    return (
      <Surface className="mx-auto max-w-2xl p-8 text-center">
        <SectionHeading eyebrow="Authentication" title="Please login" description="You need an account to view your dashboard." />
        <Link href="/login" className="mt-6 inline-flex rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300">Go to Login</Link>
      </Surface>
    );
  }

  const isNgo = user.role === "ngo";
  const ngos = user.ngos || [];

  return (
    <main className="space-y-6 py-4">
      <PageHero
        eyebrow="Dashboard"
        title={`Welcome back, ${user.name}`}
        description="Manage your account, browse the directory, and if you are an NGO owner, maintain your locations and generate OTPs for ratings."
        chips={[user.role.toUpperCase(), isNgo ? `${ngos.length} location(s)` : "Viewer account"]}
        actions={[
          { href: "/ngo/list", label: "Browse NGOs" },
          ...(isNgo ? [{ href: "/ngo/claim", label: "Claim location", variant: "secondary" as const }] : []),
        ]}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatPill label="Name" value={user.name} accent="amber" />
        <StatPill label="Email" value={user.email} accent="blue" />
        <StatPill label="Role" value={user.role.toUpperCase()} accent={isNgo ? "emerald" : "amber"} />
      </div>

      {isNgo ? (
        <Surface className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionHeading eyebrow="NGO locations" title="Your registered locations" description="Keep your listings fresh and generate OTPs from the My NGO page." />
            <Link href="/ngo/claim" className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300">+ Add Location</Link>
          </div>

          {ngos.length === 0 ? (
            <p className="mt-5 text-sm text-slate-600">You haven&apos;t registered any locations yet.</p>
          ) : (
            <div className="mt-5 grid gap-3">
              {ngos.map((ngo) => (
                <div key={ngo.id} className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-slate-900">{ngo.name}</h3>
                      <p className="text-sm text-slate-600">{ngo.location}</p>
                    </div>
                    <Link href={`/ngo/${ngo.id}/otp`} className="rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800">Generate OTP</Link>
                  </div>
                  {ngo.description ? <p className="mt-2 text-sm text-slate-600">{ngo.description}</p> : null}
                </div>
              ))}
            </div>
          )}

          {ngos.length > 0 ? (
            <Link href="/ngo/my" className="mt-5 inline-flex text-sm font-medium text-amber-600 hover:underline">Manage your locations →</Link>
          ) : null}
        </Surface>
      ) : null}

      <Surface className="p-6">
        <SectionHeading eyebrow="Quick actions" title="Get where you need to go" />
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <Link href="/ngo/list" className="rounded-3xl bg-slate-50 px-4 py-4 hover:bg-amber-50">
            <p className="font-semibold text-slate-900">Browse All NGOs</p>
            <p className="mt-1 text-sm text-slate-600">See the public directory and rating summaries.</p>
          </Link>
          <button onClick={logout} className="rounded-3xl bg-rose-50 px-4 py-4 text-left hover:bg-rose-100">
            <p className="font-semibold text-slate-900">Logout</p>
            <p className="mt-1 text-sm text-slate-600">End your session on this device.</p>
          </button>
        </div>
      </Surface>
    </main>
  );
}
