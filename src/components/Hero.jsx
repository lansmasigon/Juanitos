import React from 'react';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-sun"></div>

      <div className="hero-peaks">
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="peak-back">
          <polygon points="0,420 0,260 180,150 340,240 520,110 700,230 880,90 1080,230 1260,140 1440,260 1440,420" fill="#8B4B24"/>
        </svg>
      </div>
      <div className="hero-peaks" style={{ marginTop: '-14%' }}>
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="peak-mid">
          <polygon points="0,420 0,320 220,180 400,300 620,140 820,290 1020,120 1240,290 1440,190 1440,420" fill="#5C3319"/>
          <polygon points="220,180 260,220 340,215 400,300 320,235 260,240" fill="#F7EFE0" opacity="0.85"/>
          <polygon points="620,140 660,190 750,182 820,290 720,205 655,208" fill="#F7EFE0" opacity="0.9"/>
          <polygon points="1020,120 1065,168 1150,160 1240,290 1130,190 1063,192" fill="#F7EFE0" opacity="0.9"/>
        </svg>
      </div>
      <div className="hero-peaks" style={{ marginTop: '-18%' }}>
        <svg viewBox="0 0 1440 300" preserveAspectRatio="none">
          <polygon points="0,300 0,220 240,120 460,210 700,90 940,200 1180,110 1440,210 1440,300" fill="#2A1810"/>
        </svg>
      </div>

      <div className="hero-content">
        <span className="eyebrow">Est. in the highlands</span>
        <h1>Where the mountain<br /><em>sets the table.</em></h1>
        <p className="hero-sub">Twenty rooms cut into the hillside, two function halls, and a kitchen that travels — Juanito's has hosted weddings, reunions, and quiet weekends for over 4 years.</p>
        <div className="hero-ctas">
          <a href="#stay" className="btn btn-primary">Check Room Availability</a>
          <a href="#dine" className="btn btn-ghost">Plan an Event</a>
        </div>
      </div>

      <div className="hero-strip">
        <div className="wrap">
          <span className="stat"><b>20</b> rooms &amp; suites</span>
          <span className="stat"><b>2</b> function hall, up to 100 pax</span>
          <span className="stat"><b>2022</b> — serving the people since</span>
          <span className="stat"><b>6+</b> areas to explore</span>
        </div>
      </div>
    </section>
  );
}
