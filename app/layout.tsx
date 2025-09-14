// app/layout.tsx
import './globals.css';
import Providers from './providers';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { getServerSupabase } from '../lib/supabaseServer';

export const metadata = {
  title: 'Buyer Leads',
  description: 'Mini Buyer Lead Intake App',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // server-side: get session to show simple nav
  const supabase = getServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();

  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow">
              <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2">
                  <img src="/logo.jpg" alt="Logo" className="h-8 w-8 rounded" />
                  <span className="text-lg font-semibold text-gray-800">BuyerLeads</span>
                </Link>
                <nav className="flex items-center gap-4">
                  <Link href="/buyers" className="text-sm">Leads</Link>
                  <Link href="/buyers/new" className="text-sm">New</Link>
                  <Link href="/buyers/import" className="text-sm">Import</Link>
                  <Link href="/buyers/export" className="text-sm">Export</Link>
                  {session?.user ? (
                    <div className="text-sm text-gray-600">Signed in</div>
                  ) : (
                    <>
                      <Link href="/login" className="text-sm">Login</Link>
                      <Link href="/signup" className="text-sm">Sign up</Link>
                    </>
                  )}
                </nav>
              </div>
            </header>

            <main className="container mx-auto p-4">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
