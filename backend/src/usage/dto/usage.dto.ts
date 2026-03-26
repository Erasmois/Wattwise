import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
    IsDateString,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsPositive,
    IsString,
    IsUUID,
} from 'class-validator';

export class LogUsageDto {
  @ApiPropertyOptional({
    example: 'uuid-of-appliance',
    description: 'Appliance ID (optional)',
  })
  @IsOptional()
  @IsUUID()
  applianceId?: string;

  @ApiProperty({ example: 'Air Conditioner', description: 'Appliance name' })
  @IsString()
  @IsNotEmpty()
  applianceName: string;

  @ApiProperty({
    example: '2026-03-26',
    description: 'Date of usage (YYYY-MM-DD)',
  })
  @IsDateString()
  date: string;

  @ApiProperty({ example: 3.5, description: 'Hours the appliance was used' })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  hoursUsed: number;

  @ApiProperty({
    example: 1500,
    description: 'Wattage of the appliance in Watts',
  })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  wattage: number;

  @ApiPropertyOptional({ example: 'Used AC all afternoon' })
  @IsOptional()
  @IsString()
  notes?: string;
}
