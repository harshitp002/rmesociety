"use client";

import { useState } from "react";
import { Nunito, Caveat } from "next/font/google";
import { Check, HandHeart, HandCoins, PiggyBank, Heart } from "lucide-react";

const nunito = Nunito({ subsets: ["latin"], weight: ["400", "500", "700", "800"] });
const caveat = Caveat({ subsets: ["latin"], weight: ["700"] });

const tabs = {
  "Our Mission": [
    "We Help Companies Develop Powerful Corporate Social",
    "Helped Fund 3,265 Project Powerful Corporate Poor",
    "Dedicated Tech Services",
  ],
  "Our Vision": [
    "A World Where Every Child Can Go To School",
    "Stronger Communities Through Shared Support",
    "Long Term Change, Not Only Short Term Relief",
  ],
  Excellence: [
    "Transparent Use Of Every Donation",
    "Trained And Committed Volunteers",
    "Regular Progress Reports For Donors",
  ],
};

type MissionTab = keyof typeof tabs;
type RingProps = { value: number; label: string };
const tabNames: MissionTab[] = ["Our Mission", "Our Vision", "Excellence"];

function Ring({ value, label }: RingProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="relative h-16 w-16 shrink-0">
        <svg viewBox="0 0 64 64" className="h-full w-full rotate-180">
          <circle cx="32" cy="32" r="29" fill="none" stroke="#e6e6e6" strokeWidth="5" />
          <circle
            cx="32" cy="32" r="29" fill="none" stroke="#00715d" strokeWidth="5"
            strokeLinecap="round" pathLength="100" strokeDasharray={`${value} 100`}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[13px] font-extrabold">
          {value}%
        </span>
      </div>
      <p className="w-24 text-[14px] font-extrabold leading-[18px]">{label}</p>
    </div>
  );
}

export default function DonateSupport() {
  const [tab, setTab] = useState<MissionTab>("Our Mission");

  return (
    <section className={`${nunito.className} relative overflow-hidden bg-white px-5 py-8 text-[#122f2a]`}>
      <Heart
        aria-hidden="true"
        className="absolute right-6 top-10 hidden h-16 w-16 rotate-12 text-[#00715d]/30 xl:block"
        strokeDasharray="1 0.6"
      />

      <div className="mx-auto grid max-w-[1138px] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,475px)_minmax(0,590px)] lg:gap-[73px]">
        {/* LEFT IMAGES */}
        <div className="relative mx-auto h-[540px] w-full max-w-[475px]">
          {/* yellow dots */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-[130px] w-[96px] bg-[radial-gradient(circle,#ffc107_3px,transparent_3.5px)] bg-[length:17px_17px] [clip-path:polygon(18%_0,85%_0,100%_15%,45%_30%,35%_100%,0_100%,0_15%)]"
          />

          <div className="absolute left-[29px] top-8 h-[485px] w-[84%] overflow-hidden rounded-[26px]">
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
            className="absolute bottom-0 right-0 h-[252px] w-[54%] rounded-[32px] border-[7px] border-white object-cover shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <p className={`${caveat.className} mb-2 flex items-center gap-3 text-[22px] text-[#00715d]`}>
            <HandHeart size={22} />
            Start Donating Poor People
          </p>
          <h2 className="text-[34px] font-extrabold leading-[1.18] md:text-[46px]">
            Donate <span className="text-[#ffc107]">Support</span> To Make
            <br className="hidden md:block" /> Difference Way
          </h2>
          <p className="mt-5 text-[13.5px] leading-[25px] text-[#66736f]">
            Charity Is The Voluntary Act Of Giving Help, Typically In The Form Of Money,
            Time, Or Resources, To Those In Need. Charitable Organizations Aim To Solve
            Social, Environmental, And Economic Challenges By Addressing Issues Like Poverty,
          </p>

          <div className="mt-12 flex flex-col gap-5 sm:flex-row">
            <div className="flex-1">
              <div className="flex justify-between border-b border-[#e4e4e4] pb-3">
                {tabNames.map((name) => (
                  <button
                    key={name}
                    onClick={() => setTab(name)}
                    aria-pressed={tab === name}
                    className={`h-10 rounded-full px-4 text-[13px] font-extrabold transition md:px-7 ${
                      tab === name ? "bg-[#00715d] text-white" : "hover:text-[#00715d]"
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>

              <ul className="mt-7 min-h-[90px] space-y-[10px]">
                {tabs[tab].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[13.5px] font-medium text-[#66736f]">
                    <Check size={17} strokeWidth={3} className="shrink-0 text-[#ffc107]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap justify-between gap-5 pr-8">
                <Ring value={75} label="Treatment Helping" />
                <Ring value={90} label="Highest Fund Raised" />
              </div>
            </div>

            {/* DONATION CARD */}
            <aside className="w-full shrink-0 rounded-[14px] border border-[#d9d9d9] bg-[#fafafa] px-3 py-5 text-center sm:w-[166px] sm:self-start">
              <HandCoins size={48} strokeWidth={1.5} className="mx-auto text-[#ffc107]" />
              <h3 className="mt-4 text-[16px] font-extrabold">Donate Now</h3>
              <p className={`${caveat.className} text-[18px] text-[#ffc107]`}>$40,456</p>
              <hr className="my-5 border-[#d9d9d9]" />
              <PiggyBank size={48} strokeWidth={1.5} className="mx-auto text-[#00715d]" />
              <h3 className="mt-4 text-[16px] font-extrabold">Total Fundraised</h3>
              <p className={`${caveat.className} text-[18px] text-[#00715d]`}>$1,540,456</p>
            </aside>
          </div>
        </div>
      </div>

    </section>
  );
}