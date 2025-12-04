const request = require('supertest');
const app = require('../server');

let authToken;

beforeAll(async () => {
  // Login to get token
  const res = await request(app)
    .post('/api/auth/login')
    .send({
      email: 'test@test.com',
      password: 'Test1234!'
    });
  
  authToken = res.body.token;
});

describe('Exchange Endpoints', () => {
  describe('GET /api/currencies', () => {
    it('should get current exchange rates', async () => {
      const res = await request(app)
        .get('/api/currencies');
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.data).toHaveProperty('rates');
      expect(Array.isArray(res.body.data.rates)).toBe(true);
    });
  });

  describe('POST /api/exchange/buy', () => {
    it('should buy foreign currency', async () => {
      const res = await request(app)
        .post('/api/exchange/buy')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          currency: 'EUR',
          amountPLN: 430
        });
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.data).toHaveProperty('transaction');
    });

    it('should not buy without sufficient funds', async () => {
      const res = await request(app)
        .post('/api/exchange/buy')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          currency: 'EUR',
          amountPLN: 999999
        });
      
      expect(res.statusCode).toEqual(400);
    });
  });

  describe('POST /api/exchange/sell', () => {
    it('should sell foreign currency', async () => {
      const res = await request(app)
        .post('/api/exchange/sell')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          currency: 'EUR',
          amount: 10
        });
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.data).toHaveProperty('transaction');
    });
  });
});