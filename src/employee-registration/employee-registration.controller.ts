import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { unlink } from 'fs/promises';
import { CreateEmployeeRegistrationDto } from './dto/create-employee-registration.dto';
import { EmployeeRegistrationService } from './employee-registration.service';
import { isHoneypotTriggered } from '../common/utils/honeypot.util';

interface UploadedIdFiles {
  idCardFront?: Express.Multer.File[];
  idCardBack?: Express.Multer.File[];
}

@Controller('employee-registration')
export class EmployeeRegistrationController {
  constructor(private readonly employeeRegistrationService: EmployeeRegistrationService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'idCardFront', maxCount: 1 },
      { name: 'idCardBack', maxCount: 1 },
    ]),
  )
  async create(
    @Body() dto: CreateEmployeeRegistrationDto,
    @UploadedFiles() files: UploadedIdFiles,
  ): Promise<{ message: string }> {
    if (isHoneypotTriggered(dto.website)) {
      await this.cleanup(files);
      return { message: 'Ձեր տվյալները հաջողությամբ ուղարկվել են։' };
    }

    const idCardFront = files.idCardFront?.[0];
    const idCardBack = files.idCardBack?.[0];

    if (!idCardFront || !idCardBack) {
      await this.cleanup(files);
      throw new BadRequestException(
        'Նույնականացման քարտի երկու լուսանկարներն էլ պարտադիր են։',
      );
    }

    await this.employeeRegistrationService.submit(dto, { idCardFront, idCardBack });
    return { message: 'Ձեր տվյալները հաջողությամբ ուղարկվել են։' };
  }

  private async cleanup(files: UploadedIdFiles): Promise<void> {
    const paths = [files.idCardFront?.[0]?.path, files.idCardBack?.[0]?.path].filter(
      (path): path is string => Boolean(path),
    );
    await Promise.allSettled(paths.map((path) => unlink(path)));
  }
}
