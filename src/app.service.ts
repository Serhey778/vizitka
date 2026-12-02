import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'To obtain an electronic business card, follow this path "/vizitka"';
  }
}
