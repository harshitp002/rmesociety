
"use client";

import { useEffect, useRef } from "react";
import {
  HandHeart,
  HeartHandshake,
  Headset,
  Search,
  ArrowUpRight,
  ArrowUp,
  Phone,
  CheckCircle2,
  Play,
} from "lucide-react";

const features = [
  "600 Gram Panchayats are covered across Baghpat and Bijnor.",
  "Jal Jeevan Mission work supports village water planning and testing.",
  "Nineteen projects connect education, skills, health and community rights.",
];

export default function DonateBanner() {
  const imageSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = imageSectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      section.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden bg-white px-5 py-16 lg:px-12 lg:py-20">
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-2">

        {/* LEFT IMAGE SECTION */}
        <div ref={imageSectionRef} className="donation-image-reveal relative mx-auto w-full max-w-[540px] pb-8 pl-8">

          {/* Decorative dots */}
          <div className="absolute -left-1 bottom-28 z-0 grid grid-cols-2 gap-3">
            {Array.from({ length: 16 }).map((_, i) => (
              <span
                key={i}
                className="h-2 w-2 rounded-full bg-[#f9bb08]"
              />
            ))}
          </div>

          {/* Decorative parachute */}
          <div className="absolute -left-28 top-[42%] hidden text-6xl lg:block">
            🪂
          </div>

          {/* Main image */}
          <div className="donation-main-image relative z-10 ml-16 mt-12 h-[490px] overflow-hidden rounded-2xl border-[7px] border-white shadow-xl sm:ml-20">
            <img
              src="/images/donationbanner/donationbanner-vertical.webp"
              alt="Helping poor people"
              className="h-full w-full object-cover grayscale"
            />

            <div className="absolute inset-0 bg-[#087a65]/30" />

            {/* Play button */}
            {/* <button
              aria-label="Play charity video"
              className="absolute left-1/2 top-1/2 flex h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#173e35] bg-[#ffbd08] text-[#173e35] shadow-lg transition hover:scale-110"
            >
              <Play size={27} fill="currentColor" />
            </button> */}
          </div>

          {/* Top image */}
          <div className="donation-top-image absolute left-0 top-0 z-20 h-[215px] w-[220px] overflow-hidden rounded-2xl border-[7px] border-white shadow-xl">
            <img
              src="/images/donationbanner/donationbanner-top.webp"
              alt="Children receiving food"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Vertical donation text */}
          <div className="absolute -left-1 top-[210px] z-30 flex h-[430px] w-[85px] items-center justify-center rounded-b-2xl rounded-t-2xl border-b-4 border-[#f8bc08] bg-[#087a65] shadow-lg">
            <p className="rotate-[-90deg] whitespace-nowrap text-[19px] font-bold text-white">
              We give donations to{" "}
              <span className="text-[#ffbf08]">poor people</span>
            </p>
          </div>

          {/* Bottom image */}
          <div className="donation-bottom-image absolute bottom-0 right-0 z-20 h-[205px] w-[220px] overflow-hidden rounded-2xl border-[7px] border-white shadow-xl">
            <img
              src="/images/donationbanner/donationbanner-bottom.webp"
              alt="Happy child"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Decorative wave */}
          <svg
            className="absolute -right-2 top-0 w-[200px] text-[#087a65]"
            viewBox="0 0 200 30"
            fill="none"
          >
            <path
              d="M2 20 C35 -12 48 42 82 17 S130 38 198 3"
              stroke="currentColor"
              strokeWidth="3"
            />
          </svg>
        </div>

        {/* RIGHT CONTENT SECTION */}
        <div className="relative z-10">

          {/* Main heading */}
          <h2 className="max-w-[650px] text-[38px] font-bold leading-[1.2] tracking-tight text-[#16352e] sm:text-[46px] lg:text-[48px]">
            Helping Each Other Can Make{" "}
            <span className="text-[#f9b900]">World</span> Better
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-[560px] text-[15px] leading-[27px] text-[#858585]">
            Volunteering Offers Opportunities To Develop New Skills And Gain
            Valuable Experience. This Can Include Leadership, Communication,
            Project Management, And Teamwork Skills.
          </p>

          {/* Two feature items */}
          <div className="mt-7 grid gap-7 sm:grid-cols-2">

            <div className="flex gap-4">
              <div className="shrink-0 text-[#087a65]">
                <HandHeart size={49} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-[18px] font-bold text-[#173b32]">
                  Start Helping Them
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-[#858585]">
                  Raising Awareness About The Charity's Mission And Cause.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="shrink-0 text-[#087a65]">
                <HeartHandshake size={49} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-[18px] font-bold text-[#173b32]">
                  Make Donations
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-[#858585]">
                  Raising Awareness About The Charity's Mission And Cause.
                </p>
              </div>
            </div>

          </div>

          {/* Checklist */}
          <div className="mt-8 space-y-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2
                  size={19}
                  fill="#173e35"
                  className="mt-0.5 shrink-0 text-white"
                />
                <p className="text-[14px] leading-6 text-[#52615c]">
                  {feature}
                </p>
              </div>
            ))}
          </div>

          {/* Buttons and contact */}
          <div className="mt-12 flex flex-wrap items-center gap-8">

            <a
              href="/about"
              className="inline-flex items-center justify-center rounded-full bg-[#ffbd08] px-10 py-5 text-[14px] font-bold text-black transition hover:bg-[#087a65] hover:text-white"
            >
              More About Us
            </a>

            <a
              href="tel:+23645689622"
              className="flex items-center gap-3 text-[#173e35]"
            >
              <Phone size={28} strokeWidth={1.5} />
              <span>
                <span className="block text-[12px] text-gray-400">
                  Phone
                </span>
                <span className="text-[15px] font-semibold">
                  +91 98998 04012
                </span>
              </span>
            </a>

          </div>
        </div>
      </div>

      {/* Decorative heart */}
      <div className="absolute bottom-24 right-16 hidden rotate-[-20deg] text-6xl text-gray-100 lg:block">
        ♡
      </div>


    </section>
  );
}
