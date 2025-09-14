// app/buyers/[id]/page.tsx
import { prisma } from '../../..//lib/prisma';
import BuyerForm from '../../../components/BuyerForm';
import History from '../../../components/History';

type Props = { params: { id: string } };

export default async function BuyerView({ params }: Props) {
  const { id } = params;
  const buyer = await prisma.buyer.findUnique({ where: { id } });
  if (!buyer) return <div className="text-red-600">Not found</div>;
  const histories = await prisma.buyerHistory.findMany({ where: { buyerId: id }, orderBy: { createdAt: 'desc' }, take: 5 });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Edit Lead</h2>
        {/* BuyerForm is client; pass initial data */}
        {/* Note: include updatedAt to support optimistic concurrency */}
        {/* @ts-ignore - pass serializable object */}
        <BuyerForm mode="edit" initialData={buyer} />
      </div>

      <aside className="bg-white p-6 rounded shadow">
        <h3 className="font-semibold mb-2">Recent Changes</h3>
        <History items={histories} />
      </aside>
    </div>
  );
}
