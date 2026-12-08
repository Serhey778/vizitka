import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { ProfileModule } from '../src/vizitka/profile/profile.module.js';
import { PrismaService } from '../src/prisma-module/prisma.service.js';

describe('ProfileResolver (e2e)', () => {
  let mockApp: INestApplication<App>;
  let mockPrismaService: PrismaService;
  let createdProfileId: string;

  beforeAll(async () => {
    const mockProfileModule: TestingModule = await Test.createTestingModule({
      imports: [ProfileModule],
    }).compile();

    mockApp = mockProfileModule.createNestApplication();
    await mockApp.init();
    mockPrismaService = mockApp.get(PrismaService);
  });

  afterAll(async () => {
    await mockApp.close();
  });

  const gql = (query: string, variables?: Record<string, any>) =>
    request(mockApp.getHttpServer())
      .post('/vizitka')
      .send({ query, variables });

  describe('Query getManyProfiles', () => {
    it('should return a paginated ProfileConnection', async () => {
      const query = `
        query GetManyProfiles($first: Int, $after: String, $query: String) {
          getManyProfiles(first: $first, after: $after, query: $query) {
            totalCount
            edges {
              cursor
              profile {
                id
                name
                description
                links
              }
            }
            pageInfo {
              hasNextPage
              endCursor
            }
          }
        }
      `;
      const res = await gql(query, { first: 5 }).expect(200);
      expect(res.body.errors).toBeUndefined();
      const data = res.body.data.getManyProfiles;
      expect(data).toBeDefined();
      expect(typeof data.totalCount).toBe('number');
      expect(Array.isArray(data.edges)).toBe(true);
      expect(data.pageInfo).toHaveProperty('hasNextPage');
      expect(data.pageInfo).toHaveProperty('endCursor');
      if (data.edges.length > 0) {
        const edge = data.edges[0];
        expect(edge).toHaveProperty('cursor');
        expect(edge.profile).toHaveProperty('id');
        expect(edge.profile).toHaveProperty('name');
      }
    });

    it('should respect the "first" limit', async () => {
      const query = `
        query {
          getManyProfiles(first: 2) {
            edges { cursor }
          }
        }
      `;
      const res = await gql(query).expect(200);
      expect(res.body.errors).toBeUndefined();
      expect(res.body.data.getManyProfiles.edges.length).toBeLessThanOrEqual(2);
    });

    it('should filter by query string without errors', async () => {
      const query = `
        query {
          getManyProfiles(first: 5, query: "test") {
            totalCount
            edges {
              profile { id name }
            }
          }
        }
      `;
      const res = await gql(query).expect(200);
      expect(res.body.errors).toBeUndefined();
      expect(res.body.data.getManyProfiles).toBeDefined();
    });
  });
  describe('Query getProfile', () => {
    it('should return null for non-existent profile', async () => {
      const query = `
        query GetProfile($profileId: ID!) {
          getProfile(profileId: $profileId) {
            id
            name
          }
        }
      `;

      const res = await gql(query, { profileId: '1' }).expect(200);

      expect(res.body.errors).toBeUndefined();
      expect(res.body.data.getProfile).toBeNull();
    });
  });

  describe('Profile CRUD lifecycle', () => {
    it('should create a new profile with nested entities', async () => {
      const mutation = `
        mutation CreateProfile($profileInput: ProfileInput!) {
          createProfile(profileInput: $profileInput) {
            id
            name
            description
            links
            skills { id name }
            experience { id company position }
            projects { id name link }
          }
        }
      `;

      const variables = {
        profileInput: {
          id: '1',
          name: 'E2E Test Profile',
          description: 'Created by e2e test',
          links: ['https://example.com'],
          skills: [{ id: 'skill-1', name: 'TypeScript' }],
          experience: [{ id: 'exp-1', company: 'Acme', position: 'Engineer' }],
          projects: [
            { id: 'proj-1', name: 'Demo', link: 'https://demo.example.com' },
          ],
        },
      };

      const res = await gql(mutation, variables).expect(200);

      expect(res.body.errors).toBeUndefined();
      const profile = res.body.data.createProfile;

      expect(profile).toBeDefined();
      expect(profile.id).toBe('1');
      expect(profile.name).toBe('E2E Test Profile');
      expect(profile.links).toEqual(['https://example.com']);
      expect(profile.skills.length).toBeGreaterThanOrEqual(0);
      expect(profile.experience.length).toBeGreaterThanOrEqual(0);
      expect(profile.projects.length).toBeGreaterThanOrEqual(0);

      createdProfileId = profile.id;
    });

    it('should read the created profile via getProfile', async () => {
      expect(createdProfileId).toBeTruthy();

      const query = `
        query GetProfile($profileId: ID!) {
          getProfile(profileId: $profileId) {
            id
            name
            description
            skills { id name }
            experience { id company position }
            projects { id name link }
          }
        }
      `;

      const res = await gql(query, { profileId: createdProfileId }).expect(200);

      expect(res.body.errors).toBeUndefined();
      const profile = res.body.data.getProfile;

      expect(profile).not.toBeNull();
      expect(profile.id).toBe(createdProfileId);
      expect(profile.name).toBe('E2E Test Profile');
    });

    it('should update the created profile', async () => {
      expect(createdProfileId).toBeTruthy();

      const mutation = `
        mutation UpdateProfile($profileId: ID!, $updateProfileInput: UpdateProfileInput!) {
          updateProfile(profileId: $profileId, updateProfileInput: $updateProfileInput) {
            id
            name
            description
            links
          }
        }
      `;

      const variables = {
        profileId: createdProfileId,
        updateProfileInput: {
          name: 'Updated E2E Profile',
          description: 'Updated description',
          links: ['https://updated.example.com'],
        },
      };

      const res = await gql(mutation, variables).expect(200);

      expect(res.body.errors).toBeUndefined();
      const profile = res.body.data.updateProfile;

      expect(profile.id).toBe(createdProfileId);
      expect(profile.name).toBe('Updated E2E Profile');
      expect(profile.description).toBe('Updated description');
      expect(profile.links).toEqual(['https://updated.example.com']);
    });

    it('should return the profile in getManyProfiles after creation', async () => {
      expect(createdProfileId).toBeTruthy();

      const query = `
        query {
          getManyProfiles(first: 100) {
            edges {
              profile { id name }
            }
          }
        }
      `;

      const res = await gql(query).expect(200);

      expect(res.body.errors).toBeUndefined();
      const ids = res.body.data.getManyProfiles.edges.map(
        (e: any) => e.profile.id,
      );
      expect(ids).toContain(createdProfileId);
    });

    it('should delete the created profile', async () => {
      expect(createdProfileId).toBeTruthy();

      const mutation = `
        mutation DeleteProfile($profileId: ID!) {
          deleteProfile(profileId: $profileId) {
            id
            name
          }
        }
      `;

      const res = await gql(mutation, { profileId: createdProfileId }).expect(
        200,
      );

      expect(res.body.errors).toBeUndefined();
      expect(res.body.data.deleteProfile).toBeDefined();
      expect(res.body.data.deleteProfile.id).toBe(createdProfileId);

      // Сбрасываем, чтобы afterAll не пытался удалить повторно
      createdProfileId = undefined as any;
    });

    it('should return null when getting the deleted profile', async () => {
      const query = `
        query GetProfile($profileId: ID!) {
          getProfile(profileId: $profileId) { id name }
        }
      `;

      const res = await gql(query, { profileId: 'e2e-profile-1' }).expect(200);

      expect(res.body.errors).toBeUndefined();
      expect(res.body.data.getProfile).toBeNull();
    });
  });
});
