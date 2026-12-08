import { Test, TestingModule } from '@nestjs/testing';
import { ProfileResolver } from './profile.resolver.js';
import { ProfileService } from './profile.service.js';

describe('ProfileResolver', () => {
  let mockProfileResolver: ProfileResolver;
  let mockProfileService: any;

  beforeAll(async () => {
    mockProfileService = {
      getManyProfiles: vi.fn().mockResolvedValue('findManyProfile'),
      getProfile: vi.fn().mockResolvedValue('getProfile'),
      updateProfile: vi.fn().mockResolvedValue('updateProfile'),
      deleteProfile: vi.fn().mockResolvedValue('deleteProfile'),
      createProfile: vi.fn().mockResolvedValue('createProfile'),
    };
    const mockModule: TestingModule = await Test.createTestingModule({
      providers: [
        ProfileResolver,
        { provide: ProfileService, useValue: mockProfileService },
      ],
    }).compile();

    mockProfileResolver = mockModule.get<ProfileResolver>(ProfileResolver);
  });

  it('Method findManyProfile() should return "findManyProfile"', async () => {
    await expect(mockProfileResolver.getManyProfiles()).resolves.toBe(
      'findManyProfile',
    );
  });
  it('Method getProfile() should return "getProfile"', async () => {
    await expect(mockProfileResolver.getProfile('1')).resolves.toBe(
      'getProfile',
    );
  });
  it('Method updateProfile should return "updateProfile"', async () => {
    await expect(
      mockProfileResolver.updateProfile('1', {
        name: 'test',
        description: null,
        links: ['test'],
      }),
    ).resolves.toBe('updateProfile');
  });
  it('Method deleteProfile() should return "deleteProfile"', async () => {
    await expect(mockProfileResolver.deleteProfile('1')).resolves.toBe(
      'deleteProfile',
    );
  });
  it('Method createProfile() should return "createProfile"', async () => {
    await expect(
      mockProfileResolver.createProfile({
        name: 'test',
        id: '1',
        description: null,
        links: ['test'],
      }),
    ).resolves.toBe('createProfile');
  });
});
