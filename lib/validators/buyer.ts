// lib/validators/buyer.ts
import { z } from "zod";

const statusEnum = z.enum([
  "New",
  "Qualified",
  "Contacted",
  "Visited",
  "Negotiation",
  "Converted",
  "Dropped",
]);

const timelineEnum = z.enum(["0-3m", "3-6m", "6m+", "Exploring"]);

export const buyerBase = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z
    .string()
    .email("Invalid email")
    .optional()
    .or(z.literal(""))
    .transform((v) => (v === "" ? undefined : v)),
  phone: z
    .string()
    .optional()
    .or(z.literal(""))
    .transform((v) => (v === "" ? undefined : v)),

  city: z.string().optional(),
  propertyType: z.enum(["Apartment", "Villa", "Plot", "Office", "Retail"]).optional(),
  bhk: z.number().optional(),
  purpose: z.enum(["Buy", "Rent"]).optional(),
  source: z.enum(["Website", "Referral", "Walk-in", "Call", "Other"]).optional(),

  budgetMin: z
    .preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), z.number().positive().optional()),
  budgetMax: z
    .preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), z.number().positive().optional()),

  timeline: timelineEnum.optional(),
  status: statusEnum.default("New"),

  tags: z.array(z.string()).optional().default([]),
  notes: z.string().optional(),

  updatedAt: z.string().optional(),
});

export const createBuyerSchema = buyerBase;
export const updateBuyerSchema = buyerBase.extend({
  id: z.string().uuid(),
});

export type CreateBuyerInput = z.infer<typeof createBuyerSchema>;
export type UpdateBuyerInput = z.infer<typeof updateBuyerSchema>;
