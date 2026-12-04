import { GraphQLDefinitionsFactory } from '@nestjs/graphql';
import { join } from 'node:path';

export const definitionsFactory = new GraphQLDefinitionsFactory();
definitionsFactory.generate({
  typePaths: [join(process.cwd(), 'src/**/*.graphql')],
  path: join(process.cwd(), 'src/graphql/graphql.ts'),
  outputAs: 'class',
});
