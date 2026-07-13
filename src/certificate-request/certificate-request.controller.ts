import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CreateCertificateRequestDto } from './dto/create-certificate-request.dto';
import { CertificateRequestService } from './certificate-request.service';
import { isHoneypotTriggered } from '../common/utils/honeypot.util';

@Controller('certificate-request')
export class CertificateRequestController {
  constructor(private readonly certificateRequestService: CertificateRequestService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateCertificateRequestDto): Promise<{ message: string }> {
    const successMessage = 'Տեղեկանքի դիմումը հաջողությամբ ուղարկվել է։';

    if (isHoneypotTriggered(dto.website)) {
      return { message: successMessage };
    }

    await this.certificateRequestService.submit(dto);
    return { message: successMessage };
  }
}
