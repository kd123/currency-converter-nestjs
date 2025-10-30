import axios from 'axios';

const BASE = process.env.TEST_BASE_URL || 'http://localhost:3000';

describe('Container integration tests', () => {
  jest.setTimeout(20000);

  it('GET /rates should return rates object', async () => {
    const res = await axios.get(`${BASE}/rates`);
    expect(res.status).toBe(200);
    expect(res.data).toHaveProperty('rates');
    expect(typeof res.data.rates).toBe('object');
  });

  it('GET /convert should convert currency when params present', async () => {
    const res = await axios.get(`${BASE}/convert`, {
      params: { from: 'USD', to: 'EUR', amount: 100 },
    });

    expect(res.status).toBe(200);
    expect(res.data).toHaveProperty('converted');
    expect(res.data).toHaveProperty('rate');
    expect(res.data.from).toBe('USD');
    expect(res.data.to).toBe('EUR');
  });
});
