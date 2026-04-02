const Header = ({ mode, onModeChange, onCartOpen, cartCount }) => {
  return (
    <header className="header-bar">
      <div className="brand">React Shop</div>
      <div className="header-controls">
        <div className="panel-switcher">
          <button
            className={mode === 'customer' ? 'panel-button active' : 'panel-button'}
            onClick={() => onModeChange('customer')}
          >
            Customer
          </button>
          <button
            className={mode === 'admin' ? 'panel-button active' : 'panel-button'}
            onClick={() => onModeChange('admin')}
          >
            Admin
          </button>
        </div>
        <button className="cart-button" onClick={onCartOpen}>
          Cart ({cartCount})
        </button>
      </div>
    </header>
  );
};

export default Header;
