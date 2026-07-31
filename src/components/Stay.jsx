import React from 'react';
import Waypoint from './Waypoint';

export default function Stay() {
  return (
    <section className="stay section-pad reveal" id="stay">
      <Waypoint id="02" title="Stay" />

      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Rooms &amp; suites</span>
          <h2>Every room faces something worth looking at.</h2>
          <p>From single trailhead rooms to full family lodges — each is stocked, cleaned, and priced the same way every time.</p>
        </div>

        <div className="room-grid">

          <div className="room-card">
            <div className="room-visual" style={{ background: 'linear-gradient(160deg,#E8A64A,#C97A34)' }}>
              <svg viewBox="0 0 64 64" fill="none"><rect x="8" y="30" width="48" height="20" rx="2" fill="#FAF3E6"/><rect x="8" y="24" width="20" height="10" rx="2" fill="#F2B807"/><rect x="30" y="24" width="26" height="6" rx="2" fill="#F2B807" opacity="0.7"/><path d="M8 30V16" stroke="#2A1810" strokeWidth="2"/></svg>
            </div>
            <div className="room-body">
              <h3>Fan Room</h3>
              <div className="room-tags">1 to 2 pax</div>
              <p className="room-desc">Compact and quiet, tucked at the base of the property near the trail entrance. Best for solo travelers or short stays.</p>
              <div className="room-price"><span className="amt">₱700</span><span className="per">/ night</span></div>
            </div>
          </div>

          <div className="room-card">
            <div className="room-visual" style={{ background: 'linear-gradient(160deg,#F0B463,#A8551F)' }}>
              <svg viewBox="0 0 64 64" fill="none"><rect x="6" y="28" width="52" height="22" rx="2" fill="#FAF3E6"/><rect x="6" y="20" width="24" height="10" rx="2" fill="#F2B807"/><rect x="34" y="20" width="24" height="10" rx="2" fill="#F2B807"/><path d="M32 20V50" stroke="#2A1810" strokeWidth="1.5"/></svg>
            </div>
            <div className="room-body">
              <h3>Barkada Fan Room</h3>
              <div className="room-tags">3 to 4 pax</div>
              <p className="room-desc">A private balcony facing the north range, wood paneling, and a stocked kettle station. Our most booked room.</p>
              <div className="room-price"><span className="amt">₱900</span><span className="per">/ night</span></div>
            </div>
          </div>

          <div className="room-card">
            <div className="room-visual" style={{ background: 'linear-gradient(160deg,#D68A2D,#7A4420)' }}>
              <svg viewBox="0 0 64 64" fill="none"><polygon points="32,10 54,26 54,50 10,50 10,26" fill="#FAF3E6"/><rect x="26" y="36" width="12" height="14" fill="#2A1810"/><rect x="14" y="30" width="8" height="8" fill="#F2B807"/></svg>
            </div>
            <div className="room-body">
              <h3>Aircon Room</h3>
              <div className="room-tags">2 pax</div>
              <p className="room-desc">Top floor, floor-to-ceiling glass, a soaking tub, and the widest view on the property at sunrise.</p>
              <div className="room-price"><span className="amt">₱1,000</span><span className="per">/ night</span></div>
            </div>
          </div>

          <div className="room-card">
            <div className="room-visual" style={{ background: 'linear-gradient(160deg,#C97A34,#4A2A14)' }}>
              <svg viewBox="0 0 64 64" fill="none"><rect x="4" y="26" width="26" height="24" rx="2" fill="#FAF3E6"/><rect x="34" y="26" width="26" height="24" rx="2" fill="#FAF3E6" opacity="0.85"/><rect x="4" y="18" width="26" height="8" fill="#F2B807"/><rect x="34" y="18" width="26" height="8" fill="#F2B807" opacity="0.85"/></svg>
            </div>
            <div className="room-body">
              <h3>Aircon Room with Balcony</h3>
              <div className="room-tags">2 pax</div>
              <p className="room-desc">Two connecting rooms, a shared living nook, and a kitchenette — for reunions that need their own corner.</p>
              <div className="room-price"><span className="amt">₱1,200</span><span className="per">/ night</span></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
