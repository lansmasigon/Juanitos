import React from 'react';

export default function Hero() {
  const primaryBtnClass =
    'inline-flex items-center justify-center gap-[9px] rounded-[999px] border-[1.5px] border-[var(--vermilion)] bg-[var(--vermilion)] px-[26px] py-[13px] font-[var(--font-display)] text-[13.5px] font-semibold tracking-[0.01em] text-white shadow-[0_8px_20px_rgba(222,42,9,0.22)] transition-[transform,background,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-y-[-2px] hover:border-[var(--vermilion-dark)] hover:bg-[var(--vermilion-dark)] hover:shadow-[0_12px_26px_rgba(222,42,9,0.3)] max-[768px]:w-full max-[768px]:px-5 max-[768px]:py-[13px]';
  const ghostBtnClass =
    'inline-flex items-center justify-center gap-[9px] rounded-[999px] border-[1.5px] border-[var(--border-strong)] bg-[rgba(255,255,255,0.88)] px-[26px] py-[13px] font-[var(--font-display)] text-[13.5px] font-semibold tracking-[0.01em] text-[var(--ink)] backdrop-blur-[10px] transition-[transform,background,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-y-[-2px] hover:border-[var(--vermilion)] hover:bg-[var(--white)] hover:text-[var(--vermilion)] hover:shadow-[0_8px_20px_rgba(27,22,20,0.08)] max-[768px]:w-full max-[768px]:px-5 max-[768px]:py-[13px]';

  return (
    <section
      className="relative flex min-h-screen min-h-svh w-full flex-col justify-center overflow-hidden bg-[var(--bone-light)] pb-16 pt-[94px] max-[768px]:justify-stretch max-[768px]:pb-7 max-[768px]:pt-[86px]"
      id="top"
    >
      <div className="absolute inset-0 z-[1] h-full w-full" aria-hidden="true">
        <img
          src="/assets/hero.jpg"
          alt="Aerial view of Juanito's Resort nestled in the green highlands of Tangalan"
          className="h-full w-full scale-[1.02] animate-[heroSlowZoom_24s_ease-out_forwards] object-cover object-[68%_center] saturate-[1.02] contrast-[1.03] max-[768px]:object-[56%_62%]"
        />
        <div
          className="absolute inset-0 max-[768px]:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(251, 248, 245, 0.92) 0%, rgba(246, 237, 232, 0.48) 18%, rgba(246, 237, 232, 0.04) 45%, rgba(27, 22, 20, 0.14) 84%, rgba(27, 22, 20, 0.34) 100%), linear-gradient(90deg, rgba(251, 248, 245, 0.97) 0%, rgba(246, 237, 232, 0.92) 34%, rgba(246, 237, 232, 0.58) 54%, rgba(246, 237, 232, 0.06) 76%, rgba(246, 237, 232, 0) 100%)',
          }}
        ></div>
        <div
          className="absolute inset-0 hidden max-[768px]:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(251, 248, 245, 0.96) 0%, rgba(246, 237, 232, 0.88) 32%, rgba(246, 237, 232, 0.22) 56%, rgba(27, 22, 20, 0.16) 78%, rgba(27, 22, 20, 0.54) 100%)',
          }}
        ></div>
      </div>

      <div className="wrap relative z-[5] w-full max-[768px]:flex max-[768px]:flex-1 max-[768px]:flex-col">
        <div className="max-w-[540px] text-left max-[768px]:flex max-[768px]:max-w-full max-[768px]:flex-1 max-[768px]:flex-col max-[768px]:items-start max-[768px]:justify-between">
          <div className="max-[768px]:max-w-[360px] max-[768px]:text-left">
            <h1 className="font-[var(--font-display)] text-[clamp(40px,5.2vw,64px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[var(--ink)] max-[768px]:text-[clamp(32px,8.6vw,44px)] max-[768px]:leading-[1.04]">
              <span className="block whitespace-nowrap">Where the mountain</span>
              <span className="block whitespace-nowrap">
                welcomes <span className="text-[var(--vermilion)]">everyone.</span>
              </span>
            </h1>
            <p className="mt-5 max-w-[460px] text-[15.5px] font-normal leading-[1.7] text-[var(--ink-soft)] max-[768px]:mt-3 max-[768px]:max-w-[330px] max-[768px]:text-[13.5px] max-[768px]:leading-[1.58]">
              Honest hillside rooms starting at ₱700, sunlit pools for the whole family, and a kitchen built for weddings, reunions, and easy weekends away.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 max-[768px]:mt-auto max-[768px]:w-full max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-[10px] max-[768px]:pt-6">
            <a href="#stay" className={primaryBtnClass} style={{ color: 'var(--white)' }}>See Rooms &amp; Rates</a>
            <a href="#dine" className={ghostBtnClass}>
              <span className="inline-flex h-[15px] w-[15px] items-center justify-center text-[var(--vermilion)]" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" className="h-[15px] w-[15px]">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M6.6 5.4L10.8 8L6.6 10.6V5.4Z" fill="currentColor" />
                </svg>
              </span>
              Explore The Pool
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
