// components/SearchFilterBar.tsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchFilterBar({ initialQ, initialStatus }: { initialQ?: string, initialStatus?: string }) {
  const [q, setQ] = useState(initialQ ?? '');
  const [status, setStatus] = useState(initialStatus ?? '');
  const router = useRouter();

  function apply() {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (status) params.set('status', status);
    router.push(`/buyers?${params.toString()}`);
  }

  return (
    <div className="mb-4 flex gap-3">
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name, email, company" className="p-2 border rounded flex-1" />
      <select value={status} onChange={e => setStatus(e.target.value)} className="p-2 border rounded">
        <option value="">All</option>
        <option value="NEW">New</option>
        <option value="CONTACTED">Contacted</option>
        <option value="QUALIFIED">Qualified</option>
        <option value="WON">Won</option>
        <option value="LOST">Lost</option>
      </select>
      <button onClick={apply} className="px-3 py-2 bg-yellow-500 text-white rounded">Apply</button>
    </div>
  );
}
