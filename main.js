// === Etape 1 - Manipuler le DOM ===

// //Je crée une balise d'affichage de l'etat de mon compteur
// const resultElement = document.createElement("p")
// resultElement.classList.add("result")
// resultElement.innerHTML = `Compteur : <span id="count">0</span>`

// //Je crée mes bouttons d'incrément / décrement
// const incrementButton = document.createElement("button")
// incrementButton.classList.add("btn")
// incrementButton.id = "increment"
// incrementButton.textContent = "+"

// const decrementButton = document.createElement("button")
// decrementButton.classList.add("btn")
// decrementButton.id = "decrement"
// decrementButton.textContent = "-"

// //Je déploie des écouteurs d'evenements sur mes bouttons au click
// incrementButton.addEventListener("click", () => {
//   const countElement = document.getElementById("count")
//   const newCount = Number(countElement.textContent) + 1
//   countElement.textContent = `${newCount}`
// })

// decrementButton.addEventListener("click", () => {
//   const countElement = document.getElementById("count")
//   const newCount = Number(countElement.textContent) - 1
//   countElement.textContent = `${newCount}`
// })

// // J'affiche mes balises dans la div id app de mon html
// document
//   .getElementById("app")
//   .append(resultElement, decrementButton, incrementButton)

//ETAPE 2 : Prog declarative :

/**
 * Créer et configurer un élément pour le retourner
 *
 * @param {string} tag
 * @param {object} attributes
 * @returns {HTMLElement} // L'element configuré
 */
function configureElement(tag, attributes = {}) {
  //Je crée l'element
  const element = document.createElement(tag)

  //J'ajoute tous les attributs
  Object.assign(element, attributes)

  //Je renvoie mon element
  return element
}

// je crée un état de départ pour mon compteur
const state = {
  count: 0,
}

// Je prépare une fonction de renvoi d'affichage : un render
function render() {
  //Je crée tous les éléments dont j'ai besoin pour mon affichage
  const resultElement = configureElement("p", {
    className: "result",
    innerHTML: `Compteur : <span id="count">${state.count}</span>`,
  })

  const incrementButton = configureElement("button", {
    className: "btn",
    id: "increment",
    textContent: "+",
  })

  const decrementButton = configureElement("button", {
    className: "btn",
    id: "decrement",
    textContent: "-",
  })

  // Je prépare mes interactions
  incrementButton.addEventListener("click", () => {
    console.log("increment")
    state.count = state.count + 10
    updateRender()
  })

  decrementButton.addEventListener("click", () => {
    console.log("decrement")
    state.count = state.count - 10
    updateRender()
  })

  //Je prépare une fonction de mise à jour de mon render
  function updateRender() {
    document.getElementById("app").textContent = ""
    render()
  }

  // Je déploie l'affichage dans ma div app
  document
    .getElementById("app")
    .append(resultElement, decrementButton, incrementButton)
}

render()
