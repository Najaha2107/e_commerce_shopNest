import ProductCard from "./ProductCard";

function ProductGrid({ products, loading = false, error = "" }) {
  if (loading) {
    return (
      <div className="status-panel" role="status" aria-live="polite">
        <span className="spinner" aria-hidden="true" />
        <p>Finding lovely things for you…</p>
      </div>
    );
  }

  if (error) {
    return <p className="notice notice-error" role="alert">{error}</p>;
  }

  if (!products.length) {
    return <p className="empty-note">No products found in this category.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}

export default ProductGrid;
