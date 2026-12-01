import { ProfileInput } from '../graphql.js';
import { Prisma } from '../../generated/prisma/client.js';
export const profileDataDto = (
  profileInput: ProfileInput,
): Prisma.ProfileCreateInput => {
  return {
    id: profileInput.id,
    name: profileInput.name,
    description: profileInput.description,
    links: profileInput.links === null ? undefined : profileInput.links,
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
