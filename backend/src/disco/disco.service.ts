import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { Cache } from 'cache-manager';

const CACHE_KEY_DISCOS = 'interswitch:discos';
const CACHE_KEY_TOKEN = 'interswitch:access_token';
const DISCO_CACHE_TTL = 60 * 60 * 1000; // 1 hour in ms

// Interswitch category ID for Utility Bills (electricity)
const UTILITY_BILLS_CATEGORY_ID = 1;

// Map Interswitch ShortName → clean DISCO code for frontend
const SHORT_NAME_TO_CODE: Record<string, string> = {
  AEDC: 'AEDC',
  AbjBuyPwr: 'AEDC_BUYPOWER',
  EKED: 'EEDC',
  EKEDP: 'EKEDC',
  IBEDC: 'IBEDC',
  IBEDCP: 'IBEDC_POST',
  IKEPR: 'IKEDC',
  IFIKE: 'IKEDC_POST',
  KEDC: 'KAEDCO',
  PHEDC: 'PHEDC',
  PHED: 'PHEDC_POST',
  YEDC: 'YEDC',
  PhcnPP: 'PHCN_PREPAID',
  PHCNENT: 'PHCN_ENT',
  phcnik: 'IKEDC_LEGACY',
};

// Curated fallback list — used when Interswitch API is unavailable or terminal not yet configured
const STATIC_DISCOS = [
  {
    code: 'AEDC',
    name: 'Abuja DISCO (AEDC)',
    shortName: 'AEDC',
    billerId: '16921',
    paymentCode: '6280515222',
    customerField: 'ACCOUNT NO',
    currencySymbol: 'NGN',
  },
  {
    code: 'EEDC',
    name: 'Enugu DISCO (EEDC)',
    shortName: 'EKED',
    billerId: '16903',
    paymentCode: '6280515123',
    customerField: 'METER NO',
    currencySymbol: 'NGN',
  },
  {
    code: 'EKEDC',
    name: 'Eko DISCO (EKEDC)',
    shortName: 'EKEDP',
    billerId: '16208',
    paymentCode: '628051501113',
    customerField: 'METER NO',
    currencySymbol: 'NGN',
  },
  {
    code: 'IBEDC',
    name: 'Ibadan DISCO (IBEDC)',
    shortName: 'IBEDC',
    billerId: '17580',
    paymentCode: '333222111',
    customerField: 'ACCOUNT NO',
    currencySymbol: 'NGN',
  },
  {
    code: 'IKEDC',
    name: 'Ikeja DISCO (IKEDC)',
    shortName: 'IKEPR',
    billerId: '17226',
    paymentCode: '6280515456',
    customerField: 'Meter No',
    currencySymbol: 'NGN',
  },
  {
    code: 'KAEDCO',
    name: 'Kaduna DISCO (KAEDCO)',
    shortName: 'KEDC',
    billerId: '15943',
    paymentCode: '628051502112001',
    customerField: 'MeterNo',
    currencySymbol: 'NGN',
  },
  {
    code: 'PHEDC',
    name: 'Port Harcourt DISCO (PHEDC)',
    shortName: 'PHEDC',
    billerId: '16919',
    paymentCode: '222111000',
    customerField: 'METER NO',
    currencySymbol: 'NGN',
  },
  {
    code: 'YEDC',
    name: 'Yola DISCO (YEDC)',
    shortName: 'YEDC',
    billerId: '17592',
    paymentCode: null,
    customerField: 'Meter number',
    currencySymbol: 'NGN',
  },
  {
    code: 'JEDC',
    name: 'Jos DISCO (JED)',
    shortName: 'JEDC',
    billerId: null,
    paymentCode: null,
    customerField: 'Meter Number',
    currencySymbol: 'NGN',
  },
  {
    code: 'KEDCO',
    name: 'Kano DISCO (KEDCO)',
    shortName: 'KEDCO',
    billerId: null,
    paymentCode: null,
    customerField: 'Meter Number',
    currencySymbol: 'NGN',
  },
  {
    code: 'BEDC',
    name: 'Benin DISCO (BEDC)',
    shortName: 'BEDC',
    billerId: null,
    paymentCode: null,
    customerField: 'Meter Number',
    currencySymbol: 'NGN',
  },
];
@Injectable()
export class DiscoService {
  private readonly logger = new Logger(DiscoService.name);

  constructor(
    private readonly config: ConfigService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
  ) {}

  // ─── Access Token ────────────────────────────────────────────────────────────

