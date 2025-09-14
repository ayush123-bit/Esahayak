// app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <div className="prose">
      <h1>Buyer Lead Intake</h1>
      <p>Use the app to track buyer leads. Navigate to <Link href="/buyers" className="text-blue-600">Leads</Link>.</p>
    </div>
  );
}
