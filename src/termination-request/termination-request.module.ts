import { Module } from '@nestjs/common';
import { TerminationRequestController } from './termination-request.controller';
import { TerminationRequestService } from './termination-request.service';

@Module({
  controllers: [TerminationRequestController],
  providers: [TerminationRequestService],
})
export class TerminationRequestModule {}
