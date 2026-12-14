function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <article className="cart-item">
      <img className="cart-item-image" src={item.image} alt={item.title} />
      <div className="cart-item-info">
        <span className="eyebrow">{item.category}</span>
        <h2>{item.title}</h2>
        <p className="price">${Number(item.price).toFixed(2)}</p>
      </div>
      <div className="cart-item-actions">
        <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
          <button type="button" onClick={() => onQuantityChange(item.id, -1)} disabled={item.quantity <= 1} aria-label="Decrease quantity">−</button>
          <span aria-live="polite">{item.quantity}</span>
          <button type="button" onClick={() => onQuantityChange(item.id, 1)} aria-label="Increase quantity">+</button>
        </div>
        <span className="line-total">${(Number(item.price) * item.quantity).toFixed(2)}</span>
        <button className="remove-button" type="button" onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </article>
  );
}

export default CartItem;
