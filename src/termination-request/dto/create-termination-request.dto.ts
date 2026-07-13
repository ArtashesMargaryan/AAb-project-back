import { IsDateString, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateTerminationRequestDto {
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

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  directManager!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  reason!: string;

  @IsDateString()
  terminationDate!: string;

  @IsOptional()
  @IsString()
  website?: string;
}
