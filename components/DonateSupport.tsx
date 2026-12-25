"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Fraunces, Nunito } from "next/font/google";
import { useLocale } from "@/components/locale-provider";
import {
  Award, Eye, GraduationCap, HandHeart, Landmark, Map, MapPin, MessageCircle,
  School, Sprout, Target, Users,
} from "lucide-react";

const display = Fraunces({ subsets: ["latin"], weight: ["600"] });
const body = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800"] });

const blocks = [
  {
    name: "Our mission",
    Icon: Target,
    items: [
      { text: "Strengthen the position and well-being of underserved communities", ItemIcon: HandHeart },
      { text: "Bring education, health and livelihoods together", ItemIcon: GraduationCap },
      { text: "Work with women, children, small and marginal farmers, and other vulnerable groups", ItemIcon: Sprout },
    ],
  },
  {
    name: "Our vision",
    Icon: Eye,
    items: [
      { text: "Communities help shape decisions about shared services", ItemIcon: Users },
      { text: "Residents take part through women’s meetings, school sessions and village forums", ItemIcon: School },
      { text: "Local priorities guide programmes in Delhi and Uttar Pradesh", ItemIcon: MapPin },
    ],
  },
  {
    name: "Excellence",
    Icon: Award,
    items: [
      { text: "Identify needs through village mapping and household visits", ItemIcon: Map },
      { text: "Discuss priorities with women and students", ItemIcon: MessageCircle },
      { text: "Decide through Gram Sabhas and village committees", ItemIcon: Landmark },
    ],
  },
];

const css = `
.ds-reveal { opacity: 0; transform: translateY(36px); transition: opacity .8s ease, transform .8s cubic-bezier(.16,1,.3,1); }
.ds-reveal li { opacity: 0; transform: translateX(-18px); transition: opacity .6s ease, transform .6s ease; }
.ds-in, .ds-in li { opacity: 1; transform: none; }
.ds-reveal.ds-top { transform: translateY(-90px); }
.ds-reveal.ds-left { transform: translateX(-90px); }
.ds-reveal.ds-right { transform: translateX(90px); }
.ds-reveal.ds-in { transform: none; }
.ds-image { transition-duration: 1.2s; }
.ds-image img { transform: scale(1.2); transition: transform 2s cubic-bezier(.16,1,.3,1); }
.ds-image.ds-in img { transform: none; }
.ds-image.ds-in:hover img { transform: scale(1.06); }
.ds-word { display: inline-block; opacity: 0; transform: translateY(.8em) rotate(5deg); transition: opacity .5s ease, transform .7s cubic-bezier(.16,1,.3,1); }
.ds-in .ds-word { opacity: 1; transform: none; }
.ds-float { animation: ds-float 6s ease-in-out infinite; }
@keyframes ds-float { 50% { transform: translateY(-14px); } }
@media (prefers-reduced-motion: reduce) {
  .ds-reveal.ds-reveal, .ds-reveal li, .ds-reveal .ds-word, .ds-reveal img { opacity: 1; transform: none; transition: none; }
  .ds-float { animation: none; }
}
`;

/* Brings words in one after another */
function Words({ text, delay = 0, step = 50 }: { text: string; delay?: number; step?: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, i) => (
          <span key={i}>
            <span className="ds-word" style={{ transitionDelay: `${delay + i * step}ms` }}>{word}</span>{" "}
          </span>
        ))}
      </span>
    </>
  );
}

/* Fades its content in once it scrolls into view */
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`ds-reveal ${shown ? "ds-in" : ""} ${className}`}>
      {children}
    </div>
  );
}

export default function DonateSupport() {
  const { t } = useLocale();

  return (
    <section className={`${body.className} bg-[#0f3b32] px-5 py-16 text-[#f6f9f7] md:py-28 [overflow-x:clip]`}>
      <style>{css}</style>
      <div className="mx-auto grid max-w-[1138px] gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <Reveal>
            <h2 className={`${display.className} text-[38px] leading-[1.1] tracking-[-0.02em] text-white md:text-[54px]`}>
              <Words text={t("Your support helps communities shape their future")} step={90} />
            </h2>
            <p className="mt-5 text-[16px] leading-8 text-[#c3d6d0]">
              <Words
                text={t("RME works with communities through education, village water, vocational skills, health awareness and leadership programmes. The 2026 organisational profile records work across Delhi and Uttar Pradesh.")}
                delay={400}
                step={20}
              />
            </p>
          </Reveal>

          <div className="mt-10 space-y-5">
            {blocks.map(({ name, Icon, items }) => (
              <Reveal key={name} className="rounded-[24px] bg-white/[0.07] p-6 sm:p-8">
                <h3 className={`${display.className} flex items-center gap-4 text-[28px] text-[#ffc107]`}>
                  <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ffc107] text-[#0f3b32]">
                    <Icon size={22} />
                  </span>
                  <Words text={t(name)} delay={150} step={100} />
                </h3>
                <ul className="mt-5 space-y-3">
                  {items.map(({ text, ItemIcon }, i) => (
                    <li key={text} className="flex gap-3 text-[15px] font-semibold leading-7" style={{ transitionDelay: `${250 + i * 180}ms` }}>
                      <ItemIcon aria-hidden="true" size={20} className="mt-1 shrink-0 text-[#ffc107]" />
                      <span><Words text={t(text)} delay={350 + i * 180} step={30} /></span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-[#ffc107] px-8 py-4 text-[15px] font-extrabold text-[#0f3b32] transition-transform hover:-translate-y-1">
              {t("Support our work")}
            </Link>
            <Link href="/become-volunteer" className="rounded-full border-2 border-white/40 px-8 py-3.5 text-[15px] font-extrabold text-white transition-colors hover:border-white">
              {t("Volunteer with us")}
            </Link>
          </div>
        </div>

        {/* Images on the right: they slide in from the top, left and right */}
        <div className="lg:sticky lg:top-8 lg:self-start">
          <Reveal className="ds-top ds-image overflow-hidden rounded-2xl">
            <img src="/images/help/help11.png" alt={t("Children looking through a wooden window")} className="h-[360px] w-full object-cover sm:h-[440px]" />
          </Reveal>
          <div className="mt-4 grid grid-cols-[1.6fr_1fr] gap-4">
            <Reveal className="ds-left ds-image overflow-hidden rounded-2xl">
              <img src="/images/help/help22.png" alt={t("Smiling child running")} className="h-[220px] w-full object-cover" />
            </Reveal>
            <Reveal className="ds-right">
              <div aria-hidden="true" className="flex h-[220px] items-center justify-center rounded-2xl bg-[#ffc107] text-[#0f3b32]">
                <HandHeart size={72} strokeWidth={1.4} className="ds-float" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}