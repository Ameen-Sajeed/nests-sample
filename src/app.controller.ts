import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { AmeenController } from './ameen/ameen.controller';



@Controller()
export class AppController {
  constructor(private readonly appService: AppService,) {}

  @Get('/b/*')
  getHello(): string {
    return this.appService.getHello();
  }
}
