import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma-module/prisma.service.js';
import { mockProfiles } from './vizitka/mockProfile.js';
@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}
  getHello(): string {
    return 'To run ApolloSandbox, you need to follow the path "/vizitka"';
  }
  async seedDB(): Promise<string> {
    try {
      // Удаляем данные из всех таблиц базы данных
      await this.prisma
        .$executeRaw`TRUNCATE TABLE "Experience", "Project", "Skill", "Profile" RESTART IDENTITY CASCADE;`;
      //засееваем базу данных моковыми профилями
      for (const profile of mockProfiles) {
        await this.prisma.profile.create({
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
