import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsDateString,
  IsIn,
  IsNumber,
  IsObject,
  ValidateNested,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

class CostDto {
  @IsNumber()
  @Min(0)
  amount: number;

  @IsString()
  @IsOptional()
  currency?: string;
}

export class CreateTripItemDto {
  @IsString()
  @IsIn(['flight', 'accommodation', 'activity', 'restaurant', 'note'], {
    message: 'Ungültiger Bausteintyp',
  })
  type: string;

  @IsString()
  @IsNotEmpty({ message: 'Titel ist erforderlich' })
  title: string;

  @IsDateString({}, { message: 'Gültiges Datum erforderlich' })
  date: string;

  @IsString()
  @IsOptional()
  time?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @ValidateNested()
  @Type(() => CostDto)
  @IsOptional()
  cost?: CostDto;

  @IsObject()
  @IsOptional()
  details?: Record<string, any>;
}

export class UpdateTripItemDto {
  @IsString()
  @IsIn(['flight', 'accommodation', 'activity', 'restaurant', 'note'], {
    message: 'Ungültiger Bausteintyp',
  })
  @IsOptional()
  type?: string;

  @IsString()
  @IsNotEmpty({ message: 'Titel darf nicht leer sein' })
  @IsOptional()
  title?: string;

  @IsDateString({}, { message: 'Gültiges Datum erforderlich' })
  @IsOptional()
  date?: string;

  @IsString()
  @IsOptional()
  time?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @ValidateNested()
  @Type(() => CostDto)
  @IsOptional()
  cost?: CostDto;

  @IsObject()
  @IsOptional()
  details?: Record<string, any>;
}
