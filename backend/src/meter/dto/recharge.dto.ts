import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class RechargeDto {
  @ApiProperty({
    example: '12345678901234567890',
    description: '20-digit electricity token',
  })
  @IsString()
  @IsNotEmpty()
  @Length(20, 20, { message: 'Token must be exactly 20 digits' })
  token: string;
}
