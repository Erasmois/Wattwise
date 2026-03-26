import {
    Body,
    Controller,
    Get,
    Param,
    Post,
    Request,
    UseGuards,
} from '@nestjs/common';
import {
    ApiBearerAuth,
    ApiOperation,
    ApiParam,
    ApiResponse,
    ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { BuyElectricityDto } from './dto/buy-electricity.dto';
import { ElectricityService } from './electricity.service';

@ApiTags('electricity')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Post('buy')
  @ApiOperation({
    summary: 'Buy electricity token via Interswitch',
    description:
      "Purchases a prepaid electricity token for the user's registered meter. Uses Interswitch Bills Payment API. In sandbox mode, returns a mock 20-digit token.",
  })
  @ApiResponse({
    status: 201,
    description: 'Token purchased successfully',
    schema: {
      example: {
        success: true,
        message: 'Token purchased successfully',
        token: '12345678901234567890',
        transactionRef: 'WW1234567890ABCD',
        amount: 5000,
        meterNumber: '12345678901',
        disco: 'Ikeja DISCO (IKEDC)',
      },
    },
  })
  buyToken(@Request() req, @Body() dto: BuyElectricityDto) {
    return this.electricityService.buyToken(req.user.id, dto);
  }

  @Get('transactions')
  @ApiOperation({ summary: 'Get electricity purchase history' })
  getHistory(@Request() req) {
    return this.electricityService.getTransactionHistory(req.user.id);
  }

  @Get('transactions/:id')
  @ApiOperation({ summary: 'Get a specific transaction' })
  @ApiParam({ name: 'id', description: 'Transaction UUID' })
  getTransaction(@Request() req, @Param('id') id: string) {
    return this.electricityService.getTransaction(req.user.id, id);
  }
}
