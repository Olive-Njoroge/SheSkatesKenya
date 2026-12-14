
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Users,
  GraduationCap,
  Heart,
  Megaphone,
  Trophy,
  ArrowLeft,
  ArrowRight,
  Play,
} from "lucide-react";

const programs = [
  {
    number: "01",
    title: "Skateboarding Training",
    description:
      "Providing opportunities for girls and young women to learn, practise and grow their skateboarding skills.",
    tag: "Find your flow",
    icon: Activity,
    video:
      "https://res.cloudinary.com/drihxa6h5/video/upload/v1795797744/WhatsApp_Video_2026-11-27_at_7.37.57_PM_lruuge.mp4",
  },
  {
    number: "02",
    title: "Skate Jams & Events",
    description:
      "Bringing the skate community together through skate jams, events and shared experiences.",
    tag: "Bring the energy",
    icon: Trophy,
    video:
      "https://res.cloudinary.com/drihxa6h5/video/upload/v1797256017/20261129_180814_djopal.mp4",
  },
  {
    number: "03",
    title: "Mentorship & Leadership",
    description:
      "Building confidence, leadership, teamwork and personal development through mentorship.",
    tag: "Grow together",
    icon: Users,
    video: null,
  },
  {
    number: "04",
    title: "Workshops & Outreach",
    description:
      "Engaging schools and communities through educational and empowerment activities.",
    tag: "Take it further",
    icon: GraduationCap,
    video: null,
  },
  {
    number: "05",
    title: "Wellness & Development",
    description:
      "Promoting holistic wellbeing, positive relationships and personal growth.",
    tag: "Build from within",
    icon: Heart,
    video: null,
  },
  {
    number: "06",
    title: "Advocacy & Inclusion",
    description:
      "Championing equality and increasing opportunities for girls and women in skateboarding.",
    tag: "Make space",
    icon: Megaphone,
    video: null,
  },
];

