import './Header.css';
import { Link } from "react-router-dom";

function Header({ cartCount }) {
  return (
    <header className="header">

      <Link to="/" className="logo">
        ComponentCorner
      </Link>

      <nav className="navigation">

        <Link to="/">
          Home
        </Link>

        <Link to="/products">
          Products
        </Link>

        <Link to="/cart">
          Cart
        </Link>

        <Link to="/cart" className="cart-container">
          <span className="cart-icon">🛒</span>

          <span className="cart-count">
            {cartCount}
          </span>
        </Link>

      </nav>

    </header>
  );
}

export default Header;
