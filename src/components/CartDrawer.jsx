const CartDrawer = ({ isOpen, onClose, items, total, onRemove, onCheckout }) => {
  return (
    <aside className={`cart-drawer ${isOpen ? 'open' : ''}`}>
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button onClick={onClose} className="close-button">
          Close
        </button>
      </div>
      <div className="cart-body">
        {items.length === 0 ? (
          <p>Your cart is empty. Add items to get started.</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="cart-item">
              <div>
                <strong>{item.name}</strong>
                <p>{item.quantity} × ${item.price}</p>
              </div>
              <button onClick={() => onRemove(item.id)} className="remove-button">
                Remove
              </button>
            </div>
          ))
        )}
      </div>
      <div className="cart-footer">
        <div>Total</div>
        <div>${total.toFixed(2)}</div>
      </div>
      <button
        type="button"
        className="primary-button checkout-button"
        onClick={onCheckout}
        disabled={items.length === 0}
      >
        Proceed to payment
      </button>
    </aside>
  );
};

export default CartDrawer;
