// Fetch all meals from the selected selected areas

import { useEffect, useState } from "react";

const API_URL = "https://www.themealdb.com/api/json/v1/1/filter.php?a=";

export function useMealsByAreas(selectedAreas) {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (selectedAreas.length === 0) {
      setMeals([]);
      return;
    }

    const fetchMealsByAreas = async () => {
      try {
        setLoading(true);
        setError(null);

        const urls = selectedAreas.map(function (area) {
          return `${API_URL}${area}`;
        });

        const responses = await Promise.all(urls.map((url) => fetch(url)));

        if (responses.some((response) => !response.ok)) {
          throw new Error("Failed to fetch meals");
        }

        const datas = await Promise.all(responses.map((res) => res.json()));

        const mealsArray = datas.flatMap((area) => area.meals || []);

        setMeals(mealsArray || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMealsByAreas();
  }, [selectedAreas]);

  return { meals, loading, error };
}
