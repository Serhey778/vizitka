import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service.js';
import { ProfileResolver } from './profile.resolver.js';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'node:path';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { readFileSync } from 'node:fs';
import { PrismaModule } from '../../prisma-module/prisma.module.js';
import { SpecScribeModule } from 'specscribe';

const typeDefs = readFileSync(
  new URL('../../graphql/schema.graphql', import.meta.url),
  'utf8',
);
const isDev = process.env.NODE_ENV !== 'production' && !process.env.VERCEL;
@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      graphiql: false,
      introspection: true,
      path: '/vizitka',
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
      typeDefs,
      ...(isDev && {
        definitions: {
          path: join(process.cwd(), 'src/graphql/graphql.ts'),
          outputAs: 'class' as const,
        },
      }),
    }),
    SpecScribeModule.forRoot({
      path: '/docs',
      enableDocs: true,
    }),
    PrismaModule,
  ],
  providers: [ProfileService, ProfileResolver],
})
export class ProfileModule {}
