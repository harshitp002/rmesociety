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

       <div className="container pb-10 pt-24 text-white">
  <div key={active} className="max-w-[600px] animate-[hero-in_.65s_ease_both]">
    <p className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#ffc107]">
      {t(slides[active].eyebrow)}
    </p>
    <h1 className="text-balance font-title text-[clamp(28px,3.4vw,44px)] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
      {t(slides[active].title)}
    </h1>
    <p className="mb-0 mt-3 max-w-[500px] text-[15px] leading-6 text-white/90">
      {t(slides[active].description)}
    </p>
    <div className="mt-5 flex flex-wrap gap-3">
      <Link href="/donate-us" className="button button-gold !rounded-full">
        {t("Donate Now")}
      </Link>
      <Link href="/about" className="button !rounded-full border-white/60 text-white hover:bg-white hover:text-[#12372e]">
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