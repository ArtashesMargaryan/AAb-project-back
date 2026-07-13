import { Type } from 'class-transformer';
import {
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
  MaxLength,
  Max,
  Min,
} from 'class-validator';

const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'] as const;
const AM_PHONE_REGEX = /^\+?374\d{8}$|^0\d{8}$/;

export class CreateEmployeeRegistrationDto {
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
  @MaxLength(100)
  siteCode!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  siteName!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  position!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(300)
  registrationAddress!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(300)
  actualAddress!: string;

  @Matches(AM_PHONE_REGEX, { message: 'Հեռախոսահամարի սխալ ձևաչափ' })
  phone!: string;

  @IsEmail({}, { message: 'Էլ. հասցեի սխալ ձևաչափ' })
  email!: string;

  @Type(() => Number)
  @IsInt()
  @Min(30)
  @Max(48)
  shoeSize!: number;

  @IsIn(CLOTHING_SIZES)
  clothingSize!: (typeof CLOTHING_SIZES)[number];

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  salary!: number;

  @IsOptional()
  @IsString()
  website?: string;
}
