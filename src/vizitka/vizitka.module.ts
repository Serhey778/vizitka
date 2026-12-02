import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'node:path';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { ProfileModule } from './profile/profile.module.js';
import { VizitkaController } from './vizitka.controller.js';
import { VizitkaService } from './vizitka.service.js';
@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      graphiql: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
      typePaths: ['./**/*.graphql'],
      definitions: {
        path: join(process.cwd(), 'src/vizitka/graphql/graphql.ts'),
        outputAs: 'class',
      },
      path: '/vizitka/graphql',
    }),
    ProfileModule,
    ConfigModule.forRoot({ isGlobal: true }),
  ],
  controllers: [VizitkaController],
  providers: [VizitkaService],
})
export class VizitkaModule {}
