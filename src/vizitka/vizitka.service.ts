import { Injectable } from '@nestjs/common';

@Injectable()
export class VizitkaService {
  sendMessage(): string {
    return 'To run ApolloSandbox, you need to follow the path "/graphql"';
  }
}
