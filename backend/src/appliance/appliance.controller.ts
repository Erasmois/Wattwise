import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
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
import { ApplianceService } from './appliance.service';
import { CreateApplianceDto, UpdateApplianceDto } from './dto/appliance.dto';

@ApiTags('appliances')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('appliances')
export class ApplianceController {
  constructor(private readonly applianceService: ApplianceService) {}

  @Post()
  @ApiOperation({ summary: 'Add a new appliance' })
  @ApiResponse({ status: 201, description: 'Appliance created' })
  create(@Request() req, @Body() dto: CreateApplianceDto) {
    return this.applianceService.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all appliances for the current user' })
  findAll(@Request() req) {
    return this.applianceService.findAll(req.user.id);
  }

  @Get('estimated-usage')
  @ApiOperation({
    summary: 'Get estimated daily/monthly energy usage from appliances',
    description:
      'Calculates estimated kWh and cost based on wattage × quantity × 8h/day',
  })
  getEstimatedUsage(@Request() req) {
    return this.applianceService.getEstimatedDailyUsage(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single appliance by ID' })
  @ApiParam({ name: 'id', description: 'Appliance UUID' })
  findOne(@Request() req, @Param('id') id: string) {
    return this.applianceService.findOne(req.user.id, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an appliance' })
  @ApiParam({ name: 'id', description: 'Appliance UUID' })
  update(
    @Request() req,
    @Param('id') id: string,
    @Body() dto: UpdateApplianceDto,
  ) {
    return this.applianceService.update(req.user.id, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove an appliance (soft delete)' })
  @ApiParam({ name: 'id', description: 'Appliance UUID' })
  remove(@Request() req, @Param('id') id: string) {
    return this.applianceService.remove(req.user.id, id);
  }
}
