import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ThrottlerModule } from '@nestjs/throttler';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'node:path';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { ProfileModule } from './vizitka/profile/profile.module.js';
import { readFileSync } from 'node:fs';
import { PrismaModule } from './prisma-module/prisma.module.js';
const typeDefs = readFileSync(
  new URL('./graphql/schema.graphql', import.meta.url),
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
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 20,
        },
      ],
    }),
    ProfileModule,
    PrismaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
