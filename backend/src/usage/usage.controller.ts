import {
    Body,
    Controller,
    Get,
    Post,
    Query,
    Request,
    UseGuards,
} from '@nestjs/common';
import {
    ApiBearerAuth,
    ApiOperation,
    ApiQuery,
    ApiResponse,
    ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { LogUsageDto } from './dto/usage.dto';
import { UsageService } from './usage.service';

@ApiTags('usage')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('usage')
export class UsageController {
  constructor(private readonly usageService: UsageService) {}

  @Post('log')
  @ApiOperation({
    summary: 'Log appliance usage for a date',
    description:
      'Records how long an appliance was used on a given date. kWh is auto-calculated.',
  })
  @ApiResponse({ status: 201, description: 'Usage logged' })
  logUsage(@Request() req, @Body() dto: LogUsageDto) {
    return this.usageService.logUsage(req.user.id, dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get usage by date',
    description:
      'Returns usage logs for a specific date. Defaults to today if no date provided.',
  })
  @ApiQuery({
    name: 'date',
    required: false,
    description: 'Date in YYYY-MM-DD format. Defaults to today.',
    example: '2026-03-26',
  })
  getByDate(@Request() req, @Query('date') date?: string) {
    return this.usageService.getUsageByDate(req.user.id, date);
  }

  @Get('summary')
  @ApiOperation({ summary: 'Get usage summary (today + this week)' })
  getSummary(@Request() req) {
    return this.usageService.getSummary(req.user.id);
  }

  @Get('weekly')
  @ApiOperation({ summary: 'Get usage for the last 7 days' })
  getWeekly(@Request() req) {
    return this.usageService.getWeeklyUsage(req.user.id);
  }

  @Get('monthly')
  @ApiOperation({ summary: 'Get usage for the current month' })
  getMonthly(@Request() req) {
    return this.usageService.getMonthlyUsage(req.user.id);
  }

  @Get('range')
  @ApiOperation({ summary: 'Get usage for a custom date range' })
  @ApiQuery({ name: 'startDate', required: true, example: '2026-03-01' })
  @ApiQuery({ name: 'endDate', required: true, example: '2026-03-26' })
  getRange(
    @Request() req,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.usageService.getUsageRange(req.user.id, startDate, endDate);
  }
}
