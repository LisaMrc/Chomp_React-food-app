import { useState, useEffect } from "react";
import { fetchRandomMeals } from "../api/mealDb";

export function useRandomMeals(count = 10) {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const result = await fetchRandomMeals(count);
        if (active) setMeals(result);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [count]);

  return { meals, loading, error };
}