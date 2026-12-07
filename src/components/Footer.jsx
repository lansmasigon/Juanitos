import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-[var(--vermilion)] bg-[var(--ink-deep)] px-0 pb-[34px] pt-[58px] text-[rgba(246,237,232,0.72)]">
      <div className="wrap flex flex-wrap justify-between gap-9 border-b border-[rgba(246,237,232,0.12)] pb-[38px] max-[860px]:flex-col">
        <div>
          <a href="#top" className="group relative z-[200] flex items-center gap-[11px]">
            <img
              src="/assets/logo-badge.jpg"
              alt="Juanito's Resort emblem"
              className="h-[42px] w-[42px] shrink-0 rounded-[11px] object-cover shadow-[0_4px_12px_rgba(222,42,9,0.22)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[-2deg] group-hover:scale-[1.04]"
            />
            <span className="flex flex-col leading-[1.1]">
              <span className="font-[var(--font-display)] text-[19px] font-extrabold tracking-[-0.02em] text-[var(--bone-light)]">Juanito&apos;s Resort</span>
              <span className="mt-[2px] font-[var(--font-mono)] text-[9.5px] font-medium uppercase tracking-[0.08em] text-[rgba(246,237,232,0.64)]">Hotel, Resort &amp; Catering</span>
            </span>
          </a>
          <p className="mt-[14px] max-w-[290px] text-[13.5px] leading-[1.68] text-[rgba(246,237,232,0.65)]">
            A family-run mountain resort in Tangalan, Aklan - clean rooms, open pools, function halls, and honest catering built for everyone.
          </p>
        </div>

        <div className="flex flex-wrap gap-14 max-[860px]:gap-8">
          <div>
            <h4 className="mb-[14px] font-[var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--vermilion-light)]">Explore</h4>
            <a href="#stay" className="mb-[10px] block text-[13.5px] text-[rgba(246,237,232,0.78)] transition-colors duration-200 hover:text-white">Rooms &amp; Rates</a>
            <a href="#dine" className="mb-[10px] block text-[13.5px] text-[rgba(246,237,232,0.78)] transition-colors duration-200 hover:text-white">The Pool &amp; Pavilion</a>
            <a href="#gather" className="mb-[10px] block text-[13.5px] text-[rgba(246,237,232,0.78)] transition-colors duration-200 hover:text-white">Amenities</a>
            <a href="#guestbook" className="mb-[10px] block text-[13.5px] text-[rgba(246,237,232,0.78)] transition-colors duration-200 hover:text-white">Guestbook</a>
          </div>
          <div>
            <h4 className="mb-[14px] font-[var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--vermilion-light)]">Property</h4>
            <a href="#about" className="mb-[10px] block text-[13.5px] text-[rgba(246,237,232,0.78)] transition-colors duration-200 hover:text-white">Our Story</a>
            <a href="#reach" className="mb-[10px] block text-[13.5px] text-[rgba(246,237,232,0.78)] transition-colors duration-200 hover:text-white">Directions</a>
            <a href="#reach" className="mb-[10px] block text-[13.5px] text-[rgba(246,237,232,0.78)] transition-colors duration-200 hover:text-white">Book a Stay</a>
          </div>
          <div>
            <h4 className="mb-[14px] font-[var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--vermilion-light)]">Contact</h4>
            <a href="tel:09464466444" className="mb-[10px] block text-[13.5px] text-[rgba(246,237,232,0.78)] transition-colors duration-200 hover:text-white">0946 446 6444</a>
            <a href="mailto:stay@juanitosresort.ph" className="mb-[10px] block text-[13.5px] text-[rgba(246,237,232,0.78)] transition-colors duration-200 hover:text-white">stay@juanitosresort.ph</a>
          </div>
        </div>
      </div>

      <div className="wrap flex flex-wrap justify-between gap-[10px] pt-6 text-xs text-[rgba(246,237,232,0.55)]">
        <span>© 2026 Juanito&apos;s Resort. All rights reserved.</span>
        <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.08em]">Pudiot, Tangalan, Philippines</span>
      </div>
    </footer>
  );
}
