
import { Link } from "react-router-dom";
import { useCart } from "./context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="brand" aria-label="ShopNest home">
          ShopNest<span className="brand-dot">.</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <Link to="/cart" className="cart-link" aria-label={`Shopping bag, ${cartCount} items`}>
          <svg className="bag-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M5 8h14l1 13H4L5 8Z" />
            <path d="M9 9V6a3 3 0 0 1 6 0v3" />
          </svg>
          <span>Bag</span>
          <span className="cart-count">{cartCount}</span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
