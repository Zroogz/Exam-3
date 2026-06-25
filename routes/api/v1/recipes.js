const express = require('express')
const router = express.Router()

// FIXED PATH — this is the correct location
const recipes = require('../../../data/recipes.json')

const ALLOWED_DIFFICULTIES = ['Easy', 'Medium', 'Hard']

function sanitizeString(str) {
    if (typeof str !== 'string') return ''
    return str.replace(/[<>&"']/g, char => ({
        '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#x27;'
    })[char])
}

function validateRecipe(body) {
    const errors = []
    if (!body.title || typeof body.title !== 'string' || body.title.trim().length === 0) {
        errors.push('title is required and must be a non-empty string')
    }
    if (body.title && body.title.length > 200) {
        errors.push('title must be 200 characters or fewer')
    }
    if (!body.image || typeof body.image !== 'string' || !/^https?:\/\/.+/.test(body.image)) {
        errors.push('image must be a valid URL')
    }
    if (!body.description || typeof body.description !== 'string') {
        errors.push('description is required and must be a string')
    }
    if (!Array.isArray(body.ingredients) || body.ingredients.length === 0) {
        errors.push('ingredients must be a non-empty array')
    }
    if (body.ingredients && !body.ingredients.every(i => typeof i === 'string')) {
        errors.push('each ingredient must be a string')
    }
    if (!body.instructions || typeof body.instructions !== 'string') {
        errors.push('instructions is required and must be a string')
    }
    if (typeof body.prepTime !== 'number' || body.prepTime < 0) {
        errors.push('prepTime must be a non-negative number')
    }
    if (!ALLOWED_DIFFICULTIES.includes(body.difficulty)) {
        errors.push('difficulty must be one of: Easy, Medium, Hard')
    }
    return errors
}

router.get('/', (req, res) => {
    const recipesResult = recipes.map(r => ({
        id: r.id,
        title: r.title,
        image: r.image,
        prepTime: r.prepTime,
        difficulty: r.difficulty
    }))
    res.json(recipesResult)
})

router.post('/recipe/add', (req, res) => {
    const errors = validateRecipe(req.body)
    if (errors.length > 0) {
        return res.status(400).json({ errors })
    }

    const newRecipe = {
        id: recipes.length + 1,
        title: sanitizeString(req.body.title.trim()),
        image: req.body.image.trim(),
        description: sanitizeString(req.body.description.trim()),
        ingredients: req.body.ingredients.map(i => sanitizeString(i.trim())),
        instructions: sanitizeString(req.body.instructions.trim()),
        prepTime: req.body.prepTime,
        difficulty: req.body.difficulty
    }
    recipes.push(newRecipe)
    res.status(201).json(newRecipe)
})

router.get('/recipe/:id', (req, res) => {
    const id = parseInt(req.params.id, 10)
    if (isNaN(id)) {
        return res.status(400).json({ error: 'id must be a number' })
    }
    const recipeResult = recipes.find(r => r.id === id)
    if (!recipeResult) {
        return res.status(404).json({ error: 'Recipe not found' })
    }
    res.json(recipeResult)
})

module.exports = router