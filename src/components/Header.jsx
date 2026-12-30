import { CartIcon, SearchIcon } from "./Icons";

export default function Header({
  search,
  onSearchChange,
  cartCount,
  isCartOpen,
  onOpenCart,
  cartPulse
}) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Saffron and Ember Home">
          <span className="brand-mark" aria-hidden="true">
            🔥
          </span>
          <span className="brand-text">
            <strong>Saffron &amp; Ember</strong>
            <small>Wood-Fired Kitchen</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Primary Navigation">
          <a href="#menu">Menu</a>
          <a href="#story">Our Story</a>
          <a href="#contact">Contact Us</a>
        </nav>

        <div className="header-actions">
          <label className="search-box" aria-label="Search dishes">
            <SearchIcon />
            <input
              id="searchInput"
              type="search"
              placeholder="Search dishes..."
              autoComplete="off"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </label>

          <button
            id="openCartBtn"
            className={`cart-menu-trigger${cartPulse ? " pulse" : ""}`}
            type="button"
            aria-haspopup="dialog"
            aria-controls="cartDrawer"
            aria-expanded={isCartOpen}
            onClick={onOpenCart}
          >
            <CartIcon />
            <span>Cart Menu</span>
            <span id="cartBadge" className="cart-badge" aria-live="polite">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
