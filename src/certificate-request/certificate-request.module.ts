import { Module } from '@nestjs/common';
import { CertificateRequestController } from './certificate-request.controller';
import { CertificateRequestService } from './certificate-request.service';

@Module({
  controllers: [CertificateRequestController],
  providers: [CertificateRequestService],
})
export class CertificateRequestModule {}
