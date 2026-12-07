import React from 'react';

const REVIEWS = [
  {
    initial: 'G',
    author: 'Guest',
    tag: 'Verified Stay',
    quote:
      'Recommended resort in tangalan , and very accommodating staff ... Thank you po sa great service and good staffing ... Thank you so much juatinos farmville',
  },
  {
    initial: 'C',
    author: 'Client',
    tag: 'Event & Catering',
    quote:
      "Talaga naman super recommended do Juanito's. From the management and staff na sobrang buot. Plus abong manaming feedback from our guests nga manami do food. Thank you Juanito's! More clients to come.",
  },
  {
    initial: 'V',
    author: 'Visitor',
    tag: 'Family Day Trip',
    quote:
      'This is amazing place to stay!! We love to go back and stay in this resort. Very reasonable price, their hotel and food!! They have kids park also. For the big events, they have convention hall too!! Swimming pool and they have plenty of things to do there!!',
  },
];

function FiveStars() {
  return (
    <span className="inline-flex items-center gap-[3px] text-[var(--vermilion)]" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="h-[14px] w-[14px]">
          <path d="M8 1.3l2.06 4.18 4.61.67-3.33 3.25.79 4.59L8 11.82l-4.13 2.17.79-4.59L1.33 6.15l4.61-.67L8 1.3z" />
        </svg>
      ))}
    </span>
  );
}

export default function Guestbook() {
  return (
    <section className="reveal section-pad border-b border-[var(--border-subtle)] bg-[var(--bone)]" id="guestbook">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow section-eyebrow-centered">Guestbook</span>
          <h2>Notes left at the front desk.</h2>
          <p>
            Real words from families, travelers, and event hosts who spent time with us on the ridge.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-5 max-[860px]:grid-cols-1 max-[860px]:gap-4">
          {REVIEWS.map((review) => (
            <article
              className="flex flex-col justify-between rounded-[18px] border-[1.5px] border-[var(--border-subtle)] bg-[var(--white)] px-6 pb-6 pt-7 transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-y-[-4px] hover:border-[var(--vermilion)] hover:shadow-[0_16px_34px_rgba(27,22,20,0.07)]"
              key={review.author}
            >
              <div>
                <div className="mb-[14px] flex items-center justify-between">
                  <span className="block font-[var(--font-display)] text-[40px] font-extrabold leading-[0.7] text-[var(--vermilion)]" aria-hidden="true">&ldquo;</span>
                  <FiveStars />
                </div>
                <p className="text-[14.5px] leading-[1.68] text-[var(--ink-soft)]">&ldquo;{review.quote}&rdquo;</p>
              </div>

              <div className="mt-[22px] flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--vermilion)] font-[var(--font-display)] text-[15px] font-bold text-[var(--bone-light)]">{review.initial}</div>
                <div>
                  <b className="block font-[var(--font-display)] text-sm font-bold leading-[1.2] text-[var(--ink)]">{review.author}</b>
                  <span className="mt-[2px] block font-[var(--font-mono)] text-[10.5px] text-[var(--ink-muted)]">{review.tag}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
