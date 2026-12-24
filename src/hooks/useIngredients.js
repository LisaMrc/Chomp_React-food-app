// Fetch all ingredients from API

import { useEffect, useState } from "react";

const API_URL = "https://www.themealdb.com/api/json/v1/1/list.php?i=list";

export function useIngredients() {
  const [ingredients, setIngredients] = useState([]);
  const [loadingIngredients, setLoadingIngredients] = useState(true);
  const [errorIngredients, setErrorIngredients] = useState(null);

  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        setLoadingIngredients(true);
        const response = await fetch(`${API_URL}`);
        if (!response.ok) {
          throw new Error("Failed to fetch ingredients");
        }
        const data = await response.json();

        const onlyIngredients = data.meals.map((meal) => meal.strIngredient);

        setIngredients(onlyIngredients || []);
      } catch (error) {
        setErrorIngredients(error.message);
      } finally {
        setLoadingIngredients(false);
      }
    };

    fetchIngredients();
  }, []);

  return {
    ingredients,
    loadingIngredients,
    errorIngredients
  };
}
