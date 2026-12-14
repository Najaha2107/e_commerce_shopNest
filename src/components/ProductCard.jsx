import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link
        className="product-image-link"
        to={`/products/${product.id}`}
        aria-label={`View ${product.title}`}
      >
        <img className="product-image" src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-card-content">
        <span className="eyebrow">{product.category}</span>
        <h3>
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </h3>
        <div className="product-card-bottom">
          <span className="price">${Number(product.price).toFixed(2)}</span>
          <Link className="text-link" to={`/products/${product.id}`}>View item <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
