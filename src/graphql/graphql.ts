
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class ProfileInput {
    id: string;
    name: string;
    description?: Nullable<string>;
    links?: Nullable<string[]>;
    skills?: Nullable<SkillInput[]>;
    experience?: Nullable<ExperienceInput[]>;
    projects?: Nullable<ProjectInput[]>;
}

export class SkillInput {
    id: string;
    name: string;
}

export class ExperienceInput {
    id: string;
    company: string;
    position: string;
}

export class ProjectInput {
    id: string;
    name: string;
    link: string;
}

export class UpdateProfileInput {
    name?: Nullable<string>;
    description?: Nullable<string>;
    links?: Nullable<string[]>;
    skills?: Nullable<SkillInput[]>;
    experience?: Nullable<ExperienceInput[]>;
    projects?: Nullable<ProjectInput[]>;
}

export class Profile {
    id: string;
    name: string;
    description?: Nullable<string>;
    links?: Nullable<string[]>;
    skills?: Nullable<Skill[]>;
    experience?: Nullable<Experience[]>;
    projects?: Nullable<Project[]>;
}

export class Skill {
    id: string;
    name: string;
}

export class Experience {
    id: string;
    company: string;
    position: string;
}

export class Project {
    id: string;
    name: string;
    link: string;
}

export class PageInfo {
    hasNextPage: boolean;
    endCursor?: Nullable<string>;
}

export class ProfileEdge {
    cursor: string;
    profile: Profile;
}

export class ProfileConnection {
    totalCount: number;
    edges: ProfileEdge[];
    pageInfo: PageInfo;
}

export abstract class IQuery {
    abstract getManyProfiles(first?: Nullable<number>, after?: Nullable<string>, query?: Nullable<string>): Nullable<ProfileConnection> | Promise<Nullable<ProfileConnection>>;

    abstract getProfile(profileId: string): Nullable<Profile> | Promise<Nullable<Profile>>;
}

export abstract class IMutation {
    abstract createProfile(profileInput: ProfileInput): Nullable<Profile> | Promise<Nullable<Profile>>;

    abstract updateProfile(profileId: string, updateProfileInput: UpdateProfileInput): Nullable<Profile> | Promise<Nullable<Profile>>;

    abstract deleteProfile(profileId: string): Nullable<Profile> | Promise<Nullable<Profile>>;
}

type Nullable<T> = T | null;
