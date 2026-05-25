import Link from "next/link";
import { PageHero, Surface } from "@/components/TemplateUI";

export default function NotFound() {
  return (
    <main className="space-y-6 py-4">
      <PageHero
        eyebrow="Error 404"
        title="Page not found"
        description="The route you opened does not exist. Use the navigation below to get back into the app."
        chips={["Broken route", "Template shell", "Navigation ready"]}
      />

      <Surface className="mx-auto max-w-2xl p-8 text-center">
        <div className="text-6xl font-bold text-rose-500">404</div>
        <p className="mt-4 text-slate-600">Oops! The page you're looking for doesn't exist.</p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-300">Go Home</Link>
          <Link href="/users" className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50">View Users</Link>
        </div>
      </Surface>
    </main>
  );
}
