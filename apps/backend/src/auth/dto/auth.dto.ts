import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty({ message: 'Name ist erforderlich' })
  name: string;

  @IsEmail({}, { message: 'Gültige E-Mail erforderlich' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'Passwort muss mindestens 6 Zeichen lang sein' })
  password: string;
}

export class LoginDto {
  @IsEmail({}, { message: 'Gültige E-Mail erforderlich' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Passwort ist erforderlich' })
  password: string;
}
