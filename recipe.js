const searchBtn = document.querySelector('.js-search-btn')
const searchInput = document.querySelector('.js-search-input')
const recipesGrid = document.querySelector('.js-recipes-grid')
const resultSection = document.querySelector('.js-results-section')
const resultCount = document.querySelector('.js-results-count')
const ingredientHTML=document.querySelector('.js-modal-ingredients')
const modal=document.querySelector('.js-modal-overlay')
const instruction=document.querySelector('.js-modal-instructions')
const image=document.querySelector('.js-modal-image')
const category=document.querySelector('.js-modal-category')
const area=document.querySelector('.js-modal-area')
const youtubeLink=document.querySelector('.js-modal-youtube')
const source=document.querySelector('.js-modal-source ')
const deletebtn=document.querySelector('.js-modal-close')
const empty=document.querySelector('.js-empty')
const loadingspin=document.querySelector('.js-loading')
const errorAlert=document.querySelector('.js-error')

searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim()
  if(!query)return
  loadingspin.classList.remove('hidden')
  searchrecipe(query)
})

// Search → https://www.themealdb.com/api/json/v1/1/search.php?s=${query} → returns data.meals
// Details → https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id} → returns data.meals[0]


async function searchrecipe(query) {
  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    if (!response.ok) {
      throw new Error(`cant fetch`)
    }

    const data = await response.json()
console.log(data.meals)
   loadingspin.classList.add('hidden')
   errorAlert.classList.add('hidden')
    renderMeal(data)
  }
  catch (error) {
    if(error instanceof TypeError){
      errorAlert.textContent=`No internet connection`
    }else{
   errorAlert.textContent=error.message
    }
     errorAlert.classList.remove('hidden')
      loadingspin.classList.add('hidden')
      empty.classList.add('hidden')
      resultSection.classList.add('hidden')
console.log(error)
  }
}


function renderMeal(data) {
   if(data.meals===null){
      empty.classList.remove('hidden')
      resultSection.classList.add('hidden')
      return
    }
     else{
      empty.classList.add('hidden')
     }
     console.log(`helo`)
  let recipesCard = ''
  data.meals.forEach(meal => {
    recipesCard += `
    <div class="recipe-card" data-id="${meal.idMeal}">
      <div class="recipe-card-image-wrap">
        <img class="recipe-card-image" src="${meal.strMealThumb}" alt="${meal.strMeal}" />
        <div class="recipe-card-overlay"></div>
      </div>
      <div class="recipe-card-body">
        <div class="recipe-card-badges">
          <span class="recipe-badge badge-category">${meal.strCategory}</span>
          <span class="recipe-badge badge-area">${meal.strArea}</span>
        </div>
        <h3 class="recipe-card-title">${meal.strMeal}</h3>
        <div class="recipe-card-footer">
          <span class="recipe-card-cta">View Recipe</span>
          <span class="recipe-card-arrow">→</span>
        </div>
      </div>
    </div>
  `
  })
  resultSection.classList.remove('hidden')
  resultCount.innerHTML = data.meals.length
  recipesGrid.innerHTML = recipesCard

  recipesGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.recipe-card')
    const id = card.dataset.id
  fetchRecipeDetails(id)
  })
}


async function fetchRecipeDetails(id){
  try{
const response= await fetch(` https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
if(!response.ok){
  throw new Error(``)
}

const data=await response.json()
console.log(data.meals[0])
const meal=data.meals[0]

let ingredients=[]
for(let i=1;i<=20;i++){
  if(meal[`strIngredient${i}`]){
const ingredient=meal[`strIngredient${i}`]
const measure=meal[`strMeasure${i}`]
ingredients.push(`${measure}  ${ingredient}`)
  }
}

let recipes=''
ingredients.forEach((meal)=>{
 recipes+= `
  <li class="ingredient-item">
    <span class="ingredient-dot"></span>
    ${meal}
  </li>
  `
})
modal.classList.remove('hidden')
ingredientHTML.innerHTML=recipes
instruction.textContent=meal.strInstructions
image.src=meal.strMealThumb
category.textContent=meal.strCategory
area.textContent=meal.strArea

if(meal.strYoutube){
  youtubeLink.href=meal.strYoutube
   youtubeLink.classList.remove('hidden')
}else{
  youtubeLink.classList.add('hidden')
}

if(meal.strSource){
  source.href=meal.strSource
   source.classList.remove('hidden')
}else{
  source.classList.add('hidden')
}

modal.addEventListener('click',(e)=>{
 if(e.target===modal){
 modal.classList.add('hidden')
 }
})

deletebtn.addEventListener('click',()=>{
   modal.classList.add('hidden')
})

  }
  catch(error){

  }
}