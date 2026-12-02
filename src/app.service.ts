import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'To run ApolloSandbox, you need to follow the path "/vizitka"';
  }
}
