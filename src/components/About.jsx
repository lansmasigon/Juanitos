import React from 'react';

export default function About() {
  return (
    <section className="reveal section-pad border-b border-[var(--border-subtle)] bg-[var(--white)]" id="about">
      <div className="wrap grid items-center gap-14 [grid-template-columns:1.05fr_0.95fr] max-[860px]:grid-cols-1 max-[860px]:gap-9">
        <div>
          <span className="eyebrow">Our Story</span>
          <h2 className="mt-[14px] text-[clamp(30px,3.5vw,44px)] leading-[1.08]">Built into the hillside, made for everyone.</h2>
          <p className="mt-[18px] max-w-[480px] text-[15.5px] leading-[1.72] text-[var(--ink-soft)] max-[860px]:max-w-full">
            Juanito&apos;s began as a single guesthouse and a family stove. Years later it&apos;s still the same welcoming idea, just with more room to share - honest accommodations for every budget, a kitchen that cooks for your table or brings the feast to your venue, and local staff who greet you like family.
          </p>
          <div className="mt-[30px] grid max-w-[480px] grid-cols-2 gap-[14px] max-[860px]:max-w-full max-[480px]:gap-[10px]">
            <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bone-light)] px-5 py-[18px] transition-[border-color,transform] duration-200 hover:translate-y-[-2px] hover:border-[var(--border-brand)] max-[480px]:px-4 max-[480px]:py-[14px]">
              <b className="block font-[var(--font-display)] text-[30px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[var(--vermilion)] max-[480px]:text-2xl">26 yrs</b>
              <span className="mt-[5px] block text-[13px] font-medium text-[var(--ink-soft)]">Family-run, since 1998</span>
            </div>
            <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bone-light)] px-5 py-[18px] transition-[border-color,transform] duration-200 hover:translate-y-[-2px] hover:border-[var(--border-brand)] max-[480px]:px-4 max-[480px]:py-[14px]">
              <b className="block font-[var(--font-display)] text-[30px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[var(--vermilion)] max-[480px]:text-2xl">400</b>
              <span className="mt-[5px] block text-[13px] font-medium text-[var(--ink-soft)]">Guests, largest function hall</span>
            </div>
            <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bone-light)] px-5 py-[18px] transition-[border-color,transform] duration-200 hover:translate-y-[-2px] hover:border-[var(--border-brand)] max-[480px]:px-4 max-[480px]:py-[14px]">
              <b className="block font-[var(--font-display)] text-[30px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[var(--vermilion)] max-[480px]:text-2xl">4.8 ★</b>
              <span className="mt-[5px] block text-[13px] font-medium text-[var(--ink-soft)]">Average guest rating</span>
            </div>
            <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bone-light)] px-5 py-[18px] transition-[border-color,transform] duration-200 hover:translate-y-[-2px] hover:border-[var(--border-brand)] max-[480px]:px-4 max-[480px]:py-[14px]">
              <b className="block font-[var(--font-display)] text-[30px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[var(--vermilion)] max-[480px]:text-2xl">12 km</b>
              <span className="mt-[5px] block text-[13px] font-medium text-[var(--ink-soft)]">From the city center</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center max-[860px]:order-[-1]">
          <div className="relative aspect-[4/4.4] w-full max-w-[440px] overflow-hidden rounded-t-[240px] rounded-b-[26px] border-4 border-[var(--bone)] bg-[var(--bone)] shadow-[0_24px_54px_rgba(27,22,20,0.1)] max-[860px]:max-w-[380px] max-[860px]:aspect-[4/3.8]">
            <img
              src="/assets/hero.jpg"
              alt="Aerial view of Juanito's Resort in the Tangalan hillside"
              className="h-full w-full object-cover object-[center_45%] transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(27, 22, 20, 0.02) 35%, rgba(27, 22, 20, 0.72) 100%)',
              }}
            ></div>
            <div className="absolute bottom-5 left-5 right-5 z-[2] flex items-center gap-[14px] rounded-[18px] bg-[var(--vermilion)] px-[18px] py-[14px] text-[var(--bone)] shadow-[0_10px_24px_rgba(222,42,9,0.32)]">
              <img src="/assets/logo-mark-bone.png" alt="" aria-hidden="true" className="h-auto w-[34px] shrink-0" />
              <div>
                <span className="block font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[rgba(246,237,232,0.85)]">Est. 1998 · Tangalan, Aklan</span>
                <span className="mt-[1px] block font-[var(--font-display)] text-[16.5px] font-bold text-[var(--bone-light)]">Juanito&apos;s Highland Grounds</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
