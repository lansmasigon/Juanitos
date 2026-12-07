import React from 'react';

const AMENITIES = [
  {
    idx: '01',
    title: 'Adult & Kiddie Pool',
    sub: 'Safe shallow splash zone & full lap pool',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 16c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0" />
        <path d="M2 20c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0" />
        <path d="M6 12V6a2 2 0 014 0v6M14 12V6a2 2 0 014 0v6M6 9h4M14 9h4" />
      </svg>
    ),
  },
  {
    idx: '02',
    title: 'Function Hall',
    sub: 'Milagros Hall - seats up to 400 guests',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18M4 21V11a8 8 0 0116 0v10" />
        <path d="M9 21v-5a3 3 0 016 0v5" />
      </svg>
    ),
  },
  {
    idx: '03',
    title: 'Mountain-View Dining',
    sub: 'Fresh kitchen plates & full-service catering',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17h18M5 17a7 7 0 0114 0M12 10V7M10 7h4" />
        <path d="M4 20h16" />
      </svg>
    ),
  },
  {
    idx: '04',
    title: 'Free Wi-Fi Throughout',
    sub: 'Stay connected across rooms & halls',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 9.5a14 14 0 0120 0M5.5 13a9 9 0 0113 0M9 16.5a4.5 4.5 0 016 0" />
        <circle cx="12" cy="20" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    idx: '05',
    title: 'Free Parking, 60 Slots',
    sub: 'Spacious, accessible grounds for buses & cars',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="8" width="18" height="10" rx="2.5" />
        <path d="M6 8l1.5-3.5A2 2 0 019.3 3.5h5.4a2 2 0 011.8 1L18 8" />
        <circle cx="7.5" cy="18" r="1.5" />
        <circle cx="16.5" cy="18" r="1.5" />
      </svg>
    ),
  },
  {
    idx: '06',
    title: 'Kayak',
    sub: 'Outdoor water fun on the grounds',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15c4-4 12-4 16 0-4 4-12 4-16 0z" />
        <path d="M7 5l10 14M5 7l4-4M15 21l4-4" />
      </svg>
    ),
  },
];

export default function Gather() {
  return (
    <section className="reveal section-pad border-b border-[var(--border-subtle)] bg-[var(--bone-light)]" id="gather">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow section-eyebrow-centered">On the Grounds</span>
          <h2>Everything a stay or an event actually needs.</h2>
          <p>
            Thoughtful, practical amenities kept clean and ready for everyday families, weekend travelers, and big milestones alike.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-2 max-[900px]:gap-[14px] max-[560px]:grid-cols-1">
          {AMENITIES.map((item) => (
            <div
              className="group rounded-[18px] border-[1.5px] border-[var(--border-subtle)] bg-[var(--white)] px-6 py-[26px] text-left transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-y-[-3px] hover:border-[var(--vermilion)] hover:shadow-[0_14px_30px_rgba(27,22,20,0.06)] max-[560px]:p-5"
              key={item.idx}
            >
              <div className="mb-[18px] flex items-center justify-between">
                <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[14px] bg-[var(--vermilion-tint)] text-[var(--vermilion)] transition-[background,color] duration-300 group-hover:bg-[var(--vermilion)] group-hover:text-[var(--bone-light)]" aria-hidden="true">
                  <span className="h-[22px] w-[22px]">{item.icon}</span>
                </div>
                <span className="font-[var(--font-mono)] text-[11px] font-medium text-[var(--ink-muted)]">{item.idx}</span>
              </div>
              <h3 className="font-[var(--font-display)] text-[19px] font-bold leading-[1.25] text-[var(--ink)]">{item.title}</h3>
              <p className="mt-[6px] text-[13.8px] leading-[1.55] text-[var(--ink-soft)]">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
