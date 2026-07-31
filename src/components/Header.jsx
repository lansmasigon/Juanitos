import React from 'react';

export default function Header({ scrolled, menuOpen, toggleMenu, closeMenu }) {
  return (
    <header id="siteHeader" className={scrolled ? "scrolled" : ""}>
      <div className="wrap header-inner">
        <a href="#top" className="brand">
          <img src="/assets/logo.png" alt="Juanito's Resort Logo" className="brand-mark" style={{ objectFit: 'contain' }} />
          <span className="brand-text">
            <span className="name">Juanito's Resort</span>
            <span className="sub">Hotel, Resort &amp; Catering</span>
          </span>
        </a>

        <nav className={`primary-nav ${menuOpen ? "open" : ""}`} id="primaryNav">
          <ul>
            <li><a href="#stay" className="nav-link" onClick={closeMenu}>Stay</a></li>
            <li><a href="#dine" className="nav-link" onClick={closeMenu}>Dine &amp; Celebrate</a></li>
            <li><a href="#gather" className="nav-link" onClick={closeMenu}>Amenities</a></li>
            <li><a href="#guestbook" className="nav-link" onClick={closeMenu}>Guestbook</a></li>
            <li><a href="#reach" className="nav-link" onClick={closeMenu}>Contact</a></li>
          </ul>
        </nav>

        <div className="header-cta">
          <a href="#reach" className="btn btn-primary">Reserve</a>
          <button className={`menu-toggle ${menuOpen ? "open" : ""}`} onClick={toggleMenu} aria-label="Toggle menu" aria-expanded={menuOpen}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
