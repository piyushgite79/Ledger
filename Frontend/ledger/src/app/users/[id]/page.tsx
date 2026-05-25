import Link from "next/link";
import { PageHero, Surface } from "@/components/TemplateUI";

interface Props {
  params: { id: string };
}

export default async function UserProfile({ params }: Props) {
  const { id } = params;
  // Mock fetch user data
  const user = {
    id,
    name: "User " + id,
    email: `user${id}@example.com`,
    role: id === "1" ? "Admin" : "User",
    joinDate: "January 2026",
    status: "Active"
  };

  return (
    <main className="space-y-6 py-4">
      <PageHero
        eyebrow="User profile"
        title={user.name}
        description={user.email}
        chips={[`User ${id}`, user.role, user.status]}
      />

      <Surface className="overflow-hidden">
        <div className="bg-[linear-gradient(135deg,#111827,#334155)] px-6 py-8 text-white sm:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-400 text-2xl font-bold text-slate-950">U{id}</div>
            <div>
              <p className="font-display text-sm uppercase tracking-[0.25em] text-amber-200">Profile card</p>
              <h2 className="text-3xl font-semibold">{user.name}</h2>
              <p className="text-slate-200">{user.email}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-6 md:grid-cols-2">
          <div className="space-y-4 rounded-3xl bg-slate-50 p-5">
            <Detail label="User ID" value={user.id} />
            <Detail label="Full Name" value={user.name} />
            <Detail label="Email Address" value={user.email} />
          </div>
          <div className="space-y-4 rounded-3xl bg-slate-50 p-5">
            <Detail label="Role" value={user.role} />
            <Detail label="Join Date" value={user.joinDate} />
            <div>
              <label className="block text-sm font-medium text-slate-500 mb-1">Status</label>
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">
                <span className="mr-2 h-2 w-2 rounded-full bg-emerald-500" />
                {user.status}
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 px-6 py-4">
          <Link href="/users" className="text-sm font-medium text-amber-600 hover:underline">← Back to Users List</Link>
        </div>
      </Surface>
    </main>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-500 mb-1">{label}</label>
      <p className="font-semibold text-slate-900">{value}</p>
    </div>
  );
}
