import { IsEmail, IsString, Length } from 'class-validator';

export default class Credentials {
  @IsEmail()
  email: string;

  @IsString()
  @Length(6)
  password: string;
}
