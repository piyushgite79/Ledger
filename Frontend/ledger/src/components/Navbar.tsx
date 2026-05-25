"use client";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";

export default function Navbar() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const isNgo = user?.role === "ngo";

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 text-white shadow-[0_10px_30px_rgba(15,23,42,0.3)] backdrop-blur">
      <div className="bg-amber-400/95 text-slate-950">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-medium hover:underline">Home</Link>
            <Link href="/ngo/list" className="hover:underline">NGOs</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </div>
          <div className="hidden gap-3 sm:flex">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-950/10">f</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-950/10">t</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="font-display text-3xl text-amber-300">Ledger</span>
            <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-slate-300 sm:inline-flex">
              NGO directory
            </span>
          </Link>

          <button
            className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 lg:hidden"
            onClick={() => setMenuOpen((value) => !value)}
          >
            Menu
          </button>

          <nav className="hidden items-center gap-2 lg:flex">
            <Link href="/ngo/list" className="rounded-full px-4 py-2 text-sm text-slate-100 transition hover:bg-white/10">Browse NGOs</Link>
            <Link href="/dashboard" className="rounded-full px-4 py-2 text-sm text-slate-100 transition hover:bg-white/10">Dashboard</Link>
            {isNgo ? <Link href="/ngo/my" className="rounded-full px-4 py-2 text-sm text-slate-100 transition hover:bg-white/10">My NGOs</Link> : null}
            {loading ? (
              <span className="px-4 py-2 text-sm text-slate-400">Loading...</span>
            ) : isAuthenticated && user ? (
              <>
                {isNgo ? <Link href="/ngo/claim" className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-300">+ Add Location</Link> : null}
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">{user.name} · {user.role.toUpperCase()}</span>
                <button onClick={logout} className="rounded-full border border-rose-300/20 bg-rose-500/10 px-4 py-2 text-sm text-rose-200 transition hover:bg-rose-500/20">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" className="rounded-full px-4 py-2 text-sm text-slate-100 transition hover:bg-white/10">Login</Link>
                <Link href="/signup" className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-300">Sign Up</Link>
              </>
            )}
          </nav>
        </div>

        {menuOpen ? (
          <div className="mt-4 space-y-2 rounded-3xl border border-white/10 bg-white/5 p-4 lg:hidden">
            <Link href="/ngo/list" className="block rounded-2xl px-4 py-3 text-sm text-slate-100 hover:bg-white/10">Browse NGOs</Link>
            <Link href="/dashboard" className="block rounded-2xl px-4 py-3 text-sm text-slate-100 hover:bg-white/10">Dashboard</Link>
            <Link href="/ngo/my" className="block rounded-2xl px-4 py-3 text-sm text-slate-100 hover:bg-white/10">My NGOs</Link>
            {isNgo ? <Link href="/ngo/claim" className="block rounded-2xl px-4 py-3 text-sm text-slate-100 hover:bg-white/10">+ Add Location</Link> : null}
            {!isAuthenticated ? (
              <>
                <Link href="/login" className="block rounded-2xl px-4 py-3 text-sm text-slate-100 hover:bg-white/10">Login</Link>
                <Link href="/signup" className="block rounded-2xl px-4 py-3 text-sm text-slate-100 hover:bg-white/10">Sign Up</Link>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}
