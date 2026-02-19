const request = require('supertest');
const app = require('../index');

describe('InventoryService API', () => {

  it('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toBe('ok');
  });

  it('GET /inventory returns array', async () => {
    const res = await request(app).get('/inventory');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /inventory adds new item', async () => {
    const newItem = { id: 3, item: 'Tablet', quantity: 15 };
    const res = await request(app).post('/inventory').send(newItem);
    expect(res.statusCode).toEqual(201);
    expect(res.body.status).toBe('added');
    expect(res.body.item).toBe('Tablet');
  });

});