export default function Programs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const videoRefs = useRef([]);

  const activeProgram = programs[activeIndex];

  // Centre the active card.
  useEffect(() => {
    const container = containerRef.current;
    const card = cardRefs.current[activeIndex];

    if (!container || !card) return;

    const left =
      card.offsetLeft -
      (container.clientWidth - card.clientWidth) / 2;

    container.scrollTo({
      left,
      behavior: "smooth",
    });
  }, [activeIndex]);

  // Play only the active video.
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === activeIndex && !isPaused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeIndex, isPaused]);

  // Automatically move through programmes.
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % programs.length);
    }, 6500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const goTo = (index) => {
    setActiveIndex((index + programs.length) % programs.length);
  };

  return (
    <section
      id="programs"
      className="overflow-hidden bg-white py-16 md:py-28"
    >
      {/* SECTION INTRO */}
      <div className="mx-auto mb-10 max-w-7xl px-5 sm:px-6 md:mb-14">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-8">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#5B2A86] sm:text-sm">
              What We Do
            </p>

            <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#351653] sm:text-5xl md:text-7xl">
              We create
              <br />
              <span className="text-[#5B2A86]">movement.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-gray-500 md:text-base md:leading-8">
            More than skateboarding. We create spaces where girls and young
            women can learn, connect, lead and grow.
          </p>
        </div>
      </div>

      {/* PROGRAMME CAROUSEL */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsPaused(false);
          }
        }}
      >
        <div
          ref={containerRef}
          className="program-carousel flex gap-3 overflow-x-auto px-[7vw] pb-5 sm:gap-5 sm:px-[9vw] sm:pb-8"
        >
          {programs.map((program, index) => {
            const Icon = program.icon;
            const isActive = index === activeIndex;

            return (
              <article
                key={program.number}
                ref={(element) => (cardRefs.current[index] = element)}
                onClick={() => goTo(index)}
                className={`group relative w-[86vw] max-w-[850px] flex-none cursor-pointer overflow-hidden rounded-xl bg-[#351653] transition-all duration-700 ease-out sm:rounded-2xl sm:w-[78vw] md:w-[72vw] ${
                  isActive
                    ? "scale-100 opacity-100"
                    : "scale-[0.94] opacity-50"
                }`}
              >
                {/* VIDEO */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#351653] sm:aspect-[16/10] md:aspect-[16/9]">
                  {program.video ? (
                    <video
                      ref={(element) => {
                        videoRefs.current[index] = element;
                      }}
                      src={program.video}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#5B2A86] via-[#351653] to-[#21102f]">
                      <div className="text-center">
                        <Icon
                          size={48}
                          strokeWidth={1}
                          className="mx-auto mb-3 text-white/40 sm:h-16 sm:w-16"
                        />
                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 sm:text-xs">
                          Footage coming soon
                        </span>
                      </div>
                    </div>
                  )}

                  {/* LIGHTER, BOTTOM-ONLY OVERLAY */}
                  <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#1c0b2a]/90 via-[#351653]/25 to-transparent sm:h-[65%]" />

                  {/* PROGRAMME NUMBER */}
                  <span className="absolute right-4 top-4 text-3xl font-black text-white/50 sm:right-8 sm:top-7 sm:text-6xl">
                    {program.number}
                  </span>

                  {/* COMPACT VIDEO CAPTION */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 md:p-12">
                    <div className="mb-2 flex items-center gap-2 sm:mb-4 sm:gap-3">
                      <span className="h-0.5 w-6 bg-[#F4D323] sm:w-10 sm:h-1" />

                      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#F4D323] sm:text-xs sm:tracking-[0.25em]">
                        {program.tag}
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <h3 className="max-w-2xl text-2xl font-black uppercase leading-[1.05] text-white sm:text-3xl md:text-5xl">
                          {program.title}
                        </h3>

                        <p className="mt-3 hidden max-w-xl text-sm leading-7 text-white/80 md:block">
                          {program.description}
                        </p>
                      </div>

                      <div className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/50 text-white sm:h-12 sm:w-12">
                        <Icon size={19} className="sm:h-6 sm:w-6" />
                      </div>
                    </div>
                  </div>

                  {/* PLAY INDICATOR FOR INACTIVE CARDS */}
                  {!isActive && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white backdrop-blur-sm sm:h-14 sm:w-14">
                        <Play size={20} fill="currentColor" />
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* CAROUSEL CONTROLS */}
      <div className="mx-auto mt-5 flex max-w-7xl items-center justify-between gap-4 px-5 sm:mt-8 sm:px-6">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-[#351653] sm:text-sm">
            {activeProgram.number} / 06
          </p>

          <div className="mt-3 flex gap-1.5 sm:gap-2">
            {programs.map((program, index) => (
              <button
                key={program.number}
                onClick={() => goTo(index)}
                aria-label={`View ${program.title}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === activeIndex
                    ? "w-9 bg-[#5B2A86] sm:w-12"
                    : "w-3 bg-[#D9D0E3] hover:bg-[#5B2A86] sm:w-5"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <span className="hidden text-xs font-bold uppercase tracking-widest text-gray-400 sm:block">
            Explore programmes
          </span>

          <button
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous programme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#351653]/20 text-[#351653] transition hover:bg-[#351653] hover:text-white sm:h-12 sm:w-12"
          >
            <ArrowLeft size={18} />
          </button>

          <button
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next programme"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#351653] text-white transition hover:bg-[#5B2A86] sm:h-12 sm:w-12"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <style>{`
        .program-carousel {
          scrollbar-width: none;
          scroll-snap-type: x mandatory;
          scroll-behavior: smooth;
        }

        .program-carousel::-webkit-scrollbar {
          display: none;
        }

        .program-carousel article {
          scroll-snap-align: center;
        }

        @media (prefers-reduced-motion: reduce) {
          .program-carousel {
            scroll-behavior: auto;
          }

          .program-carousel article {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
