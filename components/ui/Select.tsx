// components/ui/Select.tsx
import React from 'react';

export default function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`w-full border p-2 rounded ${props.className ?? ''}`} />;
}
