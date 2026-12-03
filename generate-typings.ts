import { GraphQLDefinitionsFactory } from '@nestjs/graphql';
import { join } from 'node:path';

export const definitionsFactory = new GraphQLDefinitionsFactory();
definitionsFactory.generate({
  typePaths: ['./**/*.graphql'],
  path: join(process.cwd(), './graphql.ts'),
  outputAs: 'class',
});
