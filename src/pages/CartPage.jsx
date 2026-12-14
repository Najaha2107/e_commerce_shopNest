import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";

const TAX_RATE = 0.08;

function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const subtotal = cart.reduce((total, item) => total + Number(item.price) * item.quantity, 0);
  const tax = subtotal * TAX_RATE;

  return (
    <section className="page container">
      <div className="page-heading cart-heading">
        <span className="eyebrow">Your good finds</span>
        <h1>Your bag<span className="brand-dot">.</span></h1>
      </div>
      {!cart.length ? (
        <div className="empty-cart">
          <span className="empty-bag-icon" aria-hidden="true">♡</span>
          <h2>Your bag is taking a little break.</h2>
          <p>There’s plenty to love in the shop. Go find your next favorite.</p>
          <Link to="/products" className="button button-dark">Explore the shop</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onQuantityChange={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
            <Link className="back-link continue-link" to="/products">← Keep browsing</Link>
          </div>
          <aside className="order-summary">
            <h2>Order summary</h2>
            <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Estimated tax (8%)</span><span>${tax.toFixed(2)}</span></div>
            <div className="summary-row summary-total"><strong>Total</strong><strong>${(subtotal + tax).toFixed(2)}</strong></div>
            <button type="button" className="button button-dark checkout-button" disabled>Checkout <span aria-hidden="true">→</span></button>
            <p className="checkout-note">Checkout will be available soon.</p>
          </aside>
        </div>
      )}
    </section>
  );
}

export default CartPage;
