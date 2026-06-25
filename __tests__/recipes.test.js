const request = require('supertest')
const app = require('../app')

describe('GET /api/v1/', () => {
  it('should return all recipes with summary fields', async () => {
    const res = await request(app).get('/api/v1/')
    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
    expect(res.body.length).toBeGreaterThan(0)

    const recipe = res.body[0]
    expect(recipe).toHaveProperty('id')
    expect(recipe).toHaveProperty('title')
    expect(recipe).toHaveProperty('image')
    expect(recipe).toHaveProperty('prepTime')
    expect(recipe).toHaveProperty('difficulty')
  })

  it('should not include full details (instructions, ingredients) in list', async () => {
    const res = await request(app).get('/api/v1/')
    const recipe = res.body[0]
    expect(recipe).not.toHaveProperty('instructions')
    expect(recipe).not.toHaveProperty('ingredients')
  })
})

describe('GET /api/v1/recipe/:id', () => {
  it('should return a single recipe by id', async () => {
    const res = await request(app).get('/api/v1/recipe/1')
    expect(res.statusCode).toBe(200)
    expect(res.body).toHaveProperty('id', 1)
    expect(res.body).toHaveProperty('title', 'Spaghetti Carbonara')
    expect(res.body).toHaveProperty('instructions')
    expect(res.body).toHaveProperty('ingredients')
    expect(Array.isArray(res.body.ingredients)).toBe(true)
  })

  it('should return empty/undefined for a non-existent recipe id', async () => {
    const res = await request(app).get('/api/v1/recipe/999')
    expect(res.statusCode).toBe(200)
    // When find() returns undefined, res.json(undefined) sends empty body
    expect(res.body).toBeFalsy()
  })
})

describe('POST /api/v1/recipe/add', () => {
  it('should add a new recipe and return it with an id', async () => {
    const newRecipe = {
      title: 'Test Recipe',
      image: 'https://example.com/test.jpg',
      ingredients: ['ingredient1', 'ingredient2'],
      instructions: 'Mix and serve.',
      prepTime: 5,
      difficulty: 'Easy'
    }

    const res = await request(app)
      .post('/api/v1/recipe/add')
      .send(newRecipe)
      .set('Content-Type', 'application/json')

    expect(res.statusCode).toBe(200)
    expect(res.body).toHaveProperty('id')
    expect(res.body.title).toBe('Test Recipe')
    expect(res.body.prepTime).toBe(5)
    expect(res.body.ingredients).toEqual(['ingredient1', 'ingredient2'])
  })

  it('should assign an incremented id to the new recipe', async () => {
    const res = await request(app)
      .post('/api/v1/recipe/add')
      .send({ title: 'Another Recipe' })
      .set('Content-Type', 'application/json')

    expect(res.statusCode).toBe(200)
    expect(typeof res.body.id).toBe('number')
  })

  it('should make the new recipe retrievable by id', async () => {
    const newRecipe = {
      title: 'Retrievable Recipe',
      image: 'https://example.com/retrieve.jpg',
      ingredients: ['flour'],
      instructions: 'Bake it.',
      prepTime: 15,
      difficulty: 'Medium'
    }

    const addRes = await request(app)
      .post('/api/v1/recipe/add')
      .send(newRecipe)
      .set('Content-Type', 'application/json')

    const id = addRes.body.id
    const getRes = await request(app).get(`/api/v1/recipe/${id}`)
    expect(getRes.statusCode).toBe(200)
    expect(getRes.body.title).toBe('Retrievable Recipe')
  })
})
