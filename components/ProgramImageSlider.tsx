
"use client";

import { useState, useEffect, useId } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const slides = [
  {
    image: "/images/profile/jal-jeevan-village.jpg",
    title: "Jal Jeevan Mission village outreach",
    subtitle: "Water planning and safety",
  },
  {
    image: "/images/profile/computer-class.jpg",
    title: "Computer training in Badarpur",
    subtitle: "Digital skills",
  },
  {
    image: "/images/profile/tailoring-class.jpg",
    title: "Cutting and tailoring classes",
    subtitle: "Vocational skills",
  },
  {
    image: "/images/profile/nai-roshni-camp.jpg",
    title: "Nai Roshni leadership camp",
    subtitle: "Women’s leadership and rights",
  },
  {
    image: "/images/programs/library.png",
    title: "Community library programme",
    subtitle: "Learning and access to books",
  },
];

export default function ProgramImageSlider() {
  const [active, setActive] = useState(0);
  const clipId = useId().replace(/:/g, "");

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Automatic slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // Get previous, current and next images
  const visibleSlides = [
    slides[(active - 1 + slides.length) % slides.length],
    slides[active],
    slides[(active + 1) % slides.length],
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white py-12 md:py-16">
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <clipPath id={`${clipId}-left`} clipPathUnits="objectBoundingBox">
            <path d="M0 0.1 C0.2 0 0.65 0.09 1 0.14 L1 0.86 C0.65 0.91 0.2 1 0 0.9 Z" />
          </clipPath>
          <clipPath id={`${clipId}-center`} clipPathUnits="objectBoundingBox">
            <path d="M0 0.04 C0.32 0.06 0.68 0.06 1 0.04 L1 0.96 C0.68 0.94 0.32 0.94 0 0.96 Z" />
          </clipPath>
          <clipPath id={`${clipId}-right`} clipPathUnits="objectBoundingBox">
            <path d="M0 0.14 C0.35 0.09 0.8 0 1 0.1 L1 0.9 C0.8 1 0.35 0.91 0 0.86 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="relative mx-auto max-w-[1700px]">

        {/* Slider */}
        <div className="relative flex translate-y-4 items-center justify-center px-12 md:px-20">

          {/* Left Button */}
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-3 md:left-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#073b30] text-white transition hover:bg-[#007b68] md:h-[72px] md:w-[72px]"
          >
            <ArrowLeft size={28} />
          </button>

          {/* Three Images */}
          <div
            className="grid w-full grid-cols-3 items-center gap-3 md:gap-8"
            key={active}
          >
            {visibleSlides.map((slide, index) => {
              const isCenter = index === 1;

              return (
                <div
                  key={`${active}-${index}`}
                  className="relative flex flex-col transition-all duration-700 ease-in-out"
                >
                  {/* Image */}
                  <div
                    className={`group relative overflow-hidden ${
                      isCenter
                        ? "h-[240px] md:h-[260px] lg:h-[350px]"
                        : "h-[260px] md:h-[420px] lg:h-[470px]"
                    }`}
                    style={{
                      clipPath: `url(#${clipId}-${index === 0 ? "left" : isCenter ? "center" : "right"})`,
                    }}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-full w-full object-cover transition-transform duration-700"
                    />

                  </div>

                  {/* Center title */}
                  {/* {isCenter && (
                    <div className="mt-4 text-center">
                      <h2 className="text-lg font-bold text-[#103b30] md:text-[36px]">
                        {slide.title}
                      </h2>

                      <p className="mt-1 text-sm text-gray-500 md:text-lg">
                        {slide.subtitle}
                      </p>
                    </div>
                  )} */}
                </div>
              );
            })}
          </div>

          {/* Right Button */}
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-3 md:right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#ffbd08] text-black transition hover:bg-[#e5a900] md:h-[72px] md:w-[72px]"
          >
            <ArrowRight size={28} />
          </button>

        </div>
      </div>
    </section>
  );
}
