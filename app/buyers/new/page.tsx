// app/buyers/new/page.tsx
'use client';
import BuyerForm from '../../../components/BuyerForm';

export default function NewBuyerPage() {
  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">New Lead</h2>
      <BuyerForm mode="create" />
    </div>
  );
}
