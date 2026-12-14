
import { Camera, ArrowRight } from "lucide-react";

export default function Community({ onExploreAlbums }) {
  return (
    <section id="community" className="py-24 px-6 bg-[#FFFDF7]">
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-12">
          <div>
            <p className="text-[#5B2A86] uppercase tracking-widest font-bold">
              Our Community
            </p>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#351653] mt-4">
              The People. The Energy. The Skate.
            </h2>

            <p className="text-gray-600 mt-5 max-w-2xl leading-8">
              Every session, every connection and every moment
              tells a story of growth, sisterhood and possibility.
            </p>
          </div>

          <Camera className="text-[#5B2A86] w-12 h-12 shrink-0" />
        </div>

        {/* Community albums preview */}
        <div className="rounded-3xl bg-[#351653] text-white p-10 md:p-16 text-center relative overflow-hidden">

          <Camera
            size={44}
            className="text-[#F4D323] mx-auto mb-6"
          />

          <p className="text-[#F4D323] uppercase tracking-[0.25em] text-sm font-bold">
            Our Story in Motion
          </p>

          <h3 className="text-3xl md:text-4xl font-extrabold mt-4">
            Moments Worth Remembering.
          </h3>

          <p className="text-white/70 max-w-xl mx-auto leading-7 mt-5">
            From skate sessions and road trips to community events,
            explore the moments, places and people that make
            She Skates Kenya what it is.
          </p>

          <button
            onClick={onExploreAlbums}
            className="mt-8 inline-flex items-center gap-3 bg-[#F4D323] text-[#351653] px-7 py-4 rounded-full font-bold hover:bg-white transition-all duration-300"
          >
            Explore Our Albums
            <ArrowRight size={19} />
          </button>

        </div>
      </div>
    </section>
  );
}
