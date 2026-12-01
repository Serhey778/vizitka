import { PrismaService } from '../../prisma/prisma.service.js';
import { Prisma, Profile } from '../../generated/prisma/client.js';
import { Injectable } from '@nestjs/common';
@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  findOneById(profileId: string) {}

  async createProfile(data: Prisma.ProfileCreateInput): Promise<Profile> {
    return this.prisma.profile.create({
      data,
      include: {
        skills: true,
        experience: true,
        projects: true,
      },
    });
  }
}
