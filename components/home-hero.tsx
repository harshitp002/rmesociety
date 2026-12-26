// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useRef } from "react";
// import { ArrowLeft, ArrowRight } from "lucide-react";

// const photos = [
//   { image: "/images/home/herosection1.png", caption: "Skills that strengthen communities" },
//   { image: "/images/home/herosection2.png", caption: "Learning opens new possibilities" },
//   { image: "/images/home/herosection3.png", caption: "Neighbors growing together" },
//   { image: "/images/home/herosection4.webp", caption: "Local people. Lasting change." },
// ];

// const CONTROL =
//   "flex h-12 w-12 items-center justify-center rounded-full bg-[#ffc107] text-[#12372e] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

// export function HomeHero() {
//   const track = useRef<HTMLUListElement>(null);

//   // Move by one photo, and loop around at either end
//   const go = (direction: 1 | -1) => {
//     const list = track.current;
//     if (!list?.firstElementChild) return;
//     const step = list.firstElementChild.getBoundingClientRect().width + 20;
//     const end = list.scrollWidth - list.clientWidth;
//     let left = list.scrollLeft + direction * step;
//     if (direction === 1 && list.scrollLeft >= end - 5) left = 0;
//     if (direction === -1 && list.scrollLeft <= 5) left = end;
//     list.scrollTo({ left, behavior: "smooth" });
//   };

//   return (
//     <section className="overflow-hidden bg-[#F7FAF8] pt-14 text-[#12372e] sm:pt-20">
//       <div className="container text-center">
//         <h1 className="mx-auto max-w-[920px] text-balance font-title text-[clamp(38px,6vw,72px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#12372e]">
//           When a community learns, everyone moves forward.
//         </h1>
//         <p className="mx-auto mb-0 mt-6 max-w-[600px] text-[17px] leading-8 text-[#4d5f57]">
//           Since 1998, RME has worked alongside communities, beginning with children’s education
//           and growing into water, health and skills.
//         </p>
//         <div className="mt-8 flex flex-wrap justify-center gap-3">
//           <Link href="/donate-us" className="button button-gold rounded-full">
//             Donate Now
//           </Link>
//           <Link href="/about" className="button button-outline rounded-full">
//             Get to know us
//           </Link>
//         </div>
//       </div>

//       {/* Photo slider */}
//       <div className="mt-14 bg-[linear-gradient(to_bottom,transparent_20%,#12372e_20%)] pb-10">
//         <div className="container">
//           <ul
//             ref={track}
//             className="flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
//           >
//             {photos.map(({ image, caption }, index) => (
//               <li
//                 key={image}
//                 className={`w-[85%] shrink-0 snap-start md:w-[calc((100%-40px)/3)] ${
//                   index % 2 ? "md:pt-14" : "md:pb-14"
//                 }`}
//               >
//                 <figure className="relative m-0 aspect-square overflow-hidden rounded-[24px] bg-[#e8eee7]">
//                   <Image
//                     src={image}
//                     alt=""
//                     fill
//                     priority={index < 3}
//                     quality={90}
//                     sizes="(min-width: 768px) 33vw, 85vw"
//                     className="object-cover"
//                   />
//                   <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07251e]/90 via-[#07251e]/60 to-transparent px-4 pb-4 pt-16 text-center text-[16px] font-extrabold leading-snug text-white sm:text-[20px]">
//   {caption}
// </figcaption>
//                 </figure>
//               </li>
//             ))}
//           </ul>

//           <div className="mt-6 flex justify-center gap-3">
//             <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={CONTROL}>
//               <ArrowLeft size={20} />
//             </button>
//             <button type="button" aria-label="Next photo" onClick={() => go(1)} className={CONTROL}>
//               <ArrowRight size={20} />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";

