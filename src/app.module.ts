import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AmeenController } from './ameen/ameen.controller';

@Module({
  imports: [],
  controllers: [AppController, AmeenController],
  providers: [AppService],
})
export class AppModule {}
