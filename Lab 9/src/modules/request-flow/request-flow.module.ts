import { Module } from '@nestjs/common';
import { RequestFlowController } from './request-flow.controller';

@Module({
  controllers: [RequestFlowController],
})
export class RequestFlowModule {}
