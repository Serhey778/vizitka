import { ProfileInput, UpdateProfileInput } from '../../graphql/graphql.js';
import { Prisma } from '../../generated/prisma/client.js';
export const profileData = (
  profileInput: ProfileInput,
): Prisma.ProfileCreateInput => {
  return {
    id: profileInput.id,
    name: profileInput.name,
    description: profileInput.description,
    links: profileInput.links ?? undefined,
    // Оборачиваем связи в операции
    skills: {
      create:
        profileInput.skills === null
          ? undefined
          : profileInput.skills?.map((skill) => ({
              id: skill.id,
              name: skill.name,
            })),
    },
    experience: {
      create:
        profileInput.experience === null
          ? undefined
          : profileInput.experience?.map((exp) => ({
              id: exp.id,
              company: exp.company,
              position: exp.position,
            })),
    },
    projects: {
      create:
        profileInput.projects === null
          ? undefined
          : profileInput.projects?.map((project) => ({
              id: project.id,
              name: project.name,
              link: project.link,
            })),
    },
  };
};
export const profileUpdate = (
  updateProfileInput: UpdateProfileInput,
): Prisma.ProfileUpdateInput => {
  return {
    name: updateProfileInput.name ?? undefined,
    description: updateProfileInput.description ?? undefined,
    links: updateProfileInput.links ?? undefined,
    ...(updateProfileInput.skills != null && {
      skills: {
        deleteMany: {},
        create:
          updateProfileInput.skills === null
            ? undefined
            : updateProfileInput.skills?.map((skill) => ({
                id: skill?.id,
                name: skill?.name,
              })),
      },
    }),
    ...(updateProfileInput.experience != null && {
      experience: {
        deleteMany: {},
        create:
          updateProfileInput.experience === null
            ? undefined
            : updateProfileInput.experience?.map((exp) => ({
                id: exp?.id,
                company: exp?.company,
                position: exp?.position,
              })),
      },
    }),
    ...(updateProfileInput.projects != null && {
      projects: {
        deleteMany: {},
        create:
          updateProfileInput.projects === null
            ? undefined
            : updateProfileInput.projects?.map((project) => ({
                id: project?.id,
                name: project?.name,
                link: project?.link,
              })),
      },
    }),
  };
};
export const where = (query: string): Prisma.ProfileWhereInput => {
  return query
    ? {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },

          {
            skills: {
              some: { name: { contains: query, mode: 'insensitive' } },
            },
          },
          {
            experience: {
              some: {
                OR: [
                  { company: { contains: query, mode: 'insensitive' } },
                  { position: { contains: query, mode: 'insensitive' } },
                ],
              },
            },
          },
          {
            projects: {
              some: {
                OR: [
                  { name: { contains: query, mode: 'insensitive' } },
                  { link: { contains: query, mode: 'insensitive' } },
                ],
              },
            },
          },
        ],
      }
    : {};
};
