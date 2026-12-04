import { Injectable } from '@nestjs/common';
import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { mockProfiles } from './mockProfile.js';
import { PrismaService } from '../prisma-module/prisma.service.js';

@Injectable()
export class VizitkaService {
  constructor(private readonly prisma: PrismaService) {}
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
      return text;
    } catch (e) {
      return `Failed to seed the database: ${e}`;
    }
  }
}

const text = `
    <!doctype html>
    <html lang="ru">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Главная</title>
        <style>
          * {
            box-sizing: border-box;
          }

          body {
            min-height: 100vh;
            margin: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: Arial, sans-serif;
            text-align: center;
            background: #b9c8d7;
          }

          main {
          padding: 1.5rem 2rem;
            border: 2px solid #333;
            border-radius: 12px;
            background: #fff;
            padding: 2rem;
          }
        </style>
      </head>
      <body>
        <main>
        <p>
        Seed completed
        </p>
          <p>
            <a href="/vizitka">ApolloSandbox</a>
          </p>
           <p>
            <a href="/">Home</a>
          </p>
        </main>
      </body>
    </html>
  `;
