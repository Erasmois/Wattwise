import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsEmail,
    IsNotEmpty,
    IsOptional,
    IsString,
    MinLength,
} from 'class-validator';

export class OnboardDto {
  @ApiProperty({
    example: '12345678901',
    description: 'Prepaid meter number (11-13 digits)',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(11)
  meterNumber: string;

  @ApiProperty({
    example: 'IKEDC',
    description: 'DISCO short code from /disco list',
  })
  @IsString()
  @IsNotEmpty()
  discoCode: string;

  @ApiPropertyOptional({ example: 'John Doe' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: '08012345678' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ example: 'user@example.com' })
  @IsOptional()
  @IsEmail()
  email?: string;
}
