import React from 'react';
import './App.css';
import {
  FaInstagram,
  FaLinkedinIn,
  FaDribbble,
  FaBehance,
  FaExpand
} from 'react-icons/fa';

export default function App() {
  return (
    <div className="page-wrapper">
      {/* Outer geometric background accents */}
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>

      {/* Main Framed Card */}
      <div className="portfolio-frame">
        {/* Subtle orange glow behind text */}
        <div className="orange-glow"></div>

        {/* NAVBAR */}
        <header className="navbar">
          <div className="logo">LOGO</div>

          <nav className="nav-links">
            <a href="#home" className="nav-link active">Home</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#about" className="nav-link">About me</a>
            <a href="#portfolio" className="nav-link">Portfolio</a>
            <a href="#contact" className="nav-link">Contact me</a>
          </nav>

          <a href="#hire" className="btn btn-orange btn-small">
            Hire Me
          </a>
        </header>

        {/* HERO SECTION */}
        <main className="hero">
          {/* Left Column */}
          <div className="hero-left">
            <p className="greeting">Hi I am</p>
            <h2 className="name">Mahmood Fazile</h2>
            <h1 className="title">UI/UX designer</h1>

            {/* Social Icons */}
            <div className="socials">
              <a href="#instagram" className="social-btn" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#linkedin" className="social-btn" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="#dribbble" className="social-btn" aria-label="Dribbble">
                <FaDribbble />
              </a>
              <a href="#behance" className="social-btn" aria-label="Behance">
                <FaBehance />
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="cta-group">
              <a href="#hire" className="btn btn-orange">Hire Me</a>
              <a href="#cv" className="btn btn-outline">Download CV</a>
            </div>

            {/* Stats Box */}
            <div className="stats-box">
              <div className="stat-item stat-bordered">
                <span className="stat-number">5+</span>
                <span className="stat-label">Experiences</span>
              </div>
              <div className="stat-item stat-bordered">
                <span className="stat-number">20+</span>
                <span className="stat-label">Project done</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">80+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
            </div>
          </div>

          {/* Right Column: Portrait */}
          <div className="hero-right">
            <div className="circle-outer">
              <div className="circle-inner"></div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
              alt="Mahmood Fazile"
              className="portrait-img"
            />
          </div>
        </main>
      </div>

      {/* Bottom-right fullscreen-style button */}
      <button className="expand-btn" title="Fullscreen">
        <FaExpand />
      </button>
    </div>
  );
}