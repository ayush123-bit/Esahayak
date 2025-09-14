// app/buyers/import/page.tsx
'use client';
import { useState } from 'react';

export default function ImportPage() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) { setStatus('Pick a file'); return; }
    const fd = new FormData();
    fd.append('file', file);
    setStatus('Uploading...');
    const res = await fetch('/api/buyers/import', { method: 'POST', body: fd });
    const data = await res.json();
    if (!res.ok) setStatus(`Error: ${data?.error || 'unknown'}`);
    else setStatus(`Imported ${data.created} rows`);
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Import CSV</h2>
      <form onSubmit={handleUpload} className="space-y-3">
        <input type="file" accept=".csv,text/csv" onChange={e => setFile(e.target.files?.[0] ?? null)} />
        <button className="px-3 py-2 bg-yellow-500 text-white rounded">Upload</button>
      </form>
      {status && <div className="mt-3 text-sm">{status}</div>}
      <div className="mt-4 text-sm text-gray-600">
        CSV columns: <code>name,email,phone,company,status,tags,budget,notes</code>
      </div>
    </div>
  );
}
