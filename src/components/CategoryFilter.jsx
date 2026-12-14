function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
  return (
    <div className="category-filter" aria-label="Filter products by category">
      <button
        className={selectedCategory === "all" ? "filter-chip is-active" : "filter-chip"}
        onClick={() => onCategoryChange("all")}
        type="button"
        aria-pressed={selectedCategory === "all"}
      >
        All finds
      </button>
      {categories.map((category) => (
        <button
          className={selectedCategory === category ? "filter-chip is-active" : "filter-chip"}
          key={category}
          onClick={() => onCategoryChange(category)}
          type="button"
          aria-pressed={selectedCategory === category}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
