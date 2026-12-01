import { Module } from '@nestjs/common';
import { SkillsService } from './skills.service.js';
import { PrismaModule } from '../../../prisma/prisma.module.js';
@Module({
  imports: [PrismaModule],
  providers: [SkillsService],
  exports: [SkillsService],
})
export class SkillsModule {}
