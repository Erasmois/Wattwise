import {
    Body,
    Controller,
    Get,
    Patch,
    Post,
    Request,
    UseGuards,
} from '@nestjs/common';
import {
    ApiBearerAuth,
    ApiBody,
    ApiOperation,
    ApiResponse,
    ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { OnboardDto } from './dto/onboard.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('onboard')
  @ApiOperation({
    summary: 'Onboard / Login user',
    description:
      'Register a new user with their meter number and DISCO, or re-login if already registered. Returns a bearer token.',
  })
  @ApiResponse({ status: 201, description: 'User onboarded successfully' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  async onboard(@Body() dto: OnboardDto) {
    return this.authService.onboard(dto);
  }

  @Get('profile')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'User profile' })
  async getProfile(@Request() req) {
    return req.user;
  }

  @Patch('profile')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update user profile (name, phone, email)' })
  @ApiBody({
    schema: {
      properties: {
        name: { type: 'string' },
        phone: { type: 'string' },
        email: { type: 'string' },
      },
    },
  })
  async updateProfile(@Request() req, @Body() body: any) {
    const { name, phone, email } = body;
    return this.authService.updateProfile(req.user.id, { name, phone, email });
  }
}
