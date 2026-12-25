"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

const DURATION = 7000;
const CONTROL =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/40 transition hover:border-golden-yellow hover:text-golden-yellow";

const slides = [
  {
    eyebrow: "Skills that strengthen communities",
    line1: "Building skills and",
    line2: "leadership in",
    highlight: "every",
    line3: "community.",
    image: "/images/home/herosection1.png",
    focus: "center center",
  },
  {
    eyebrow: "Learning opens new possibilities",
    line1: "Creating new",
    line2: "opportunities",
    highlight: "through",
    line3: "learning.",
    image: "/images/home/herosection2.png",
    focus: "center center",
  },
  {
    eyebrow: "Neighbors growing together",
    line1: "Bringing neighbors",
    line2: "together to",
    highlight: "learn",
    line3: "and lead.",
    image: "/images/home/herosection3.png",
    focus: "center center",
  },
  {
    eyebrow: "Local people. Lasting change.",
    line1: "Recognizing the",
    line2: "people who make",
    highlight: "change",
    line3: "possible.",
    image: "/images/home/herosection4.webp",
    focus: "center center",
  },
];

export function HomeHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchX = useRef<number | null>(null);
  const slide = slides[active];
  const running = !paused && !focused;

  const go = (step: number) =>
    setActive((value) => (value + step + slides.length) % slides.length);

  // Respect the reduced motion setting: start paused
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  // The timer restarts on every slide change, so a manual click gets a full turn
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => setActive((value) => (value + 1) % slides.length),
      DURATION
    );
    return () => window.clearTimeout(timer);
  }, [active, running]);

  // Letters animate one by one, but words never break across lines
  const animatedText = (text: string, startIndex = 0) =>
    text.split(" ").map((word, wordIndex, words) => {
      const offset = startIndex + words.slice(0, wordIndex).join(" ").length + (wordIndex ? 1 : 0);
      return (
        <span key={`${word}-${wordIndex}`}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((character, index) => (
              <span
                className="hero-letter"
                style={{ animationDelay: `${(offset + index) * 24}ms` }}
                key={index}
              >
                {character}
              </span>
            ))}
          </span>
          {wordIndex < words.length - 1 && " "}
        </span>
      );
    });

  return (
    <section
      className="home-hero relative isolate flex min-h-[640px] items-center overflow-hidden py-16"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const distance = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(distance) > 50) go(distance < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <style>{`
        @keyframes hero-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
      `}</style>

      {/* Backgrounds crossfade with a slow zoom */}
      {slides.map((item, index) => (
        <Image
          key={item.image}
          src={item.image}
          alt=""
          fill
          priority={index === 0}
          sizes="100vw"
          style={{ objectPosition: item.focus }}
          className={`-z-20 object-cover transition-[opacity,transform] ease-out [transition-duration:1200ms,8000ms] motion-reduce:transition-none ${
            index === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,37,30,.88)_0%,rgba(7,37,30,.68)_44%,rgba(7,37,30,.1)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(7,37,30,.75)_0%,transparent_45%)]" />

      <div className="container hero-layout w-full">
        <div className="hero-copy">
          <h1
            key={slide.image}
            className="font-title text-[clamp(34px,5vw,56px)] font-extrabold capitalize leading-[1.2] tracking-[0.02em]"
          >
            <span className="sr-only">{slide.line1} {slide.line2} {slide.highlight} {slide.line3}</span>
            <span aria-hidden="true">
              {animatedText(slide.line1)}
              <br />
              {animatedText(slide.line2, slide.line1.length)}{" "}
              <span className="text-golden-yellow font-heading">
                {animatedText(slide.highlight, slide.line1.length + slide.line2.length + 1)}
              </span>
              <br />
              {animatedText(slide.line3, slide.line1.length + slide.line2.length + slide.highlight.length + 2)}
            </span>
          </h1>

          <p className="mt-4 max-w-md text-lg text-white/85">{slide.eyebrow}</p>

          <div className="hero-actions mt-8 flex flex-wrap gap-4">
            <Link href="/donate-us" className="button hero-cta hero-cta-primary rounded-full">
              Donate Now <ArrowRight size={17} />
            </Link>
            <Link href="/about" className="button hero-cta rounded-full border-golden-yellow text-golden-yellow">
              Get to know us <ArrowRight size={17} />
            </Link>
          </div>

          {/* Arrows, progress and pause in one row */}
          <div className="mt-10 flex flex-wrap items-center gap-2 text-white">
            <button type="button" aria-label="Previous slide" onClick={() => go(-1)} className={CONTROL}>
              <ArrowLeft size={18} />
            </button>
            <button type="button" aria-label="Next slide" onClick={() => go(1)} className={CONTROL}>
              <ArrowRight size={18} />
            </button>
            <div className="mx-2 flex gap-2">
              {slides.map((item, index) => (
                <button
                  key={item.image}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === active}
                  onClick={() => setActive(index)}
                  className="flex h-11 w-8 items-center sm:w-12"
                >
                  <span className="block h-1 w-full overflow-hidden rounded-full bg-white/30">
                    {index === active && (
                      <span
                        key={`${active}-${running}`}
                        className="block h-full origin-left bg-golden-yellow"
                        style={running ? { animation: `hero-progress ${DURATION}ms linear both` } : undefined}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setPaused(!paused)}
              className={CONTROL}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}