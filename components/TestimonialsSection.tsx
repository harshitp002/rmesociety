"use client";

import { useState } from "react";
import { Nunito } from "next/font/google";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const nunito = Nunito({ subsets: ["latin"], weight: ["400", "500", "700", "800"] });

const charityText =
  "Charity Is The Voluntary Act Of Giving Help, Typically In The Form Of Money, Time, Or Resources, To Those In Need. Charitable Organizations Aim To Solve Social, Environmental, And Economic Challenges By Addressing Issues Like Poverty";

const testimonials = [
  { name: "Michel Smith", company: "Cloth Store Inc.", image: "/images/user-1.jpg", review: charityText },
  { name: "Ruby Klara", company: "Cloth Store Inc.", image: "/images/user-2.jpg", review: charityText },
  { name: "Bishu Kiev", company: "Cloth Store Inc.", image: "/images/user-3.jpg", review: charityText },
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

const arrowClass =
  "absolute top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full transition md:h-[58px] md:w-[58px]";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const total = testimonials.length;

  const next = () => setActive((prev) => (prev + 1) % total);
  const previous = () => setActive((prev) => (prev - 1 + total) % total);

  const visible = [0, 1, 2].map((offset) => testimonials[(active + offset) % total]);

  return (
    <section
      className={`${nunito.className} relative w-full overflow-hidden bg-[#f9f8f3] py-16`}
    >
      {/* HEADING */}
      <h2 className="mb-16 px-4 text-center text-[34px] font-extrabold leading-[1.2] text-[#122f2a] md:text-[52px]">
        Our Valuable <span className="text-[#ffc107]">Customer</span>
        <br />
        Awesome Feedback
      </h2>

      {/* SLIDER: arrows are centred against the cards */}
      <div className="relative px-14 md:px-20">
        <button
          onClick={previous}
          aria-label="Previous testimonials"
          className={`${arrowClass} left-2 bg-[#122f2a] text-white hover:bg-[#00715d] md:left-3`}
        >
          <ArrowLeft size={22} strokeWidth={2.5} />
        </button>

        <div className="mx-auto grid max-w-[1245px] grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, index) => (
            <article
              key={item.name}
              className={`relative min-h-[370px] flex-col overflow-hidden rounded-[28px] border bg-white px-6 py-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] md:px-[39px] ${
                index === 0 ? "border-[#ffc107]" : "border-transparent"
              } ${index === 0 ? "flex" : index === 1 ? "hidden md:flex" : "hidden lg:flex"}`}
            >
              <Quote
                aria-hidden="true"
                className="absolute right-3 top-3 h-[120px] w-[120px] text-[#f3f4f3]"
                strokeWidth={1.6}
              />

              <div
                aria-label="5 out of 5 stars"
                className="relative mb-4 text-[24px] leading-none tracking-[1px] text-[#ffc107]"
              >
                ★★★★★
              </div>

              <p className="relative mb-8 text-[15px] font-medium leading-[29px] text-[#66736f]">
                “{item.review}”
              </p>

              <div className="relative mt-auto flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-[52px] w-[52px] rounded-full object-cover"
                />
                <div>
                  <h3 className="text-[18px] font-extrabold leading-tight text-[#122f2a]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#66736f]">{item.company}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next testimonials"
          className={`${arrowClass} right-2 bg-[#ffc107] text-[#122f2a] hover:bg-[#e5ac00] md:right-1`}
        >
          <ArrowRight size={22} strokeWidth={2.5} />
        </button>
      </div>

      {/* PAGINATION DOTS */}
      <div className="mt-12 flex items-center justify-center gap-2">
        {testimonials.map((item, index) => (
          <button
            key={item.name}
            onClick={() => setActive(index)}
            aria-label={`Go to testimonial ${index + 1}`}
            className={`rounded-full transition-all duration-300 ${
              active === index
                ? "h-[15px] w-[15px] border-2 border-[#00715d] bg-white p-[2px]"
                : "h-[9px] w-[9px] bg-[#d4d4d4] hover:bg-[#00715d]"
            }`}
          >
            {active === index && (
              <span className="block h-full w-full rounded-full bg-[#00715d]" />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}