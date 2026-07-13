import {
  IsDateString,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateIf,
} from 'class-validator';

export const CERTIFICATE_TYPES = [
  'Աշխատանքի վայրի տեղեկանք',
  'Աշխատավարձի վերաբերյալ տեղեկանք',
  'Աշխատանքային ստաժի տեղեկանք',
  'Բանկ ներկայացնելու համար',
  'Դեսպանատուն ներկայացնելու համար',
  'Սոցիալական ծառայություն ներկայացնելու համար',
  'Այլ',
] as const;

export class CreateCertificateRequestDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  lastName!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  site!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  position!: string;

  @IsDateString()
  requestDate!: string;

  @IsIn(CERTIFICATE_TYPES)
  certificateType!: (typeof CERTIFICATE_TYPES)[number];

  @ValidateIf((dto: CreateCertificateRequestDto) => dto.certificateType === 'Այլ')
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  customCertificateType?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  note?: string;

  @IsOptional()
  @IsString()
  website?: string;
}
