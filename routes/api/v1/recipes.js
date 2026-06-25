const express = require('express')
const router = express.Router()

// FIXED PATH — this is the correct location
const recipes = require('../../../data/recipes.json')

router.get('/', (req, res, next) => {
    try {
        const recipesResult = recipes.map(r => ({
            id: r.id,
            title: r.title,
            image: r.image,
            prepTime: r.prepTime,
            difficulty: r.difficulty
        }))
        res.json(recipesResult)
    } catch (err) {
        next(err)
    }
})

router.post('/recipe/add', (req, res, next) => {
    try {
        const newRecipe = req.body

        if (!newRecipe || !newRecipe.title || !newRecipe.instructions) {
            return res.status(400).json({
                error: 'Missing required fields: title and instructions are required'
            })
        }

        newRecipe.id = recipes.length + 1
        recipes.push(newRecipe)
        res.status(201).json(newRecipe)
    } catch (err) {
        next(err)
    }
})

router.get('/recipe/:id', (req, res, next) => {
    try {
        const recipeResult = recipes.find(r => r.id == req.params.id)

        if (!recipeResult) {
            return res.status(404).json({ error: `Recipe with id ${req.params.id} not found` })
        }

        res.json(recipeResult)
    } catch (err) {
        next(err)
    }
})

module.exports = router