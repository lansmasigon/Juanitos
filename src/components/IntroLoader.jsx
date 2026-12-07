import React, { useEffect, useState } from 'react';

const BRAND_LETTERS = ['J', 'U', 'A', 'N', 'I', 'T', 'O', '’', 'S'];

export default function IntroLoader() {
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 1850);

    const unmountTimer = setTimeout(() => {
      setUnmounted(true);
    }, 2650);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (unmounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[var(--vermilion)] text-[var(--bone)] transition-[transform,opacity] duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform ${
        exiting ? 'translate-y-[-100%] pointer-events-none' : ''
      }`}
      aria-label="Loading Juanito's Resort"
      role="status"
    >
      <div className="pointer-events-none absolute inset-5 rounded-[22px] border-[1.5px] border-[rgba(246,237,232,0.26)] max-[560px]:inset-3 max-[560px]:rounded-2xl" aria-hidden="true"></div>

      <div className="relative z-[2] flex flex-col items-center px-6 text-center">
        <div
          className="mb-[18px] animate-[introEmblemIn_0.7s_cubic-bezier(0.16,1,0.3,1)_forwards_0.05s] opacity-0"
          aria-hidden="true"
        >
          <img src="/assets/logo-mark-bone.png" alt="" className="h-auto w-[clamp(64px,10vw,88px)]" />
        </div>

        <div className="inline-flex items-baseline justify-center gap-[clamp(2px,0.6vw,6px)] font-[var(--font-display)] text-[clamp(36px,6.8vw,76px)] font-extrabold leading-[1.02] tracking-[0.06em] text-[var(--bone)]" aria-label="Juanito's">
          {BRAND_LETTERS.map((char, index) => (
            <span key={index} className="inline-block overflow-hidden px-[1px] py-[2px]">
              <span
                className="inline-block animate-[spellLetter_0.58s_cubic-bezier(0.16,1,0.3,1)_forwards] opacity-0"
                style={{ animationDelay: `${0.16 + index * 0.08}s` }}
              >
                {char}
              </span>
            </span>
          ))}
        </div>

        <div className="relative my-[18px] h-[3px] w-[clamp(160px,28vw,260px)] overflow-hidden rounded-[999px] bg-[rgba(246,237,232,0.25)]" aria-hidden="true">
          <div className="h-full w-full origin-left scale-x-0 animate-[drawRule_1.2s_cubic-bezier(0.22,1,0.36,1)_forwards_0.2s] rounded-[999px] bg-[var(--bone)]"></div>
        </div>

        <span className="animate-[introSubIn_0.6s_ease_forwards_0.9s] font-[var(--font-mono)] text-[10.5px] font-medium uppercase tracking-[0.2em] text-[rgba(246,237,232,0.9)] opacity-0 max-[560px]:text-[9.5px] max-[560px]:tracking-[0.14em]">
          Resort · Hotel · Catering — Tangalan, Aklan
        </span>
      </div>
    </div>
  );
}
