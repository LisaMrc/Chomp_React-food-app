import "./App.css";
import { useState, useMemo, useEffect } from "react";
import MealsData from "./data/MealsData";
import NewsSlider from "./components/NewsSlider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MealGallery from "./components/MealGallery";
import Searchbar from "./components/Searchbar";
import Filters from "./components/Filters";
import { useRandomMeals } from "./hooks/useRandomMeals";
import { useMealSearch } from "./hooks/useMealSearch";
import { useCategories } from "./hooks/useCategories";
import { useMealsByCategories } from "./hooks/useMealsByCategories";
import { useAreas } from "./hooks/useAreas";
import { useMealsByAreas } from "./hooks/useMealsByAreas";
import { intersectById } from "./utils/intersectById";
import { useIngredients } from "./hooks/useIngredients";
import { useMealsByIngredients } from "./hooks/useMealsByIngredients";

function getStored(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored !== null ? JSON.parse(stored) : fallback;
  } catch (e) {
    return fallback;
  }
}

export default function App() {
  // Display random meals on start
  const randomMeals = useRandomMeals(12);

  //   Search
  const [search, setSearch] = useState(() => getStored("search", ""));
  const searchResults = useMealSearch(search);
  const isSearching = search.trim() !== "";

  //   Filters
  //   Categories
  //   Fetch and set categories from api
  const { categories, loadingCategories, errorCategories } = useCategories();

  //   Manage category filtering
  const [selectedCategories, setSelectedCategories] = useState(() =>
    getStored("selectedCategories", [])
  );
  const categoryResults = useMealsByCategories(selectedCategories);
  const isFilteringByCategory = selectedCategories.length !== 0;

  //   Areas
  const { areas, loadingAreas, errorAreas } = useAreas();
  const [selectedAreas, setSelectedAreas] = useState(() =>
    getStored("selectedAreas", [])
  );
  const areaResults = useMealsByAreas(selectedAreas);
  const isFilteringByArea = selectedAreas.length !== 0;

  //   Ingredients
  const { ingredients, loadingIngredients, errorIngredients } =
    useIngredients();
  const [selectedIngredients, setSelectedIngredients] = useState(() =>
    getStored("selectedIngredients", [])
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

  //   Other filters (wip)
  const [selectedTags, setSelectedTags] = useState(() =>
    getStored("selectedTags", [])
  );
  const [tags, setTags] = useState([]);

  useEffect(() => {
    const allTags = new Set();
    MealsData.forEach((meal) => {
      if (meal.strTags) {
        meal.strTags.split(",").forEach((tag) => allTags.add(tag.trim()));
      }
    });
    setTags([...allTags].sort());
  }, []);

  //   Sort
  const [mealsSortBy, setMealsSortBy] = useState(() =>
    getStored("mealsSortBy", "idMeal")
  );

  const sortedMeals = useMemo(() => {
    return [...displayed.meals].sort((a, b) =>
      mealsSortBy === "idMeal"
        ? Number(b.idMeal) - Number(a.idMeal)
        : a.strMeal.localeCompare(b.strMeal)
    );
  }, [displayed.meals, mealsSortBy]);

  //   Favorites (WIP)
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem("favorites");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  //   Storage use effect
  useEffect(() => {
    localStorage.setItem("search", JSON.stringify(search));
    localStorage.setItem("mealsSortBy", JSON.stringify(mealsSortBy));
    localStorage.setItem(
      "selectedCategories",
      JSON.stringify(selectedCategories)
    );
    localStorage.setItem("selectedAreas", JSON.stringify(selectedAreas));
    localStorage.setItem(
      "selectedIngredients",
      JSON.stringify(selectedIngredients)
    );
    localStorage.setItem("selectedTags", JSON.stringify(selectedTags));
  }, [
    search,
    mealsSortBy,
    selectedCategories,
    selectedAreas,
    selectedIngredients,
    selectedTags
  ]);

  //   Handle change functions (WIP)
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

  const handleTagChange = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredMealsData = useMemo(() => {
    return MealsData.filter((meal) => {
      const mealIngredients = [];
      for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
          mealIngredients.push(meal[`strIngredient${i}`].trim());
        }
      }

      const mealTags = meal.strTags
        ? meal.strTags.split(",").map((tag) => tag.trim())
        : [];

      return (
        meal.strMeal.toLowerCase().includes(search.toLowerCase()) &&
        (selectedAreas.length === 0 || selectedAreas.includes(meal.strArea)) &&
        (selectedIngredients.length === 0 ||
          selectedIngredients.every((ing) => mealIngredients.includes(ing))) &&
        (selectedTags.length === 0 ||
          selectedTags.every((tag) => mealTags.includes(tag)))
      );
    }).sort((a, b) =>
      mealsSortBy === "idMeal"
        ? (a.idMeal || 0) - (b.idMeal || 0)
        : a.strMeal.localeCompare(b.strMeal)
    );
  }, [search, mealsSortBy, selectedAreas, selectedIngredients, selectedTags]);

  return (
    <div>
      <Navbar />
      <Header />
      <Searchbar search={search} setSearch={setSearch} />

      <Filters
        categories={categories}
        selectedCategories={selectedCategories}
        handleCategoryChange={handleCategoryChange}
        areas={areas}
        selectedAreas={selectedAreas}
        handleAreaChange={handleAreaChange}
        ingredients={ingredients}
        selectedIngredients={selectedIngredients}
        handleIngredientChange={handleIngredientChange}
        tags={tags}
        selectedTags={selectedTags}
        handleTagChange={handleTagChange}
        mealsSortBy={mealsSortBy}
        setMealsSortBy={setMealsSortBy}
      />

      <MealGallery
        meals={sortedMeals}
        loading={displayed.loading}
        error={displayed.error}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        isFiltering={isSearching}
        onResetFilters={() => setSearch("")}
      />

      <NewsSlider />
      <Footer />
    </div>
  );
}
