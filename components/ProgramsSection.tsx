"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { programs } from "@/content/site-data";

const AUTOPLAY_MS = 2500;

export default function ProgramsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (hovered || focused || programs.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % programs.length);
    }, AUTOPLAY_MS);

    return () => clearTimeout(timer);
  }, [activeIndex, hovered, focused]);

  if (!programs.length) return null;

  return (
    <section id="programs" className="bg-[#0f3028] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
        <div className="mb-12 grid gap-5 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-12">
          <h2 className="font-title text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[52px] lg:text-[64px]">
            Our programs for a better tomorrow
          </h2>
          <p className="max-w-[440px] font-body text-[15px] leading-[1.8] text-[#b9cfc6] sm:text-[16px]">
            Initiatives that empower people, strengthen communities and build a
            better future for everyone. Select a program to see more.
          </p>
        </div>

        {/* Expanding panels: stacked on mobile, side by side from md up */}
        <ul
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
          className="flex flex-col gap-2 md:h-[540px] md:flex-row md:overflow-x-auto">
          {programs.map((program, index) => {
            const active = index === activeIndex;
            const panelId = `program-panel-${index}`;

            return (
              <li
                key={program.title}
                className={`group relative overflow-hidden rounded-2xl bg-[#1b463b] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  active
                    ? "h-[440px] md:h-auto md:flex-[1_0_320px]"
                    : "h-[76px] md:h-auto md:flex-[0_0_72px]"
                }`}
              >
                <Image
                  src={program.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 700px"
                  className={`object-cover transition-opacity duration-500 ${
                    active ? "opacity-100" : "opacity-35 group-hover:opacity-60"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081d18] via-[#081d18]/40 to-transparent" />

                {active ? (
                  <div
                    id={panelId}
                    className="absolute inset-x-0 bottom-0 p-6 md:w-[min(100%,520px)] md:p-8"
                  >
                    <p className="font-body text-[13px] font-semibold text-[#f5c43d]">
                      {program.category}
                    </p>
                    <h3 className="mt-2 font-title text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[34px]">
                      {program.title}
                    </h3>
                    <p className="mt-3 font-body text-[14px] leading-[1.75] text-white/85">
                      {program.description}
                    </p>
                    <a
                      href={program.href}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f5b900] px-5 py-3 font-title text-[13px] font-semibold text-[#12372e] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Explore program
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-expanded="false"
                    className="absolute inset-0 flex w-full items-center justify-between gap-4 px-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#f5c43d] md:flex-col-reverse md:justify-start md:px-0 md:py-5"
                  >
                    <span className="truncate font-title text-[16px] font-semibold md:max-h-[430px] md:rotate-180 md:[writing-mode:vertical-rl]">
                      {program.title}
                    </span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}