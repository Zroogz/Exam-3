function createElement(tag, { className, innerHTML, onclick } = {}) {
	const el = document.createElement(tag)
	if (className) el.className = className
	if (innerHTML) el.innerHTML = innerHTML
	if (onclick) el.onclick = onclick
	return el
}

function showModal(modal) {
	modal.style.display = 'flex'
}

function hideModal(modal) {
	modal.style.display = 'none'
}
