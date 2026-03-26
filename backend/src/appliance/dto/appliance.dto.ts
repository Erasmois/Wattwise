import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsPositive,
    IsString,
    Min,
} from 'class-validator';

export class CreateApplianceDto {
  @ApiProperty({
    example: 'Air Conditioner',
    description: 'Appliance name/type',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 1500, description: 'Rated wattage in Watts' })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  wattage: number;

  @ApiProperty({ example: 1, description: 'Number of this appliance' })
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  quantity: number;

  @ApiPropertyOptional({ example: 220, description: 'Voltage in Volts' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  voltage?: number;

  @ApiPropertyOptional({
    example: 'Living Room',
    description: 'Room assignment',
  })
  @IsOptional()
  @IsString()
  room?: string;
}

export class UpdateApplianceDto extends PartialType(CreateApplianceDto) {}
