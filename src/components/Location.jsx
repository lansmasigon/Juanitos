import React from 'react';

export default function Location() {
  const mapsQuery = encodeURIComponent("Juanito's Resort, Pudiot, Tangalan, Aklan, Philippines");
  const embedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

  return (
    <section
      className="section-pad reveal border-b border-black/10 bg-white"
      id="location"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Location &amp; Directions</span>
            <h2 className="mt-3.5 font-['Outfit'] text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.08] tracking-tight text-[#1B1614]">
              Find us on the Tangalan ridge.
            </h2>
          </div>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary shrink-0 !text-white"
          >
            Open in Google Maps <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-8 overflow-hidden rounded-[26px] border-[1.5px] border-black/10 bg-[#FBF8F5] shadow-[0_18px_44px_rgba(27,22,20,0.06)]">
          <div className="h-[300px] sm:h-[380px] w-full bg-[#F6EDE8]">
            <iframe
              title="Juanito's Resort Location on Google Maps"
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-full w-full border-0"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-black/10 bg-[#FBF8F5] px-5 py-4.5 sm:px-7 sm:py-5 md:grid-cols-3 md:gap-4">
            <div className="flex flex-col gap-0.5">
              <span className="font-['DM_Mono'] text-[10.5px] uppercase tracking-wider text-[#DE2A09]">
                Address
              </span>
              <strong className="font-['Outfit'] text-[15.5px] font-bold text-[#1B1614]">
                Pudiot, Tangalan, Aklan 5612
              </strong>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-['DM_Mono'] text-[10.5px] uppercase tracking-wider text-[#DE2A09]">
                Distance
              </span>
              <strong className="font-['Outfit'] text-[15.5px] font-bold text-[#1B1614]">
                12 km from the city center
              </strong>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-['DM_Mono'] text-[10.5px] uppercase tracking-wider text-[#DE2A09]">
                Parking
              </span>
              <strong className="font-['Outfit'] text-[15.5px] font-bold text-[#1B1614]">
                60 Free Parking Slots On-Site
              </strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
