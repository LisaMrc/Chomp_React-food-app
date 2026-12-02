import { useState, useEffect } from "react";
import { fetchRandomMeal } from "../api/mealDb";
import MealCard from "./MealCard";

export default function MealCardTest() {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadMeal() {
      try {
        setLoading(true);
        setError(null);
        const json = await fetchRandomMeal();
        if (active) {
          setMeal(json.meals?.[0] ?? null);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadMeal();

    return () => {
      active = false;
    };
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error}</p>;
  if (!meal) return <p>Aucune recette trouvée.</p>;

  return (
    <MealCard
      idMeal={meal.idMeal}
      strMeal={meal.strMeal}
      strMealThumb={meal.strMealThumb}
      strArea={meal.strArea}
      isFavorite={isFavorite}
      onToggleFavorite={() => setIsFavorite((prev) => !prev)}
    />
  );
}
