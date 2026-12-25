"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const photos = [
  { image: "/images/home/herosection1.png", caption: "Skills that strengthen communities" },
  { image: "/images/home/herosection2.png", caption: "Learning opens new possibilities" },
  { image: "/images/home/herosection3.png", caption: "Neighbors growing together" },
  { image: "/images/home/herosection4.webp", caption: "Local people. Lasting change." },
];

const CONTROL =
  "flex h-12 w-12 items-center justify-center rounded-full bg-[#ffc107] text-[#12372e] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function HomeHero() {
  const track = useRef<HTMLUListElement>(null);

  // Move by one photo, and loop around at either end
  const go = (direction: 1 | -1) => {
    const list = track.current;
    if (!list?.firstElementChild) return;
    const step = list.firstElementChild.getBoundingClientRect().width + 20;
    const end = list.scrollWidth - list.clientWidth;
    let left = list.scrollLeft + direction * step;
    if (direction === 1 && list.scrollLeft >= end - 5) left = 0;
    if (direction === -1 && list.scrollLeft <= 5) left = end;
    list.scrollTo({ left, behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-[#F7FAF8] pt-14 text-[#12372e] sm:pt-20">
      <div className="container text-center">
        <h1 className="mx-auto max-w-[920px] text-balance font-title text-[clamp(38px,6vw,72px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#12372e]">
          When a community learns, everyone moves forward.
        </h1>
        <p className="mx-auto mb-0 mt-6 max-w-[600px] text-[17px] leading-8 text-[#4d5f57]">
          Since 1998, RME has worked alongside communities, beginning with children’s education
          and growing into water, health and skills.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/donate-us" className="button button-gold rounded-full">
            Donate Now
          </Link>
          <Link href="/about" className="button button-outline rounded-full">
            Get to know us
          </Link>
        </div>
      </div>

      {/* Photo slider */}
      <div className="mt-14 bg-[linear-gradient(to_bottom,transparent_20%,#12372e_20%)] pb-10">
        <div className="container">
          <ul
            ref={track}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {photos.map(({ image, caption }, index) => (
              <li
                key={image}
                className={`w-[85%] shrink-0 snap-start md:w-[calc((100%-40px)/3)] ${
                  index % 2 ? "md:pt-14" : "md:pb-14"
                }`}
              >
                <figure className="relative m-0 aspect-square overflow-hidden rounded-[24px] bg-[#e8eee7]">
                  <Image
                    src={image}
                    alt=""
                    fill
                    priority={index < 3}
                    quality={90}
                    sizes="(min-width: 768px) 33vw, 85vw"
                    className="object-cover"
                  />
                  <figcaption className="absolute bottom-2 left-3 right-3   px-4 py-3 text-center text-[14px]  text-[#fff] font-extrabold leading-snug text-[#12372e] sm:text-[20px]">
                    {caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-center gap-3">
            <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={CONTROL}>
              <ArrowLeft size={20} />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => go(1)} className={CONTROL}>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}