import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function SiteNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen((s) => !s);

  return (
    <>
      <style>{`    .side-menu {
          position: fixed;
          top: 0;
          right: 0;
          height: 100vh;
          width: 400px;
          background: white;
          transform: translateX(${menuOpen ? "0" : "100%"});
          transition: transform 0.4s cubic-bezier(0.77, 0, 0.175, 1);
          z-index: 1000;
          box-shadow: -5px 0 25px rgba(0, 0, 0, 0.1);
        }
              .menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: rgba(0, 0, 0, 0.5);
          opacity: ${menuOpen ? "1" : "0"};
          visibility: ${menuOpen ? "visible" : "hidden"};
          transition: opacity 0.4s, visibility 0.4s;
          z-index: 999;
        }
        `}</style>

      <nav className="navbar-custom">
        <Link to="/" className="logo">
          Ʌ
        </Link>
        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div className="menu-overlay" onClick={toggleMenu}></div>

      <div className="side-menu">
        <div className="menu-header">
          <div className="menu-logo">Ʌ</div>
          <button
            className="close-btn"
            onClick={toggleMenu}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>
        <nav className="menu-items">
          <Link to="/" className="menu-item" onClick={toggleMenu}>
            <span>HOME</span>
          </Link>
          <Link to="/about" className="menu-item" onClick={toggleMenu}>
            <span>ABOUT</span>
            <span className="menu-item-arrow">›</span>
          </Link>
          <a href="#project" className="menu-item">
            <span>PROJECT</span>
            <span className="menu-item-arrow">›</span>
          </a>
          <a href="#blog" className="menu-item">
            <span>BLOG</span>
            <span className="menu-item-arrow">›</span>
          </a>
          <Link to="/contact" className="menu-item" onClick={toggleMenu}>
            <span>CONTACT</span>
          </Link>
        </nav>
      </div>
    </>
  );
}
