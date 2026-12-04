import { Controller, Get } from '@nestjs/common';
import { VizitkaService } from './vizitka.service.js';

@Controller('vizitka')
export class VizitkaController {
  constructor(private readonly vizitkaService: VizitkaService) {}

  @Get('seed')
  async seedDB(): Promise<string> {
    return await this.vizitkaService.seedDB();
  }
}
