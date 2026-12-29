const request = require('supertest');
const app = require('../src/app');

describe('GET /api/health', () => {
  test('returns 200 and status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(500); // Intentionally broken for Lab 10 Task 6
    expect(res.body.status).toBe('ok');
  });
});
