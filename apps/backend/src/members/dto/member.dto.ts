import { IsEmail, IsNotEmpty } from 'class-validator';

export class AddMemberDto {
  @IsEmail({}, { message: 'Gültige E-Mail erforderlich' })
  @IsNotEmpty({ message: 'E-Mail ist erforderlich' })
  email: string;
}
