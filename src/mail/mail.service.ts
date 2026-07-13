import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { CreateEmployeeRegistrationDto } from '../employee-registration/dto/create-employee-registration.dto';
import { CreateTerminationRequestDto } from '../termination-request/dto/create-termination-request.dto';
import { CreateCertificateRequestDto } from '../certificate-request/dto/create-certificate-request.dto';
import { buildEmployeeRegistrationEmailHtml } from './templates/employee-registration.template';
import { buildTerminationRequestEmailHtml } from './templates/termination-request.template';
import { buildCertificateRequestEmailHtml } from './templates/certificate-request.template';

export interface MailAttachment {
  filename: string;
  path: string;
}

function submissionTimestamp(): string {
  return new Date().toLocaleString('hy-AM', { timeZone: 'Asia/Yerevan' });
}

@Injectable()
export class MailService implements OnModuleInit {
  private readonly logger = new Logger(MailService.name);
  private transporter!: nodemailer.Transporter;
  private adminEmail!: string;
  private fromAddress!: string;

  constructor(private readonly configService: ConfigService) {}

  async onModuleInit(): Promise<void> {
    const port = Number(this.configService.get<string>('SMTP_PORT'));
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('SMTP_HOST'),
      port,
      secure: port === 465,
      auth: {
        user: this.configService.get<string>('SMTP_USER'),
        pass: this.configService.get<string>('SMTP_PASSWORD'),
      },
    });
    this.adminEmail = this.configService.get<string>('ADMIN_EMAIL') ?? '';
    this.fromAddress = this.configService.get<string>('SMTP_FROM') ?? '';

    try {
      await this.transporter.verify();
      this.logger.log('SMTP transporter verified.');
    } catch (error) {
      this.logger.warn(
        `SMTP transporter verification failed — emails may not send until this is fixed: ${
          error instanceof Error ? error.message : error
        }`,
      );
    }
  }

  async sendEmployeeRegistrationEmail(
    dto: CreateEmployeeRegistrationDto,
    attachments: MailAttachment[],
  ): Promise<void> {
    const html = buildEmployeeRegistrationEmailHtml(dto, submissionTimestamp());
    await this.transporter.sendMail({
      from: this.fromAddress,
      to: this.adminEmail,
      subject: 'Նոր աշխատակցի ընդունման հայտ',
      html,
      attachments,
    });
  }

  async sendTerminationRequestEmail(dto: CreateTerminationRequestDto): Promise<void> {
    const html = buildTerminationRequestEmailHtml(dto, submissionTimestamp());
    await this.transporter.sendMail({
      from: this.fromAddress,
      to: this.adminEmail,
      subject: 'Աշխատանքից ազատման նոր դիմում',
      html,
    });
  }

  async sendCertificateRequestEmail(dto: CreateCertificateRequestDto): Promise<void> {
    const html = buildCertificateRequestEmailHtml(dto, submissionTimestamp());
    await this.transporter.sendMail({
      from: this.fromAddress,
      to: this.adminEmail,
      subject: 'Տեղեկանքի ստացման նոր դիմում',
      html,
    });
  }
}
