import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { unlink } from 'fs/promises';
import { MailService } from '../mail/mail.service';
import { CreateEmployeeRegistrationDto } from './dto/create-employee-registration.dto';

export interface IdCardFiles {
  idCardFront: Express.Multer.File;
  idCardBack: Express.Multer.File;
}

@Injectable()
export class EmployeeRegistrationService {
  private readonly logger = new Logger(EmployeeRegistrationService.name);

  constructor(private readonly mailService: MailService) {}

  async submit(dto: CreateEmployeeRegistrationDto, files: IdCardFiles): Promise<void> {
    const attachments = [
      { filename: `id-front${extOf(files.idCardFront.originalname)}`, path: files.idCardFront.path },
      { filename: `id-back${extOf(files.idCardBack.originalname)}`, path: files.idCardBack.path },
    ];

    try {
      await this.mailService.sendEmployeeRegistrationEmail(dto, attachments);
    } catch (error) {
      this.logger.error('Failed to send employee registration email', error as Error);
      throw new InternalServerErrorException(
        'Չհաջողվեց ուղարկել տվյալները։ Խնդրում ենք փորձել կրկին։',
      );
    } finally {
      await Promise.allSettled([
        unlink(files.idCardFront.path),
        unlink(files.idCardBack.path),
      ]);
    }
  }
}

function extOf(filename: string): string {
  const dotIndex = filename.lastIndexOf('.');
  return dotIndex === -1 ? '' : filename.slice(dotIndex).toLowerCase();
}
