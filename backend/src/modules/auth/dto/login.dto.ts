import { Transform } from "class-transformer";
import { IsEmail, IsString, MaxLength, MinLength } from "class-validator";

export class LoginDto {
  @Transform(({ value }) =>
    typeof value === "string" ? value.trim().toLowerCase() : value,
  )
  @IsEmail({}, { message: "نشانی ایمیل معتبر نیست" })
  @MaxLength(254)
  email!: string;

  @IsString({ message: "رمز عبور الزامی است" })
  @MinLength(6, { message: "رمز عبور باید حداقل ۶ نویسه باشد" })
  @MaxLength(128)
  password!: string;
}
