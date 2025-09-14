"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBuyerSchema } from "../lib/validators/buyer";
import type { z } from "zod";
import Tag from "./ui/Tag";

export type CreateBuyerInput = z.infer<typeof createBuyerSchema>;

type BuyerFormProps = {
  mode: "create" | "edit";
  initialData?: CreateBuyerInput & { id: string; updatedAt: string };
};

export default function BuyerForm({ mode, initialData }: BuyerFormProps) {
  const router = useRouter();

  const [form, setForm] = useState<CreateBuyerInput & { updatedAt?: string }>({
    fullName: initialData?.fullName ?? "",
    email: initialData?.email ?? "",
    phone: initialData?.phone ?? "",
    city: initialData?.city ?? "Other",
    propertyType: initialData?.propertyType ?? "Apartment",
    bhk: initialData?.bhk ?? undefined,
    purpose: initialData?.purpose ?? "Buy",
    budgetMin: initialData?.budgetMin ?? undefined,
    budgetMax: initialData?.budgetMax ?? undefined,
    timeline: initialData?.timeline ?? "0-3m",
    source: initialData?.source ?? "Website",
    status: initialData?.status ?? "New",
    notes: initialData?.notes ?? "",
    tags: initialData?.tags ?? [],
    updatedAt: initialData?.updatedAt,
  });

  const [tagsStr, setTagsStr] = useState((initialData?.tags || []).join(", "));
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const payload: CreateBuyerInput & { id?: string; updatedAt?: string } = {
      ...form,
      tags: tagsStr
        .split(",")
        .map((t:any) => t.trim())
        .filter(Boolean),
    };

    try {
      createBuyerSchema.parse(payload);

      let res: Response;
      if (mode === "create") {
        res = await fetch("/api/buyers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        payload.id = initialData?.id;
        payload.updatedAt = initialData?.updatedAt;
        res = await fetch(`/api/buyers/${initialData?.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      if (!res.ok) {
        const err = await res.json();
        alert("Error: " + (err?.error || "unknown"));
      } else {
        alert("Saved.");
        router.push("/buyers");
      }
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Full Name */}
      <label className="block">
        <div className="text-sm">Full Name</div>
        <input
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          className="w-full p-2 border rounded"
          required
        />
      </label>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <label>
          <div className="text-sm">Email</div>
          <input
            type="email"
            value={form.email ?? ""}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </label>

        <label>
          <div className="text-sm">Phone</div>
          <input
            type="tel"
            value={form.phone ?? ""}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </label>
      </div>

      {/* City + PropertyType + BHK */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <label>
          <div className="text-sm">City</div>
          <select
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="w-full p-2 border rounded"
          >
            <option>Chandigarh</option>
            <option>Mohali</option>
            <option>Zirakpur</option>
            <option>Panchkula</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          <div className="text-sm">Property Type</div>
          <select
            value={form.propertyType}
            onChange={(e) =>
              setForm({ ...form, propertyType: e.target.value as any })
            }
            className="w-full p-2 border rounded"
          >
            <option>Apartment</option>
            <option>Villa</option>
            <option>Plot</option>
            <option>Office</option>
            <option>Retail</option>
          </select>
        </label>

        {form.propertyType === "Apartment" || form.propertyType === "Villa" ? (
          <label>
            <div className="text-sm">BHK</div>
            <select
              value={form.bhk ?? ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  bhk: e.target.value ? Number(e.target.value) : undefined,
                })
              }
              className="w-full p-2 border rounded"
            >
              <option value="">--</option>
              <option value="1">1 BHK</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4 BHK</option>
              <option value="5">5 BHK</option>
              <option value="6">Studio</option>
            </select>
          </label>
        ) : null}
      </div>

      {/* Purpose + Budget */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <label>
          <div className="text-sm">Purpose</div>
          <select
            value={form.purpose}
            onChange={(e) =>
              setForm({ ...form, purpose: e.target.value as any })
            }
            className="w-full p-2 border rounded"
          >
            <option value="Buy">Buy</option>
            <option value="Rent">Rent</option>
          </select>
        </label>

        <label>
          <div className="text-sm">Budget Min (₹)</div>
          <input
            type="number"
            value={form.budgetMin ?? ""}
            onChange={(e) =>
              setForm({
                ...form,
                budgetMin: e.target.value ? Number(e.target.value) : undefined,
              })
            }
            className="w-full p-2 border rounded"
          />
        </label>

        <label>
          <div className="text-sm">Budget Max (₹)</div>
          <input
            type="number"
            value={form.budgetMax ?? ""}
            onChange={(e) =>
              setForm({
                ...form,
                budgetMax: e.target.value ? Number(e.target.value) : undefined,
              })
            }
            className="w-full p-2 border rounded"
          />
        </label>
      </div>

      {/* Timeline + Source + Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <label>
          <div className="text-sm">Timeline</div>
          <select
            value={form.timeline}
            onChange={(e) =>
              setForm({ ...form, timeline: e.target.value as any })
            }
            className="w-full p-2 border rounded"
          >
            <option value="0-3m">0–3 months</option>
            <option value="3-6m">3–6 months</option>
            <option value="6m+">6+ months</option>
            <option value="Exploring">Exploring</option>
          </select>
        </label>

        <label>
          <div className="text-sm">Source</div>
          <select
            value={form.source}
            onChange={(e) =>
              setForm({ ...form, source: e.target.value as any })
            }
            className="w-full p-2 border rounded"
          >
            <option>Website</option>
            <option>Referral</option>
            <option>Walk-in</option>
            <option>Call</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          <div className="text-sm">Status</div>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as any })}
            className="w-full p-2 border rounded"
          >
            <option>New</option>
            <option>Qualified</option>
            <option>Contacted</option>
            <option>Visited</option>
            <option>Negotiation</option>
            <option>Converted</option>
            <option>Dropped</option>
          </select>
        </label>
      </div>

      {/* Notes */}
      <label>
        <div className="text-sm">Notes</div>
        <textarea
          value={form.notes ?? ""}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className="w-full p-2 border rounded"
          rows={4}
        />
      </label>

      {/* Tags */}
      <label>
        <div className="text-sm">Tags (comma separated)</div>
        <input
          value={tagsStr}
          onChange={(e) => setTagsStr(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </label>
      {tagsStr && (
        <div className="flex flex-wrap gap-1">
          {tagsStr
            .split(",")
            .map((t:any) => t.trim())
            .filter(Boolean)
            .map((tag:any) => (
              <Tag key={tag} label={tag} />
            ))}
        </div>
      )}

      {/* Submit */}
      <div className="flex items-center gap-2">
        <button
          className="px-3 py-2 bg-yellow-500 text-white rounded"
          disabled={loading}
        >
          {loading
            ? "Saving..."
            : mode === "create"
            ? "Create Lead"
            : "Save Changes"}
        </button>
        {mode === "edit" && (
          <div className="text-sm text-gray-600">
            Last updated:{" "}
            {initialData?.updatedAt
              ? new Date(initialData.updatedAt).toLocaleString()
              : "unknown"}
          </div>
        )}
      </div>
    </form>
  );
}
