import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutDrawer from './components/CheckoutDrawer.jsx';
import AdminPanel from './components/AdminPanel.jsx';
import defaultProducts from './data/products.js';

function App() {
  const [mode, setMode] = useState('customer');
  const [products, setProducts] = useState(defaultProducts);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState({ status: 'idle', message: '' });
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('Failed to load products');
        const backendProducts = await response.json();
        setProducts(backendProducts);
      } catch (error) {
        setLoadError('Backend unavailable; using local sample products.');
        console.warn(error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  const cartItems = useMemo(() => {
    return cart.reduce((acc, product) => {
      const item = acc.find((entry) => entry.id === product.id);
      if (item) {
        item.quantity += 1;
      } else {
        acc.push({ ...product, quantity: 1 });
      }
      return acc;
    }, []);
  }, [cart]);

  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const addToCart = (product) => {
    setCart((current) => [...current, product]);
  };

  const removeFromCart = (id) => {
    setCart((current) => {
      const index = current.findIndex((item) => item.id === id);
      if (index === -1) return current;
      const next = [...current];
      next.splice(index, 1);
      return next;
    });
  };

  const addProduct = async (product) => {
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });

      if (!response.ok) {
        throw new Error('Failed to save product');
      }

      const savedProduct = await response.json();
      setProducts((current) => [...current, savedProduct]);
      return savedProduct;
    } catch (error) {
      console.warn('Failed to save product to backend; adding locally instead.', error.message);
      const fallbackProduct = {
        ...product,
        id: `local-${Date.now()}`
      };
      setProducts((current) => [...current, fallbackProduct]);
      return fallbackProduct;
    }
  };

  const removeProduct = async (id) => {
    const response = await fetch(`/api/products/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      console.warn('Failed to remove product');
      return;
    }

    setProducts((current) => current.filter((product) => product.id !== id));
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setIsCheckoutOpen(true);
    setPaymentStatus({ status: 'idle', message: '' });
  };

  const submitPayment = async ({ gateway, details }) => {
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ gateway, details, amount: total, items: cartItems })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      setPaymentStatus({ status: 'error', message: errorData.error || 'Payment failed. Please try again.' });
      return;
    }

    const result = await response.json();
    setPaymentStatus({ status: 'success', message: result.message });
    setCart([]);
  };

  return (
    <div className="app-shell">
      <Header
        mode={mode}
        onModeChange={setMode}
        onCartOpen={() => setIsCartOpen(true)}
        cartCount={cart.length}
      />

      <main>
        {mode === 'customer' ? (
          <>
            <section className="hero-section">
              <div>
                <h1>Welcome to the customer panel.</h1>
                <p>Browse products, add favorites to your cart, and complete your purchase in one place.</p>
              </div>
              <button onClick={() => setIsCartOpen(true)} className="hero-action">
                View cart ({cart.length})
              </button>
            </section>

            {loadError && <div className="load-error">{loadError}</div>}
            {isLoading ? (
              <p>Loading products from backend...</p>
            ) : (
              <ProductList products={products} onAdd={addToCart} />
            )}
          </>
        ) : (
          <AdminPanel
            products={products}
            onAddProduct={addProduct}
            onRemoveProduct={removeProduct}
          />
        )}
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        total={total}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />
      <CheckoutDrawer
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        total={total}
        onSubmit={submitPayment}
        status={paymentStatus.status}
        message={paymentStatus.message}
      />
    </div>
  );
}

export default App;