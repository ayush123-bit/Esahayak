// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.buyer.createMany({
    data: [
      {
        id: '11111111-1111-1111-1111-111111111111',
        ownerId: 'system',
        fullName: 'Acme Corp',          // ✅ changed from "name"
        email: 'a@acme.com',
        status: 'NEW',
        tags: ['priority'],
        budget: 10000.0,
      },
      {
        ownerId: 'system',
        fullName: 'Beta Inc',           // ✅ changed from "name"
        email: 'b@beta.com',
        status: 'CONTACTED',
        tags: ['follow-up'],
        budget: 5000.0,
      },
    ],
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
