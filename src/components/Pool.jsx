import React from 'react';

export default function Pool({ onSelectBooking }) {
  const handleSelect = (purpose, note) => {
    if (onSelectBooking) {
      onSelectBooking(purpose, note);
    }
  };

  return (
    <section
      className="reveal relative flex min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex-col items-center justify-start overflow-hidden border-b border-black/10 bg-[#FBF8F5] pt-14 pb-40 sm:pt-16 sm:pb-48 lg:pt-20 lg:pb-56"
      id="dine"
    >
      <div className="absolute inset-0 z-[1]" aria-hidden="true">
        <img
          src="/assets/pool.jpg"
          alt="Juanito's Resort swimming pool and Milagros Hall at sunset"
          className="h-full w-full object-cover object-[center_62%] contrast-[1.04] saturate-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 56% at 50% 26%, rgba(251, 248, 245, 0.92) 0%, rgba(246, 237, 232, 0.65) 55%, rgba(246, 237, 232, 0) 100%), linear-gradient(180deg, #FBF8F5 0%, rgba(251, 248, 245, 0.88) 18%, rgba(246, 237, 232, 0.44) 44%, rgba(246, 237, 232, 0.05) 68%, rgba(27, 22, 20, 0.2) 100%)',
          }}
        />
      </div>

      <div className="wrap relative z-[3] mx-auto flex max-w-[680px] flex-col items-center text-center">
        <span className="eyebrow section-eyebrow-centered">The Pool &amp; Pavilion</span>
        <h2 className="mt-3.5 text-center font-['Outfit'] text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.06] tracking-tight text-[#1B1614]">
          Highland waters guests love.<br />
          Sunset views for the whole family.
        </h2>
        <p className="mx-auto mt-3.5 max-w-[500px] text-center text-[15px] leading-relaxed text-[#433935]">
          Adult and kiddie pools framed by the Tangalan ridge and Milagros Hall — open for quick day passes, family picnics, and golden-hour celebrations.
        </p>

        <div className="mt-6 flex w-full max-w-[260px] sm:max-w-none flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <a
            href="#reach"
            className="btn btn-primary !text-white"
            onClick={() => handleSelect('Pool & cottage day pass', 'Inquiry for Pool Day Pass')}
          >
            Book a Day Pass <span aria-hidden="true">→</span>
          </a>
          <a
            href="#reach"
            className="btn btn-ghost"
            onClick={() => handleSelect('Pool & cottage day pass', 'Inquiry for Cottage Reservation')}
          >
            Reserve a Cottage
          </a>
        </div>

        <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-black/10 bg-white/80 px-4 py-1.5 font-['DM_Mono'] text-[11px] text-[#433935] backdrop-blur-md">
          <span>Adult &amp; Kiddie Pools</span>
          <span className="text-[#DE2A09]" aria-hidden="true">•</span>
          <span>Open Cottages</span>
          <span className="text-[#DE2A09]" aria-hidden="true">•</span>
          <span>Milagros Hall</span>
        </div>
      </div>
    </section>
  );
}
