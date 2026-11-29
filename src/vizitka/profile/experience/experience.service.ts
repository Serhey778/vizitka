import { Experience } from '../../graphql.js';
import { mockProfiles } from '../../mockProfile.js';
export class ExperienceService {
  findAllByProfileId({
    profileId,
  }: {
    profileId: string;
  }): Experience[] | null | undefined {
    const profile = mockProfiles?.find((profile) => profile.id === profileId);
    if (profile) {
      const { experience } = profile;
      return experience;
    } else {
      return null;
    }
  }

  createExperience({
    experience,
  }: {
    experience: Experience[] | null | undefined;
  }): Experience[] | null | undefined {
    return experience;
  }
}
