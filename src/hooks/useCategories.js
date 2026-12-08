// Fetch all categories from API

import { useEffect, useState } from "react";

const API_URL = "https://www.themealdb.com/api/json/v1/1/list.php?c=list";

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [errorCategories, setErrorCategories] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const response = await fetch(`${API_URL}`);
        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }
        const data = await response.json();

        const onlyCategories = data.meals.map((meal) => meal.strCategory);

        setCategories(onlyCategories || []);
      } catch (error) {
        setErrorCategories(error.message);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  return {
    categories,
    loadingCategories,
    errorCategories
  };
}
