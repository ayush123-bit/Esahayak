// app/api/buyers/import/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { getServerSupabase } from '../../../../lib/supabaseServer';
import { parseCsvToRows, transformCsvRowToBuyer } from '../../../../lib/csv';

export async function POST(req: Request) {
  const supabase = getServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session || !session.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const form = await req.formData();
  const file = form.get('file') as File | null;
  if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 });

  const txt = await file.text();
  const rows = parseCsvToRows(txt);

  const toCreate: any[] = [];
  try {
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const item = transformCsvRowToBuyer(r);
      toCreate.push(item);
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  // Transactionally create buyers + history
  const created = await prisma.$transaction(async (tx:any) => {
    const createdArr = [];
    for (const c of toCreate) {
      const b = await tx.buyer.create({ data: { ...c, ownerId: session.user.id } });
      await tx.buyerHistory.create({ data: { buyerId: b.id, changedBy: session.user.id, changes: { created: true, data: c } } });
      createdArr.push(b);
    }
    return createdArr;
  });

  return NextResponse.json({ created: created.length });
}
