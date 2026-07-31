import React from 'react';
import Waypoint from './Waypoint';

export default function Gather() {
  return (
    <section className="gather section-pad reveal" id="gather">
      <Waypoint id="04" title="Gather" />

      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>On the grounds</span>
          <h2>Everything a stay or an event actually needs.</h2>
        </div>

        <div className="amenity-grid">
          <div className="amenity"><svg viewBox="0 0 24 24" fill="none" stroke="#7A4420" strokeWidth="1.6"><path d="M3 17h18M4 17V9a2 2 0 012-2h12a2 2 0 012 2v8M7 7V5m10 2V5"/></svg><span>Adult and Kiddie Pool</span></div>
          <div className="amenity"><svg viewBox="0 0 24 24" fill="none" stroke="#7A4420" strokeWidth="1.6"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M10 10v10"/></svg><span>Function Hall</span></div>
          <div className="amenity"><svg viewBox="0 0 24 24" fill="none" stroke="#7A4420" strokeWidth="1.6"><path d="M12 3l3 6h6l-5 4 2 7-6-4-6 4 2-7-5-4h6z"/></svg><span>Mountain-View Dining</span></div>
          <div className="amenity"><svg viewBox="0 0 24 24" fill="none" stroke="#7A4420" strokeWidth="1.6"><path d="M2 12a10 10 0 0120 0M5 12a7 7 0 0114 0M8 12a4 4 0 018 0M12 15v6"/></svg><span>Free Wi-Fi Throughout</span></div>
          <div className="amenity"><svg viewBox="0 0 24 24" fill="none" stroke="#7A4420" strokeWidth="1.6"><rect x="3" y="9" width="18" height="10" rx="2"/><circle cx="8" cy="19" r="1.5"/><circle cx="16" cy="19" r="1.5"/><path d="M6 9V6a2 2 0 012-2h8a2 2 0 012 2v3"/></svg><span>Free Parking, 60 Slots</span></div>
          <div className="amenity"><svg viewBox="0 0 24 24" fill="none" stroke="#7A4420" strokeWidth="1.6"><path d="M12 2a5 5 0 00-5 5c0 3 2 4 2 8h6c0-4 2-5 2-8a5 5 0 00-5-5z"/><path d="M9 19h6M10 22h4"/></svg><span>Kayak</span></div>
        </div>
      </div>
    </section>
  );
}
