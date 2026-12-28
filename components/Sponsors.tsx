"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";

const sponsors = [
  { src: "/images/sponsors/sponsors1.jpg", name: "Department of Art and Culture, Government of Delhi" },
  { src: "/images/sponsors/sponsors2.jpg", name: "Directorate of Technical Education & Training" },
  { src: "/images/sponsors/sponsors3.jpg", name: "Delhi Social Welfare Board" },
  { src: "/images/sponsors/sponsors4.jpg", name: "Rotary Club of Delhi" },
  { src: "/images/sponsors/sponsors5.jpg", name: "South East District-3010" },
];

// Repeated so that each half of the track is wider than a large screen
const half = [...sponsors, ...sponsors];
const track = [...half, ...half];

const css = `
.sp-word { display: inline-block; opacity: 0; transform: translateY(30px) rotate(6deg); transition: opacity .6s ease, transform .8s cubic-bezier(.16,1,.3,1); }
.sp-up { opacity: 0; transform: translateY(24px); transition: opacity .8s ease .25s, transform 1s cubic-bezier(.16,1,.3,1) .25s; }
.sp-seen .sp-word, .sp-seen .sp-up { opacity: 1; transform: none; }
.sp-line { width: 0; transition: width 1s ease .7s; }
.sp-seen .sp-line { width: 90px; }
.sp-window { mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent); }
.sp-track { animation: sp-scroll 40s linear infinite; }
.sp-window:hover .sp-track { animation-play-state: paused; }
@keyframes sp-scroll { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .sp-word, .sp-up { opacity: 1; transform: none; transition: none; }
  .sp-line { width: 90px; transition: none; }
  .sp-window { mask-image: none; overflow-x: auto; }
  .sp-track { animation: none; }
}
`;

export default function Sponsors() {
  const root = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const { t } = useLocale();

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={root} aria-label={t("Our sponsors")} className={`w-full overflow-hidden bg-white py-10 text-[#12372e] md:pt-14 pb-16 ${seen ? "sp-seen" : ""}`}>
      <style>{css}</style>
      <header className="mx-auto max-w-3xl px-5 text-center">
        <h2 className="m-0 font-title text-[32px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[42px]">
          {t("Our sponsors").split(" ").map((word, i) => (
            <span key={i}>
              <span className="sp-word" style={{ transitionDelay: `${i * 120}ms` }}>{word}</span>{" "}
            </span>
          ))}
        </h2>
        <span aria-hidden="true" className="sp-line mx-auto mt-3 block h-1.5 rounded-full bg-[#ffc107]" />
        <p className="sp-up mb-0 mt-3 text-[16px] leading-7 text-[#4d5f57]">
          {t("With thanks to the organisations that support our work with communities.")}
        </p>
      </header>

      <div className="sp-up mt-6">
        <div className="sp-window overflow-hidden">
          <ul className="sp-track m-0 flex w-max list-none p-0">
            {track.map((sponsor, i) => (
              <li key={i} aria-hidden={i >= sponsors.length} className="w-[200px] shrink-0 px-3">
                <div className="group flex h-[100px] items-center justify-center overflow-hidden">
                  <img
                    src={sponsor.src}
                    alt={i < sponsors.length ? t(sponsor.name) : ""}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}