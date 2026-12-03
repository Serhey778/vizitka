import 'dotenv/config';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { mockProfiles } from './mockProfile.js';

const adapter = new PrismaPg({
  connectionString: process.env['PRISMA_DATABASE_URL'],
});
const seed = new PrismaClient({ adapter });
// Удаляем данные из всех таблиц
await seed.$executeRaw`TRUNCATE TABLE "Experience", "Project", "Skill", "Profile" RESTART IDENTITY CASCADE;`;

async function main() {
  for (const profile of mockProfiles) {
    await seed.profile.create({
      data: {
        id: profile.id,
        name: profile.name,
        description: profile.description,
        links: profile.links,
        skills: {
          create: profile.skills?.map((skill) => ({
            id: skill.id,
            name: skill.name,
          })),
        },
        experience: {
          create: profile.experience?.map((exp) => ({
            id: exp.id,
            company: exp.company,
            position: exp.position,
          })),
        },
        projects: {
          create: profile.projects?.map((project) => ({
            id: project.id,
            name: project.name,
            link: project.link,
          })),
        },
      },
    });
  }
  console.log('Seed completed');
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => seed.$disconnect());
