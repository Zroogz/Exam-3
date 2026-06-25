const request = require('supertest')
const app = require('../app')

describe('Express App Setup', () => {
  it('should serve static files from public directory', async () => {
    const res = await request(app).get('/site.js')
    expect(res.statusCode).toBe(200)
    expect(res.headers['content-type']).toMatch(/javascript/)
  })

  it('should parse JSON request bodies', async () => {
    const res = await request(app)
      .post('/api/v1/recipe/add')
      .send({ title: 'JSON Test' })
      .set('Content-Type', 'application/json')

    expect(res.statusCode).toBe(200)
    expect(res.body.title).toBe('JSON Test')
  })

  it('should mount recipe routes at /api/v1', async () => {
    const res = await request(app).get('/api/v1/')
    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
  })

  it('should return 404 for unknown routes', async () => {
    const res = await request(app).get('/nonexistent')
    expect(res.statusCode).toBe(404)
  })
})
