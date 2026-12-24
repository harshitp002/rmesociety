
"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Michel Smith",
    company: "Cloth Store Inc.",
    image: "/images/user-1.jpg",
    review:
      "Charity Is The Voluntary Act Of Giving Help, Typically In The Form Of Money, Time, Or Resources, To Those In Need. Charitable Organizations Aim To Solve Social, Environmental, And Economic Challenges By Addressing Issues Like Poverty",
  },
  {
    name: "Ruby Klara",
    company: "Cloth Store Inc.",
    image: "/images/user-2.jpg",
    review:
      "Charity Is The Voluntary Act Of Giving Help, Typically In The Form Of Money, Time, Or Resources, To Those In Need. Charitable Organizations Aim To Solve Social, Environmental, And Economic Challenges By Addressing Issues Like Poverty",
  },
  {
    name: "Bishu Kiev",
    company: "Cloth Store Inc.",
    image: "/images/user-3.jpg",
    review:
      "Charity Is The Voluntary Act Of Giving Help, Typically In The Form Of Money, Time, Or Resources, To Those In Need. Charitable Organizations Aim To Solve Social, Environmental, And Economic Challenges By Addressing Issues Like Poverty",
  },
  {
    name: "David Wilson",
    company: "Helping Hands",
    image: "/images/user-1.jpg",
    review:
      "Supporting communities through education, healthcare, and meaningful opportunities creates a brighter future for everyone.",
  },
  {
    name: "Sarah Johnson",
    company: "Hope Foundation",
    image: "/images/user-2.jpg",
    review:
      "Every small contribution makes a difference. Together we can create positive change and support families in need.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const previous = () => {
    setActive(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const visibleTestimonials = [0, 1, 2].map(
    (offset) => testimonials[(active + offset) % testimonials.length]
  );

  return (
    <section className="relative w-full overflow-hidden bg-[#fafaf7] px-5 py-20 md:py-24">

      {/* HEADING */}
      <div className="mb-16 text-center">
        <h2 className="mx-auto max-w-[850px] text-[38px] font-bold leading-[1.2] text-[#123b30] md:text-[52px] lg:text-[64px]">
          Our Valuable{" "}
          <span className="text-[#fabb08]">Customer</span>
          <br />
          Awesome Feedback
        </h2>
      </div>

      {/* LEFT ARROW */}
      <button
        onClick={previous}
        aria-label="Previous testimonials"
        className="absolute left-4 top-[57%] z-20 flex h-[62px] w-[62px] -translate-y-1/2 items-center justify-center rounded-full bg-[#103b30] text-white transition hover:bg-[#087e69] md:left-5"
      >
        <ArrowLeft size={25} strokeWidth={2.5} />
      </button>

      {/* TESTIMONIAL CARDS */}
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

        {visibleTestimonials.map((item, index) => (
          <div
            key={`${active}-${index}`}
            className={`relative min-h-[460px] overflow-hidden rounded-[32px] border bg-white px-8 py-9 shadow-sm transition-all duration-300 md:px-10 ${
              index === 0
                ? "border-[#f5c21a]"
                : "border-transparent"
            } ${index === 2 ? "hidden lg:block" : ""}`}
          >

            {/* DECORATIVE QUOTE */}
            <Quote
              className="absolute right-7 top-8 h-[85px] w-[85px] text-[#f4f4f4]"
              strokeWidth={4}
            />

            {/* STARS */}
            <div className="relative z-10 mb-5 flex gap-1 text-[#f5b900]">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="text-[27px] leading-none">
                  ★
                </span>
              ))}
            </div>

            {/* REVIEW */}
            <p className="relative z-10 mb-10 text-[17px] leading-[1.95] text-[#777d79]">
              “{item.review}”
            </p>

            {/* USER DETAILS */}
            <div className="mt-auto flex items-center gap-5">
              <img
                src={item.image}
                alt={item.name}
                className="h-[66px] w-[66px] rounded-full object-cover"
              />

              <div>
                <h3 className="text-[19px] font-bold text-[#153a30]">
                  {item.name}
                </h3>
                <p className="mt-1 text-[15px] text-[#858985]">
                  {item.company}
                </p>
              </div>
            </div>

          </div>
        ))}

      </div>

      {/* RIGHT ARROW */}
      <button
        onClick={next}
        aria-label="Next testimonials"
        className="absolute right-4 top-[57%] z-20 flex h-[62px] w-[62px] -translate-y-1/2 items-center justify-center rounded-full bg-[#ffbd08] text-[#102f26] transition hover:bg-[#e9aa00] md:right-5"
      >
        <ArrowRight size={25} strokeWidth={2.5} />
      </button>

      {/* PAGINATION DOTS */}
      <div className="mt-12 flex items-center justify-center gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            aria-label={`Go to testimonial ${index + 1}`}
            className={`rounded-full transition-all duration-300 ${
              active === index
                ? "h-[15px] w-[15px] border-2 border-[#07866f] bg-white p-[3px]"
                : "h-[9px] w-[9px] bg-[#d4d4d4] hover:bg-[#07866f]"
            }`}
          >
            {active === index && (
              <span className="block h-full w-full rounded-full bg-[#07866f]" />
            )}
          </button>
        ))}
      </div>

    </section>
  );
}
