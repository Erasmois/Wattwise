import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DiscoService } from './disco.service';

@ApiTags('disco')
@Controller('disco')
export class DiscoController {
  constructor(private readonly discoService: DiscoService) {}

  @Get()
  @ApiOperation({
    summary: 'Get electricity DISCOs from Interswitch',
    description:
      'Fetches prepaid electricity billers from the Interswitch Quickteller API (Utility Bills category). ' +
      'Response is cached in memory for 1 hour. Use the `billerId` and `paymentCode` when buying a token.',
  })
  @ApiResponse({
    status: 200,
    schema: {
      example: {
        discos: [
          {
            code: 'IKEDC',
            name: 'IFIS IKEDC Prepaid',
            shortName: 'IKEPR',
            billerId: '17226',
            paymentCode: '6280515456',
            networkId: '628051042',
            customerField: 'Meter No',
            currencySymbol: 'NGN',
          },
        ],
        source: 'interswitch',
      },
    },
  })
  getDiscos() {
    return this.discoService.getDiscos();
  }
}
