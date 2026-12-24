// Fetch all meals from the selected selectedIngredients

import { useEffect, useState } from "react";

const API_URL = "https://www.themealdb.com/api/json/v1/1/filter.php?i=";

export function useMealsByIngredients(selectedIngredients) {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (selectedIngredients.length === 0) {
      setMeals([]);
      return;
    }

    const fetchMealsByIngredients = async () => {
      try {
        setLoading(true);
        setError(null);

        const urls = selectedIngredients.map(function (ingredient) {
          return `${API_URL}${ingredient}`;
        });

        const responses = await Promise.all(urls.map((url) => fetch(url)));

        if (responses.some((response) => !response.ok)) {
          throw new Error("Failed to fetch meals");
        }

        const datas = await Promise.all(responses.map((res) => res.json()));

        const mealsArray = datas.flatMap((ingredient) => ingredient.meals || []);

        setMeals(mealsArray || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMealsByIngredients();
  }, [selectedIngredients]);

  return { meals, loading, error };
}
