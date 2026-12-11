import React, { useEffect, useState } from 'react';

const BRAND_LETTERS = ['J', 'U', 'A', 'N', 'I', 'T', 'O', '’', 'S'];

export default function IntroLoader() {
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 1850);
    const unmountTimer = setTimeout(() => setUnmounted(true), 2650);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (unmounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#DE2A09] text-[#F6EDE8] transition-all duration-700 ease-out ${
        exiting
          ? 'pointer-events-none opacity-0 -translate-y-5 scale-[1.015]'
          : 'opacity-100 translate-y-0 scale-100'
      }`}
      aria-label="Loading Juanito's Resort"
      role="status"
    >
      <div
        className="pointer-events-none absolute inset-3 sm:inset-5 rounded-2xl sm:rounded-[22px] border-[1.5px] border-[#F6EDE8]/25"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div
          className="mb-4 opacity-0"
          style={{ animation: 'introEmblemIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards 0.05s' }}
          aria-hidden="true"
        >
          <img
            src="/assets/logo-mark-bone.png"
            alt=""
            className="h-auto w-16 sm:w-20"
          />
        </div>

        <div
          className="inline-flex items-baseline justify-center gap-0.5 sm:gap-1.5 font-['Outfit'] text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[0.06em] leading-none text-[#F6EDE8]"
          aria-label="Juanito's"
        >
          {BRAND_LETTERS.map((char, index) => (
            <span key={index} className="inline-block overflow-hidden py-0.5">
              <span
                className="inline-block opacity-0"
                style={{
                  animation: `spellLetter 0.58s cubic-bezier(0.16, 1, 0.3, 1) forwards ${0.16 + index * 0.08}s`,
                }}
              >
                {char}
              </span>
            </span>
          ))}
        </div>

        <div
          className="my-4 h-[3px] w-44 sm:w-64 overflow-hidden rounded-full bg-[#F6EDE8]/25"
          aria-hidden="true"
        >
          <div
            className="h-full w-full origin-left rounded-full bg-[#F6EDE8]"
            style={{ animation: 'drawRule 1.2s cubic-bezier(0.22, 1, 0.36, 1) both 0.2s' }}
          />
        </div>

        <span
          className="font-['DM_Mono'] text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6EDE8]/90 opacity-0"
          style={{ animation: 'introSubIn 0.6s ease forwards 0.9s' }}
        >
          Resort · Hotel · Catering — Tangalan, Aklan
        </span>
      </div>
    </div>
  );
}
