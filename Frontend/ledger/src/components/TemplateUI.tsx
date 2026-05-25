import type { ReactNode } from "react";
import Link from "next/link";

type HeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: Array<{
    href: string;
    label: string;
    variant?: "primary" | "secondary";
  }>;
  chips?: string[];
};

export function PageHero({ eyebrow, title, description, actions, chips }: HeroProps) {
  return (
    <section className="relative overflow-hidden rounded-4xl border border-white/10 bg-[linear-gradient(135deg,rgba(18,24,38,0.96),rgba(55,65,81,0.92))] px-6 py-8 text-white shadow-[0_24px_80px_rgba(15,23,42,0.22)] sm:px-8 sm:py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.18),transparent_30%)]" />
      <div className="relative space-y-5">
        <p className="font-display text-sm uppercase tracking-[0.28em] text-amber-200/90">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-balance sm:text-5xl">{title}</h1>
        <p className="max-w-3xl text-sm leading-7 text-slate-200 sm:text-base">{description}</p>
        {chips?.length ? (
          <div className="flex flex-wrap gap-2">
            {chips.map((chip) => (
              <span key={chip} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-slate-100 backdrop-blur">
                {chip}
              </span>
            ))}
          </div>
        ) : null}
        {actions?.length ? (
          <div className="flex flex-wrap gap-3 pt-1">
            {actions.map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className={action.variant === "secondary"
                  ? "inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
                  : "inline-flex items-center justify-center rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"}
              >
                {action.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Surface({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-4xl border border-slate-200/80 bg-white/90 shadow-[0_16px_50px_rgba(15,23,42,0.08)] backdrop-blur ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="space-y-2">
      {eyebrow ? <p className="font-display text-xs uppercase tracking-[0.28em] text-slate-500">{eyebrow}</p> : null}
      <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{title}</h2>
      {description ? <p className="max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">{description}</p> : null}
    </div>
  );
}

export function StatPill({ label, value, accent = "amber" }: { label: string; value: string; accent?: "amber" | "emerald" | "blue" }) {
  const palette = {
    amber: "border-amber-200 bg-amber-50 text-amber-700",
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
    blue: "border-blue-200 bg-blue-50 text-blue-700",
  }[accent];

  return (
    <div className={`rounded-2xl border px-4 py-3 ${palette}`}>
      <p className="text-[11px] uppercase tracking-[0.24em] opacity-80">{label}</p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}
