// Fetch all meals from the selected selectedCategories

import { useEffect, useState } from "react";

const API_URL = "https://www.themealdb.com/api/json/v1/1/filter.php?c=";

export function useMealsByCategories(selectedCategories) {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (selectedCategories.length === 0) {
      setMeals([]);
      return;
    }

    const fetchMealsByCategories = async () => {
      try {
        setLoading(true);
        setError(null);

        const urls = selectedCategories.map(function (category) {
          return `${API_URL}${category}`;
        });

        const responses = await Promise.all(urls.map((url) => fetch(url)));

        if (responses.some((response) => !response.ok)) {
          throw new Error("Failed to fetch meals");
        }

        const datas = await Promise.all(responses.map((res) => res.json()));

        const mealsArray = datas.flatMap((category) => category.meals || []);

        setMeals(mealsArray || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMealsByCategories();
  }, [selectedCategories]);

  return { meals, loading, error };
}
