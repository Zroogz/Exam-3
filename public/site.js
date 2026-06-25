
const recipeList = document.querySelector(".recipe-list")
const modal = document.getElementById("recipeModal")
const closeButton = document.querySelector(".close-button")

const modalElements = {
	title: document.getElementById('modalTitle'),
	prepTime: document.getElementById('modalPrepTime'),
	difficulty: document.getElementById('modalDifficulty'),
	instructions: document.getElementById('modalInstructions'),
	image: document.getElementById('modalImage')
}

const getRecipes = async () => {
	const response = await fetch('/api/v1/')
	if (!response.ok) {
		throw new Error(`Failed to fetch recipes: ${response.status} ${response.statusText}`)
	}
	return await response.json()
}

const getRecipe = async id => {
	const response = await fetch(`/api/v1/recipe/${id}`)
	if (!response.ok) {
		throw new Error(`Failed to fetch recipe ${id}: ${response.status} ${response.statusText}`)
	}
	return await response.json()
}

const showRecipeList = recipes => {
	recipes?.forEach(({id, title, image, prepTime, difficulty}) => {
		const recipeItem = document.createElement("div")
		recipeItem.className = "recipe-item"
		recipeItem.innerHTML = `
			<img src="${image}" alt="${title}">
			<h2>${title}</h2>
			<p><strong>Prep Time:</strong> ${prepTime} mins | <strong>Difficulty:</strong> ${difficulty}</p>
		`
		recipeItem.onclick = () => showRecipeDetails(id)
		recipeList.appendChild(recipeItem)
	})
}

const showRecipeDetails = async id => {
	try {
		const recipe = await getRecipe(id)

		if (!recipe) {
			console.error(`Recipe with id ${id} not found`)
			return
		}

		const {title, image, instructions, ingredients, prepTime, difficulty} = recipe

		modalElements.title.textContent = title
		modalElements.prepTime.textContent = `${prepTime} mins`
		modalElements.difficulty.textContent = difficulty
		modalElements.instructions.textContent = instructions
		modalElements.image.src = image

		const ingredientsList = document.getElementById("modalIngredients")
		ingredientsList.innerHTML = ''
		if (Array.isArray(ingredients)) {
			ingredients.forEach(ingredient => {
				const li = document.createElement('li')
				li.textContent = ingredient
				ingredientsList.appendChild(li)
			})
		}

		modal.style.display = 'flex'
	} catch (err) {
		console.error('Error loading recipe details:', err)
	}
}

closeButton.onclick = () => modal.style.display = 'none'

window.onclick = event => {
	if (event.target === modal) modal.style.display = 'none'
}


;(async () => {
	try {
		const recipes = await getRecipes()
		showRecipeList(recipes)
	} catch (err) {
		console.error('Error loading recipes:', err)
		recipeList.innerHTML = '<p>Failed to load recipes. Please try again later.</p>'
	}
})()