const request = require('supertest');
const app = require('../server');

let authToken;

beforeAll(async () => {
  const res = await request(app)
    .post('/api/auth/login')
    .send({
      email: 'test@test.com',
      password: 'Test1234!'
    });
  
  authToken = res.body.token;
});

describe('Wallet Endpoints', () => {
  describe('GET /api/wallet', () => {
    it('should get user wallet', async () => {
      const res = await request(app)
        .get('/api/wallet')
        .set('Authorization', `Bearer ${authToken}`);
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.data).toHaveProperty('balancePLN');
      expect(res.body.data).toHaveProperty('balanceEUR');
    });

    it('should not get wallet without auth', async () => {
      const res = await request(app)
        .get('/api/wallet');
      
      expect(res.statusCode).toEqual(401);
    });
  });

  describe('POST /api/wallet/deposit', () => {
    it('should deposit funds', async () => {
      const res = await request(app)
        .post('/api/wallet/deposit')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          amount: 500,
          title: 'Test deposit'
        });
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.data).toHaveProperty('newBalance');
    });

    it('should not deposit negative amount', async () => {
      const res = await request(app)
        .post('/api/wallet/deposit')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          amount: -100
        });
      
      expect(res.statusCode).toEqual(400);
    });

    it('should not deposit over limit', async () => {
      const res = await request(app)
        .post('/api/wallet/deposit')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          amount: 99999
        });
      
      expect(res.statusCode).toEqual(400);
    });
  });
});