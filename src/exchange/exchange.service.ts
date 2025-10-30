import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';
import NodeCache from 'node-cache';

const ttlSeconds = Number(process.env.CACHE_TTL_SECONDS || 600);
const cache = new NodeCache({ stdTTL: ttlSeconds, checkperiod: Math.max(60, Math.floor(ttlSeconds/2)) });

export interface RatesResponse {
  disclaimer?: string;
  license?: string;
  timestamp: number;
  base: string;
  rates: { [k: string]: number };
}

@Injectable()
export class ExchangeService {
  private oxrAppId = process.env.OXR_APP_ID;
  private latestUrl = 'https://openexchangerates.org/api/latest.json';

  private async fetchLatest(): Promise<RatesResponse> {
    const cacheKey = 'latest_json';
    const cached = cache.get<RatesResponse>(cacheKey);
    if (cached) return cached;

    if (!this.oxrAppId) {
      throw new HttpException({
        message: 'missing_app_id',
        statusCode: 401,
        details: 'Client did not provide an App ID'
      }, 401);
    }

    try {
      const res = await axios.get(this.latestUrl, {
        params: { app_id: this.oxrAppId }
      });
      const data = res.data as RatesResponse;
      cache.set(cacheKey, data);
      return data;
    } catch (err: any) {
      const status = err?.response?.status || HttpStatus.BAD_GATEWAY;
      const errorMsg = err?.response?.data?.error || 'Failed to fetch rates from Open Exchange Rates';
      const details = err?.response?.data?.description || err?.message || 'Unknown error';

      throw new HttpException({
        message: errorMsg,
        statusCode: status,
        details: details
      }, status);
    }
  }

  async getRates() {
    const data = await this.fetchLatest();
    return data;
  }

  /**
   * Convert amount from one currency to another using latest rates.
   * The free plan doesn't provide /convert; we implement conversion client-side:
   * amount_in_target = amount * (rate_target / rate_source)
   */
  async convert(from: string, to: string, amount: number) {
    const data = await this.fetchLatest();
    const rates = data.rates;
    const base = data.base || 'USD';

    // normalize: rates are relative to base. If base is not the desired currency, use formula.
    if (from === to) return { amount, rate: 1, from, to };

    const rateFrom = (from === base) ? 1 : rates[from];
    const rateTo = (to === base) ? 1 : rates[to];

    if (rateFrom === undefined || rateTo === undefined) {
      throw new HttpException('Unsupported currency code', HttpStatus.BAD_REQUEST);
    }

    // convert amount -> base -> target
    const amountInBase = (from === base) ? amount : (amount / rateFrom);
    const converted = (to === base) ? amountInBase : (amountInBase * rateTo);

    const effectiveRate = (rateTo) / (rateFrom);

    return {
      from,
      to,
      amount,
      converted: Number(converted.toFixed(6)),
      rate: Number(effectiveRate.toFixed(10)),
      timestamp: data.timestamp
    };
  }
}
