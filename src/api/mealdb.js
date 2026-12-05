const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// ---------- Adresele (URL-urile) ----------

export const searchUrl = (term) => `${BASE_URL}/search.php?s=${encodeURIComponent(term)}`;
export const recipeUrl = (id) => `${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`;
export const categoriesUrl = `${BASE_URL}/list.php?c=list`;
export const areasUrl = `${BASE_URL}/list.php?a=list`;
export const byCategoryUrl = (category) => `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`;
export const byAreaUrl = (area) => `${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`;

// ---------- Transformarea datelor ----------

// Un rezultat din căutare / browse: doar id, nume și poză
function toRecipeSummary(meal) {
  return {
    id: meal.idMeal,
    name: meal.strMeal || 'Untitled recipe',
    image: meal.strMealThumb || '',
  };
}

// Lista de rezultate. Dacă API-ul trimite { meals: null } (nimic găsit), întoarce o listă goală.
export function toRecipeSummaries(data) {
  if (!data || !Array.isArray(data.meals)) return [];
  return data.meals.filter((meal) => meal && meal.idMeal).map(toRecipeSummary);
}

// Transformă strIngredient1..20 și strMeasure1..20 într-o listă curată
export function getIngredients(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (name && name.trim()) {
      ingredients.push({ name: name.trim(), measure: measure ? measure.trim() : '' });
    }
  }

  return ingredients;
}

// O rețetă completă, pentru pagina Recipe. Dacă nu există, întoarce null.
export function toRecipe(data) {
  const meal = data && Array.isArray(data.meals) ? data.meals[0] : null;
  if (!meal) return null;

  return {
    id: meal.idMeal,
    name: meal.strMeal || 'Untitled recipe',
    category: meal.strCategory || '',
    area: meal.strArea || '',
    image: meal.strMealThumb || '',
    instructions: meal.strInstructions || '',
    ingredients: getIngredients(meal),
  };
}

// Lista de categorii sau zone, ex: ["Beef", "Chicken", ...]
export function toNameList(data, field) {
  if (!data || !Array.isArray(data.meals)) return [];
  return data.meals.map((item) => item[field]).filter(Boolean);
}