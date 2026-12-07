<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->
<title> Vizitka</title>

## Description

The service electronic business card project is built using Node.js, the NestJS framework, and GraphQL, with Prisma as the ORM (connected to a PostgreSQL database). It serves as an open API that allows for the storage, retrieval, creation, editing, and deletion of electronic business cards.

## Running the App in Development Mode.

- Navigate to the root directory of the project.
- Open new terminal window.
- Install dependencies by running the following command:
  `npm install`
- Run App in the development mode with hot reload feature:
  `npm run start:dev`
- Server will be running at the 'http:/127.0.0.1:3000/'('http:/localhost:3000/').
- Open your browser and enter the above URL.
- The application is ready to work.

## Documentation

# GraphQL schema for a business card profile:

```
type Profile {
id: ID!
name: String!
description: String
links: [String!]
skills: [Skill!]
experience: [Experience!]
projects: [Project!]
}
type Skill {
id: ID!
name: String!
}
type Experience {
id: ID!
company: String!
position: String!
}
type Project {
id: ID!
name: String!
link: String!
}
input ProfileInput {
id: ID!
name: String!
description: String
links: [String!]
skills: [SkillInput!]
experience: [ExperienceInput!]
projects: [ProjectInput!]
}
input SkillInput {
id: ID!
name: String!
}
input ExperienceInput {
id: ID!
company: String!
position: String!
}
input ProjectInput {
id: ID!
name: String!
link: String!
}
input UpdateProfileInput {
name: String
description: String
links: [String!]
skills: [SkillInput!]
experience: [ExperienceInput!]
projects: [ProjectInput!]
}

type PageInfo {
hasNextPage: Boolean!
endCursor: String
}

type ProfileEdge {
cursor: String!
profile: Profile!
}

type ProfileConnection {
totalCount: Int!
edges: [ProfileEdge!]!
pageInfo: PageInfo!
}
type Query {
getManyProfiles(
first: Int = 10
after: String
query: String
): ProfileConnection
}
type Query {
getProfile(profileId: ID!): Profile
}
type Mutation {
createProfile(profileInput: ProfileInput!): Profile
}
type Mutation {
updateProfile(
profileId: ID!
updateProfileInput: UpdateProfileInput!
): Profile
}
type Mutation {
deleteProfile(profileId: ID!): Profile
}
```

# Database schema (Prisma ORM):

```
generator client {
provider = "prisma-client"
output = "../src/generated/prisma"
}

datasource db {
provider = "postgres"
}
model Profile {
id String @id @default(uuid())
name String
description String?
links String[] @default([])
skills Skill[]
experience Experience[]
projects Project[]
}

model Skill {
id String @id @default(uuid())
name String
profileId String
profile Profile @relation(fields: [profileId], references: [id], onDelete: Cascade)
}
model Experience {
id String @id @default(uuid())
company String
position String
profileId String
profile Profile @relation(fields: [profileId], references: [id], onDelete: Cascade)
}

model Project {
id String @id @default(uuid())
name String
link String
profileId String
profile Profile @relation(fields: [profileId], references: [id], onDelete: Cascade)
}
```

# App endpoints:

- `/vizitka` A GraphQL endpoint that allows for retrieving (with pagination and search), creating, updating, and deleting digital business card profiles. It is an Apollo Sandbox.
- `/vizitka/seed` A REST API endpoint that automatically seeds the database with mock profiles, while also deleting any existing data from all tables!!!!
