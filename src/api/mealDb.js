const RANDOM_MEAL_URL = 'https://www.themealdb.com/api/json/v1/1/random.php';

export async function fetchRandomMeal() {
  const response = await fetch(RANDOM_MEAL_URL);

  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }

  return response.json();
}