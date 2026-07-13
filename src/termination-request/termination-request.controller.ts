import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CreateTerminationRequestDto } from './dto/create-termination-request.dto';
import { TerminationRequestService } from './termination-request.service';
import { isHoneypotTriggered } from '../common/utils/honeypot.util';

@Controller('termination-request')
export class TerminationRequestController {
  constructor(private readonly terminationRequestService: TerminationRequestService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateTerminationRequestDto): Promise<{ message: string }> {
    const successMessage = 'Աշխատանքից ազատման դիմումը հաջողությամբ ուղարկվել է։';

    if (isHoneypotTriggered(dto.website)) {
      return { message: successMessage };
    }

    await this.terminationRequestService.submit(dto);
    return { message: successMessage };
  }
}
