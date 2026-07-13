import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { MailService } from '../mail/mail.service';
import { CreateTerminationRequestDto } from './dto/create-termination-request.dto';

@Injectable()
export class TerminationRequestService {
  private readonly logger = new Logger(TerminationRequestService.name);

  constructor(private readonly mailService: MailService) {}

  async submit(dto: CreateTerminationRequestDto): Promise<void> {
    try {
      await this.mailService.sendTerminationRequestEmail(dto);
    } catch (error) {
      this.logger.error('Failed to send termination request email', error as Error);
      throw new InternalServerErrorException(
        'Չհաջողվեց ուղարկել դիմումը։ Խնդրում ենք փորձել կրկին։',
      );
    }
  }
}
