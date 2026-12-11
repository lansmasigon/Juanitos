import React from 'react';

export default function Reach({
  handleFormSubmit,
  btnText,
  purpose,
  setPurpose,
  notes,
  setNotes,
  selectedRoom,
}) {
  const primaryBtnClass =
    'inline-flex w-full items-center justify-center gap-[9px] rounded-[999px] border-[1.5px] border-[var(--vermilion)] bg-[var(--vermilion)] px-6 py-[11px] font-[var(--font-display)] text-[13px] font-semibold tracking-[0.01em] text-white shadow-[0_8px_20px_rgba(222,42,9,0.22)] transition-[transform,background,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-y-[-2px] hover:border-[var(--vermilion-dark)] hover:bg-[var(--vermilion-dark)] hover:shadow-[0_12px_26px_rgba(222,42,9,0.3)]';

  return (
    <section className="reveal bg-[var(--bone-light)] py-14 text-[var(--ink)] max-[860px]:py-10" id="reach">
      <div className="wrap">
        <div className="grid [grid-template-columns:0.94fr_1.06fr] overflow-hidden rounded-[26px] border-[1.5px] border-[var(--border-subtle)] bg-[var(--white)] shadow-[0_24px_54px_rgba(27,22,20,0.08)] max-[860px]:grid-cols-1">
          <div className="relative flex flex-col bg-[var(--vermilion)] px-[30px] py-8 text-[var(--bone)] max-[860px]:px-6 max-[860px]:py-7 max-[540px]:px-[16px] max-[540px]:py-6">
            <div className="flex items-center gap-3">
              <img src="/assets/logo-mark-bone.png" alt="" aria-hidden="true" className="h-auto w-[34px] shrink-0" />
              <span className="rounded-[999px] bg-[rgba(246,237,232,0.16)] px-3 py-[5px] font-[var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--bone)]">Reservations &amp; Inquiries</span>
            </div>

            <h2 className="mt-4 text-[clamp(24px,2.7vw,32px)] font-extrabold leading-[1.1] !text-white">Come find us at the ridge road.</h2>
            <p className="mt-2 max-w-[340px] text-[13.5px] leading-[1.6] text-[rgba(246,237,232,0.9)]">
              Send a message or call ahead - most bookings are confirmed same day, with no upfront payment required to hold your date.
            </p>

            <div className="mt-5 border-t border-[rgba(246,237,232,0.24)] pt-5">
              <div className="mb-4 flex items-start gap-[12px]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="mt-[2px] h-5 w-5 shrink-0 text-[var(--bone-light)]">
                  <path d="M12 21s7-6.2 7-11.5A7 7 0 105 9.5C5 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                <div>
                  <b className="mb-[2px] block break-words font-[var(--font-display)] text-[15px] font-bold text-[var(--bone-light)]">Pudiot, Tangalan, Philippines, 5612</b>
                  <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.06em] text-[rgba(246,237,232,0.82)]">Aklan, Philippines</span>
                </div>
              </div>
              <div className="mb-4 flex items-start gap-[12px]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="mt-[2px] h-5 w-5 shrink-0 text-[var(--bone-light)]">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.99.36 1.96.68 2.9a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.18-1.18a2 2 0 012.11-.45c.94.32 1.91.55 2.9.68A2 2 0 0122 16.92z" />
                </svg>
                <div>
                  <b className="mb-[2px] block break-words font-[var(--font-display)] text-[15px] font-bold text-[var(--bone-light)]">0946 446 6444</b>
                  <a href="tel:09464466444" className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.06em] text-[rgba(246,237,232,0.82)] hover:text-[var(--white)] hover:underline">Front desk, 24 hours</a>
                </div>
              </div>
              <div className="flex items-start gap-[14px]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="mt-[2px] h-5 w-5 shrink-0 text-[var(--bone-light)]">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="M4 7l8 6 8-6" />
                </svg>
                <div>
                  <b className="mb-[2px] block break-words font-[var(--font-display)] text-[15px] font-bold text-[var(--bone-light)]">stay@juanitosresort.ph</b>
                  <a href="mailto:stay@juanitosresort.ph" className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.06em] text-[rgba(246,237,232,0.82)] hover:text-[var(--white)] hover:underline">Reservations &amp; events</a>
                </div>
              </div>
            </div>

            <div className="mt-auto flex gap-[10px] pt-5">
              <a href="#reach" aria-label="Facebook" className="flex h-[38px] w-[38px] items-center justify-center rounded-full border-[1.5px] border-[rgba(246,237,232,0.38)] text-[var(--bone-light)] transition-all duration-200 hover:border-[var(--bone-light)] hover:bg-[var(--bone-light)] hover:text-[var(--vermilion)]">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M13 22v-9h3l1-4h-4V7c0-1 .3-2 2-2h2V1.5C16.6 1.3 15.4 1 14 1c-3 0-5 1.8-5 5v3H6v4h3v9h4z" />
                </svg>
              </a>
              <a href="#reach" aria-label="Instagram" className="flex h-[38px] w-[38px] items-center justify-center rounded-full border-[1.5px] border-[rgba(246,237,232,0.38)] text-[var(--bone-light)] transition-all duration-200 hover:border-[var(--bone-light)] hover:bg-[var(--bone-light)] hover:text-[var(--vermilion)]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          <form className="bg-[var(--white)] px-[30px] py-8 text-[var(--ink)] max-[860px]:px-6 max-[860px]:py-7 max-[540px]:px-[16px] max-[540px]:py-6" id="bookForm" onSubmit={handleFormSubmit}>
            <span className="eyebrow">Quick Request</span>
            <h3 className="mb-1 mt-[12px] font-[var(--font-display)] text-[24px] font-bold">Send a booking request</h3>
            <p className="mb-5 text-[13px] text-[var(--ink-muted)]">No payment needed now - our team calls or messages to confirm.</p>

            <div className="mb-[10px] grid grid-cols-2 gap-[10px] max-[860px]:mb-3 max-[860px]:grid-cols-1 max-[860px]:gap-3">
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="fname" className="font-[var(--font-display)] text-xs font-semibold text-[var(--ink)]">Full name</label>
                <input id="fname" type="text" placeholder="Juan Dela Cruz" required className="w-full rounded-[12px] border-[1.5px] border-[var(--border-subtle)] bg-[var(--bone-light)] px-[12px] py-[9px] text-[13px] text-[var(--ink)] transition-[border-color,background,box-shadow] duration-200 focus:border-[var(--vermilion)] focus:bg-[var(--white)] focus:shadow-[0_0_0_3px_var(--vermilion-tint)] focus:outline-none" />
              </div>
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="fphone" className="font-[var(--font-display)] text-xs font-semibold text-[var(--ink)]">Phone</label>
                <input id="fphone" type="tel" placeholder="09XX XXX XXXX" required className="w-full rounded-[12px] border-[1.5px] border-[var(--border-subtle)] bg-[var(--bone-light)] px-[12px] py-[9px] text-[13px] text-[var(--ink)] transition-[border-color,background,box-shadow] duration-200 focus:border-[var(--vermilion)] focus:bg-[var(--white)] focus:shadow-[0_0_0_3px_var(--vermilion-tint)] focus:outline-none" />
              </div>
            </div>
            <div className="mb-[10px] grid grid-cols-2 gap-[10px] max-[860px]:mb-3 max-[860px]:grid-cols-1 max-[860px]:gap-3">
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="fdate" className="font-[var(--font-display)] text-xs font-semibold text-[var(--ink)]">Check-in / Event date</label>
                <input id="fdate" type="date" required className="w-full rounded-[12px] border-[1.5px] border-[var(--border-subtle)] bg-[var(--bone-light)] px-[12px] py-[9px] text-[13px] text-[var(--ink)] transition-[border-color,background,box-shadow] duration-200 focus:border-[var(--vermilion)] focus:bg-[var(--white)] focus:shadow-[0_0_0_3px_var(--vermilion-tint)] focus:outline-none" />
              </div>
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="fpurpose" className="font-[var(--font-display)] text-xs font-semibold text-[var(--ink)]">Purpose</label>
                <select
                  id="fpurpose"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full rounded-[12px] border-[1.5px] border-[var(--border-subtle)] bg-[var(--bone-light)] px-[12px] py-[9px] text-[13px] text-[var(--ink)] transition-[border-color,background,box-shadow] duration-200 focus:border-[var(--vermilion)] focus:bg-[var(--white)] focus:shadow-[0_0_0_3px_var(--vermilion-tint)] focus:outline-none"
                >
                  <option>Room stay</option>
                  <option>Pool &amp; cottage day pass</option>
                  <option>Wedding / event</option>
                  <option>Corporate function</option>
                  <option>Catering only</option>
                </select>
              </div>
            </div>
            <div className="mb-[12px] grid grid-cols-2 gap-[10px] max-[860px]:mb-3 max-[860px]:grid-cols-1 max-[860px]:gap-3">
              <div className="col-span-2 flex flex-col gap-[6px] max-[860px]:col-span-1">
                <label htmlFor="fnote" className="font-[var(--font-display)] text-xs font-semibold text-[var(--ink)]">Notes</label>
                <textarea
                  id="fnote"
                  rows="3"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    selectedRoom
                      ? `Interested in ${selectedRoom} — add guest count, check-in details...`
                      : 'Guest count, room type, hall preference...'
                  }
                  className="w-full rounded-[12px] border-[1.5px] border-[var(--border-subtle)] bg-[var(--bone-light)] px-[12px] py-[9px] text-[13px] text-[var(--ink)] transition-[border-color,background,box-shadow] duration-200 focus:border-[var(--vermilion)] focus:bg-[var(--white)] focus:shadow-[0_0_0_3px_var(--vermilion-tint)] focus:outline-none"
                ></textarea>
              </div>
            </div>
            <button
              type="submit"
              className={primaryBtnClass}
              style={{ backgroundColor: 'var(--vermilion)', borderColor: 'var(--vermilion)', color: 'var(--white)' }}
            >
              {btnText}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
