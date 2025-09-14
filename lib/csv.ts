// lib/csv.ts
import Papa from 'papaparse';
import { csvRowSchema } from './validators/buyer';

export function parseCsvToRows(csvText: string) {
  const parsed = Papa.parse<Record<string, string>>(csvText, { header: true, skipEmptyLines: true });
  if (parsed.errors.length) {
    throw new Error(parsed.errors.map(e => e.message).join('\n'));
  }
  return parsed.data; // array of { column: value }
}

export function transformCsvRowToBuyer(row: Record<string, string>) {
  const parsed = csvRowSchema.parse(row);
  const tags = parsed.tags ? parsed.tags.split(',').map(t => t.trim()).filter(Boolean) : [];
  const budget = parsed.budget ? Number(parsed.budget.replace(/[^0-9.]/g, '')) : undefined;
  return {
    name: parsed.name,
    email: parsed.email ?? undefined,
    phone: parsed.phone ?? undefined,
    company: parsed.company ?? undefined,
    status: parsed.status ?? 'NEW',
    tags,
    budget,
    notes: parsed.notes ?? undefined,
  };
}
