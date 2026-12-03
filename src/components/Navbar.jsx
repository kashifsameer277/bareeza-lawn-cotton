
import { Link } from "react-router-dom";
import { FaShoppingBag, FaUser } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  return (
    <header>
      <div className="announcement">
        Welcome to Bareeza Lawn & Cotton
      </div>

      <nav className="navbar">
        <Link to="/" className="brand">
          BAREEZA
          <span>LAWN & COTTON</span>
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

          <Link to="/cart" aria-label="Shopping cart">
            <FaShoppingBag />
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
