"use client";

import { useState } from "react";

const sponsorImages = [
  { src: "/images/sponsors/sponsors1.jpg", alt: "Sponsor 1" },
  { src: "/images/sponsors/sponsors2.jpg", alt: "Sponsor 2" },
  { src: "/images/sponsors/sponsors3.jpg", alt: "Sponsor 3" },
  { src: "/images/sponsors/sponsors4.jpg", alt: "Sponsor 4" },
  { src: "/images/sponsors/sponsors5.jpg", alt: "Sponsor 5" },
];

export default function Sponsors() {
  const [paused, setPaused] = useState(false);
  const images = [...sponsorImages, ...sponsorImages];

  return (
    <section aria-label="Our sponsors" className="w-full overflow-hidden bg-[#f6f6f6] py-10">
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
                className="sponsor-item group/item flex w-[50vw] min-w-[50vw] items-center justify-center px-6 md:w-[25vw] md:min-w-[25vw]"
              >
                <img
                  src={image.src}
                  alt={isDuplicate ? "" : image.alt}
                  className="h-[120px] w-full object-contain grayscale opacity-50 transition-all duration-300 group-hover/item:grayscale-0 group-hover/item:opacity-100"
                />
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
