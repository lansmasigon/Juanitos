import React from 'react';
import Waypoint from './Waypoint';

export default function About() {
  return (
    <section className="about section-pad reveal" id="about">
      <Waypoint id="01" title="The Welcome" />

      <div className="wrap about-inner">
        <div className="about-copy">
          <span className="eyebrow">Two peaks, one welcome</span>
          <h2>Built into the hillside, run like a household.</h2>
          <p>Juanito's began as a single guesthouse and a family stove. Three years later it's still the same idea, just bigger — rooms that cater the people, a dining room that cooks for you or ships out to your own venue, and staff who've worked here long enough to remember your name by your second stay.</p>
          <div className="about-facts">
            <div className="fact"><b>26yrs</b><span>Family-run, since 1998</span></div>
            <div className="fact"><b>400</b><span>Guests, largest function hall</span></div>
            <div className="fact"><b>4.8★</b><span>Average guest rating</span></div>
            <div className="fact"><b>12km</b><span>From the city center</span></div>
          </div>
        </div>
        <div className="about-graphic">
          <svg viewBox="0 0 500 500" className="topo">
            <g fill="none" stroke="#FAF3E6" strokeWidth="1.5">
              <path d="M-20 380 Q 120 300 250 350 T 520 300"/>
              <path d="M-20 340 Q 120 260 250 310 T 520 260"/>
              <path d="M-20 300 Q 120 220 250 270 T 520 220"/>
              <path d="M-20 260 Q 120 180 250 230 T 520 180"/>
              <path d="M-20 220 Q 120 140 250 190 T 520 140"/>
            </g>
          </svg>
          <svg viewBox="0 0 500 500" style={{ position: 'absolute', inset: '0' }}>
            <polygon points="130,340 210,180 260,260 330,140 410,340" fill="#2A1810" opacity="0.9"/>
            <polygon points="200,220 210,180 225,205" fill="#FAF3E6" opacity="0.95"/>
            <polygon points="315,190 330,140 350,180" fill="#FAF3E6" opacity="0.95"/>
            <circle cx="330" cy="140" r="4" fill="#F2B807"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
