import { Resolver, Args, Query, Mutation } from '@nestjs/graphql';
import { ProfileService } from './profile.service.js';
import { ProfileInput, ProfileConnection } from '../graphql.js';
import { profileData } from './profile.data.js';
import { ParseIntPipe } from '@nestjs/common';
@Resolver()
export class ProfileResolver {
  constructor(private profileService: ProfileService) {}
  @Query()
  async getManyProfiles(
    @Args('first', ParseIntPipe) first?: number,
    @Args('after') after?: string,
  ) {
    return this.profileService.findManyProfiles({ first, after });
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
}
