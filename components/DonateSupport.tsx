"use client";

import { useEffect, useRef, useState } from "react";
import { Nunito, Caveat } from "next/font/google";
import { Check, HandHeart, Heart } from "lucide-react";

const nunito = Nunito({ subsets: ["latin"], weight: ["400", "500", "700", "800"] });
const caveat = Caveat({ subsets: ["latin"], weight: ["700"] });

const tabs = {
  "Our Mission": [
    "Strengthen the position and well-being of underserved communities",
    "Bring education, health and livelihoods together",
    "Work with women, children, small and marginal farmers, and other vulnerable groups",
  ],
  "Our Vision": [
    "Communities help shape decisions about shared services",
    "Residents take part through women’s meetings, school sessions and village forums",
    "Local priorities guide programmes in Delhi and Uttar Pradesh",
  ],
  Excellence: [
    "Identify needs through village mapping and household visits",
    "Discuss priorities with women and students",
    "Decide through Gram Sabhas and village committees",
  ],
};

type MissionTab = keyof typeof tabs;
const tabNames: MissionTab[] = ["Our Mission", "Our Vision", "Excellence"];

export default function DonateSupport() {
  const [tab, setTab] = useState<MissionTab>("Our Mission");
  const imageSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = imageSectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`${nunito.className} relative overflow-hidden bg-white px-5 py-8 text-[#122f2a]`}>
      <Heart
        aria-hidden="true"
        className="absolute right-6 top-10 hidden h-16 w-16 rotate-12 text-[#00715d]/30 xl:block"
        strokeDasharray="1 0.6"
      />

      <div className="mx-auto grid max-w-[1138px] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,475px)_minmax(0,590px)] lg:gap-[73px]">
        {/* LEFT IMAGES */}
        <div ref={imageSectionRef} className="support-image-reveal relative mx-auto h-[540px] w-full max-w-[475px]">
          {/* yellow dots */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-[130px] w-[96px] bg-[radial-gradient(circle,#ffc107_3px,transparent_3.5px)] bg-[length:17px_17px] [clip-path:polygon(18%_0,85%_0,100%_15%,45%_30%,35%_100%,0_100%,0_15%)]"
          />

          <div className="support-main-image absolute left-[29px] top-8 h-[485px] w-[84%] overflow-hidden rounded-[26px]">
            <img src="/images/help/help11.png" alt="Children looking through a wooden window" className="h-full w-full object-cover grayscale" />
            <div className="absolute inset-0 bg-[#00715d]/40 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent" />
            {/* <button
              onClick={() => setVideoOpen(true)}
              aria-label="Play video"
              className="absolute left-1/2 top-1/2 flex h-[66px] w-[66px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ffc107] transition hover:scale-110"
            >
              <Play size={18} fill="currentColor" />
            </button> */}
          </div>

          <img
            src="/images/help/help22.png"
            alt="Smiling child running"
            className="support-bottom-image absolute bottom-0 right-0 h-[252px] w-[54%] rounded-[32px] border-[7px] border-white object-cover shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-[34px] font-extrabold leading-[1.18] md:text-[46px]">
            Donate <span className="text-[#ffc107]">Support</span> To Make
            <br className="hidden md:block" /> Difference Way
          </h2>
          <p className="mt-5 text-[13.5px] leading-[25px] text-[#66736f]">
            RME works with communities through education, village water, vocational skills,
            health awareness and leadership programmes. The 2026 organisational profile
            records work across Delhi and Uttar Pradesh.
          </p>

          <div className="mt-8">
            <div className="flex-1">
              <div
                role="tablist"
                aria-label="About RME"
                className="inline-flex max-w-full flex-wrap gap-1 rounded-full bg-[#f3f5f0] p-1"
              >
                {tabNames.map((name, index) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setTab(name)}
                    role="tab"
                    aria-selected={tab === name}
                    aria-controls="rme-about-tabpanel"
                    id={`rme-about-tab-${index}`}
                    className={`h-9 rounded-full px-3 text-[12px] font-extrabold transition-colors sm:px-4 sm:text-[13px] ${
                      tab === name
                        ? "bg-[#00715d] text-white shadow-sm"
                        : "text-[#66736f] hover:bg-white hover:text-[#00715d]"
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>

              <ul
                id="rme-about-tabpanel"
                role="tabpanel"
                aria-labelledby={`rme-about-tab-${tabNames.indexOf(tab)}`}
                className="mt-4 space-y-2"
              >
                {tabs[tab].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] font-medium leading-5 text-[#66736f]">
                    <Check size={17} strokeWidth={3} className="shrink-0 text-[#ffc107]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}