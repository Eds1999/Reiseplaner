import { IsString, IsNotEmpty, IsOptional, IsDateString } from 'class-validator';

export class CreateTripDto {
  @IsString()
  @IsNotEmpty({ message: 'Titel ist erforderlich' })
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsDateString({}, { message: 'Gültiges Startdatum erforderlich' })
  startDate: string;

  @IsDateString({}, { message: 'Gültiges Enddatum erforderlich' })
  endDate: string;
}

export class UpdateTripDto {
  @IsString()
  @IsOptional()
  @IsNotEmpty({ message: 'Titel darf nicht leer sein' })
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsDateString({}, { message: 'Gültiges Startdatum erforderlich' })
  @IsOptional()
  startDate?: string;

  @IsDateString({}, { message: 'Gültiges Enddatum erforderlich' })
  @IsOptional()
  endDate?: string;
}
