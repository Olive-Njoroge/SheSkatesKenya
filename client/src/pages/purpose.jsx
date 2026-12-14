
import {
  Target,
  Eye,
  ArrowUpRight,
} from "lucide-react";

const photos = {
  main: "https://res.cloudinary.com/drihxa6h5/image/upload/v1795783283/WhatsApp_Image_2026-11-27_at_3.37.34_PM_2_dhhgdx.jpg",
  mission: "https://res.cloudinary.com/drihxa6h5/image/upload/v1795784908/Screenshot_2026-11-27_160802_wlrgtb.png",
  values: "https://res.cloudinary.com/drihxa6h5/image/upload/v1795783538/WhatsApp_Image_2026-11-27_at_3.45.15_PM_qfpjtq.jpg",
};

const values = [
  {
    number: "01",
    title: "Sisterhood",
    description: "Building supportive relationships and uplifting one another.",
  },
  {
    number: "02",
    title: "Self-expression",
    description: "Encouraging girls to express themselves freely and confidently.",
  },
  {
    number: "03",
    title: "Inclusivity",
    description: "Creating spaces where everyone feels welcome and valued.",
  },
  {
    number: "04",
    title: "Creativity",
    description: "Inspiring innovation, imagination and new possibilities.",
  },
  {
    number: "05",
    title: "Leadership",
    description: "Developing confidence and leadership through sport.",
  },
  {
    number: "06",
    title: "Community",
    description: "Strengthening communities through connection and collaboration.",
  },
];

export default function Purpose() {
  return (
    <section
      id="purpose"
      className="relative overflow-hidden bg-[#351653] px-5 py-12 text-white sm:px-8 md:py-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* INTRODUCTION */}
        <div className="grid gap-7 md:grid-cols-[1fr_0.9fr] md:items-center md:gap-12">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F4D323]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#F4D323]">
                What Drives Us
              </p>
            </div>

            <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-tight sm:text-6xl md:text-7xl">
              MORE THAN
              <br />
              <span className="text-[#F4D323]">JUST</span> SKATING.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/70 sm:text-base">
              We believe skateboarding can open doors, build confidence
              and bring people together. Everything we do starts with
              that belief.
            </p>

            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4D323]">
              Purpose. People. Possibility.
            </p>
          </div>

          <div className="relative">
            <img
              src={photos.main}
              alt="She Skates Kenya community"
              className="aspect-[5/4] w-full object-cover"
              loading="lazy"
            />

            <div className="absolute -bottom-3 -left-3 bg-[#F4D323] px-4 py-3 text-[#351653]">
              <p className="text-[9px] font-black uppercase tracking-[0.2em]">
                More than a sport.
              </p>
            </div>

            <div className="absolute -right-2 -top-2 h-10 w-10 border-2 border-[#F4D323]" />
          </div>
        </div>

        {/* MISSION & VISION */}
        <div className="mt-12 grid gap-3 md:grid-cols-2">

          <div className="relative overflow-hidden bg-[#F4D323] p-5 text-[#351653] sm:p-7">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-[0.25em]">
                Our Mission
              </span>
              <Target size={21} />
            </div>

            <div className="mt-6">
              <p className="mb-2 text-4xl font-black tracking-tight opacity-30">
                01
              </p>
              <h3 className="mb-2 text-2xl font-black uppercase">
                What We Stand For.
              </h3>
              <p className="max-w-lg text-sm font-medium leading-6 sm:text-base">
                To champion and cultivate excellence in Kenya's women's
                skateboarding while enriching lives and uplifting communities.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden bg-white p-5 text-[#351653] sm:p-7">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-[0.25em]">
                Our Vision
              </span>
              <Eye size={21} />
            </div>

            <div className="mt-6">
              <p className="mb-2 text-4xl font-black tracking-tight text-[#5B2A86]/30">
                02
              </p>
              <h3 className="mb-2 text-2xl font-black uppercase">
                Where We're Going.
              </h3>
              <p className="max-w-lg text-sm leading-6 text-gray-600 sm:text-base">
                An inclusive and thriving skateboarding community where
                every girl and woman has the opportunity to participate,
                lead and excel.
              </p>
            </div>
          </div>
        </div>

        {/* VALUES */}
        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#F4D323]">
                The Things We Ride For
              </p>

              <h3 className="text-4xl font-black uppercase leading-none sm:text-5xl">
                OUR VALUES<span className="text-[#F4D323]">.</span>
              </h3>
            </div>

            <p className="max-w-[230px] text-xs leading-5 text-white/55">
              The principles behind every connection, opportunity and
              experience we create.
            </p>
          </div>

          {/* SUPPORTING PHOTOGRAPH */}
          <div className="mb-6 grid gap-4 sm:grid-cols-[0.85fr_1.15fr] sm:items-stretch">
            <div className="relative min-h-[190px] overflow-hidden sm:min-h-[220px]">
              <img
                src={photos.values}
                alt="She Skates Kenya activities and community"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="flex flex-col justify-center border-y border-white/20 py-5 sm:py-4 sm:pl-5">
              <p className="text-2xl font-black uppercase leading-tight sm:text-3xl">
                Stronger
                <br />
                <span className="text-[#F4D323]">Together.</span>
              </p>
              <p className="mt-3 max-w-sm text-xs leading-6 text-white/60 sm:text-sm">
                We create room for girls and women to connect, express
                themselves, discover their potential and grow together.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-6 border-t border-white/20 pt-5 md:grid-cols-3 md:gap-x-10">
            {values.map((value) => (
              <div key={value.number} className="group">
                <div className="mb-2 flex items-center gap-3">
                  <span className="text-[10px] font-bold text-[#F4D323]">
                    {value.number}
                  </span>
                  <span className="h-px flex-1 bg-white/20 transition-colors group-hover:bg-[#F4D323]" />
                </div>

                <h4 className="text-lg font-black uppercase leading-tight transition-colors group-hover:text-[#F4D323] sm:text-xl">
                  {value.title}
                </h4>

                <p className="mt-2 max-w-[260px] text-[11px] leading-5 text-white/55 sm:text-xs">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-5">
          <p className="text-sm font-black uppercase sm:text-base">
            Different stories.{" "}
            <span className="text-[#F4D323]">One community.</span>
          </p>

          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
            She Skates Kenya
            <ArrowUpRight size={14} className="text-[#F4D323]" />
          </div>
        </div>

      </div>
    </section>
  );
}
