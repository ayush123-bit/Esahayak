// app/error.tsx
'use client';

import { useEffect } from 'react';

export default function Error({ error }: { error: Error }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <pre className="mt-4 text-sm text-red-600">{error.message}</pre>
    </div>
  );
}
