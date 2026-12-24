"use client";

import { useState } from "react";

const sponsorImages = [
  { src: "/images/sponsors/sponsors1.jpg", name: "Department of Art and Culture" },
  { src: "/images/sponsors/sponsors2.jpg", name: "Directorate of Technical Education & Training" },
  { src: "/images/sponsors/sponsors3.jpg", name: "Delhi Social Welfare Board" },
  { src: "/images/sponsors/sponsors4.jpg", name: "Rotary Club of Delhi" },
  { src: "/images/sponsors/sponsors5.jpg", name: "South East District-3010" },
];

export default function Sponsors() {
  const [paused, setPaused] = useState(false);
  const images = [...sponsorImages, ...sponsorImages];

  return (
    <section aria-label="Our sponsors" className="w-full overflow-hidden bg-[#f6f6f6] py-10">
      <div className="container mb-7 text-center">
        <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#00715d]">Partners and supporters</p>
        <h2 className="text-[28px] font-extrabold text-[#12372e] sm:text-[36px]">These are our sponsors</h2>
      </div>
      <div
        className="w-full overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className={`sponsors-track flex w-max${paused ? " is-paused" : ""}`}>
          {images.map((image, index) => {
            const isDuplicate = index >= sponsorImages.length;

            return (
              <div
                key={`${image.src}-${index}`}
                aria-hidden={isDuplicate}
                className="sponsor-item group/item relative flex h-[150px] w-[50vw] min-w-[50vw] items-center justify-center px-6 md:w-[25vw] md:min-w-[25vw]"
              >
                <img
                  src={image.src}
                  alt={isDuplicate ? "" : image.name}
                  className="h-[120px] w-full object-contain grayscale opacity-50 transition-all duration-300 group-hover/item:grayscale-0 group-hover/item:opacity-100"
                />
                {!isDuplicate && (
                  <span className="absolute mt-[145px] max-w-[220px] text-center text-[11px] font-bold text-[#5d6d66]">
                    {image.name}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .sponsors-track {
          animation: sponsors-scroll 20s linear infinite;
        }

        .sponsors-track.is-paused {
          animation-play-state: paused;
        }

        @keyframes sponsors-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sponsors-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
