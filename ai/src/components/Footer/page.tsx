import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div>
          <h1>✂️ BgSnip</h1>
          <p>AI-powered background removal for everyone.</p>
        </div>
        <div>
          <h2>Product</h2>
          <Link to="/services">Services</Link>
          <Link to="/pricing">Pricing</Link>
        </div>
        <div>
          <h2>Company</h2>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </div>
      </div>
      <p>© 2025 BgSnip. All rights reserved.</p>
    </footer>
  );
}