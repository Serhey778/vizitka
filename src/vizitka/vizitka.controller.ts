import { Controller, Get } from '@nestjs/common';
import { VizitkaService } from './vizitka.service.js';

@Controller('vizitka')
export class VizitkaController {
  constructor(private readonly vizitkaService: VizitkaService) {}

  @Get()
  sendMessage(): string {
    return this.vizitkaService.sendMessage();
  }
}
