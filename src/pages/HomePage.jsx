import { Link } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import { useProducts } from "../hooks/useProducts";

function HomePage() {
  const { products, loading, error } = useProducts();

  return (
    <>
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">A little joy, delivered</span>
            <h1>Find your new<br />everyday favorite.</h1>
            <p>Thoughtful essentials and feel-good finds, chosen to make the everyday a little more special.</p>
            <Link to="/products" className="button button-dark">Explore the collection <span aria-hidden="true">→</span></Link>
            <div className="hero-note"><span className="hero-note-star">✳</span> Curated with care, made for you</div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-sun" />
            <div className="hero-product-card">
              <span className="hero-product-symbol">S</span>
              <span>the good stuff</span>
            </div>
            <span className="hero-sparkle sparkle-one">✳</span>
            <span className="hero-sparkle sparkle-two">✦</span>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Picked for you</span>
            <h2>Little things, lovely finds.</h2>
          </div>
          <Link className="text-link" to="/products">Shop all <span aria-hidden="true">→</span></Link>
        </div>
        <ProductGrid products={products.slice(0, 4)} loading={loading} error={error} />
      </section>

      <section className="promise-strip">
        <div className="container promise-grid">
          <div><span className="promise-icon">✳</span><strong>Good things only</strong><p>Thoughtfully picked, always.</p></div>
          <div><span className="promise-icon">♡</span><strong>Made for real life</strong><p>Little upgrades that last.</p></div>
          <div><span className="promise-icon">↗</span><strong>Here when you need us</strong><p>A friendly human is a message away.</p></div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
