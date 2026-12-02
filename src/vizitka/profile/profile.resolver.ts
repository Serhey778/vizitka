import { Resolver, Args, Query, Mutation } from '@nestjs/graphql';
import { ProfileService } from './profile.service.js';
import { ProfileInput, UpdateProfileInput } from '../graphql/graphql.js';
import { profileData, profileUpdate } from './profile.data.js';
import { ParseIntPipe } from '@nestjs/common';
@Resolver()
export class ProfileResolver {
  constructor(private profileService: ProfileService) {}
  @Query()
  async getManyProfiles(
    @Args('first', ParseIntPipe) first?: number,
    @Args('after') after?: string,
    @Args('query') query?: string,
  ) {
    return this.profileService.findManyProfiles({ first, after, query });
  }

  @Query()
  async getProfile(@Args('profileId') profileId: string) {
    return this.profileService.findOneProfileById(profileId);
  }
  @Mutation()
  async createProfile(
    @Args('profileInput')
    profileInput: ProfileInput,
  ) {
    return this.profileService.createProfile(profileData(profileInput));
  }
  @Mutation()
  async updateProfile(
    @Args('profileId') profileId: string,
    @Args('updateProfileInput')
    updateProfileInput: UpdateProfileInput,
  ) {
    return this.profileService.updateProfile(
      profileId,
      profileUpdate(updateProfileInput),
    );
  }
  @Mutation()
  async deleteProfile(@Args('profileId') profileId: string) {
    return this.profileService.deleteProfile(profileId);
  }
}
