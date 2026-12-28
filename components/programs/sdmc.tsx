"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Put your own photos in /public/images/sdmc/
const IMG = "/images/sdmc";

const details = [
  ["Location", "Badarpur, Delhi"],
  ["Period", "2016–17"],
  ["Partner", "South Delhi Municipal Corporation (SDMC)"],
];

const skills = [
  {
    title: "Learning the skill",
    image: "learning.jpg",
    alt: "Instructor demonstrating tailoring",
    text: "Women joined cutting and tailoring classes and received practical training close to home.",
  },
  {
    title: "Putting skills into practice",
    image: "practice.jpg",
    alt: "Participant working at a sewing machine",
    text: "Sewing machines funded through the municipal partnership supported hands-on work. The programme aimed to give women a route to earning independently.",
  },
];

const gallery = [
  ["machines.jpg", "Sewing machines"],
  ["demonstration.jpg", "Instructor demonstration"],
  ["participants.jpg", "Participants at work"],
];

const css = `
.jj-fade { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s ease; }
.jj-img { clip-path: inset(0 100% 0 0); transition: clip-path 1.2s cubic-bezier(.77,0,.18,1); }
.jj-mask { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .12em; margin-bottom: -.12em; }
.jj-word { display: inline-block; transform: translateY(115%); transition: transform .8s cubic-bezier(.16,1,.3,1); }
.jj-seen .jj-fade { opacity: 1; transform: none; }
.jj-seen .jj-img { clip-path: inset(0); }
.jj-seen .jj-word { transform: none; }
@media (prefers-reduced-motion: reduce) {
  .jj-fade, .jj-word { opacity: 1; transform: none; transition: none; }
  .jj-img { clip-path: none; transition: none; }
}
`;

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`${seen ? "jj-seen" : ""} ${className}`}>{children}</div>;
}

function Words({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, i) => (
          <span key={i}>
            <span className="jj-mask">
              <span className="jj-word" style={{ transitionDelay: `${i * 80}ms` }}>{word}</span>
            </span>{" "}
          </span>
        ))}
      </span>
    </>
  );
}

function Title({ children }: { children: string }) {
  return (
    <h2 className="mb-10 border-l-4 border-[#ffc107] pl-4 text-[30px] font-extrabold leading-tight md:text-[40px]">
      <Words text={children} />
    </h2>
  );
}

const wrap = "mx-auto max-w-[1140px] px-5";

export default function VocationalTrainingPage() {
  return (
    <main className="bg-white text-left text-[#17332d]">
      <style>{css}</style>

      {/* Split hero */}
      <section className="grid bg-[#0f2a25] text-white lg:min-h-[620px] lg:grid-cols-2">
        <Reveal className="flex items-center px-5 py-16 md:px-12">
          <div className="max-w-[540px] lg:ml-auto">
            <p className="jj-fade mb-5 font-bold text-[#ffc107]">SDMC (CSD) · Vocational and tailoring training · 2016–17</p>
            <h1 className="text-[40px] font-bold leading-[1.08] text-white md:text-[60px]">
              <Words text="Building skills. Creating opportunities." />
            </h1>
            <p className="jj-fade mt-6 text-[18px] leading-8 text-white/80">
              Vocational training that helped women develop practical skills and explore independent
              livelihood opportunities.
            </p>
          </div>
        </Reveal>
        <Reveal className="min-h-[360px]">
          <div className="jj-img relative h-full min-h-[360px]">
            <img src={`${IMG}/hero.jpg`} alt="Women learning tailoring" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </Reveal>
      </section>

      {/* Introduction and programme details */}
      <section className="py-16 md:py-24">
        <Reveal className={`${wrap} grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20`}>
          <div>
            <h2 className="text-[30px] font-bold leading-tight md:text-[38px]">
              <Words text="A partnership for local skills" />
            </h2>
            <p className="jj-fade mt-6 text-[19px] leading-9">
              In 2016–17, RME conducted vocational training in Badarpur in collaboration with the South
              Delhi Municipal Corporation. It brought cutting and tailoring classes within local reach of women.
            </p>
          </div>
          <dl className="jj-fade border-t-4 border-[#ffc107]">
            {details.map(([label, value]) => (
              <div key={label} className="border-b border-[#17332d]/15 py-5">
                <dt className="text-[14px] font-bold text-[#00715d]">{label}</dt>
                <dd className="mt-1 text-[20px] font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Learning and practice */}
      <section className="bg-[#f3f7f5] py-16 md:py-24">
        <div className={`${wrap} grid gap-12 md:grid-cols-2 md:gap-10`}>
          {skills.map((item) => (
            <Reveal key={item.title}>
              <div className="jj-img aspect-[4/3] overflow-hidden bg-white">
                <img src={`${IMG}/${item.image}`} alt={item.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <h2 className="mt-6 text-[26px] font-bold md:text-[32px]">
                <Words text={item.title} />
              </h2>
              <p className="jj-fade mt-3 text-[18px] leading-8">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24">
        <Reveal className={wrap}>
          <h2 className="mb-10 text-[30px] font-bold md:text-[38px]">
            <Words text="Inside the training" />
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {gallery.map(([file, caption], i) => (
              <figure key={file}>
                <div className="jj-img aspect-[3/4] overflow-hidden bg-[#f3f7f5]" style={{ transitionDelay: `${i * 150}ms` }}>
                  <img src={`${IMG}/${file}`} alt={caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                </div>
                <figcaption className="mt-2 text-[14px] font-bold">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Call to action */}
      <section className="bg-[#00715d] py-16 text-white">
        <Reveal className={`${wrap} flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between`}>
          <h2 className="max-w-[660px] text-[28px] font-bold leading-tight text-white md:text-[36px]">
            <Words text="Support skills and livelihood opportunities" />
          </h2>
          <Link href="/contact" className="jj-fade shrink-0 bg-[#ffc107] px-8 py-4 font-bold text-[#0f2a25] hover:brightness-110">
            Get in touch
          </Link>
        </Reveal>
      </section>
    </main>
  );
}