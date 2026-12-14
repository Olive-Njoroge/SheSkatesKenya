
import { useId } from "react";

const impactAreas = [
  {
    number: "01",
    title: "Growing Participation",
    description:
      "Encouraging more girls and young women to discover skateboarding, participate and find their place in the community.",
    label: "MORE GIRLS ON BOARDS",
    deck: "#F4D323",
    ink: "#351653",
    wheel: "#FFFFFF",
    detail: "#5B2A86",
  },
  {
    number: "02",
    title: "Building Confidence",
    description:
      "Creating spaces where girls can express themselves, build resilience and become more confident in their abilities.",
    label: "CONFIDENCE THROUGH MOVEMENT",
    deck: "#FFFFFF",
    ink: "#351653",
    wheel: "#F4D323",
    detail: "#5B2A86",
  },
  {
    number: "03",
    title: "Developing Leaders",
    description:
      "Supporting girls and women to develop leadership skills, take initiative and shape their own futures.",
    label: "LEADERSHIP & POSSIBILITY",
    deck: "#CDB5E5",
    ink: "#351653",
    wheel: "#F4D323",
    detail: "#FFFFFF",
  },
  {
    number: "04",
    title: "Strengthening Communities",
    description:
      "Connecting people, creating opportunities and using skateboarding as a platform for positive community change.",
    label: "STRONGER TOGETHER",
    deck: "#5B2A86",
    ink: "#FFFFFF",
    wheel: "#F4D323",
    detail: "#F4D323",
  },
];

