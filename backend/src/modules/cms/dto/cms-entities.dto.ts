import { Transform } from "class-transformer";
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from "class-validator";
import { ContactStatus, PublishStatus } from "@prisma/client";

const trim = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim() : value;

export class CreateCourseDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  slug!: string;

  @Transform(trim)
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  name!: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(200)
  latin?: string;

  @Transform(trim)
  @IsString()
  @MaxLength(60)
  duration!: string;

  @Transform(trim)
  @IsString()
  @MaxLength(250)
  audience!: string;

  @Transform(trim)
  @IsString()
  @MaxLength(160)
  format!: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  startDate?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(120)
  tuition?: string;

  @Transform(trim)
  @IsString()
  @MaxLength(200)
  certificate!: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(500)
  poster?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(500)
  downloadUrl?: string;

  @Transform(trim)
  @IsString()
  lead!: string;

  @IsOptional()
  @IsEnum(PublishStatus)
  status?: PublishStatus;
}

export class CreateTeamMemberDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name!: string;

  @Transform(trim)
  @IsString()
  @MaxLength(140)
  role!: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(180)
  field?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(500)
  image?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(300)
  linkedin?: string;

  @IsOptional()
  @IsBoolean()
  visible?: boolean;

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}

export class UpdateLeadStatusDto {
  @IsEnum(ContactStatus)
  status!: ContactStatus;
}

export class UpsertSettingDto {
  @Transform(trim)
  @IsString()
  @MinLength(1)
  @MaxLength(80)
  key!: string;

  @IsString()
  value!: string;
}
