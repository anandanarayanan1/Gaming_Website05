import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import cart from "../image/cart.png";
import search from "../image/search.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu when a link is clicked
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className="nav">
      <div className="logo">GAMING</div>

      {/* Hamburger menu for mobile */}
      <button
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      {/* Navigation Links */}
      <div className={`nav-all ${menuOpen ? "active" : ""}`}>
        <div className="nav-item dropdown">
          <span className="dropdown-title">STORE</span>
          <div className="dropdown-content">
            <ul>
              <li><Link to="/" onClick={handleLinkClick}><h2>Home</h2></Link></li>
              <li><Link to="/Gog" onClick={handleLinkClick}><h2>GOG Mods</h2></Link></li>
              <li><Link to="/Bestseller" onClick={handleLinkClick}><h2>Best Sellers</h2></Link></li>
              <li><Link to="/Newreleases" onClick={handleLinkClick}><h2>Update</h2></Link></li>
              <li><Link to="/Action" onClick={handleLinkClick}><h2>Action</h2></Link></li>
              <li><Link to="/Adventure" onClick={handleLinkClick}><h2>Adventure</h2></Link></li>
            </ul>
          </div>
        </div>

       <div className="nav-item">
       <Link className="dropdown-title" to="/about">ABOUT</Link>
       </div>

         <div className="nav-item">
       <Link className="dropdown-title" to="/community">COMMUNITY</Link>
       </div>

        <div className="nav-item">
       <Link className="dropdown-title" to="/support">SUPPORT</Link>
       </div>

        <div className="sign">
          <Link to="/Signin" onClick={handleLinkClick}>SIGN IN</Link>
        </div>

        <div className="icon-1">
          <Link to="/Cart" onClick={handleLinkClick}>
            <img src={cart} alt="Cart" className="icon-cart" />
          </Link>
          <Link to="/Search" onClick={handleLinkClick}>
            <img src={search} alt="Search" className="icon-search" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