function Skateboard({ item }) {
  const gradientId = useId().replace(/:/g, "");

  return (
    <article className="group mx-auto w-full max-w-[220px]">
      <div className="relative aspect-[220/440] w-full transition-transform duration-500 group-hover:-translate-y-2">

        {/* WHEELS */}
        {[27, 68].map((position) => (
          <div
            key={position}
            className="absolute inset-x-0 z-0 flex -translate-y-1/2 justify-between"
            style={{ top: `${position}%` }}
          >
            {[0, 1].map((wheel) => (
              <div
                key={wheel}
                className="h-7 w-6 rounded-lg border-[3px] border-[#A7A7A7] shadow-md"
                style={{ backgroundColor: item.wheel }}
              />
            ))}
          </div>
        ))}

        {/* TRUCKS */}
        {[27, 68].map((position) => (
          <div
            key={position}
            className="absolute left-[7%] z-[1] h-3 w-[86%] -translate-y-1/2 rounded-full border border-[#777] bg-gradient-to-b from-[#E4E4E4] to-[#929292] shadow-md"
            style={{ top: `${position}%` }}
          >
            <span className="absolute left-1/2 top-1/2 h-5 w-3 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-[#888] bg-[#BEBEBE]" />
          </div>
        ))}

        {/* SKATEBOARD DECK */}
        <svg
          viewBox="0 0 220 440"
          className="absolute inset-0 z-10 h-full w-full drop-shadow-xl"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor={item.deck} />
              <stop offset="100%" stopColor={item.detail} />
            </linearGradient>
          </defs>

          <path
            d="
              M110 5
              C145 5 172 20 183 43
              C194 66 190 92 181 119
              L164 181
              C159 199 157 211 157 220
              C157 229 159 241 164 259
              L181 321
              C190 348 194 374 183 397
              C172 420 145 435 110 435
              C75 435 48 420 37 397
              C26 374 30 348 39 321
              L56 259
              C61 241 63 229 63 220
              C63 211 61 199 56 181
              L39 119
              C30 92 26 66 37 43
              C48 20 75 5 110 5 Z
            "
            fill={`url(#${gradientId})`}
            stroke={item.detail}
            strokeWidth="4"
          />

          <path
            d="
              M110 16
              C141 16 163 29 173 49
              C182 69 179 91 171 116
              L154 178
              C149 197 146 210 146 220
              C146 230 149 243 154 262
              L171 324
              C179 349 182 371 173 391
              C163 411 141 424 110 424
              C79 424 57 411 47 391
              C38 371 41 349 49 324
              L66 262
              C71 243 74 230 74 220
              C74 210 71 197 66 178
              L49 116
              C41 91 38 69 47 49
              C57 29 79 16 110 16 Z
            "
            fill="none"
            stroke={item.ink}
            strokeOpacity="0.25"
            strokeWidth="2"
          />

          {/* DECK GRAPHICS */}
          <path
            d="M110 75 L145 115 L110 155 L75 115 Z"
            fill={item.ink}
            opacity="0.08"
          />

          <path
            d="M110 285 L145 325 L110 365 L75 325 Z"
            fill={item.ink}
            opacity="0.08"
          />

          {/* MOUNTING BOLTS */}
          {[105, 335].map((y) =>
            [94, 126].map((x) => (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r="3"
                fill={item.ink}
                opacity="0.55"
              />
            ))
          )}
        </svg>

        {/* TEXT - WIDER AND ABOVE THE DECK */}
        <div
          className="absolute inset-x-[21%] top-1/2 z-30 flex max-h-[78%] -translate-y-1/2 flex-col items-center justify-center overflow-y-auto text-center"
          style={{ color: item.ink }}
        >
          <span className="text-[10px] font-black tracking-[0.2em]">
            {item.number}
          </span>

          <div
            className="my-2 h-1 w-7 shrink-0 rounded-full"
            style={{ backgroundColor: item.ink }}
          />

          <p className="mb-2 w-full break-words text-[8px] font-black uppercase leading-[1.4] tracking-[0.08em]">
            {item.label}
          </p>

          <h3 className="w-full break-words text-[15px] font-black uppercase leading-[1.1] tracking-tight">
            {item.title}
          </h3>

          <p className="mt-2 w-full break-words text-[9px] leading-[1.4]">
            {item.description}
          </p>

          <span className="mt-3 text-[8px] font-black uppercase tracking-[0.15em] opacity-60">
            SHE SKATES
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Impact() {
  return (
    <section
      id="impact"
      className="overflow-hidden bg-[#351653] px-5 py-16 text-white sm:px-8 md:py-20"
    >
      <style>{`
        @keyframes impactMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .impact-marquee-track {
          animation: impactMarquee 34s linear infinite;
          width: max-content;
        }

        .impact-marquee:hover .impact-marquee-track,
        .impact-marquee:focus-within .impact-marquee-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .impact-marquee-track {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl">

        {/* INTRO */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rotate-45 bg-[#F4D323]" />
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#F4D323]">
                The Difference We Make
              </p>
            </div>

            <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-tight sm:text-6xl md:text-7xl">
              Changing
              <span className="text-[#F4D323]"> the game.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-white/70 md:text-base">
            Skateboarding is the starting point. The real impact lives in
            the confidence, connections and opportunities created along
            the way.
          </p>
        </div>

        {/* BOARD COLLECTION */}
        <div className="border-t border-white/20 pt-5">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#F4D323]">
              Four areas. One movement.
            </p>

            <span className="text-[10px] font-bold uppercase text-white/40">
              On the move
            </span>
          </div>

          {/* MOBILE: AUTOMATIC LOOP */}
          <div className="impact-marquee overflow-hidden md:hidden">
            <div className="impact-marquee-track flex items-start gap-7 py-3">
              {[...impactAreas, ...impactAreas].map((item, index) => (
                <div
                  key={`${item.number}-${index}`}
                  className="w-[220px] shrink-0"
                  aria-hidden={index >= impactAreas.length}
                >
                  <Skateboard item={item} />
                </div>
              ))}
            </div>
          </div>

          {/* DESKTOP: FOUR BOARDS */}
          <div className="hidden items-start gap-5 py-3 md:grid md:grid-cols-4">
            {impactAreas.map((item) => (
              <Skateboard key={item.number} item={item} />
            ))}
          </div>
        </div>

        {/* CLOSING STRIP */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6">
          <h3 className="text-xl font-black uppercase sm:text-2xl">
            More than skating.
            <span className="text-[#F4D323]"> More possibilities.</span>
          </h3>

        </div>
      </div>
    </section>
  );
}
