"use client";

import { useEffect, useRef } from "react";
import { HandHeart, HeartHandshake, Phone, CheckCircle2 } from "lucide-react";

const features = [
  "600 Gram Panchayats are covered across Baghpat and Bijnor.",
  "Jal Jeevan Mission work supports village water planning and testing.",
  "Nineteen projects connect education, skills, health and community rights.",
];

const cards = [
  {
    title: "Start Helping Them",
    copy: "Volunteer locally and share your skills with education, water and community programmes.",
    Icon: HandHeart,
  },
  {
    title: "Make Donations",
    copy: "Support practical initiatives that strengthen learning, livelihoods and essential community services.",
    Icon: HeartHandshake,
  },
];

/* Splits text into words that appear one after another */
function Words({ text, delay = 0, step = 60, className = "" }: {
  text: string;
  delay?: number;
  step?: number;
  className?: string;
}) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span
            className={`word ${className}`}
            style={{ animationDelay: `${delay + i * step}ms` }}
          >
            {word}
          </span>{" "}
        </span>
      ))}
    </>
  );
}

const styles = `
@media (prefers-reduced-motion: no-preference) {
  .anim .word {
    display: inline-block;
    opacity: 0;
  }
  .anim .in .word { animation: word-reveal .6s cubic-bezier(.2,.8,.2,1) both; }

  .anim .pop {
    opacity: 0;
    scale: .8;
    translate: 0 40px;
    transition: opacity .8s ease, scale .9s cubic-bezier(.2,.9,.3,1.3), translate .9s cubic-bezier(.2,.8,.2,1);
  }
  .anim .pop.in { opacity: 1; scale: 1; translate: 0 0; }
  .anim .pop.in.float { animation: float 5s ease-in-out 1.2s infinite; }
  .anim .drift { animation: float 4s ease-in-out infinite; }
  .anim .pop img { scale: 1.25; transition: scale 1.8s ease-out; }
  .anim .pop.in img { scale: 1; }
}
@keyframes word-reveal {
  from { opacity: 0; transform: translateY(.8em); filter: blur(5px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}
@keyframes float { 50% { translate: 0 -12px; } }
`;

export default function DonateBanner() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add("anim");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={rootRef} className="relative overflow-hidden bg-white px-5 py-16 lg:px-12 lg:py-20">
      <style>{styles}</style>

      <div className="mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-2">
        {/* LEFT IMAGE SECTION */}
        <div className="relative mx-auto w-full max-w-[540px] pb-8 pl-8">
          <div className="absolute -left-1 bottom-28 z-0 grid grid-cols-2 gap-3">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="h-2 w-2 rounded-full bg-[#f9bb08]" />
            ))}
          </div>

          <div data-reveal className="pop relative z-10 ml-16 mt-12 h-[490px] overflow-hidden rounded-2xl border-[7px] border-white shadow-xl sm:ml-20">
            <img src="/images/donationbanner/donationbanner-vertical.webp" alt="Helping poor people" className="h-full w-full object-cover grayscale" />
            <div className="absolute inset-0 bg-[#087a65]/30" />
          </div>

          <div data-reveal className="pop float absolute left-0 top-0 z-20 h-[215px] w-[220px] overflow-hidden rounded-2xl border-[7px] border-white shadow-xl">
            <img src="/images/donationbanner/donationbanner-top.webp" alt="Children receiving food" className="h-full w-full object-cover" />
          </div>

          <div data-reveal className="absolute -left-1 top-[210px] z-30 flex h-[430px] w-[85px] items-center justify-center rounded-2xl border-b-4 border-[#f8bc08] bg-[#087a65] shadow-lg">
            <p className="rotate-[-90deg] whitespace-nowrap text-[19px] font-bold text-white">
              <Words text="We give donations to" delay={400} step={120} />
              <Words text="poor people" delay={880} step={120} className="text-[#ffbf08]" />
            </p>
          </div>

          <div data-reveal className="pop float absolute bottom-0 right-0 z-20 h-[205px] w-[220px] overflow-hidden rounded-2xl border-[7px] border-white shadow-xl">
            <img src="/images/donationbanner/donationbanner-bottom.webp" alt="Happy child" className="h-full w-full object-cover" />
          </div>

          <svg className="absolute -right-2 top-0 w-[200px] text-[#087a65]" viewBox="0 0 200 30" fill="none">
            <path d="M2 20 C35 -12 48 42 82 17 S130 38 198 3" stroke="currentColor" strokeWidth="3" />
          </svg>
        </div>

        {/* RIGHT CONTENT SECTION */}
        <div className="relative z-10">
          <h2 data-reveal className="max-w-[650px] text-[38px] font-bold leading-[1.2] tracking-tight text-[#16352e] sm:text-[46px] lg:text-[48px]">
            <Words text="Helping Each Other Can Make" step={100} />
            <Words text="World" delay={500} className="text-[#f9b900]" />
            <Words text="Better" delay={600} />
          </h2>

          <p data-reveal className="mt-5 max-w-[560px] text-[15px] leading-[27px] text-[#858585]">
            <Words step={25} text="Volunteering Offers Opportunities To Develop New Skills And Gain Valuable Experience. This Can Include Leadership, Communication, Project Management, And Teamwork Skills." />
          </p>

          <div className="mt-7 grid gap-7 sm:grid-cols-2">
            {cards.map(({ title, copy, Icon }, i) => (
              <div key={title} data-reveal className="flex gap-4">
                <div className="shrink-0 text-[#087a65]">
                  <Icon size={49} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-[#173b32]">
                    <Words text={title} delay={i * 200} />
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 text-[#858585]">
                    <Words text={copy} delay={200 + i * 200} step={35} />
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            {features.map((feature) => (
              <div key={feature} data-reveal className="flex items-start gap-3">
                <CheckCircle2 size={19} fill="#173e35" className="mt-0.5 shrink-0 text-white" />
                <p className="text-[14px] leading-6 text-[#52615c]">
                  <Words text={feature} step={35} />
                </p>
              </div>
            ))}
          </div>

          <div data-reveal className="pop mt-12 flex flex-wrap items-center gap-8">
            <a href="/about" className="inline-flex items-center justify-center rounded-full bg-[#ffbd08] px-10 py-5 text-[14px] font-bold text-black transition hover:bg-[#087a65] hover:text-white">
              More About Us
            </a>
            <a href="tel:+919899804012" className="flex items-center gap-3 text-[#173e35]">
              <Phone size={28} strokeWidth={1.5} />
              <span>
                <span className="block text-[12px] text-gray-400">Phone</span>
                <span className="text-[15px] font-semibold">+91 98998 04012</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="absolute bottom-24 right-16 hidden rotate-[-20deg] text-6xl text-gray-100 lg:block">
        ♡
      </div>
    </section>
  );
}