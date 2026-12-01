import { Module } from '@nestjs/common';
import { ExperienceService } from './experience.service.js';
import { PrismaModule } from '../../../prisma/prisma.module.js';
@Module({
  imports: [PrismaModule],
  providers: [ExperienceService],
  exports: [ExperienceService],
})
export class ExperienceModule {}
