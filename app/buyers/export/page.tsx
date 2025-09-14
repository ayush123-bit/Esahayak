// app/buyers/export/page.tsx
import Link from 'next/link';

export default function ExportPage() {
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Export CSV</h2>
      <a href="/api/buyers/export" className="px-3 py-2 bg-yellow-500 text-white rounded">Download CSV</a>
    </div>
  );
}
