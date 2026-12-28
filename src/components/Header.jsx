import {
  Bike,
  Heart,
  UserRound,
  ShoppingCart,
  Menu,
  Truck,
} from "lucide-react";

export default function Header({ cartCount = 0, onCartClick }) {
  return (
    <header className="main-header">
      <div className="header-inner">
        <button className="mobile-menu" aria-label="Open menu">
          <Menu />
        </button>

        <a href="#home" className="store-logo">
          <span className="store-logo-icon">
            <Bike size={27} />
          </span>

          <span>
            <strong>SHARAT</strong>
            <small>SPARE PARTS</small>
          </span>
        </a>

        <div className="header-delivery">
          <span className="delivery-icon">
            <Truck size={21} />
          </span>

          <span>
            <strong>Need help finding a part?</strong>
            <small>Our team is here to help</small>
          </span>
        </div>

        <div className="header-actions">
          <button className="header-action">
            <UserRound size={20} />
            <span>Account</span>
          </button>

          <button className="header-action">
            <Heart size={20} />
            <span>Wishlist</span>
          </button>

          <button
            className="header-action cart-action"
            onClick={onCartClick}
          >
            <ShoppingCart size={21} />
            <span>Cart</span>
            <b>{cartCount}</b>
          </button>
        </div>
      </div>
    </header>
  );
}