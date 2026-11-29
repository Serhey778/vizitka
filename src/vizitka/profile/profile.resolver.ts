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
import { Profile, ProfileInput } from '../graphql.js';

@Resolver('Profile')
export class ProfileResolver {
  constructor(
    private profileService: ProfileService,
    private skillsService: SkillsService,
    private experienceService: ExperienceService,
    private projectsService: ProjectsService,
  ) {}
  @Query()
  async profile(@Args('profileId') profileId: string) {
    return this.profileService.findOneById(profileId);
  }
  @Mutation()
  async createProfile(@Args('profileInput') profileInput: ProfileInput) {
    return this.profileService.createProfile(profileInput);
  }
  @ResolveField()
  async skills(
    @Parent() profile: Profile,
    @Context('req') req: Request,
    @Args('profileInput') profileInput: ProfileInput,
  ) {
    const operationName = (req.body as { operationName?: string })
      ?.operationName;
    const { id } = profile;
    switch (operationName) {
      case 'Profile':
        return this.skillsService.findAllByProfileId({ profileId: id });
      case 'Mutation':
        return this.skillsService.createSkills({ skills: profileInput.skills });
      default:
        break;
    }
  }
  @ResolveField()
  async experience(
    @Parent() profile: Profile,
    @Context('req') req: Request,
    @Args('profileInput') profileInput: ProfileInput,
  ) {
    const operationName = (req.body as { operationName?: string })
      ?.operationName;
    const { id } = profile;
    switch (operationName) {
      case 'Profile':
        return this.experienceService.findAllByProfileId({ profileId: id });
      case 'Mutation':
        return this.experienceService.createExperience({
          experience: profileInput.experience,
        });
      default:
        break;
    }
  }
  @ResolveField()
  async projects(
    @Parent() profile: Profile,
    @Context('req') req: Request,
    @Args('profileInput') profileInput: ProfileInput,
  ) {
    const operationName = (req.body as { operationName?: string })
      ?.operationName;
    const { id } = profile;
    switch (operationName) {
      case 'Profile':
        return this.projectsService.findAllByProfileId({ profileId: id });
      case 'Mutation':
        return this.projectsService.createProjects({
          projects: profileInput.projects,
        });
      default:
        break;
    }
  }
}
