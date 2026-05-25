import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.16),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(14,165,233,0.10),_transparent_30%),linear-gradient(180deg,_#f8fafc_0%,_#f1f5f9_100%)] text-slate-900">
        <AuthProvider>
          <Navbar />

          <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-12 pt-8 sm:px-6 lg:px-8">
            {children}
          </main>

          <footer className="mt-auto border-t border-white/60 bg-slate-950/95 text-slate-200">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm sm:px-6 lg:px-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-display text-lg text-amber-200">Ledger</p>
              <p>© 2026 Ledger - NGO directory with OTP-gated ratings.</p>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
