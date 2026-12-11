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
    desc: 'Two connecting spaces, a shared living nook, and a kitchenette — plenty of breathing room for families and reunions.',
    price: '₱1,200',
    featured: false,
  },
];

export default function Stay({ onSelectBooking }) {
  const handleReserveClick = (roomName) => {
    if (onSelectBooking) {
      onSelectBooking('Room stay', '', roomName);
    }
  };

  return (
    <section
      className="section-pad reveal border-b border-black/10 bg-[#F6EDE8]"
      id="stay"
    >
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end md:gap-8">
          <div>
            <span className="eyebrow">Rooms &amp; Rates</span>
            <h2 className="mt-3.5 max-w-[500px] font-['Outfit'] text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.08] tracking-tight text-[#1B1614]">
              Clean, sunlit rooms priced honestly for everyone.
            </h2>
          </div>
          <p className="max-w-[390px] text-[15px] leading-relaxed text-[#433935]">
            From solo trailhead rooms to family and barkada spaces — transparent nightly rates with Wi-Fi and parking included.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROOMS.map((room) => (
            <article
              key={room.num}
              className={`group flex flex-col justify-between rounded-[18px] border-[1.5px] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#DE2A09] hover:shadow-[0_18px_36px_rgba(27,22,20,0.08)] ${
                room.featured
                  ? 'border-[#DE2A09] shadow-[0_14px_32px_rgba(222,42,9,0.1)]'
                  : 'border-black/10'
              }`}
            >
              <div>
                <div className="mb-4 flex flex-nowrap items-center justify-between gap-1.5">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className="whitespace-nowrap rounded-full bg-[#DE2A09]/10 px-2.5 py-1 font-['DM_Mono'] text-[11px] font-medium text-[#DE2A09]">
                      {room.num}
                    </span>
                    {room.badge && (
                      <span className="whitespace-nowrap rounded-full bg-[#DE2A09] px-2 py-1 font-['DM_Mono'] text-[9px] font-medium uppercase tracking-wider text-[#FBF8F5]">
                        {room.badge}
                      </span>
                    )}
                  </div>
                  <span className="whitespace-nowrap rounded-full border border-black/10 bg-[#FBF8F5] px-2 py-1 font-['DM_Mono'] text-[9.5px] text-[#70645E]">
                    {room.capacity}
                  </span>
                </div>

                <h3 className="font-['Outfit'] text-[21px] font-bold leading-snug text-[#1B1614]">
                  {room.name}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#433935]">
                  {room.desc}
                </p>
              </div>

              <div className="mt-5 flex flex-nowrap items-center justify-between gap-2 border-t border-black/10 pt-3.5">
                <div className="flex items-baseline gap-1 whitespace-nowrap">
                  <span className="font-['Outfit'] text-[21px] font-extrabold leading-none tracking-tight text-[#1B1614]">
                    {room.price}
                  </span>
                  <span className="font-['DM_Mono'] text-[10px] text-[#70645E]">
                    / night
                  </span>
                </div>
                <a
                  href="#reach"
                  onClick={() => handleReserveClick(room.name)}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#DE2A09]/10 px-3 py-1.5 font-['Outfit'] text-xs font-semibold text-[#DE2A09] transition-colors duration-200 group-hover:bg-[#DE2A09] group-hover:text-white hover:bg-[#DE2A09] hover:text-white"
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
