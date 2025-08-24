"use client";
import React, { useState } from 'react';
import './navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar">
      <a href="/" className="navbar-logo font-inria-serif" style={{ textDecoration: 'none', color: 'inherit' }}>
        Sankirtan.
      </a>
      <button
        className={`navbar-hamburger${open ? ' open' : ''}`}
        aria-label="Toggle navigation menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
      <ul className={`navbar-links font-inria-sans${open ? ' show' : ''}`}>
        <li><a href="/">Home</a></li>
        <li><a href="/kirtan">Yagya</a></li>
        <li><a href="/katha">Katha</a></li>
        <li><a href="#">Spiritual Tour</a></li>
        <li><a href="#">About Us</a></li>
  <li className="mobile-contact"><a href="#">Contact - Us</a></li>
      </ul>
      <a className={`navbar-contact font-inria-sans${open ? ' show' : ''}`} href="#">Contact - Us</a>
    </nav>
  );
}
