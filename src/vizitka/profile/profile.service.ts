import { Profile, ProfileInput } from '../graphql.js';
import { mockProfiles } from '../mockProfile.js';

export class ProfileService {
  findOneById(profileId: string): Profile | null {
    const profile = mockProfiles?.find((profile) => profile.id === profileId);
    if (profile) {
      const { id, name, description, links } = profile;
      return { id, name, description, links };
    } else {
      return null;
    }
  }
  createProfile(profileInput: ProfileInput): Profile {
    const { id, name, description, links } = profileInput;
    mockProfiles.push({ id, name, description, links });
    return { id, name, description, links };
  }
}
