
import { Link } from "react-router-dom";
import { useContext } from "react";
import { FaShoppingBag, FaUser } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import bareezaLogo from "../assets/bareeza-logo.png";
import "./Navbar.css";

function Navbar() {
  const { cartItems } = useContext(CartContext);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header>
      <div className="announcement">
        Welcome to Bareeza Lawn & Cotton
      </div>

      <nav className="navbar">
        <Link to="/" className="brand">
  <img
    src={bareezaLogo}
    alt="Bareeza Lawn & Cotton by AKS Collection"
    className="brand-logo"
  />
</Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/new-arrivals">New Arrivals</Link>
          <Link to="/lawn">Lawn</Link>
          <Link to="/cotton">Cotton</Link>
          <Link to="/ready-to-wear">Ready to Wear</Link>
        </div>

        <div className="nav-icons">
          <Link to="/login" aria-label="Login">
            <FaUser />
          </Link>

          <Link to="/cart" className="cart-icon">
            <FaShoppingBag />
            <span className="cart-count">{cartCount}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
