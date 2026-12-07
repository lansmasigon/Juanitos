import React from 'react';

const ROOMS = [
  {
    num: '01',
    capacity: '1–2 Guests',
    name: 'Fan Room',
    desc: 'Compact and quiet, tucked at the base of the property near the trail entrance. Ideal for solo travelers or short overnight stays.',
    price: '₱700',
    featured: false,
  },
  {
    num: '02',
    capacity: '3–4 Guests',
    badge: 'Most Booked',
    name: 'Barkada Fan Room',
    desc: 'A private balcony facing the north range, warm wood paneling, and a stocked kettle station. Built for friends and small families.',
    price: '₱900',
    featured: true,
  },
  {
    num: '03',
    capacity: '2 Guests',
    name: 'Aircon Room',
    desc: 'Top-floor calm with floor-to-ceiling glass, a soaking tub, and the widest sunrise view across the Tangalan hillside.',
    price: '₱1,000',
    featured: false,
  },
  {
    num: '04',
    capacity: '2 Guests',
    name: 'Aircon Room with Balcony',
    desc: 'Two connecting spaces, a shared living nook, and a kitchenette - plenty of breathing room for families and reunions.',
    price: '₱1,200',
    featured: false,
  },
];

export default function Stay({ onSelectBooking }) {
  const handleReserveClick = (roomName) => {
    if (onSelectBooking) {
      onSelectBooking('Room stay', `Interested in: ${roomName}`);
    }
  };

  return (
    <section className="reveal section-pad border-b border-[var(--border-subtle)] bg-[var(--bone)]" id="stay">
      <div className="wrap">
        <div className="flex items-end justify-between gap-8 max-[860px]:flex-col max-[860px]:items-start max-[860px]:gap-[14px]">
          <div>
            <span className="eyebrow">Rooms &amp; Rates</span>
            <h2 className="mt-[14px] max-w-[500px] text-[clamp(30px,3.5vw,44px)] font-bold leading-[1.08]">Clean, sunlit rooms priced honestly for everyone.</h2>
          </div>
          <p className="max-w-[390px] text-[15px] leading-[1.65] text-[var(--ink-soft)] max-[860px]:max-w-full">
            From solo trailhead rooms to family and barkada spaces - transparent nightly rates with Wi-Fi and parking included.
          </p>
        </div>

        <div className="mt-[38px] grid grid-cols-4 gap-[18px] max-[1060px]:grid-cols-2 max-[580px]:grid-cols-1 max-[580px]:gap-[14px]">
          {ROOMS.map((room) => (
            <article
              key={room.num}
              className={`group relative flex flex-col justify-between rounded-[18px] border-[1.5px] bg-[var(--white)] px-[22px] py-6 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-y-[-4px] hover:border-[var(--vermilion)] hover:shadow-[0_18px_36px_rgba(27,22,20,0.08)] max-[580px]:px-5 max-[580px]:py-[22px] ${
                room.featured
                  ? 'border-[var(--vermilion)] shadow-[0_14px_32px_rgba(222,42,9,0.1)]'
                  : 'border-[var(--border-subtle)]'
              }`}
            >
              <div className="mb-[18px] flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-[999px] bg-[var(--vermilion-tint)] px-[10px] py-1 font-[var(--font-mono)] text-xs font-medium text-[var(--vermilion)]">{room.num}</span>
                <div className="flex flex-wrap items-center gap-[6px]">
                  {room.badge && (
                    <span className="rounded-[999px] bg-[var(--vermilion)] px-[9px] py-1 font-[var(--font-mono)] text-[9.5px] font-medium uppercase tracking-[0.06em] text-[var(--bone-light)]">
                      {room.badge}
                    </span>
                  )}
                  <span className="rounded-[999px] border border-[var(--border-subtle)] bg-[var(--bone-light)] px-[9px] py-1 font-[var(--font-mono)] text-[10px] tracking-[0.04em] text-[var(--ink-muted)]">{room.capacity}</span>
                </div>
              </div>

              <div className="flex-1">
                <h3 className="font-[var(--font-display)] text-[22px] font-bold leading-[1.18] text-[var(--ink)]">{room.name}</h3>
                <p className="mt-[10px] text-[13.8px] leading-[1.62] text-[var(--ink-soft)]">{room.desc}</p>
              </div>

              <div className="mt-[22px] flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <div className="flex items-baseline gap-1">
                  <span className="font-[var(--font-display)] text-[26px] font-extrabold leading-none tracking-[-0.02em] text-[var(--ink)]">{room.price}</span>
                  <span className="font-[var(--font-mono)] text-[10.5px] text-[var(--ink-muted)]">/ night</span>
                </div>
                <a
                  href="#reach"
                  className="inline-flex items-center gap-[5px] rounded-[999px] bg-[var(--vermilion-tint)] px-[14px] py-2 font-[var(--font-display)] text-[12.5px] font-semibold text-[var(--vermilion)] transition-[background,color,transform] duration-200 hover:bg-[var(--vermilion)] hover:text-[var(--bone-light)] group-hover:bg-[var(--vermilion)] group-hover:text-[var(--bone-light)]"
                  onClick={() => handleReserveClick(room.name)}
                >
                  Reserve <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
