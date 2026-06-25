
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

const showRecipeList = recipes => {
	recipes?.forEach(({id, title, image, prepTime, difficulty}) => {
		const recipeItem = createElement("div", {
			className: "recipe-item",
			innerHTML: `
				<img src="${image}" alt="${title}">
				<h2>${title}</h2>
				<p><strong>Prep Time:</strong> ${prepTime} mins | <strong>Difficulty:</strong> ${difficulty}</p>
			`,
			onclick: () => showRecipeDetails(id)
		})
		recipeList.appendChild(recipeItem)
	})
}

const showRecipeDetails = async id => {
	const {title, image, instructions, ingredients, prepTime, difficulty} = await getRecipe(id)

	modalElements.title.textContent = title
	modalElements.prepTime.textContent = `${prepTime} mins`
	modalElements.difficulty.textContent = difficulty
	modalElements.instructions.textContent = instructions
	modalElements.image.src = image

	const ingredientsList = document.getElementById("modalIngredients")
	ingredientsList.innerHTML = ''
	ingredients.forEach(ingredient => {
		const li = createElement('li')
		li.textContent = ingredient
		ingredientsList.appendChild(li)
	})

	showModal(modal)
}

closeButton.onclick = () => hideModal(modal)

window.onclick = event => {
	if (event.target === modal) hideModal(modal)
}

;(async () => {
	const recipes = await getRecipes()
	showRecipeList(recipes)
})()