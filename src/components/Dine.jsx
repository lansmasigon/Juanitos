import React from 'react';
import Waypoint from './Waypoint';

export default function Dine() {
  return (
    <section className="dine section-pad reveal" id="dine">
      <Waypoint id="03" title={<><span style={{ color: '#B8AE9E' }}>Dine &amp; Celebrate</span></>} />

      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Catering &amp; function halls</span>
          <h2>The kitchen stays, or it comes to you.</h2>
          <p>Juanito's Kitchen runs the in-house restaurant, all three function halls, and off-site catering across the valley — same recipes, same crew, wherever the event is.</p>
        </div>

        <div className="menu-tracks">
          <div className="menu-track">
            <h3>Entrance & Pool</h3>
            <div className="menu-item"><span className="mi-name">Adult</span><span className="mi-dots"></span><span className="mi-price">₱40</span></div>
            <div className="menu-item"><span className="mi-name">Senior & PWD (w/ I.D.)</span><span className="mi-dots"></span><span className="mi-price">₱40</span></div>
            <div className="menu-item"><span className="mi-name">Children (5-10 yrs)</span><span className="mi-dots"></span><span className="mi-price">₱40</span></div>
            <div className="menu-item"><span className="mi-name">Children (below 5 yrs)</span><span className="mi-dots"></span><span className="mi-price">Free</span></div>
          </div>
          <div className="menu-track">
            <h3>Cottage</h3>
            <div className="menu-item"><span className="mi-name">Big (12 - 16 pax)</span><span className="mi-dots"></span><span className="mi-price">₱600</span></div>
            <div className="menu-item"><span className="mi-name">Medium (10 - 12 pax)</span><span className="mi-dots"></span><span className="mi-price">₱350</span></div>
            <div className="menu-item"><span className="mi-name">Umbrella (up to 5 pax)</span><span className="mi-dots"></span><span className="mi-price">₱200</span></div>
            <div className="menu-item"><span className="mi-name" style={{ whiteSpace: 'normal', paddingRight: '1rem' }}>Covered Court (Milagros Hall)</span><span className="mi-dots"></span><span className="mi-price">₱100/pax<span className="mi-note">Min 60 pax. Includes entrance fee, pool, chairs & tables.</span></span></div>
          </div>
          <div className="menu-track">
            <h3>Menu highlights</h3>
            <div className="menu-item"><span className="mi-name">Fried Chicken (Whole)</span><span className="mi-dots"></span><span className="mi-price">₱388</span></div>
            <div className="menu-item"><span className="mi-name">Crispy Pata</span><span className="mi-dots"></span><span className="mi-price">₱448</span></div>
            <div className="menu-item"><span className="mi-name">Sizzling Pork Sisig</span><span className="mi-dots"></span><span className="mi-price">₱138</span></div>
            <div className="menu-item"><span className="mi-name">Tapsilog</span><span className="mi-dots"></span><span className="mi-price">₱88</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
