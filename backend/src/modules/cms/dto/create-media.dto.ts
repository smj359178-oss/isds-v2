import { Transform } from "class-transformer";
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from "class-validator";
import { MediaType } from "@prisma/client";

const trimString = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim() : value;

export class CreateMediaDto {
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title!: string;

  @IsEnum(MediaType)
  type!: MediaType;

  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(1000)
  url!: string;

  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(300)
  alt?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(50 * 1024 * 1024)
  sizeBytes?: number;

  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(60)
  folder?: string;
}
