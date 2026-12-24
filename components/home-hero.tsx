"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Heart } from "lucide-react";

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
    line2: "people make",
    highlight: "change",
    line3: "possible.",
    image: "/images/home/herosection4.webp",
    focus: "center center",
  },
];

export function HomeHero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, []);
  const slide = slides[active];

  const animatedText = (text: string, startIndex = 0) =>
    Array.from(text).map((character, index) => (
      <span
        aria-hidden="true"
        className="hero-letter"
        style={{ animationDelay: `${(startIndex + index) * 24}ms` }}
        key={`${character}-${index}-${active}`}
      >
        {character === " " ? "\u00A0" : character}
      </span>
    ));

  return (
    <section key={slide.image} className="home-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(7, 37, 30, .88) 0%, rgba(7, 37, 30, .68) 44%, rgba(7, 37, 30, .1) 100%), url("${slide.image}")`, backgroundPosition: slide.focus }}>
      <div className="container hero-layout">
        <div className="hero-copy" key={slide.image}>
          {/* <div className="text-golden-yellow font-heading text-lg">{slide.eyebrow}</div> */}
          <h1 className="text-[48px] leading-[58px] font-title font-extrabold capitalize tracking-[0.02em]">
            <span className="sr-only">{slide.line1} {slide.line2} {slide.highlight} {slide.line3}</span>
            <span aria-hidden="true" className="font-title">{animatedText(slide.line1)}</span>
            <br />
            <span aria-hidden="true">
              {animatedText(slide.line2, slide.line1.length)}{" "}
              <span className="text-golden-yellow font-heading">{animatedText(slide.highlight, slide.line1.length + slide.line2.length + 1)}</span>
            </span>
            <br />
            <span aria-hidden="true">{animatedText(slide.line3, slide.line1.length + slide.line2.length + slide.highlight.length + 2)}</span>
          </h1>
          <div className="hero-actions">
            <Link href="/donate-us" className="button hero-cta hero-cta-primary rounded-full">Donate Now <ArrowRight size={17} /></Link>
            <Link href="/about" className="button hero-cta rounded-full border-golden-yellow text-golden-yellow">Get to know us <ArrowRight size={17} /></Link>
          </div>
        </div>
        <div className="hero-control">
          <button aria-label="Previous slide" onClick={() => setActive((active + slides.length - 1) % slides.length)}><ArrowLeft size={18} /></button>
          <button aria-label="Next slide" onClick={() => setActive((active + 1) % slides.length)}><ArrowRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}
