import React from 'react';
import Waypoint from './Waypoint';

export default function Reach({ handleFormSubmit, btnText }) {
  return (
    <section className="reach section-pad reveal" id="reach">
      <Waypoint id="06" title={<><span style={{ color: '#FAF3E6' }}>Reach Us</span></>} />

      <div className="wrap reach-inner">
        <div className="reach-info">
          <span className="eyebrow" style={{ color: '#F2B807' }}><span></span>End of the trail</span>
          <h2 style={{ color: '#FAF3E6', marginTop: '14px', fontSize: 'clamp(28px,3.6vw,40px)' }}>Come find us at the ridge road.</h2>
          <p style={{ color: 'rgba(255,253,248,0.75)', marginTop: '16px', maxWidth: '400px' }}>Send a message or call ahead — most bookings are confirmed same day.</p>

          <div style={{ marginTop: '34px' }}>
            <div className="info-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s7-6.2 7-11.5A7 7 0 105 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>
              <div><b>Pudiot, Tangalan, Philippines, 5612</b><span>Aklan, Philippines</span></div>
            </div>
            <div className="info-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.99.36 1.96.68 2.9a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.18-1.18a2 2 0 012.11-.45c.94.32 1.91.55 2.9.68A2 2 0 0122 16.92z"/></svg>
              <div><b>0946 446 6444</b><a href="tel:09464466444">Front desk, 24 hours</a></div>
            </div>
            <div className="info-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 4h16v16H4z"/><path d="M4 4l8 9 8-9"/></svg>
              <div><b>stay@juanitosresort.ph</b><a href="mailto:stay@juanitosresort.ph">Reservations &amp; events</a></div>
            </div>
          </div>

          <div className="social-row">
            <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 22v-9h3l1-4h-4V7c0-1 .3-2 2-2h2V1.5C16.6 1.3 15.4 1 14 1c-3 0-5 1.8-5 5v3H6v4h3v9h4z"/></svg></a>
            <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
          </div>
        </div>

        <form className="book-form" id="bookForm" onSubmit={handleFormSubmit}>
          <h3>Send a booking request</h3>
          <p>No payment needed now — our team calls to confirm.</p>

          <div className="form-row">
            <div className="field"><label htmlFor="fname">Full name</label><input id="fname" type="text" required /></div>
            <div className="field"><label htmlFor="fphone">Phone</label><input id="fphone" type="tel" required /></div>
          </div>
          <div className="form-row">
            <div className="field"><label htmlFor="fdate">Check-in</label><input id="fdate" type="date" required /></div>
            <div className="field"><label htmlFor="fpurpose">Purpose</label>
              <select id="fpurpose">
                <option>Room stay</option>
                <option>Wedding / event</option>
                <option>Corporate function</option>
                <option>Catering only</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="field full"><label htmlFor="fnote">Notes</label><textarea id="fnote" rows="3" placeholder="Guest count, room type, hall preference..."></textarea></div>
          </div>
          <button type="submit" className="btn btn-primary">{btnText}</button>
        </form>
      </div>
    </section>
  );
}
