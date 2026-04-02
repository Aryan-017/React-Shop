import { useMemo, useState } from 'react';

const AdminPanel = ({ products, onAddProduct, onRemoveProduct }) => {
  const [form, setForm] = useState({
    name: '',
    description: '',
    category: '',
    price: ''
  });

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name || !form.price) return;

    try {
      await onAddProduct({
        name: form.name,
        description: form.description,
        category: form.category || 'Uncategorized',
        price: Number(form.price)
      });
      setForm({ name: '', description: '', category: '', price: '' });
    } catch (error) {
      console.warn('Unable to add product.', error.message);
    }
  };

  return (
    <section className="admin-panel">
      <div className="admin-header">
        <div>
          <p className="eyebrow">Admin Panel</p>
          <h1>Manage products and website content</h1>
          <p>Use this panel to list new products, remove outdated inventory, and review the current catalog.</p>
        </div>
      </div>

      <div className="admin-grid">
        <div className="admin-card">
          <h2>Catalog overview</h2>
          <p>{products.length} products live</p>
          <p>{categories.length} categories</p>
        </div>

        <div className="admin-card admin-form-card">
          <h2>Add new product</h2>
          <form onSubmit={handleSubmit} className="admin-form">
            <label>
              Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Product name"
              />
            </label>
            <label>
              Price
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                placeholder="99"
              />
            </label>
            <label>
              Category
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Accessories"
              />
            </label>
            <label>
              Description
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Short product description"
              />
            </label>
            <button type="submit" className="primary-button">
              Add product
            </button>
          </form>
        </div>
      </div>

      <div className="product-table">
        <h2>Current product catalog</h2>
        {products.length === 0 ? (
          <p>No products are listed yet.</p>
        ) : (
          <div className="product-table-grid">
            {products.map((product) => (
              <div key={product.id} className="product-table-row">
                <div>
                  <strong>{product.name}</strong>
                  <p>{product.category}</p>
                </div>
                <div>
                  <span>${product.price}</span>
                </div>
                <div>
                  <button className="remove-button" onClick={() => onRemoveProduct(product.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminPanel;
