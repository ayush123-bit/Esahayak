// app/api/buyers/[id]/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { getServerSupabase } from '../../../../lib/supabaseServer';
import { updateBuyerSchema } from '../../../../lib/validators/buyer';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const buyer = await prisma.buyer.findUnique({ where: { id } });
  if (!buyer) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const histories = await prisma.buyerHistory.findMany({
    where: { buyerId: id },
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  return NextResponse.json({ buyer, histories });
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const supabase = getServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session || !session.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const parsed = updateBuyerSchema.parse(body);

  // optimistic concurrency: require updatedAt match
  if (!parsed.updatedAt) {
    return NextResponse.json({ error: 'Missing updatedAt for concurrency check' }, { status: 400 });
  }
  const prevUpdated = new Date(parsed.updatedAt);

  // allow only specific fields to be updated
  const dataToUpdate: any = {
    name: parsed.name,
    email: parsed.email,
    phone: parsed.phone,
    company: parsed.company,
    status: parsed.status,
    tags: parsed.tags,
    budget: parsed.budget ?? undefined,
    notes: parsed.notes,
  };

  // If not owner -> forbid update
  const existing = await prisma.buyer.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  if (existing.ownerId !== session.user.id) {
    return NextResponse.json({ error: 'Forbidden - only owner can update' }, { status: 403 });
  }

  const result = await prisma.buyer.updateMany({
    where: { id, updatedAt: prevUpdated },
    data: dataToUpdate,
  });

  if (result.count === 0) {
    return NextResponse.json({ error: 'Conflict: record changed by another user' }, { status: 409 });
  }

  await prisma.buyerHistory.create({
    data: {
      buyerId: id,
      changedBy: session.user.id,
      changes: { updated: true, data: dataToUpdate },
    },
  });

  const updated = await prisma.buyer.findUnique({ where: { id } });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const supabase = getServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session || !session.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const existing = await prisma.buyer.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  if (existing.ownerId !== session.user.id) {
    return NextResponse.json({ error: 'Forbidden - only owner can delete' }, { status: 403 });
  }

  await prisma.buyer.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
