// components/History.tsx
export default function History({ items }: { items: any[] }) {
  if (!items || items.length === 0) return <div className="text-sm text-gray-500">No history</div>;
  return (
    <ul className="space-y-2 text-sm">
      {items.map(h => (
        <li key={h.id} className="border p-2 rounded">
          <div className="text-xs text-gray-600">{new Date(h.createdAt).toLocaleString()}</div>
          <div className="text-sm">By: {h.changedBy}</div>
          <pre className="text-xs overflow-auto mt-2 bg-gray-50 p-2 rounded">{JSON.stringify(h.changes, null, 2)}</pre>
        </li>
      ))}
    </ul>
  );
}
