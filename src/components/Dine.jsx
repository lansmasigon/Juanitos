import React from 'react';

export default function Dine({ onSelectBooking }) {
  const handleSelect = (purpose, note) => {
    if (onSelectBooking) {
      onSelectBooking(purpose, note);
    }
  };

  const primaryBtnClass =
    'inline-flex items-center justify-center gap-[9px] rounded-[999px] border-[1.5px] border-[var(--vermilion)] bg-[var(--vermilion)] px-[26px] py-[13px] font-[var(--font-display)] text-[13.5px] font-semibold tracking-[0.01em] text-[var(--bone-light)] shadow-[0_8px_20px_rgba(222,42,9,0.22)] transition-[transform,background,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-y-[-2px] hover:border-[var(--vermilion-dark)] hover:bg-[var(--vermilion-dark)] hover:shadow-[0_12px_26px_rgba(222,42,9,0.3)] max-[560px]:w-full';
  const ghostBtnClass =
    'inline-flex items-center justify-center gap-[9px] rounded-[999px] border-[1.5px] border-[var(--border-strong)] bg-[rgba(255,255,255,0.88)] px-[26px] py-[13px] font-[var(--font-display)] text-[13.5px] font-semibold tracking-[0.01em] text-[var(--ink)] backdrop-blur-[10px] transition-[transform,background,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-y-[-2px] hover:border-[var(--vermilion)] hover:bg-[var(--white)] hover:text-[var(--vermilion)] hover:shadow-[0_8px_20px_rgba(27,22,20,0.08)] max-[560px]:w-full';

  return (
    <section
      className="relative flex min-h-[560px] flex-col items-center justify-start overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bone-light)] px-0 pb-[220px] pt-[78px] max-[960px]:min-h-[500px] max-[960px]:pb-[185px] max-[960px]:pt-16 max-[560px]:min-h-[460px] max-[560px]:pb-[155px] max-[560px]:pt-[52px]"
      id="dine"
    >
      <div className="absolute inset-0 z-[1]" aria-hidden="true">
        <img
          src="/assets/pool.jpg"
          alt="Juanito's Resort swimming pool and Milagros Hall at sunset"
          className="h-full w-full object-cover object-[center_62%] saturate-[1.04] contrast-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 56% at 50% 26%, rgba(251, 248, 245, 0.92) 0%, rgba(246, 237, 232, 0.65) 55%, rgba(246, 237, 232, 0) 100%), linear-gradient(180deg, var(--bone-light) 0%, rgba(251, 248, 245, 0.88) 18%, rgba(246, 237, 232, 0.44) 44%, rgba(246, 237, 232, 0.05) 68%, rgba(27, 22, 20, 0.2) 100%)',
          }}
        ></div>
      </div>

      <div className="wrap relative z-[3] mx-auto max-w-[660px] text-center">
        <span className="eyebrow section-eyebrow-centered">The Pool &amp; Pavilion</span>
        <h2 className="mt-[14px] font-[var(--font-display)] text-[clamp(30px,4vw,48px)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[var(--ink)]">
          Highland waters guests love.<br />
          Sunset views for the whole family.
        </h2>
        <p className="mx-auto mt-[14px] max-w-[500px] text-[15px] leading-[1.68] text-[var(--ink-soft)]">
          Adult and kiddie pools framed by the Tangalan ridge and Milagros Hall - open for quick day passes, family picnics, and golden-hour celebrations.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 max-[560px]:mx-auto max-[560px]:max-w-[260px] max-[560px]:flex-col max-[560px]:items-stretch">
          <a
            href="#reach"
            className={primaryBtnClass}
            onClick={() => handleSelect('Pool & cottage day pass', 'Inquiry for Pool Day Pass')}
          >
            Book a Day Pass <span aria-hidden="true">→</span>
          </a>
          <a
            href="#reach"
            className={ghostBtnClass}
            onClick={() => handleSelect('Pool & cottage day pass', 'Inquiry for Cottage Reservation')}
          >
            Reserve a Cottage
          </a>
        </div>

        <div className="mt-[18px] inline-flex flex-wrap items-center justify-center gap-[10px] rounded-[999px] border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.82)] px-4 py-[7px] font-[var(--font-mono)] text-[11px] text-[var(--ink-soft)] backdrop-blur-[10px]">
          <span>Adult &amp; Kiddie Pools</span>
          <span className="text-[var(--vermilion)]" aria-hidden="true">•</span>
          <span>Open Cottages</span>
          <span className="text-[var(--vermilion)]" aria-hidden="true">•</span>
          <span>Milagros Hall</span>
        </div>
      </div>
    </section>
  );
}
