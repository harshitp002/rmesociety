
"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Heart,
  ArrowUp,
} from "lucide-react";
import { programs } from "@/content/site-data";

export default function ProgramsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const visiblePrograms = Array.from(
    { length: 4 },
    (_, index) => programs[(activeIndex + index) % programs.length]
  );

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % programs.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + programs.length) % programs.length
    );
  };

  return (
    <section
      id="programs"
      className="relative isolate overflow-hidden bg-[#f7f7f3] py-20 lg:py-24"
    >
      {/* Background texture */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage: `
            radial-gradient(#dcded5 0.6px, transparent 0.6px),
            radial-gradient(#ffffff 0.8px, transparent 0.8px)
          `,
          backgroundSize: "7px 7px, 11px 11px",
          backgroundPosition: "0 0, 3px 4px",
        }}
      />

      {/* Decorative heart */}
      <div className="pointer-events-none absolute bottom-24 left-8 hidden text-[#deded8] md:block">
        <Heart
          size={65}
          strokeWidth={1}
          className="-rotate-12"
        />
      </div>

      {/* Decorative green dot */}
      <div className="pointer-events-none absolute right-[5%] top-[42%] hidden h-6 w-6 items-center justify-center rounded-full bg-[#b8ded2] md:flex">
        <div className="h-2 w-2 rounded-full bg-[#087d65]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 lg:px-8">

        {/* Heading and navigation */}
        <div className="mb-10 flex items-center justify-between gap-6">

          <div>
            <div className="mb-4 flex items-center gap-3">
              <Heart
                size={21}
                className="text-[#12836b]"
                strokeWidth={1.7}
              />

              <span className="font-medium italic text-[#12836b]">
                Learn. Grow. Make an Impact
              </span>
            </div>

            <h2 className="font-title text-[38px] font-bold leading-[1.12] tracking-tight text-[#12372e] sm:text-[46px] lg:text-[50px]">
              Our{" "}
              <span className="text-[#f5b900]">
                Programs
              </span>
              <br />
              For a Better Tomorrow
            </h2>
          </div>

          {/* Navigation arrows */}
          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <button
              onClick={prevSlide}
              aria-label="Previous programs"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-[#12372e] text-white transition-all duration-300 hover:-translate-x-1 hover:bg-[#0c5949]"
            >
              <ArrowLeft size={21} />
            </button>

            <button
              onClick={nextSlide}
              aria-label="Next programs"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f5b900] text-[#12372e] transition-all duration-300 hover:translate-x-1 hover:bg-[#e8aa00]"
            >
              <ArrowRight size={21} />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {visiblePrograms.map((program) => (
            <article
              key={program.title}
              className="group flex h-full flex-col rounded-[17px] bg-white p-[9px] shadow-[0_4px_18px_rgba(20,50,40,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative h-[190px] overflow-hidden rounded-[11px]">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Category badge */}
                    <span className="absolute left-3 top-3 rounded-full bg-[#12372e] px-4 py-2 text-xs font-semibold text-[#f5b900] transition-colors hover:bg-[#f5b900] hover:text-black">
                  {program.category}
                </span>
              </div>

              {/* Card content */}
              <div className="flex flex-1 flex-col px-2 pt-4">

                <h3 className="text-[17px] font-bold leading-tight text-[#12372e]">
                  {program.title}
                </h3>

                <p className="mt-2 min-h-[43px] text-[14px] leading-[1.5] text-[#777d79]">
                  {program.description}
                </p>

                <a
                  href={program.href}
                  className="mt-auto inline-flex items-center justify-center gap-2 self-start rounded-full border border-[#12372e] px-6 py-3 text-[12px] font-semibold text-[#12372e] transition-all duration-300 hover:bg-[#12372e] hover:text-white"
                >
                  Learn More
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="mt-9 flex items-center justify-center gap-2">

          {programs.map((program, index) => (
            <button
              key={program.title}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show programs starting at ${index + 1}`}
              className={`flex items-center justify-center rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "h-6 w-6 border-2 border-[#13836b]"
                  : "h-[9px] w-[9px] bg-[#d4d5d1] hover:bg-[#13836b]"
              }`}
            >
              {activeIndex === index && (
                <span className="h-3 w-3 rounded-full bg-[#13836b]" />
              )}
            </button>
          ))}
        </div>

        {/* Mobile navigation */}
        <div className="mt-6 flex justify-center gap-3 sm:hidden">
          <button
            onClick={prevSlide}
            aria-label="Previous programs"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#12372e] text-white"
          >
            <ArrowLeft size={18} />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next programs"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f5b900] text-[#12372e]"
          >
            <ArrowRight size={18} />
          </button>
        </div>

      </div>

      {/* Back to top decoration */}
      <a
        href="#top"
        aria-label="Back to top"
        className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border-[4px] border-[#b8ded2] bg-white text-[#12836b]"
      >
        <ArrowUp size={19} />
      </a>

    </section>
  );
}
