const express = require('express')
const router = express.Router()

// FIXED PATH — this is the correct location
const recipes = require('../../../data/recipes.json')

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
    const newRecipe = req.body
    newRecipe.id = recipes.length + 1
    recipes.push(newRecipe)
    const addedRecipe = newRecipe
    res.json(addedRecipe)
})

router.get('/recipe/:id', (req, res) => {
    const recipeResult = recipes.find(r => r.id == req.params.id)
    res.json(recipeResult)
})

module.exports = router