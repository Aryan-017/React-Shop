const ProductCard = ({ product, onAdd }) => {
  return (
    <article className="product-card">
      <div className="product-image">{product.category}</div>
      <div className="product-content">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <div className="product-footer">
          <span className="price">${product.price}</span>
          <button className="primary-button" onClick={() => onAdd(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
