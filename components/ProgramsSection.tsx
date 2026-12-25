"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Pause, Play } from "lucide-react";
import { programs } from "@/content/site-data";
import { useLocale } from "@/components/locale-provider";

const AUTOPLAY_MS = 2000;

// Fixed jagged outline (no Math.random, so server and browser match)
const STEPS = 90;
const jag = (i: number) =>
  Math.round(Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 14);
const topEdge = Array.from(
  { length: STEPS + 1 },
  (_, i) => `${(i / STEPS) * 100}% ${jag(i)}px`
);
const bottomEdge = Array.from(
  { length: STEPS + 1 },
  (_, i) => `${100 - (i / STEPS) * 100}% calc(100% - ${jag(i + STEPS)}px)`
);
const TORN = `polygon(${[...topEdge, ...bottomEdge].join(",")})`;

export default function ProgramsSection() {
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const { t } = useLocale();
  const count = programs.length;
  const paused = stopped || hovered || focused;

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setActive((i) => (i + 1) % count),
      AUTOPLAY_MS
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, count]);

  if (!count) return null;

  const go = (step: number) => setActive((i) => (i + step + count) % count);
  const button =
    "grid h-12 w-12 place-items-center rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007b68]";

  return (
    <section
      id="programs"
      aria-roledescription="carousel"
      aria-label={t("Our programs")}
      className="bg-[#073b30] px-3 py-12 sm:px-6 sm:py-20"
    >
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <h2 className="font-title text-3xl font-bold text-white sm:text-5xl">
          {t("Our programs")}
        </h2>
        <span aria-hidden="true" className="mx-auto mt-4 block h-1 w-20 rounded-full bg-[#ffbd08]" />
        <p className="mt-4 text-base leading-7 text-white/85 sm:text-lg">
          {t("Explore our programs and the work behind each one. Choose a name below to read more about it.")}
        </p>
      </div>

      {/* drop-shadow sits on the parent so clip-path does not cut it off */}
      <div
        className="mx-auto max-w-7xl drop-shadow-[0_18px_24px_rgba(0,0,0,0.35)]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        <div
          className="grid bg-white px-5 py-10 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:p-14"
          style={{ clipPath: TORN }}
        >
          {/* Details: left */}
          <div className="order-2 flex flex-col justify-between gap-8 pt-8 lg:order-1 lg:pt-0">
            {/* All programs at a glance */}
            <div className="flex flex-wrap gap-1 rounded-2xl bg-[#073b30]/5 p-2">
              {programs.map((program, i) => (
                <button
                  key={program.slug}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#073b30] ${
                    i === active
                      ? "bg-[#073b30] text-white shadow-md"
                      : "text-[#073b30] hover:bg-white"
                  }`}
                >
                  {t(program.title)}
                </button>
              ))}
            </div>

            <div className="grid overflow-hidden">
              {programs.map((program, i) => (
                <div
                  key={program.slug}
                  aria-hidden={i !== active}
                  className={`col-start-1 row-start-1 border-l-4 border-[#ffbd08] pl-5 transition-all duration-700 motion-reduce:transition-none ${
                    i === active
                      ? "visible translate-y-0 opacity-100"
                      : `invisible opacity-0 ${i < active ? "-translate-y-12" : "translate-y-12"}`
                  }`}
                >
                  <p className="inline-block rounded-full bg-[#ffbd08]/25 px-3 py-1 text-sm font-semibold text-[#073b30]">
                    {t(program.category)}
                  </p>
                  <h3 className="mt-4 font-title text-3xl font-bold leading-tight text-[#073b30] sm:text-4xl">
                    {t(program.title)}
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-7 text-[#4b625b]">
                    {t(program.description)}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button type="button" onClick={() => go(-1)} aria-label={t("Previous program")} className={`${button} border border-[#073b30] text-[#073b30] hover:bg-[#073b30] hover:text-white`}>
                <ArrowUp size={20} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={t("Next program")} className={`${button} bg-[#ffbd08] text-[#073b30] hover:bg-[#e5a900]`}>
                <ArrowDown size={20} />
              </button>
              <button type="button" onClick={() => setStopped((s) => !s)} aria-label={t(stopped ? "Play slideshow" : "Pause slideshow")} className={`${button} text-[#073b30] hover:bg-[#073b30]/10 motion-reduce:hidden`}>
                {stopped ? <Play size={18} /> : <Pause size={18} />}
              </button>
              <span aria-hidden="true" className="ml-3 h-1 flex-1 overflow-hidden rounded-full bg-[#073b30]/10">
                <span
                  className="block h-full rounded-full bg-[#ffbd08] transition-all duration-700"
                  style={{ width: `${((active + 1) / count) * 100}%` }}
                />
              </span>
            </div>
          </div>

          {/* Image: right, slides vertically */}
          <div className="relative order-1 mb-3 mr-3 aspect-[4/3] lg:order-2 lg:aspect-auto lg:min-h-[520px]">
            <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-[#ffbd08]" />
            <div className="absolute inset-0 overflow-hidden rounded-3xl bg-[#073b30]">
            {programs.map((program, i) => (
              <div
                key={program.slug}
                aria-hidden={i !== active}
                className="absolute inset-0 transition-transform duration-700 ease-in-out motion-reduce:transition-none"
                style={{ transform: `translateY(${(i - active) * 100}%)` }}
              >
                <Image
                  src={program.image}
                  alt={t(program.title)}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}