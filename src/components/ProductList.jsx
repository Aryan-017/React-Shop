import ProductCard from './ProductCard.jsx';

const ProductList = ({ products, onAdd }) => {
  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </section>
  );
};

export default ProductList;
