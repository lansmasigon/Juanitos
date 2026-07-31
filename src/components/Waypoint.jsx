import React from 'react';

export default function Waypoint({ id, title }) {
  return (
    <div className="waypoint">
      <svg className="flag" viewBox="0 0 24 24" fill="none"><path d="M5 21V4M5 4L18 8L5 13" stroke="#D68A2D" strokeWidth="1.6" strokeLinejoin="round" fill="#F2B807"/></svg>
      <span className="label">Waypoint {id} — <b>{title}</b></span>
    </div>
  );
}
