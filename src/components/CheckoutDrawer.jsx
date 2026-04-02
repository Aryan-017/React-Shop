import { useMemo, useState } from 'react';

const paymentOptions = [
  { id: 'stripe', label: 'Credit Card (Stripe)' },
  { id: 'paypal', label: 'PayPal' },
  { id: 'googlepay', label: 'Google Pay' }
];

const CheckoutDrawer = ({ isOpen, onClose, items, total, onSubmit, status, message }) => {
  const [gateway, setGateway] = useState('stripe');
  const [form, setForm] = useState({
    name: '',
    email: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: ''
  });

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit({ gateway, details: form });
  };

  return (
    <aside className={`cart-drawer ${isOpen ? 'open' : ''}`}>
      <div className="cart-header">
        <h2>Checkout</h2>
        <button onClick={onClose} className="close-button">
          Close
        </button>
      </div>
      <div className="cart-body">
        <div className="checkout-summary">
          <p>{itemCount} item{itemCount === 1 ? '' : 's'} in cart</p>
          <p>Total: ${total.toFixed(2)}</p>
        </div>

        <div className="gateway-picker">
          <p>Select a payment gateway</p>
          <div className="gateway-buttons">
            {paymentOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={gateway === option.id ? 'panel-button active' : 'panel-button'}
                onClick={() => setGateway(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>

          {gateway !== 'stripe' && (
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} required />
            </label>
          )}

          {gateway === 'stripe' && (
            <>
              <label>
                Card number
                <input name="cardNumber" value={form.cardNumber} onChange={handleChange} placeholder="4242 4242 4242 4242" required />
              </label>
              <label>
                Expiration
                <input name="cardExpiry" value={form.cardExpiry} onChange={handleChange} placeholder="MM/YY" required />
              </label>
              <label>
                CVC
                <input name="cardCvc" value={form.cardCvc} onChange={handleChange} placeholder="123" required />
              </label>
            </>
          )}

          <button type="submit" className="primary-button">
            Pay ${total.toFixed(2)}
          </button>
        </form>

        {status === 'success' && <div className="payment-success">{message}</div>}
        {status === 'error' && <div className="payment-error">{message}</div>}
      </div>
    </aside>
  );
};

export default CheckoutDrawer;
