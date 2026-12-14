
import { useState } from "react";

const cloud = "https://res.cloudinary.com/drihxa6h5/image/upload/";

const partners = [
  {
    name: "Skateboarding Society of Kenya",
    logo: cloud + "v1795799747/Screenshot_2026-11-27_201530_ijhtkj.png",
  },
  { name: "Growing Alexandra Club" },
  {
    name: "Skateistan South Africa",
    logo: cloud + "v1795800493/Screenshot_2026-11-27_202754_se41c3.png",
  },
  { name: "FCity Market" },
  {
    name: "Uganda Skateboard Society",
    logo: cloud + "v1795799736/Screenshot_2026-11-27_201324_bqicur.png",
  },
  {
    name: "Youthing Africa",
    logo: cloud + "v1795800788/Screenshot_2026-11-27_203248_ngcsei.png",
  },
  {
    name: "Mindful Minds Kenya",
    logo: cloud + "v1795800347/Screenshot_2026-11-27_202527_gqyko7.png",
  },
  {
    name: "The Garbage Initiative",
    logo: cloud + "v1795800073/Screenshot_2026-11-27_202041_aatojp.png",
  },
  {
    name: "Game Changers Marketing Agency",
    logo: cloud + "v1795801093/Screenshot_2026-11-27_203755_g3kanf.png",
  },
  {
    name: "St. Patrick's Special School for Children with Disabilities",
    logo: cloud + "v1795800957/Screenshot_2026-11-27_203539_a1ecrl.png",
  },
  { name: "Tumshangilie Mtoto Children's Home" },
];

const initials = (name) =>
  name
    .split(" ")
    .filter((word) => word.length > 2)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

function PartnerSticker({ partner, index }) {
  return (
    <div
      className="partner-sticker flex w-[155px] shrink-0 flex-col items-center sm:w-[190px]"
      style={{
        "--tilt": index % 2 === 0 ? "-4deg" : "4deg",
      }}
    >
      <div className="partner-circle flex h-[125px] w-[125px] items-center justify-center rounded-full bg-white p-5 shadow-xl sm:h-[155px] sm:w-[155px] sm:p-7">
        {partner.logo ? (
          <img
            src={partner.logo}
            alt={`${partner.name} logo`}
            loading="lazy"
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <span className="text-center text-4xl font-black uppercase tracking-tighter text-[#351653] sm:text-5xl">
            {initials(partner.name)}
          </span>
        )}
      </div>

      <p className="mt-4 max-w-[150px] text-center text-[10px] font-bold uppercase leading-4 tracking-wider text-white/80 sm:max-w-[180px] sm:text-xs">
        {partner.name}
      </p>
    </div>
  );
}

function PartnerTrack({ items, reverse = false }) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="partner-track overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false);
        }
      }}
    >
      <div
        className={`partner-track-inner flex w-max items-center gap-8 py-6 sm:gap-12 ${
          reverse ? "partner-reverse" : "partner-forward"
        }`}
        style={{
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {[...items, ...items].map((partner, index) => (
          <PartnerSticker
            key={`${partner.name}-${index}`}
            partner={partner}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  const firstRow = partners.slice(0, 6);
  const secondRow = partners.slice(6);

  return (
    <section
      id="partners"
      className="relative isolate overflow-hidden bg-[#351653] py-20 sm:py-28"
    >
      <style>{`
        @keyframes partner-forward {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes partner-reverse {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        .partner-forward {
          animation: partner-forward 45s linear infinite;
        }

        .partner-reverse {
          animation: partner-reverse 40s linear infinite;
        }

        .partner-circle {
          outline: 4px solid #F4D323;
          outline-offset: 4px;
          transform: rotate(var(--tilt));
          transition:
            transform 400ms ease,
            outline-color 400ms ease,
            box-shadow 400ms ease;
        }

        .partner-sticker:hover .partner-circle {
          outline-color: white;
          transform: translateY(-8px) scale(1.08) rotate(0deg);
          box-shadow: 0 18px 35px rgba(0, 0, 0, 0.25);
        }

        @media (max-width: 640px) {
          .partner-forward {
            animation-duration: 38s;
          }

          .partner-reverse {
            animation-duration: 34s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .partner-forward,
          .partner-reverse {
            animation: none;
          }

          .partner-track {
            overflow-x: auto;
          }

          .partner-circle {
            transition: none;
          }
        }
      `}</style>

      {/* INTRODUCTION */}
      <div className="mx-auto mb-14 max-w-7xl px-6 sm:mb-20">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-[#F4D323] sm:text-xs">
              The People Behind The Movement
            </p>

            <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-6xl md:text-8xl">
              Better
              <br />
              <span className="text-[#F4D323]">together.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
            Every connection makes the movement stronger. We are grateful
            to the organisations and communities helping us create more
            opportunities for girls and young women.
          </p>
        </div>
      </div>

      {/* MOVING PARTNER WALL */}
      <div className="space-y-5 sm:space-y-8">
        <PartnerTrack items={firstRow} />
        <PartnerTrack items={secondRow} reverse />
      </div>

      {/* CLOSING LINE */}
      <div className="mx-auto mt-16 flex max-w-7xl items-center gap-4 px-6">
        <div className="h-px flex-1 bg-white/20" />

        <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.2em] text-[#F4D323] sm:text-xs sm:tracking-[0.25em]">
          One community. Many connections.
        </span>

        <div className="h-px flex-1 bg-white/20" />
      </div>
    </section>
  );
}
