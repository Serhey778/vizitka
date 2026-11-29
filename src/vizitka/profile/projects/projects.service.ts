import { Project } from '../../graphql.js';
import { mockProfiles } from '../../mockProfile.js';
import { ProfileInput } from '../../graphql.js';
export class ProjectsService {
  findAllByProfileId({
    profileId,
  }: {
    profileId: string;
  }): Project[] | null | undefined {
    const profile = mockProfiles?.find((profile) => profile.id === profileId);
    if (profile) {
      const { projects } = profile;
      return projects;
    }
  }

  createProjects({
    projects,
  }: {
    projects: Project[] | null | undefined;
  }): Project[] | null | undefined {
    return projects;
  }
}
