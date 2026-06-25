const recipes = require('../data/recipes.json')

const SUMMARY_FIELDS = ['id', 'title', 'image', 'prepTime', 'difficulty']

function summarize(recipe) {
	const summary = {}
	for (const field of SUMMARY_FIELDS) {
		summary[field] = recipe[field]
	}
	return summary
}

function getAll() {
	return recipes.map(summarize)
}

function findById(id) {
	return recipes.find(r => r.id == id)
}

function add(recipe) {
	recipe.id = recipes.length + 1
	recipes.push(recipe)
	return recipe
}

module.exports = { getAll, findById, add }
