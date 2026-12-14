import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { PRODUCTS_API_URL } from "../hooks/useProducts";

function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const productUrl = `${PRODUCTS_API_URL.replace(/\/$/, "")}/${encodeURIComponent(id)}`;

    async function fetchProduct() {
      setLoading(true);
      setError("");
      setProduct(null);
      setAdded(false);
      try {
        const response = await axios.get(productUrl, { signal: controller.signal });
        setProduct(response.data);
      } catch {
        if (!controller.signal.aborted) {
          setError("We couldn’t find that product. Please try another item.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <section className="container page"><div className="status-panel" role="status"><span className="spinner" /><p>Loading product…</p></div></section>;
  }

  if (error || !product) {
    return (
      <section className="container page">
        <p className="notice notice-error" role="alert">{error || "This product is not available."}</p>
        <Link className="text-link" to="/products">← Back to the shop</Link>
      </section>
    );
  }

  return (
    <section className="container page">
      <Link className="back-link" to="/products">← Back to the shop</Link>
      <div className="product-detail">
        <div className="detail-image-wrap"><img src={product.image} alt={product.title} /></div>
        <div className="detail-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          {product.rating && <p className="rating"><span aria-hidden="true">★</span> {product.rating.rate} <span className="rating-count">({product.rating.count} reviews)</span></p>}
          <p className="detail-price">${Number(product.price).toFixed(2)}</p>
          <p className="detail-description">{product.description}</p>
          <button
            type="button"
            className="button button-dark add-button"
            onClick={() => {
              addToCart(product);
              setAdded(true);
            }}
          >
            {added ? "Added to bag ✓" : "Add to bag"}
          </button>
          <p className="shipping-note">A lovely choice, packed with care.</p>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailPage;
