import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service.js';
import { Prisma, Experience } from '../../../generated/prisma/client.js';
@Injectable()
export class ExperienceService {
  constructor(private readonly prisma: PrismaService) {}
  findAllByProfileId() {}
  async createExperience(
    data: Prisma.ExperienceCreateManyInput[],
  ): Promise<Experience[]> {
    return this.prisma.experience.createManyAndReturn({ data });
  }
}
