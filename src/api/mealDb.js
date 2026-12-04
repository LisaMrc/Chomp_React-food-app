const RANDOM_MEAL_URL = "https://www.themealdb.com/api/json/v1/1/random.php";

// Fetch random meal
export async function fetchRandomMeal() {
  const response = await fetch(RANDOM_MEAL_URL);

  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }

  return response.json();
}

// Fetch `count` random meals, without duplicates
export async function fetchRandomMeals(count = 10) {
  const meals = new Map(); // key = idMeal
  let attempts = 0;
  const maxAttempts = count * 3;

  while (meals.size < count && attempts < maxAttempts) {
    const missing = count - meals.size;

    const results = await Promise.all(
      Array.from({ length: missing }, () => fetchRandomMeal())
    );

    results.forEach((json) => {
      const meal = json.meals?.[0];
      if (meal) meals.set(meal.idMeal, meal);
    });

    attempts += missing;
  }

  return [...meals.values()];
}

const SEARCH_MEALS_URL = "https://www.themealdb.com/api/json/v1/1/search.php";

export async function searchMeals(query, signal) {
  const response = await fetch(
    `${SEARCH_MEALS_URL}?s=${encodeURIComponent(query)}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }

  const json = await response.json();
  return json.meals ?? [];
}
