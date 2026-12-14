import { Transform } from "class-transformer";
import {
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";

const trimString = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim() : value;

export class CreateContactDto {
  @Transform(trimString)
  @IsString({ message: "نام باید متن باشد" })
  @MinLength(2, { message: "نام باید حداقل ۲ نویسه باشد" })
  @MaxLength(120, { message: "نام نمی‌تواند بیشتر از ۱۲۰ نویسه باشد" })
  name!: string;

  @Transform(trimString)
  @IsEmail({}, { message: "ایمیل معتبر نیست" })
  @MaxLength(254, { message: "نشانی ایمیل طولانی‌تر از حد مجاز است" })
  email!: string;

  @Transform(trimString)
  @IsOptional()
  @IsString({ message: "شماره تماس باید متن باشد" })
  @MaxLength(30, { message: "شماره تماس طولانی‌تر از حد مجاز است" })
  phone?: string;

  @Transform(trimString)
  @IsOptional()
  @IsString({ message: "موضوع باید متن باشد" })
  @MaxLength(200, { message: "موضوع نمی‌تواند بیشتر از ۲۰۰ نویسه باشد" })
  subject?: string;

  @Transform(trimString)
  @IsString({ message: "متن پیام باید متن باشد" })
  @MinLength(10, { message: "متن پیام باید حداقل ۱۰ نویسه باشد" })
  @MaxLength(4000, { message: "متن پیام نمی‌تواند بیشتر از ۴۰۰۰ نویسه باشد" })
  message!: string;
}
