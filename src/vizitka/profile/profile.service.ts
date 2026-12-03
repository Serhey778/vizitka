import { PrismaService } from '../../prisma-module/prisma.service.js';
import { Prisma, Profile } from '../../generated/prisma/client.js';
import { Injectable } from '@nestjs/common';
import { where } from './profile.data.js';
@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async findManyProfiles({
    first = 10,
    after,
    query = '',
  }: {
    first?: number;
    after?: string;
    query?: string;
  }) {
    const profiles = await this.prisma.profile.findMany({
      where: where(query),
      take: first + 1,
      ...(after && {
        cursor: { id: after },
        skip: 1,
      }),
      orderBy: { id: 'asc' }, //сортировка id профилей по возрвстанию
      include: {
        skills: true,
        experience: true,
        projects: true,
      },
    });
    const hasNextPage = profiles.length > first; //определяем есть ли следующая страница
    const edges = profiles.slice(0, first).map((profile) => ({
      cursor: profile.id,
      profile,
    }));
    const totalCount = await this.prisma.profile.count(); //получаем общее количество профилей в db
    return {
      totalCount,
      edges,
      pageInfo: {
        hasNextPage,
        endCursor: edges.length > 0 ? edges[edges.length - 1].cursor : null,
      },
    };
  }

  async findOneProfileById(profileId: string): Promise<Profile | null> {
    return this.prisma.profile.findUnique({
      where: { id: profileId },
      include: {
        skills: true,
        experience: true,
        projects: true,
      },
    });
  }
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
  async updateProfile(
    id: string,
    data: Prisma.ProfileUpdateInput,
  ): Promise<Profile> {
    return this.prisma.profile.update({
      where: { id },
      data,
      include: {
        skills: true,
        experience: true,
        projects: true,
      },
    });
  }
  async deleteProfile(profileId: string): Promise<Profile | null> {
    return this.prisma.profile.delete({
      where: { id: profileId },
      include: {
        skills: true,
        experience: true,
        projects: true,
      },
    });
  }
}
