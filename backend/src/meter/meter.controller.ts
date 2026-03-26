import {
    Body,
    Controller,
    Get,
    Post,
    Request,
    UseGuards,
} from '@nestjs/common';
import {
    ApiBearerAuth,
    ApiOperation,
    ApiResponse,
    ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { RechargeDto } from './dto/recharge.dto';
import { MeterService } from './meter.service';

@ApiTags('meter')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('meter')
export class MeterController {
  constructor(private readonly meterService: MeterService) {}

  @Get('balance')
  @ApiOperation({
    summary: 'Get current meter unit balance',
    description:
      "Returns the current kWh balance for the user's registered meter.",
  })
  @ApiResponse({
    status: 200,
    schema: {
      example: {
        meterNumber: '12345678901',
        disco: 'Ikeja DISCO (IKEDC)',
        unitBalance: 145.5,
        isActive: true,
      },
    },
  })
  getBalance(@Request() req) {
    return this.meterService.getBalance(req.user.id);
  }

  @Post('recharge')
  @ApiOperation({
    summary: 'Recharge meter with a token (mock remote recharge)',
    description: `
Simulates remote meter recharge using a 20-digit token.

**In production:** This would communicate with the DISCO's smart meter gateway or AMI (Advanced Metering Infrastructure) to push the token remotely.

**In demo mode:** The token is validated, units are calculated, and the balance is updated in the WattWise database.

The token can be:
- A token purchased via the /electricity/buy endpoint
- Any valid 20-digit token (for demo purposes)
    `,
  })
  @ApiResponse({
    status: 201,
    schema: {
      example: {
        success: true,
        message: 'Meter recharged successfully',
        meterNumber: '12345678901',
        unitsAdded: 22.22,
        newBalance: 167.72,
        token: '12345678901234567890',
        source: 'transaction',
      },
    },
  })
  recharge(@Request() req, @Body() dto: RechargeDto) {
    return this.meterService.recharge(req.user.id, dto);
  }
}
