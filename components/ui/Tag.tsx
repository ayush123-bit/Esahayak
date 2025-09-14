// components/ui/Tag.tsx
export default function Tag({ label }: { label: string }) {
  return <span className="inline-block bg-gray-200 px-2 py-0.5 rounded text-sm mr-1">{label}</span>;
}
