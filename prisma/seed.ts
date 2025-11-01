import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Ensure a default tenant exists so creating users with tenantId 1 won't fail
  await prisma.tenant.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, name: 'Default Tenant' },
  });

  console.log('Seed completed: default tenant ready');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
