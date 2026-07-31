import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-top">
        <div className="footer-brand">
          <a href="#top" className="brand">
            <img src="/assets/logo.png" alt="Juanito's Resort Logo" className="brand-mark" style={{ objectFit: 'contain' }} />
            <span className="brand-text">
              <span className="name">Juanito's Resort</span>
              <span className="sub" style={{ color: '#D68A2D' }}>Hotel, Resort &amp; Catering</span>
            </span>
          </a>
          <p>A family-run mountain resort — rooms, function halls, and full-service catering in the Highland District.</p>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <h4>Explore</h4>
            <a href="#stay">Rooms &amp; Suites</a>
            <a href="#dine">Dine &amp; Celebrate</a>
            <a href="#gather">Amenities</a>
            <a href="#guestbook">Guestbook</a>
          </div>
          <div className="footer-col">
            <h4>Property</h4>
            <a href="#about">Our Story</a>
            <a href="#reach">Directions</a>
            <a href="#reach">Careers</a>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <span style={{ display: 'block', marginBottom: '10px', fontSize: '14px' }}>0946 446 6444</span>
            <span style={{ display: 'block', fontSize: '14px' }}>stay@juanitosresort.ph</span>
          </div>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span>© 2026 Juanito's Resort. All rights reserved.</span>
        <span className="font-mono">Pudiot, Tangalan, Philippines</span>
      </div>
    </footer>
  );
}
