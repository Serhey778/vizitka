import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service.js';
import { Prisma, Project } from '../../../generated/prisma/client.js';
@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}
  findAllByProfileId() {}

  async createProjects(
    data: Prisma.ProjectCreateManyInput[],
  ): Promise<Project[]> {
    return this.prisma.project.createManyAndReturn({ data });
  }
}
