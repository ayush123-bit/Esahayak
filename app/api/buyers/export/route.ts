// app/api/buyers/export/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import Papa from 'papaparse';

export async function GET(req: Request) {
  const buyers = await prisma.buyer.findMany();

  const rows = buyers.map((b:any) => ({
    id: b.id,
    name: b.name,
    email: b.email ?? '',
    phone: b.phone ?? '',
    company: b.company ?? '',
    status: b.status,
    tags: (b.tags || []).join(','),
    budget: b.budget ? b.budget.toString() : '',
    notes: b.notes ?? '',
    createdAt: b.createdAt.toISOString(),
    updatedAt: b.updatedAt.toISOString(),
  }));

  const csv = Papa.unparse(rows);
  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename=buyers.csv'
    }
  });
}
