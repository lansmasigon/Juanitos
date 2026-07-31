import React from 'react';
import Waypoint from './Waypoint';

export default function Guestbook() {
  return (
    <section className="guestbook section-pad reveal" id="guestbook">
      <Waypoint id="05" title="The Guestbook" />

      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>What guests write down</span>
          <h2>Notes left at the front desk.</h2>
        </div>

        <div className="quote-grid">
          <div className="quote-card">
            <span className="mark">"</span>
            <p>Recommended resort in tangalan , and very accommodating staff ... Thank you po sa great service and good staffing ... Thank you so much juatinos farmville</p>
            <div className="quote-who">
              <div className="quote-avatar">G</div>
              <div><b>Guest</b><span>⭐⭐⭐⭐⭐</span></div>
            </div>
          </div>
          <div className="quote-card">
            <span className="mark">"</span>
            <p>Talaga naman super recommended do Juanito's. From the management and staff na sobrang buot. Plus abong manaming feedback from our guests nga manami do food. Thank you Juanito's! More clients to come.</p>
            <div className="quote-who">
              <div className="quote-avatar">C</div>
              <div><b>Client</b><span>⭐⭐⭐⭐⭐</span></div>
            </div>
          </div>
          <div className="quote-card">
            <span className="mark">"</span>
            <p>This is amazing place to stay!! We love to go back and stay in this resort. Very reasonable price, their hotel and food!! They have kids park also. For the big events, they have convention hall too!! Swimming pool and they have plenty of things to do there!!</p>
            <div className="quote-who">
              <div className="quote-avatar">V</div>
              <div><b>Visitor</b><span>⭐⭐⭐⭐⭐</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
