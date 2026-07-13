import { BadRequestException, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MulterModule } from '@nestjs/platform-express';
import { randomUUID } from 'crypto';
import { existsSync, mkdirSync } from 'fs';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { EmployeeRegistrationController } from './employee-registration.controller';
import { EmployeeRegistrationService } from './employee-registration.service';

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.pdf']);
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'application/pdf']);

@Module({
  imports: [
    MulterModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const uploadDir = configService.get<string>('UPLOAD_TMP_DIR') ?? 'uploads-tmp';
        if (!existsSync(uploadDir)) {
          mkdirSync(uploadDir, { recursive: true });
        }
        const maxFileSizeMb = Number(configService.get<string>('MAX_FILE_SIZE_MB') ?? 10);

        return {
          storage: diskStorage({
            destination: uploadDir,
            filename: (_req, file, callback) => {
              callback(null, `${randomUUID()}${extname(file.originalname).toLowerCase()}`);
            },
          }),
          limits: { fileSize: maxFileSizeMb * 1024 * 1024 },
          fileFilter: (_req, file, callback) => {
            const ext = extname(file.originalname).toLowerCase();
            if (!ALLOWED_EXTENSIONS.has(ext) || !ALLOWED_MIME_TYPES.has(file.mimetype)) {
              callback(
                new BadRequestException(
                  'Անթույլատրելի ֆայլի ձևաչափ։ Թույլատրվում են՝ JPG, JPEG, PNG, PDF։',
                ),
                false,
              );
              return;
            }
            callback(null, true);
          },
        };
      },
    }),
  ],
  controllers: [EmployeeRegistrationController],
  providers: [EmployeeRegistrationService],
})
export class EmployeeRegistrationModule {}
