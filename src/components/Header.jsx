import React from 'react';

export default function Header({ scrolled, menuOpen, toggleMenu, closeMenu }) {
  return (
    <header
      id="siteHeader"
      className={`fixed left-0 right-0 top-0 z-[100] border-b border-transparent py-[14px] transition-[background,padding,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled
          ? 'border-[rgba(27,22,20,0.09)] bg-[rgba(251,248,245,0.94)] py-[10px] shadow-[0_8px_28px_rgba(27,22,20,0.06)] backdrop-blur-[14px]'
          : ''
      }`}
    >
      <div className="wrap flex items-center justify-between gap-4">
        <a href="#top" className="group relative z-[200] flex items-center gap-[11px]" onClick={closeMenu}>
          <img
            src="/assets/logo-badge.jpg"
            alt="Juanito's Resort emblem"
            className="h-[42px] w-[42px] shrink-0 rounded-[11px] object-cover shadow-[0_4px_12px_rgba(222,42,9,0.22)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[-2deg] group-hover:scale-[1.04] max-[540px]:h-9 max-[540px]:w-9 max-[540px]:rounded-[9px]"
          />
          <span className="flex flex-col leading-[1.1]">
            <span className="font-[var(--font-display)] text-[19px] font-extrabold tracking-[-0.02em] text-[var(--ink)] max-[540px]:text-[16.5px]">Juanito&apos;s</span>
            <span className="mt-[2px] font-[var(--font-mono)] text-[9.5px] font-medium uppercase tracking-[0.08em] text-[var(--ink-muted)] max-[540px]:text-[8.5px]">Resort · Hotel · Catering</span>
          </span>
        </a>

        <nav
          className={`max-[900px]:fixed max-[900px]:inset-0 max-[900px]:z-[150] max-[900px]:flex max-[900px]:h-dvh max-[900px]:translate-x-full max-[900px]:items-center max-[900px]:justify-center max-[900px]:bg-[var(--vermilion)] max-[900px]:px-6 max-[900px]:py-[72px] max-[900px]:transition-transform max-[900px]:duration-[400ms] max-[900px]:ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? 'max-[900px]:translate-x-0' : ''
          }`}
          id="primaryNav"
          aria-label="Primary Navigation"
        >
          <ul className="flex items-center gap-[22px] max-[1040px]:gap-4 max-[900px]:flex-col max-[900px]:gap-5 max-[900px]:text-center">
            <li><a href="#top" className="relative whitespace-nowrap px-[2px] py-[6px] font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--ink)] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[var(--vermilion)] after:transition-[width] after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[var(--vermilion)] hover:after:w-full max-[900px]:font-[var(--font-display)] max-[900px]:text-[26px] max-[900px]:font-bold max-[900px]:text-[var(--bone)] max-[900px]:after:bg-[var(--bone)] max-[900px]:hover:text-white" onClick={closeMenu}>Home</a></li>
            <li><a href="#about" className="relative whitespace-nowrap px-[2px] py-[6px] font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--ink)] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[var(--vermilion)] after:transition-[width] after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[var(--vermilion)] hover:after:w-full max-[900px]:font-[var(--font-display)] max-[900px]:text-[26px] max-[900px]:font-bold max-[900px]:text-[var(--bone)] max-[900px]:after:bg-[var(--bone)] max-[900px]:hover:text-white" onClick={closeMenu}>Our Story</a></li>
            <li><a href="#stay" className="relative whitespace-nowrap px-[2px] py-[6px] font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--ink)] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[var(--vermilion)] after:transition-[width] after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[var(--vermilion)] hover:after:w-full max-[900px]:font-[var(--font-display)] max-[900px]:text-[26px] max-[900px]:font-bold max-[900px]:text-[var(--bone)] max-[900px]:after:bg-[var(--bone)] max-[900px]:hover:text-white" onClick={closeMenu}>Rooms</a></li>
            <li><a href="#dine" className="relative whitespace-nowrap px-[2px] py-[6px] font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--ink)] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[var(--vermilion)] after:transition-[width] after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[var(--vermilion)] hover:after:w-full max-[900px]:font-[var(--font-display)] max-[900px]:text-[26px] max-[900px]:font-bold max-[900px]:text-[var(--bone)] max-[900px]:after:bg-[var(--bone)] max-[900px]:hover:text-white" onClick={closeMenu}>The Pool</a></li>
            <li><a href="#gather" className="relative whitespace-nowrap px-[2px] py-[6px] font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--ink)] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[var(--vermilion)] after:transition-[width] after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[var(--vermilion)] hover:after:w-full max-[900px]:font-[var(--font-display)] max-[900px]:text-[26px] max-[900px]:font-bold max-[900px]:text-[var(--bone)] max-[900px]:after:bg-[var(--bone)] max-[900px]:hover:text-white" onClick={closeMenu}>Amenities</a></li>
            <li><a href="#guestbook" className="relative whitespace-nowrap px-[2px] py-[6px] font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--ink)] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[var(--vermilion)] after:transition-[width] after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[var(--vermilion)] hover:after:w-full max-[900px]:font-[var(--font-display)] max-[900px]:text-[26px] max-[900px]:font-bold max-[900px]:text-[var(--bone)] max-[900px]:after:bg-[var(--bone)] max-[900px]:hover:text-white" onClick={closeMenu}>Reviews</a></li>
            <li><a href="#reach" className="relative whitespace-nowrap px-[2px] py-[6px] font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--ink)] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[var(--vermilion)] after:transition-[width] after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[var(--vermilion)] hover:after:w-full max-[900px]:font-[var(--font-display)] max-[900px]:text-[26px] max-[900px]:font-bold max-[900px]:text-[var(--bone)] max-[900px]:after:bg-[var(--bone)] max-[900px]:hover:text-white" onClick={closeMenu}>Contact</a></li>
          </ul>
        </nav>

        <div className="flex items-center gap-3 max-[540px]:gap-[10px]">
          <a
            href="#reach"
            className="inline-flex items-center justify-center rounded-[999px] border-[1.5px] border-[var(--vermilion)] bg-[var(--vermilion)] px-5 py-[10px] font-[var(--font-display)] text-[13px] font-semibold tracking-[0.01em] text-white shadow-[0_8px_20px_rgba(222,42,9,0.22)] transition-[transform,background,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-y-[-2px] hover:border-[var(--vermilion-dark)] hover:bg-[var(--vermilion-dark)] hover:shadow-[0_12px_26px_rgba(222,42,9,0.3)] max-[540px]:px-[15px] max-[540px]:py-2 max-[540px]:text-xs"
            style={{ color: 'var(--white)' }}
          >
            Book Now
          </a>
          <button
            className="relative z-[200] hidden h-4 w-6 shrink-0 max-[900px]:block"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`absolute left-0 top-0 block h-[2px] w-full rounded-full transition-[transform,opacity,background] duration-300 ${menuOpen ? 'translate-y-[7px] rotate-45 bg-[var(--bone)]' : 'bg-[var(--ink)]'}`}></span>
            <span className={`absolute left-0 top-[7px] block h-[2px] w-full rounded-full transition-[transform,opacity,background] duration-300 ${menuOpen ? 'opacity-0 bg-[var(--bone)]' : 'bg-[var(--ink)]'}`}></span>
            <span className={`absolute left-0 top-[14px] block h-[2px] w-full rounded-full transition-[transform,opacity,background] duration-300 ${menuOpen ? 'translate-y-[-7px] -rotate-45 bg-[var(--bone)]' : 'bg-[var(--ink)]'}`}></span>
          </button>
        </div>
      </div>
    </header>
  );
}
