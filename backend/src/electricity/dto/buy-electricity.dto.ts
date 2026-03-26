import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
    IsEmail,
    IsNumber,
    IsOptional,
    IsPositive,
    IsString
} from 'class-validator';

export class BuyElectricityDto {
  @ApiProperty({ example: 5000, description: 'Amount in Naira (minimum ₦500)' })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  amount: number;

  @ApiPropertyOptional({
    example: '08012345678',
    description: 'Customer phone number',
  })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ example: 'user@example.com' })
  @IsOptional()
  @IsEmail()
  email?: string;
}