const slides = [
  {
    image: "/images/home/herosection2.png",
    imageAlt: "Women attending a leadership development training",
    eyebrow: "Women’s leadership",
    title: "Leadership begins with opportunity",
    description: "RME’s Nai Roshni camps connected women in East and South-East Delhi with rights, health, girls’ education and public schemes.",
  },
  {
    image: "/images/home/herosection12.png",
    imageAlt: "Participants at a women’s leadership development programme",
    eyebrow: "Learning and confidence",
    title: "When women learn, communities grow stronger",
    description: "In 2017–18, 300 women took part in six-day leadership camps covering health, rights, education, and digital and financial literacy.",
  },
  {
    image: "/images/home/herosection3.png",
    imageAlt: "Women taking part in a community awareness meeting",
    eyebrow: "Awareness and rights",
    title: "Awareness is stronger when it reaches the community",
    description: "RME’s community sessions share practical information on health, water safety, road safety and civic participation.",
  },
  {
    image: "/images/home/hero4.png",
    imageAlt: "Community members and guests at an RME event",
    eyebrow: "Community-led action",
    title: "Local relationships build lasting progress",
    description: "Since 1998, RME has worked alongside communities to support education, water, health and skills initiatives.",
  },
];

export function HomeHero() {
  const [active, setActive] = useState(0);
  const [top, setTop] = useState(0);
  const track = useRef<HTMLElement>(null);
  const { t } = useLocale();

  // The page scroll decides which slide is shown
  useEffect(() => {
    const update = () => {
      const el = track.current;
      if (!el) return;
      const header = document.querySelector<HTMLElement>(".site-header");
      // A sticky or fixed header stays on screen, so pin the hero below it
      const pinned =
        header && ["sticky", "fixed"].includes(getComputedStyle(header).position)
          ? header.offsetHeight
          : 0;
      setTop(pinned);

      const distance = el.offsetHeight - (window.innerHeight - pinned);
      const progress = (pinned - el.getBoundingClientRect().top) / Math.max(distance, 1);
      const index = Math.floor(progress * slides.length);
      setActive(Math.min(slides.length - 1, Math.max(0, index)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    // Extra height gives the scroll distance: one step per slide
    <section ref={track} aria-label={t("Highlights")} style={{ height: `${slides.length * 100}svh` }}>
      <div
        className="sticky isolate flex min-h-[600px] items-end overflow-hidden"
        style={{ top, height: `calc(100svh - ${top}px)` }}
      >
        {slides.map((slide, index) => (
          <Image
            key={slide.image}
            src={slide.image}
            alt={index === active ? t(slide.imageAlt) : ""}
            fill
            priority={index === 0}
            quality={90}
            sizes="100vw"
            className={`-z-20 object-cover transition-[opacity,transform] duration-1000 ease-out motion-reduce:transition-none ${
              index === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(7,37,30,.92)_0%,rgba(7,37,30,.55)_45%,rgba(7,37,30,0)_75%)]" />

        <div className="container pb-12 pt-40 text-white">
          <div key={active} className="max-w-[820px] animate-[hero-in_.65s_ease_both]">
            <p className="mb-4 text-[13px] font-extrabold uppercase tracking-[0.18em] text-[#ffc107]">
              {t(slides[active].eyebrow)}
            </p>
            <h1 className="text-balance font-title text-[clamp(36px,5.6vw,68px)] text-20 font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              {t(slides[active].title)}
            </h1>
            <p className="mb-0 mt-5 max-w-[580px] text-[17px] leading-8 text-white/90">
              {t(slides[active].description)}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/donate-us" className="button button-gold rounded-full">
                {t("Donate Now")}
              </Link>
              <Link href="/about" className="button rounded-full border-white/60 text-white hover:bg-white hover:text-[#12372e]">
                {t("Get to know us")}
              </Link>
            </div>
          </div>
        </div>

        {/* Dots: show the current slide */}
        <div aria-hidden="true" className="absolute right-4 top-1/2 flex -translate-y-1/2 flex-col items-center gap-3 md:right-8">
          {slides.map((slide, index) => (
            <span
              key={slide.image}
              className={`w-2.5 rounded-full transition-all duration-500 ${
                index === active ? "h-8 bg-[#ffc107]" : "h-2.5 bg-white/55"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}