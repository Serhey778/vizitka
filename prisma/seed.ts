// prisma/seed.ts
import { PrismaClient } from '../src/generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { mockProfiles } from './mockProfile.js';

const adapter = new PrismaPg({
  connectionString: process.env['VIZITKA_PRISMA_DATABASE_URL'],
});
export const seedPrisma = new PrismaClient({ adapter });
// Удаляем данные из всех таблиц
await seedPrisma.$executeRaw`TRUNCATE TABLE "Experience", "Project", "_ProfileToSkill", "Skill", "Profile" RESTART IDENTITY CASCADE;`;

async function main() {
  // Ваши моковые данные
  await seedPrisma.profile.createMany({
    data: mockProfiles,
  });
  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => seedPrisma.$disconnect());
