import { IsEmail, IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateCheckoutDto {
  @IsOptional()
  @IsEmail()
  customerEmail?: string;

  @IsOptional()
  @IsString()
  customerId?: string; // existing stripe customer id if you have it

  @IsOptional()
  @IsString()
  priceId?: string;    // pass explicit price, else env fallback

  @IsOptional()
  @IsInt()
  @Min(1)
  quantity?: number;

  @IsOptional()
  metadata?: Record<string, string>;
}
