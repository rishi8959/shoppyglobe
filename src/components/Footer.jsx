import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>🛍️ ShoppyGlobe</h3>
        <p>Your one-stop shop for smart and easy shopping.</p>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/checkout">Checkout</Link>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} ShoppyGlobe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
