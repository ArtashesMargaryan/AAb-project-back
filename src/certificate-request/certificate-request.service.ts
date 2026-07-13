import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { MailService } from '../mail/mail.service';
import { CreateCertificateRequestDto } from './dto/create-certificate-request.dto';

@Injectable()
export class CertificateRequestService {
  private readonly logger = new Logger(CertificateRequestService.name);

  constructor(private readonly mailService: MailService) {}

  async submit(dto: CreateCertificateRequestDto): Promise<void> {
    try {
      await this.mailService.sendCertificateRequestEmail(dto);
    } catch (error) {
      this.logger.error('Failed to send certificate request email', error as Error);
      throw new InternalServerErrorException(
        'Չհաջողվեց ուղարկել դիմումը։ Խնդրում ենք փորձել կրկին։',
      );
    }
  }
}
