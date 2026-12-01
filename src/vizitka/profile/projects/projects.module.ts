import { Module } from '@nestjs/common';
import { ProjectsService } from './projects.service.js';
import { PrismaModule } from '../../../prisma/prisma.module.js';
@Module({
  imports: [PrismaModule],
  providers: [ProjectsService],
  exports: [ProjectsService],
})
export class ProjectsModule {}
