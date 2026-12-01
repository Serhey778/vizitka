import {
  Resolver,
  ResolveField,
  Parent,
  Args,
  Query,
  Mutation,
  Context,
} from '@nestjs/graphql';
import { ProfileService } from './profile.service.js';
import { ProjectsService } from './projects/projects.service.js';
import { SkillsService } from './skills/skills.service.js';
import { ExperienceService } from './experience/experience.service.js';
import {
  Profile,
  ExperienceInput,
  Skill,
  ProjectInput,
  ProfileInput,
} from '../graphql.js';
import { profileDataDto } from './profile.dataDto.js';
@Resolver()
export class ProfileResolver {
  constructor(
    private profileService: ProfileService,
    private skillsService: SkillsService,
    private experienceService: ExperienceService,
    private projectsService: ProjectsService,
  ) {}
  @Mutation()
  async createProfile(
    @Args('profileInput')
    profileInput: ProfileInput,
  ) {
    return this.profileService.createProfile(profileDataDto(profileInput));
  }
}
