const API_BASE = '/api/v1'

async function fetchJSON(path) {
	const response = await fetch(`${API_BASE}${path}`)
	if (!response.ok) {
		throw new Error(`API error: ${response.status} ${response.statusText}`)
	}
	return response.json()
}

function getRecipes() {
	return fetchJSON('/')
}

function getRecipe(id) {
	return fetchJSON(`/recipe/${id}`)
}
