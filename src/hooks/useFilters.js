import { useMemo } from "react";
import { intersectById } from "../utils/intersectById";
import { useAreas } from "./useAreas";
import { useCategories } from "./useCategories";
import { useIngredients } from "./useIngredients";
import { useMealsByAreas } from "./useMealsByAreas";
import { useMealsByCategories } from "./useMealsByCategories";
import { useMealsByIngredients } from "./useMealsByIngredients";
import { useMealSearch } from "./useMealSearch";
import { useRandomMeals } from "./useRandomMeals";
import { useStoredState } from "./useStoredState";

export function useFilters() {
  // Display random meals on start
  const randomMeals = useRandomMeals(12);

  //   Search
  const [search, setSearch] = useStoredState("search", "");
  const searchResults = useMealSearch(search);
  const isSearching = search.trim() !== "";

  //   Filters
  //   Categories
  const { categories, loadingCategories, errorCategories } = useCategories();
  const [selectedCategories, setSelectedCategories] = useStoredState(
    "selectedCategories",
    []
  );
  const categoryResults = useMealsByCategories(selectedCategories);
  const isFilteringByCategory = selectedCategories.length !== 0;

  //   Areas
  const { areas, loadingAreas, errorAreas } = useAreas();
  const [selectedAreas, setSelectedAreas] = useStoredState("selectedAreas", []);
  const areaResults = useMealsByAreas(selectedAreas);
  const isFilteringByArea = selectedAreas.length !== 0;

  //   Ingredients
  const { ingredients, loadingIngredients, errorIngredients } =
    useIngredients();
  const [selectedIngredients, setSelectedIngredients] = useStoredState(
    "selectedIngredients",
    []
  );
  const ingredientResults = useMealsByIngredients(selectedIngredients);
  const isFilteringByIngredient = selectedIngredients.length !== 0;

  //    Display
  // Default
  let displayed = randomMeals;
  const activeHooks = [];

  //   Intersect filters
  const lists = [];
  if (isSearching) {
    lists.push(searchResults.meals);
    activeHooks.push(searchResults);
  }
  if (isFilteringByCategory) {
    lists.push(categoryResults.meals);
    activeHooks.push(categoryResults);
  }
  if (isFilteringByArea) {
    lists.push(areaResults.meals);
    activeHooks.push(areaResults);
  }
  if (isFilteringByIngredient) {
    lists.push(ingredientResults.meals);
    activeHooks.push(ingredientResults);
  }

  if (lists.length !== 0) {
    // check if any error happened
    const error = activeHooks.some((hook) => hook.error);

    // check if any hook is still loading
    const loading = activeHooks.some((hook) => hook.loading);

    displayed = { meals: intersectById(lists), loading, error };
  }

  //   Sort
  const [mealsSortBy, setMealsSortBy] = useStoredState("mealsSortBy", "idMeal");

  const sortedMeals = useMemo(() => {
    return [...displayed.meals].sort((a, b) =>
      mealsSortBy === "idMeal"
        ? Number(b.idMeal) - Number(a.idMeal)
        : a.strMeal.localeCompare(b.strMeal)
    );
  }, [displayed.meals, mealsSortBy]);

  //   Handle change functions
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleAreaChange = (area) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  const handleIngredientChange = (ingredient) => {
    setSelectedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((ing) => ing !== ingredient)
        : [...prev, ingredient]
    );
  };

  return {
    search,
    setSearch,
    isSearching,
    categories,
    selectedCategories,
    handleCategoryChange,
    areas,
    selectedAreas,
    handleAreaChange,
    ingredients,
    selectedIngredients,
    handleIngredientChange,
    mealsSortBy,
    setMealsSortBy,
    sortedMeals,
    loading: displayed.loading,
    error: displayed.error
  };
}
