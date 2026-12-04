import { Injectable } from '@nestjs/common';
import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { mockProfiles } from './mockProfile.js';

@Injectable()
export class VizitkaService {
  async seedDB(): Promise<string> {
    const adapter = new PrismaPg({
      connectionString: process.env['PRISMA_DATABASE_URL'],
    });
    //делаем новое подключение клиента к db, чтобы не было гонки на одном соединении с запросами graphql
    const seed = new PrismaClient({ adapter });
    // Удаляем данные из всех таблиц
    await seed.$executeRaw`TRUNCATE TABLE "Experience", "Project", "Skill", "Profile" RESTART IDENTITY CASCADE;`;
    try {
      // Удаляем данные из всех таблиц базы данных
      await seed.$executeRaw`TRUNCATE TABLE "Experience", "Project", "Skill", "Profile" RESTART IDENTITY CASCADE;`;
      //засееваем базу данных моковыми профилями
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
      return 'Seed completed';
    } catch (e) {
      return `Failed to seed the database: ${e}`;
    }
  }
}
