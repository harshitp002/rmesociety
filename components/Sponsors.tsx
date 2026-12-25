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
.sp-up { opacity: 0; transform: translateY(36px); transition: opacity .8s ease, transform 1s cubic-bezier(.16,1,.3,1); }
.sp-seen .sp-up { opacity: 1; transform: none; }
.sp-window { mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent); }
.sp-track { animation: sp-scroll 45s linear infinite; }
.sp-window:hover .sp-track { animation-play-state: paused; }
@keyframes sp-scroll { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .sp-up { opacity: 1; transform: none; transition: none; }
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
    <section ref={root} aria-label={t("Our sponsors")} className={`w-full overflow-hidden bg-white py-16 text-[#12372e] md:py-24 ${seen ? "sp-seen" : ""}`}>
      <style>{css}</style>
      <header className="sp-up mx-auto max-w-3xl px-5 text-center">
        <h2 className="font-title text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[46px]">
          {t("Our sponsors")}
        </h2>
        <p className="mt-4 text-[17px] leading-8 text-[#4d5f57]">
          {t("With thanks to the organisations that support our work with communities.")}
        </p>
      </header>

      <div className="sp-up mt-10" style={{ transitionDelay: "200ms" }}>
        <div className="sp-window overflow-hidden">
          <ul className="sp-track m-0 flex w-max list-none p-0 py-4">
            {track.map((sponsor, i) => (
              <li key={i} aria-hidden={i >= sponsors.length} className="w-[280px] shrink-0 px-3">
                <figure className="group m-0 flex h-full flex-col rounded-[28px] bg-[#eef6f4] p-3 transition duration-300 hover:-translate-y-2 hover:bg-[#12372e] hover:text-white">
                  <div className="flex h-[150px] items-center justify-center overflow-hidden rounded-[20px] bg-white p-5">
                    <img src={sponsor.src} alt="" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <figcaption className="flex min-h-[72px] items-center justify-center px-2 pt-3 text-center text-[14px] font-extrabold leading-5">
                    {t(sponsor.name)}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}