import { Injectable } from '@nestjs/common';
import { Prisma, Skill } from '../../../generated/prisma/client.js';
import { PrismaService } from '../../../prisma/prisma.service.js';
@Injectable()
export class SkillsService {
  constructor(private readonly prisma: PrismaService) {}
  findAllByProfileId() {}

  async createSkills(data: Prisma.SkillCreateManyInput[]): Promise<Skill[]> {
    return this.prisma.skill.createManyAndReturn({ data });
  }
}
