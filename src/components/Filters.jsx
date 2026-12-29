import "./Filters.css";

export default function Filters({
  categories,
  selectedCategories,
  handleCategoryChange,
  areas,
  selectedAreas,
  handleAreaChange,
  ingredients,
  selectedIngredients,
  handleIngredientChange,
  tags,
  selectedTags,
  handleTagChange,
  mealsSortBy,
  setMealsSortBy
}) {
  return (
    <div className="filter-container">
      <div className="dropdown category-dropdown">
        <button className="dropdown-button">
          <span className="bold">Category</span>
        </button>
        <div className="dropdown-content">
          {categories.map((category) => (
            <label key={category}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="dropdown area-dropdown">
        <button className="dropdown-button">
          <span className="bold">Area</span>
        </button>
        <div className="dropdown-content">
          {areas.map((area) => (
            <label key={area}>
              <input
                type="checkbox"
                checked={selectedAreas.includes(area)}
                onChange={() => handleAreaChange(area)}
              />
              {area}
            </label>
          ))}
        </div>
      </div>

      <div className="dropdown ingredient-dropdown">
        <button className="dropdown-button">
          <span className="bold">Ingredients</span>
        </button>
        <div className="dropdown-content">
          {ingredients.map((ingredient) => (
            <label key={ingredient} className="ingredient-item">
              <input
                type="checkbox"
                checked={selectedIngredients.includes(ingredient)}
                onChange={() => handleIngredientChange(ingredient)}
              />
              {ingredient}
            </label>
          ))}
        </div>
      </div>

      {/* <div className="dropdown tag-dropdown">
        <button className="dropdown-button">
          <span className="bold">Tags</span>
        </button>
        <div className="dropdown-content">
          {tags.map((tag) => (
            <label key={tag} className="tag-item">
              <input
                type="checkbox"
                checked={selectedTags.includes(tag)}
                onChange={() => handleTagChange(tag)}
              />
              {tag}
            </label>
          ))}
        </div>
      </div> */}

      <div className="dropdown">
        <select
          className="dropdown-button body bold"
          id="meal-sort"
          value={mealsSortBy}
          onChange={(e) => setMealsSortBy(e.target.value)}
        >
          <option value="idMeal">Sort by latest</option>
          <option value="strMeal">Sort by Name (A–Z)</option>
        </select>
      </div>
    </div>
  );
}
