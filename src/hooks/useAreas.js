// Fetch all areas from API

import { useEffect, useState } from "react";

const API_URL = "https://www.themealdb.com/api/json/v1/1/list.php?a=list";

export function useAreas() {
  const [areas, setAreas] = useState([]);
  const [loadingAreas, setLoadingAreas] = useState(true);
  const [errorAreas, setErrorAreas] = useState(null);

  useEffect(() => {
    const fetchAreas = async () => {
      try {
        setLoadingAreas(true);
        const response = await fetch(`${API_URL}`);
        if (!response.ok) {
          throw new Error("Failed to fetch areas");
        }
        const data = await response.json();

        const onlyAreas = data.meals.map((meal) => meal.strCountry);

        setAreas(onlyAreas || []);
      } catch (error) {
        setErrorAreas(error.message);
      } finally {
        setLoadingAreas(false);
      }
    };

    fetchAreas();
  }, []);

  return {
    areas,
    loadingAreas,
    errorAreas
  };
}
