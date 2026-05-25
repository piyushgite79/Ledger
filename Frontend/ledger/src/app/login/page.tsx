"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { PageHero, Surface } from "@/components/TemplateUI";

export default function LoginPage() {
  const { login, loading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    await login(email, password);
    setMessage("Login request sent. If credentials are valid you are now signed in.");
  };

  return (
    <main className="space-y-6 py-4">
      <PageHero
        eyebrow="Access"
        title="Login to Ledger"
        description="NGO accounts can manage locations and OTPs. Regular users can browse the directory and validate ratings."
        chips={["Secure sign in", "JWT cookie + header", "Role-aware access"]}
        actions={[
          { href: "/signup", label: "Create account", variant: "secondary" },
          { href: "/ngo/list", label: "Browse NGOs" },
        ]}
      />

      <Surface className="mx-auto max-w-xl p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-amber-400 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
          </button>

          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
          {message ? <p className="text-sm text-emerald-600">{message}</p> : null}
        </form>

        <div className="mt-5 text-sm text-slate-600">
          <p>
            Need to register an NGO? <Link className="text-indigo-600" href="/ngo/register">Book a location</Link>.
          </p>
          <p>
            Want to browse without logging in? <Link className="text-indigo-600" href="/ngo/list">See the public list</Link>.
          </p>
        </div>
      </Surface>
    </main>
  );
}
