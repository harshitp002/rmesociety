
"use client";

import { useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, HeartPulse, Utensils, UsersRound, type LucideIcon } from "lucide-react";

const charityData: {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  iconBg: string;
}[] = [
  {
    title: "Healthy Food",
    description: "Provide reliable meals and practical food support to local families.",
    image: "/images/charity/bg-one.png",
    icon: Utensils,
    iconBg: "bg-[#12392f]",
  },
  {
    title: "Medical Care",
    description: "Help neighbors access essential care, checkups, and wellness support.",
    image: "/images/charity/bg-two.png",
    icon: HeartPulse,
    iconBg: "bg-[#f04427]",
  },
  {
    title: "Child Education",
    description: "Give young learners books, mentorship, and welcoming spaces to grow.",
    image: "/images/charity/bg-three.png",
    icon: BookOpen,
    iconBg: "bg-[#f6b900]",
  },
  {
    title: "Community Support",
    description: "Bring neighbors together with resources, care, and lasting connections.",
    image: "/images/charity/bg-one.png",
    icon: UsersRound,
    iconBg: "bg-[#00715d]",
  },
];

export default function CharitySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleCards = Array.from(
    { length: 3 },
    (_, offset) => charityData[(activeIndex + offset) % charityData.length],
  );

  return (
    <section className="w-full overflow-hidden  px-5 py-16 md:px-10 lg:px-[5%]">
      <div className="mb-12 text-center">
        <div className="mb-4 flex items-center justify-center gap-3 font-serif text-lg font-semibold italic text-teal">
          <span className="text-2xl">♡</span>
          Start Donating Poor People
        </div>

        <h2 className="mb-5 text-3xl font-extrabold text-dark-gray sm:text-4xl lg:text-5xl">
          Charity With Difference
        </h2>

        <p className="mx-auto max-w-3xl text-sm leading-7 text-dim-gray md:text-base">
          Join Our Monthly Giving Program To Provide Consistent Support To Our
          Initiatives. Regular Contributions, No Matter The Size, Help Us Plan
          And Sustain Long-Term Projects.
        </p>
      </div>

      <div className="group/cards relative mx-auto flex max-w-[1450px] items-center justify-between gap-3 md:gap-6 lg:gap-9">
        <button
          onClick={() => setActiveIndex((index) => (index + charityData.length - 1) % charityData.length)}
          aria-label="Previous charity"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dark-gray text-white transition hover:bg-teal md:h-14 md:w-14 lg:pointer-events-none lg:opacity-0 lg:group-hover/cards:pointer-events-auto lg:group-hover/cards:opacity-100 lg:group-focus-within/cards:pointer-events-auto lg:group-focus-within/cards:opacity-100"
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>

        <div className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {visibleCards.map((card) => (
            <article
              key={card.title}
              className="group/card relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-[35px] bg-white p-3 text-center transition-transform duration-300 hover:-translate-y-2"
            >
              <img
                src={card.image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full object-contain"
              />

              <div className="relative z-10 flex w-full flex-col items-center px-[12%]">
                <div className={`mb-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${card.iconBg} text-white shadow-lg transition-transform duration-700 ease-in-out group-hover/card:rotate-[360deg] md:h-12 md:w-12`}>
                  <card.icon size={32} strokeWidth={2} aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-base font-bold text-dark-gray md:text-base lg:text-lg">
                  {card.title}
                </h3>
                <p className="max-w-[250px] text-[11px] leading-4 text-dim-gray-1 sm:text-xs">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <button
          onClick={() => setActiveIndex((index) => (index + 1) % charityData.length)}
          aria-label="Next charity"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-golden-yellow text-dark-gray transition hover:bg-yellow-500 md:h-14 md:w-14 lg:pointer-events-none lg:opacity-0 lg:group-hover/cards:pointer-events-auto lg:group-hover/cards:opacity-100 lg:group-focus-within/cards:pointer-events-auto lg:group-focus-within/cards:opacity-100"
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
