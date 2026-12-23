
import { useEffect, useState } from "react";

import bananaDownhill from "../assets/BananaDownhill.jpg";
import nakuruTrip from "../assets/Nakuru2Cover.jpg";
import nakuruJam from "../assets/Nakuru1Cover.png";
import mombasa from "../assets/Mombasa.png";
import EndofYear2026 from "../assets/EndofYear2026.jpeg";
import africanHeritage from "../assets/africanHeritage.jpg";
import lavingtonShoot from "../assets/lavingtonShoot.jpg";

const albums = [
  {
    title: "End of Year 2026",
    date: "December 2026",
    image: EndofYear2026,
    url: "https://photos.google.com/share/AF1QipM1IlloHnwNabozGyBlbD51BHeZIkT87CGgoy605OxEzBZD_nF9Ol5qMhXHvpzhSQ?key=WlRFWEFweHRFMGJ5OHVBS3puRGFjM01MMTd3bkNR",
  },
  {
    title: "Banana Downhill",
    date: "November 2026",
    image: bananaDownhill,
    url: "https://photos.google.com/share/AF1QipPzIJuTJYV-Lj9FeM_BJ8ZIaBnqh-u3femNKqLdcMjQVkmKaailyp6xfnXzzQ1uJQ?key=bmMtRnUwVVVpRGVlMVRTWGJIczYtYjRFWkw1X1VR",
  },
  {
    title: "Nakuru Sk8 Trip",
    date: "December 2026",
    image: nakuruTrip,
    url: "https://photos.google.com/share/AF1QipOGPt5kFngN7U0-Spistvf14zyVyqHLaYdK1zHpQLhHLjic4aOrPPR1Awwj130HUA?key=NmtZMndjbGdTRlhoSkgxQWRCbkVGcG9VQzNIWElR",
  },
  {
    title: "Nakuru Skate Jam",
    date: "December 2026",
    image: nakuruJam,
    url: "https://photos.google.com/share/AF1QipODC-cKcTSiyEFQ7AHHf0o1FKtDep6HAJPQ6S2_UOdKqvrS5hVCdB6Hb1cvxPJJ3w?key=LXdhWk9zaHBUYkh0SzZ1MzVtdzAzSS0zWkcxOHp3",
  },
  {
    title: "Mombasa",
    date: "August 2026",
    image: mombasa,
    url: "https://photos.google.com/share/AF1QipMV6qjgydTx5eX1B-JYi8Cb6no37KF80VsH5MDhTLjSVb6IuNMyTklDtqS-d8upRw?key=bHJpdGV0TUVZM1FDS0Rma2hCR01JNEc0MWt5aG1R",
  },
  {
    title: "African Heritage",
    date: "March 2025",
    image: africanHeritage,
    url: "https://photos.google.com/share/AF1QipOSWjiYTY-6ikW10RwiZa8Pxbj9C7oFJ-rbS9vJ7o5U7OAFooi4OKoh7JWedjd_qw/photo/AF1QipOIiZ1FOapjEK2rtjrGT_Kc7iW2HHCaj8OenlZI?key=QzRxTmotTzVHbFoyY3lFLVI4QUNFczdwd05WZ21n",
  },
  {
    title: "Lavington Shoot",
    date: "November 2025",
    image: lavingtonShoot,
    url: "https://photos.google.com/share/AF1QipNQ_Z9o_h3s1TbhP0-g1KgClQ9yPwCqQm7YVlbjjTSFcZcyvtWzH4tpI1_4ablfWg?key=d1ZsNHNVbUdNNVhoY252eFk0TlRJTURZWmFPWVZ3",
  },
];

export default function Albums({ onBack }) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % albums.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const getOffset = (index) => {
    let offset = index - active;

    if (offset > albums.length / 2) {
      offset -= albums.length;
    }

    if (offset < -albums.length / 2) {
      offset += albums.length;
    }

    return offset;
  };

  return (
    <main className="min-h-screen bg-white text-[#351653] overflow-hidden">

      <section className="pt-10 pb-20">

        <div className="max-w-7xl mx-auto px-6">

          {/* Back navigation */}
          <button
            onClick={onBack}
            className="text-[#5B2A86] font-semibold hover:text-[#F4D323] transition"
          >
            ← Back to Community
          </button>

          {/* Page heading */}
          <div className="text-center mt-12 mb-14">

            <p className="uppercase tracking-[0.3em] text-sm font-bold text-[#5B2A86]">
              She Skates Kenya
            </p>

            <h1 className="text-4xl md:text-6xl font-black mt-4">
              Moments on <span className="text-[#5B2A86]">Wheels.</span>
            </h1>

            <p className="text-gray-500 mt-5 max-w-xl mx-auto">
              The trips, sessions and memories that make our community.
            </p>

          </div>

          {/* Horizontal album carousel */}
          <div
            className="relative h-[430px] md:h-[530px] flex items-center justify-center"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >

            {albums.map((album, index) => {
              const offset = getOffset(index);

              return (
                <a
                  key={album.title}
                  href={album.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Explore ${album.title} album`}
                  className="absolute w-[75%] sm:w-[55%] md:w-[42%] lg:w-[34%] transition-all duration-1000 ease-in-out"
                  style={{
                    transform: `translateX(${offset * 85}%) scale(${offset === 0 ? 1 : 0.78})`,
                    opacity: Math.abs(offset) > 1 ? 0 : offset === 0 ? 1 : 0.45,
                    zIndex: 10 - Math.abs(offset),
                    pointerEvents: Math.abs(offset) > 1 ? "none" : "auto",
                  }}
                >

                  <div className="relative h-[340px] md:h-[430px] rounded-2xl overflow-hidden bg-[#351653] shadow-2xl">

                    <img
                      src={album.image}
                      alt={album.title}
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#1c0c2b] via-transparent to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">

                      <p className="text-[#F4D323] uppercase tracking-widest text-xs font-bold">
                        {album.date}
                      </p>

                      <h2 className="text-2xl md:text-4xl font-black mt-2">
                        {album.title}
                      </h2>

                      <p className="mt-3 text-sm text-white/80">
                        Explore album ↗
                      </p>

                    </div>
                  </div>
                </a>
              );
            })}

          </div>

          {/* Carousel indicators */}
          <div className="flex justify-center gap-3 mt-8">

            {albums.map((album, index) => (
              <button
                key={album.title}
                onClick={() => setActive(index)}
                aria-label={`Show ${album.title}`}
                className={`h-2 rounded-full transition-all duration-500 ${
                  active === index
                    ? "w-10 bg-[#5B2A86]"
                    : "w-2 bg-[#5B2A86]/25"
                }`}
              />
            ))}

          </div>

          <p className="text-center text-sm text-gray-400 mt-5">
            Select an album to explore our memories.
          </p>

        </div>
      </section>
    </main>
  );
}
