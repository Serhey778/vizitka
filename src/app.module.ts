import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Request, Response } from 'express';
import { join } from 'node:path';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { ProfileModule } from './vizitka/profile/profile.module.js';
import { VizitkaModule } from './vizitka/vizitka.module.js';
@Module({
  imports: [VizitkaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
