import { useState, useEffect } from 'react';
import { fetchRandomMeal } from '../api/mealDb';

function RecipeRawTest() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadMeal() {
      try {
        setLoading(true);
        setError(null);
        const json = await fetchRandomMeal();
        if (active) {
          setData(json);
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

  return (
    <p style={{ whiteSpace: 'pre-wrap' }}>
      {JSON.stringify(data, null, 2)}
    </p>
  );
}

export default RecipeRawTest;