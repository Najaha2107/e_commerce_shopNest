import { useMemo, useState } from "react";
import CategoryFilter from "../components/CategoryFilter";
import ProductGrid from "../components/ProductGrid";
import { useProducts } from "../hooks/useProducts";

function ProductsPage() {
  const { products, loading, error } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))].sort(),
    [products],
  );
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <section className="page container">
      <div className="page-heading">
        <span className="eyebrow">The ShopNest edit</span>
        <h1>All the good things.</h1>
        <p>Browse our collection of everyday favorites and thoughtful finds.</p>
      </div>
      {!loading && !error && (
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      )}
      <ProductGrid products={filteredProducts} loading={loading} error={error} />
    </section>
  );
}

export default ProductsPage;
