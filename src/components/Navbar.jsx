import { Link } from "react-router-dom";
import logo from "../assets/SME_App_Logo__1_-removebg-preview.png";
import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-logo">
        <Link to="/">
          <img src={logo} alt="SME App Logo" className="logo-img" />
        </Link>
      </div>

      <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <li>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
        </li>
        <li>
          <span>Enterprises ▾</span>
          <ul className="dropdown">
            <li>
              <Link to="/small-enterprise" onClick={() => setMenuOpen(false)}>
                Small Enterprise
              </Link>
            </li>
            <li>
              <Link to="/medium-enterprise" onClick={() => setMenuOpen(false)}>
                Medium Enterprise
              </Link>
            </li>
          </ul>
        </li>
        <li>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </li>
      </ul>

      <div className="navbar-cta">
        <button className="btn-outline">Sign In</button>
        <button className="btn-primary">Get Started</button>
      </div>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}

export default Navbar;
