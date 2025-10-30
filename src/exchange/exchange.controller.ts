import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ExchangeService } from './exchange.service';

@Controller()
export class ExchangeController {
  constructor(private readonly exchangeService: ExchangeService) {}

  @Get('health')
  health() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }

  @Get('rates')
  async getRates() {
    return await this.exchangeService.getRates();
  }

  @Get('convert')
  async convert(
    @Query('from') from: string,
    @Query('to') to: string,
    @Query('amount') amountStr: string
  ) {
    if (!from || !to || !amountStr) {
      throw new BadRequestException('Missing required query params: from, to, amount');
    }
    const amount = Number(amountStr);
    if (Number.isNaN(amount)) {
      throw new BadRequestException('amount must be a Number');
    }

    const result = await this.exchangeService.convert(from.toUpperCase(), to.toUpperCase(), amount);
    return result;
  }
}
