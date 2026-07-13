import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { MailModule } from './mail/mail.module';
import { EmployeeRegistrationModule } from './employee-registration/employee-registration.module';
import { TerminationRequestModule } from './termination-request/termination-request.module';
import { CertificateRequestModule } from './certificate-request/certificate-request.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: 60_000, limit: 10 }],
    }),
    MailModule,
    EmployeeRegistrationModule,
    TerminationRequestModule,
    CertificateRequestModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
