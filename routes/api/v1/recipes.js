const express = require('express')
const router = express.Router()
const recipeStore = require('../../../utils/recipeStore')

router.get('/', (req, res) => {
    res.json(recipeStore.getAll())
})

router.post('/recipe/add', (req, res) => {
    res.json(recipeStore.add(req.body))
})

router.get('/recipe/:id', (req, res) => {
    res.json(recipeStore.findById(req.params.id))
})

module.exports = router