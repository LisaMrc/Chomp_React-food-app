// Fetch all meals from one category

import { useEffect, useState } from "react";

const API_URL = "https://www.themealdb.com/api/json/v1/1/filter.php?c=";

export function useMealsByCategory(category) {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!category) {
      setMeals([]);
      return;
    }

    const fetchMealsByCategory = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`${API_URL}${category}`);

        if (!response.ok) {
          throw new Error("Failed to fetch meals");
        }

        const data = await response.json();
        setMeals(data.meals || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMealsByCategory();
  }, [category]);

  return { meals, loading, error };
}
