// app/buyers/page.tsx
import { prisma } from '../../lib/prisma';
import Link from 'next/link';
import BuyerTable from '../../components/BuyerTable';
import SearchFilterBar from '../../components/SearchFilterBar';

type Props = {
  searchParams?: { [key: string]: string | string[] | undefined };
};

export default async function BuyersPage({ searchParams }: Props) {
  const page = Number(searchParams?.page || 1);
  const pageSize = 10;
  const q = (searchParams?.q as string) || undefined;
  const status = (searchParams?.status as string) || undefined;
  const sortBy = (searchParams?.sortBy as string) || 'createdAt';
  const sortDir = ((searchParams?.sortDir as string) || 'desc') as 'asc' | 'desc';

  const where: any = {};
  if (status) where.status = status;
  if (q) {
    where.OR = [
      { fullName: { contains: q, mode: 'insensitive' } }, // ✅ fixed field
      { email: { contains: q, mode: 'insensitive' } },
      { company: { contains: q, mode: 'insensitive' } },
      { notes: { contains: q, mode: 'insensitive' } },   // ✅ match API route consistency
    ];
  }

  const [items, total] = await prisma.$transaction([
    prisma.buyer.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { [sortBy]: sortDir },
    }),
    prisma.buyer.count({ where }),
  ]);

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Leads</h1>
        <div>
          <Link
            href="/buyers/new"
            className="px-3 py-2 bg-yellow-500 rounded text-white hover:bg-yellow-600"
          >
            New Lead
          </Link>
        </div>
      </div>

      {/* ✅ search/filter bar */}
      <SearchFilterBar initialQ={q} initialStatus={status} />

      <BuyerTable buyers={items} />

      <div className="mt-4 flex justify-between items-center">
        <div>
          Page {page} of {totalPages}
        </div>
        <div className="space-x-2">
          {page > 1 && (
            <Link
              href={`/buyers?page=${page - 1}`}
              className="px-3 py-1 border rounded hover:bg-gray-100"
            >
              Prev
            </Link>
          )}
          {page < totalPages && (
            <Link
              href={`/buyers?page=${page + 1}`}
              className="px-3 py-1 border rounded hover:bg-gray-100"
            >
              Next
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
