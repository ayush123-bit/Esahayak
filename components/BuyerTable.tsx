// components/BuyerTable.tsx
"use client";
import Link from "next/link";
import { useUser } from "@supabase/auth-helpers-react";
import { useState } from "react";

export default function BuyerTable({ buyers }: { buyers: any[] }) {
  const user = useUser();
  const [deleting, setDeleting] = useState<string | null>(null);

  async function handleDelete(id: string) {
    if (!confirm("Delete this lead?")) return;
    setDeleting(id);
    const res = await fetch(`/api/buyers/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Deleted");
      location.reload();
    } else {
      const err = await res.json();
      alert(err?.error || "Error");
    }
    setDeleting(null);
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white rounded shadow text-sm">
        <thead>
          <tr className="text-left bg-gray-100">
            <th className="p-2 border-b">Full Name</th>
            <th className="p-2 border-b">Phone</th>
            <th className="p-2 border-b">City</th>
            <th className="p-2 border-b">Property</th>
            <th className="p-2 border-b">Budget</th>
            <th className="p-2 border-b">Status</th>
            <th className="p-2 border-b">Tags</th>
            <th className="p-2 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {buyers.map((b) => (
            <tr key={b.id} className="hover:bg-gray-50">
              {/* Full Name */}
              <td className="p-2 border-b">
                <Link href={`/buyers/${b.id}`} className="text-blue-600">
                  {b.fullName}
                </Link>
              </td>

              {/* Phone */}
              <td className="p-2 border-b">{b.phone ?? "-"}</td>

              {/* City */}
              <td className="p-2 border-b">{b.city ?? "-"}</td>

              {/* Property Type + BHK */}
              <td className="p-2 border-b">
                {b.propertyType}
                {b.bhk ? ` • ${b.bhk} BHK` : ""}
              </td>

              {/* Budget */}
              <td className="p-2 border-b">
                {b.budgetMin || b.budgetMax
                  ? `₹${b.budgetMin?.toLocaleString() || "0"} - ₹${
                      b.budgetMax?.toLocaleString() || "∞"
                    }`
                  : "-"}
              </td>

              {/* Status */}
              <td className="p-2 border-b">{b.status}</td>

              {/* Tags */}
              <td className="p-2 border-b">
                {(b.tags || []).map((t: string) => (
                  <span
                    key={t}
                    className="inline-block bg-gray-200 px-2 py-0.5 rounded mr-1 text-xs"
                  >
                    {t}
                  </span>
                ))}
              </td>

              {/* Actions */}
              <td className="p-2 border-b">
                <div className="flex gap-2">
                  <Link
                    href={`/buyers/${b.id}`}
                    className="text-xs text-blue-600"
                  >
                    View
                  </Link>
                  {user?.id === b.ownerId && (
                    <>
                      <Link
                        href={`/buyers/${b.id}?edit=true`}
                        className="text-xs text-green-600"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(b.id)}
                        disabled={deleting === b.id}
                        className="text-xs text-red-600"
                      >
                        {deleting === b.id ? "Deleting..." : "Delete"}
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
