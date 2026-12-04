import { Controller, Get, Header } from '@nestjs/common';
import { VizitkaService } from './vizitka.service.js';

@Controller('vizitka')
export class VizitkaController {
  constructor(private readonly vizitkaService: VizitkaService) {}

  @Get('seed')
  @Header('Content-Type', 'text/html; charset=utf-8')
  async seedDB(): Promise<string> {
    return await this.vizitkaService.seedDB();
  }
}
