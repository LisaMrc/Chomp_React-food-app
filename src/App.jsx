import { useEffect, useState } from "react";
import "./App.css";
import Filters from "./components/Filters";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MealGallery from "./components/MealGallery";
import Navbar from "./components/Navbar";
import NewsSlider from "./components/NewsSlider";
import Searchbar from "./components/Searchbar";
import { useFilters } from "./hooks/useFilters";

export default function App() {
  const {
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
    loading,
    error
  } = useFilters();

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
        mealsSortBy={mealsSortBy}
        setMealsSortBy={setMealsSortBy}
      />

      <MealGallery
        meals={sortedMeals}
        loading={loading}
        error={error}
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
