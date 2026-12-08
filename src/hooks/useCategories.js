// Fetch all categories from API

import { useEffect, useState } from "react";

const API_URL = "https://www.themealdb.com/api/json/v1/1/categories.php";

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [errorCategories, setErrorCategories] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);

        const response = await fetch(`${API_URL}/list.php?c=list`);

        if (!response.ok) {
          throw new Error("Impossible de récupérer les catégories");
        }

        const data = await response.json();

        setCategories(data.meals || []);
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

export default useCategories;