  async getAccessToken(): Promise<string> {
    const cached = await this.cache.get<string>(CACHE_KEY_TOKEN);
    if (cached) return cached;

    const clientId = this.config.get<string>('INTERSWITCH_CLIENT_ID');
    const clientSecret = this.config.get<string>('INTERSWITCH_CLIENT_SECRET');
    const baseUrl = this.config.get<string>(
      'INTERSWITCH_BASE_URL',
      'https://qa.interswitchng.com',
    );

    if (!clientId || !clientSecret) {
      throw new Error(
        'INTERSWITCH_CLIENT_ID and INTERSWITCH_CLIENT_SECRET must be set in .env',
      );
    }

    const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString(
      'base64',
    );

    // Interswitch docs: grant_type as query param, null body
    const response = await axios.post(
      `${baseUrl}/passport/oauth/token?grant_type=client_credentials`,
      null,
      {
        headers: {
          Authorization: `Basic ${credentials}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        timeout: 15000,
      },
    );

    const token: string = response.data.access_token;
    const ttlMs = (response.data.expires_in - 60) * 1000;
    await this.cache.set(CACHE_KEY_TOKEN, token, ttlMs);

    this.logger.log(`Fetched new Interswitch access token`);
    return token;
  }

  // ─── DISCOs ──────────────────────────────────────────────────────────────────

  async getDiscos() {
    const cached = await this.cache.get<any>(CACHE_KEY_DISCOS);
    if (cached) {
      this.logger.debug('Returning cached DISCO list');
      return { discos: cached, source: 'cache' };
    }

    try {
      const discos = await this.fetchDiscosFromInterswitch();
      if (discos.length > 0) {
        await this.cache.set(CACHE_KEY_DISCOS, discos, DISCO_CACHE_TTL);
        return { discos, source: 'interswitch' };
      }
    } catch (err: any) {
      this.logger.warn(
        `Interswitch DISCO fetch failed (${err?.response?.status ?? err.message}), falling back to static list`,
      );
    }

    // Fallback: curated static list — always works for demo
    return { discos: STATIC_DISCOS, source: 'static-fallback' };
  }

  private async fetchDiscosFromInterswitch() {
    const token = await this.getAccessToken();
    const baseUrl = this.config.get<string>(
      'INTERSWITCH_BASE_URL',
      'https://qa.interswitchng.com',
    );
    const terminalId = this.config.get<string>(
      'INTERSWITCH_TERMINAL_ID',
      '3PBL0001',
    );

    this.logger.log('Fetching DISCO list from Interswitch...');

    // Retry once — sandbox can drop connections
    let lastError: any;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await axios.get(
          `${baseUrl}/quicktellerservice/api/v5/services`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              TerminalID: terminalId,
              'Content-Type': 'application/json',
            },
            timeout: 20000,
          },
        );

        const allCategories: any[] = response.data?.BillerList?.Category ?? [];
        const utilityCategory = allCategories.find(
          (c: any) => c.Id === UTILITY_BILLS_CATEGORY_ID,
        );

        if (!utilityCategory) {
          this.logger.warn(
            'Utility Bills category not found in Interswitch response',
          );
          return [];
        }

        // PHV = Prepaid Hardware Vending (electricity tokens)
        const electricityBillers: any[] = (
          utilityCategory.Billers ?? []
        ).filter(
          (b: any) =>
            b.Type === 'PHV' ||
            b.Name?.toLowerCase().includes('electric') ||
            b.Name?.toLowerCase().includes('disco') ||
            b.Name?.toLowerCase().includes('phcn') ||
            b.Name?.toLowerCase().includes('prepaid'),
        );

        this.logger.log(
          `Found ${electricityBillers.length} electricity billers`,
        );

        return electricityBillers.map((b: any) => ({
          code: SHORT_NAME_TO_CODE[b.ShortName] ?? b.ShortName,
          name: b.Name,
          shortName: b.ShortName,
          billerId: String(b.Id),
          paymentCode: b.ProductCode ?? null,
          networkId: b.NetworkId ?? null,
          customerField: b.CustomerField1 ?? 'Meter Number',
          currencySymbol: b.CurrencySymbol,
        }));
      } catch (err: any) {
        lastError = err;
        this.logger.warn(
          `Attempt ${attempt} failed: ${err.message}${attempt < 2 ? ' — retrying in 2s...' : ''}`,
        );
        if (attempt < 2) await new Promise((r) => setTimeout(r, 2000));
      }
    }

    throw lastError;
  }

  // ─── Customer Validation ─────────────────────────────────────────────────────

  async validateCustomer(paymentCode: string, customerId: string) {
    const token = await this.getAccessToken();
    const baseUrl = this.config.get<string>(
      'INTERSWITCH_BASE_URL',
      'https://qa.interswitchng.com',
    );
    const terminalId = this.config.get<string>(
      'INTERSWITCH_TERMINAL_ID',
      '3PBL0001',
    );

    const response = await axios.post(
      `${baseUrl}/quicktellerservice/api/v5/Transactions/validatecustomers`,
      {
        customers: [{ PaymentCode: paymentCode, CustomerId: customerId }],
        TerminalId: terminalId,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          TerminalID: terminalId,
          'Content-Type': 'application/json',
        },
        timeout: 15000,
      },
    );

    return response.data;
  }

  // ─── Helpers ─────────────────────────────────────────────────────────────────

  async getDiscoByCode(code: string) {
    const { discos } = await this.getDiscos();
    return (
      (discos as any[]).find((d) => d.code === code || d.shortName === code) ??
      null
    );
  }
}
