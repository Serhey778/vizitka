import { Skill } from '../../graphql.js';
import { mockProfiles } from '../../mockProfile.js';
export class SkillsService {
  findAllByProfileId({
    profileId,
  }: {
    profileId: string;
  }): Skill[] | null | undefined {
    const profile = mockProfiles?.find((profile) => profile.id === profileId);
    if (profile) {
      const { skills } = profile;
      return skills;
    } else {
      return null;
    }
  }
  createSkills({
    skills,
  }: {
    skills: Skill[] | null | undefined;
  }): Skill[] | null | undefined {
    return skills;
  }
}
