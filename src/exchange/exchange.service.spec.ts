import { ExchangeService } from './exchange.service';

describe('ExchangeService (unit)', () => {
  it('should throw when APP ID missing', async () => {
    const svc = new ExchangeService();
    // Temporarily unset env
    const orig = process.env.OXR_APP_ID;
    delete process.env.OXR_APP_ID;
    await expect(svc.getRates()).rejects.toThrow();
    process.env.OXR_APP_ID = orig;
  });

  it('should get rates (mocked)', async () => {
    const svc = new ExchangeService();
    // Mock fetchLatest
    (svc as any).fetchLatest = jest.fn().mockResolvedValue({
      disclaimer: 'test',
      license: 'test',
      timestamp: 1234567890,
      base: 'USD',
      rates: { USD: 1, EUR: 0.9 }
    });
    const result = await svc.getRates();
    expect(result).toHaveProperty('rates');
    expect(result.rates.EUR).toBe(0.9);
  });

  it('should convert currency (mocked)', async () => {
    const svc = new ExchangeService();
    (svc as any).fetchLatest = jest.fn().mockResolvedValue({
      timestamp: 1234567890,
      base: 'USD',
      rates: { USD: 1, EUR: 0.8 }
    });
    const result = await svc.convert('USD', 'EUR', 100);
    expect(result.converted).toBeCloseTo(80);
    expect(result.rate).toBeCloseTo(0.8);
    expect(result.from).toBe('USD');
    expect(result.to).toBe('EUR');
  });

  it('should throw for unsupported currency', async () => {
    const svc = new ExchangeService();
    (svc as any).fetchLatest = jest.fn().mockResolvedValue({
      timestamp: 1234567890,
      base: 'USD',
      rates: { USD: 1, EUR: 0.8 }
    });
    await expect(svc.convert('USD', 'ABC', 100)).rejects.toThrow('Unsupported currency code');
  });
});
