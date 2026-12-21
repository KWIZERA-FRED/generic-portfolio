
import React from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">

          <a href="#home" className="nav-logo">
            Fred<span>.</span>
          </a>

          <div className={`nav-links ${menuOpen ? "active" : ""}`}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-button">
            Let's Talk
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

        </div>
      </nav>

      <style>{`
        * {
          box-sizing: border-box;
        }

        .navbar {
          width: 100%;
          background: #111827;
          padding: 18px 7%;
          position: sticky;
          top: 0;
          z-index: 1000;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .nav-container {
          max-width: 1200px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-logo {
          font-size: 27px;
          font-weight: 800;
          color: white;
          text-decoration: none;
          letter-spacing: -1px;
        }

        .nav-logo span {
          color: #22c55e;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 35px;
        }

        .nav-links a {
          color: #cbd5e1;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: 0.3s ease;
        }

        .nav-links a:hover {
          color: #22c55e;
        }

        .nav-button {
          background: #22c55e;
          color: #111827;
          padding: 11px 22px;
          border-radius: 6px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          transition: 0.3s ease;
        }

        .nav-button:hover {
          background: #16a34a;
          transform: translateY(-2px);
        }

        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 27px;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .navbar {
            padding: 16px 5%;
          }

          .nav-links {
            display: none;
            position: absolute;
            top: 65px;
            left: 0;
            width: 100%;
            background: #111827;
            flex-direction: column;
            padding: 25px;
            gap: 25px;
            border-bottom: 1px solid #334155;
          }

          .nav-links.active {
            display: flex;
          }

          .nav-button {
            display: none;
          }

          .menu-toggle {
            display: block;
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;
