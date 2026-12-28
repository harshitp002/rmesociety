"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

const IMG = "/images/gallery/programs/jal jeevan mission";

const stats = [
  ["600", "Gram Panchayats"],
  ["80", "in Baghpat"],
  ["520", "in Bijnor"],
];

const activities = [
  ["Village water planning", "Planning with villagers and mapping local water sources."],
  ["Committee training", "Training Village Water and Sanitation Committees, including accounts, monthly charges and complaint handling."],
  ["Water-quality testing", "Demonstrating Field Test Kits so communities can monitor their water."],
  ["School hygiene", "Handwashing and hygiene sessions in schools."],
  ["Village outreach", "Village meetings, water-safety campaigns and sanitation outreach."],
];

// Dated records from the RME website. Add later years from your records.
const journey = [
  ["29 December 2021", "Jal Chaupal and Village Action Plan work in Phulera."],
  ["30 December 2021", "Rally, handwashing and Prabhat Pheri in Dagarpur and Bharapur."],
  ["January 2022", "Participatory rural appraisal, women’s meetings and handwashing rallies across villages."],
  ["February 2022", "Village Water and Sanitation Committee meetings and Gram Sabha meetings."],
  ["March – April 2022", "IPC meetings, community meetings and Gram Sabha discussions."],
];

const gallery = [
  ["baghu/baghu.jpg", "Village meeting"],
  ["baghu/exit3.jpg", "Water committee"],
  ["phulera/Phulera1.jpg", "Water testing"],
  ["hamidabad/hamidabad2.jpg", "School hygiene"],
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

export default function JalJeevanMissionPage() {
  return (
    <main className="bg-white text-left text-[#17332d]">
      <style>{css}</style>

      {/* Hero */}
      <section className="bg-[#0f2a25] py-14 text-white sm:py-20 lg:py-24">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
          <Reveal className="relative z-10">
            <p className="jj-fade mb-4 font-bold text-[#ffc107]">Jal Jeevan Mission</p>
            <h1 className="max-w-[700px] text-[38px] font-extrabold leading-[1.1] text-white md:text-[64px]">
              <Words text="Bringing safe water and community participation to villages" />
            </h1>
            <p className="jj-fade mt-5 max-w-[620px] text-[18px] leading-8 text-white/85">
              Supporting village communities to plan, monitor and manage drinking-water services.
            </p>
          </Reveal>
          <Reveal>
            <figure className="overflow-hidden rounded-[24px] border border-white/10 bg-[#12372e]">
              <img
                src="/images/programs/jal-jeevan-program.png"
                alt="Schoolchildren holding a Jal Jeevan Mission campaign banner in Baghpat"
                className="block h-auto w-full object-contain"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Introduction and statistics */}
      <section className="py-16 md:py-24">
        <Reveal className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <p className="jj-fade text-[19px] leading-9">
            Since 2021, RME has worked as an Implementation Support Agency under the Jal Jeevan Mission,
            in coordination with state and district water and sanitation missions in western Uttar Pradesh.
          </p>
          <dl className="jj-fade grid grid-cols-3 border-t-4 border-[#00715d]">
            {stats.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end border-b border-[#17332d]/15 py-6 pr-3">
                <dt className="text-[14px] font-bold">{label}</dt>
                <dd className="text-[42px] font-extrabold leading-none text-[#00715d] md:text-[60px]">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Activities */}
      <section className="bg-[#f3f7f5] py-16 md:py-24">
        <Reveal className={wrap}>
          <Title>What the programme does</Title>
          <ul className="grid gap-px bg-[#17332d]/15 md:grid-cols-6">
            {activities.map(([title, text], i) => (
              <li
                key={title}
                className={`jj-fade bg-white p-7 ${i < 3 ? "md:col-span-2" : "md:col-span-3"}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <h3 className="text-[21px] font-extrabold">{title}</h3>
                <p className="mt-3 text-[16px] leading-7 text-[#4b5f5a]">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Journey */}
      <section className="py-16 md:py-24">
        <div className={wrap}>
          <Reveal><Title>Our project journey</Title></Reveal>
          <ol className="border-l-2 border-[#00715d]">
            {journey.map(([date, text]) => (
              <li key={date}>
                <Reveal>
                  <div className="jj-fade relative grid gap-2 pb-10 pl-8 md:grid-cols-[240px_1fr]">
                    <span aria-hidden="true" className="absolute -left-[7px] top-2 h-3 w-3 bg-[#ffc107]" />
                    <p className="font-extrabold text-[#00715d]">{date}</p>
                    <p className="text-[17px] leading-7">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-16 md:pb-24">
        <Reveal className={wrap}>
          <Title>From the villages</Title>
          <div className="grid gap-4 sm:grid-cols-2">
            {gallery.map(([file, caption]) => (
              <figure key={file}>
                <div className="jj-img aspect-[3/2] overflow-hidden bg-[#f3f7f5]">
                  <img src={`${IMG}/${file}`} alt={caption} loading="lazy" className="h-full w-full object-contain transition-transform duration-700 hover:scale-[1.02]" />
                </div>
                <figcaption className="mt-2 text-[14px] font-bold">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Community participation */}
      <section className="bg-[#00715d] py-16 text-white md:py-24">
        <Reveal className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <h2 className="text-[30px] font-extrabold leading-tight text-white md:text-[40px]">
            <Words text="Communities take part in looking after their water" />
          </h2>
          <div className="jj-fade">
            <p className="text-[18px] leading-8">
              Through village meetings, water committees and school sessions, residents learn to plan,
              test and manage their drinking-water services.
            </p>
            <p className="mt-8 border-t border-white/30 pt-6">
              <span className="block text-[52px] font-extrabold leading-none text-[#ffc107]">5,800</span>
              <span className="mt-2 block text-[15px]">
                participants across three clusters (1,600, 1,900 and 2,300). This covers these clusters only,
                not all 600 Gram Panchayats.
              </span>
            </p>
          </div>
        </Reveal>
      </section>

      {/* Call to action */}
      <section className="bg-[#0f2a25] py-16 text-white">
        <Reveal className={`${wrap} flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between`}>
          <h2 className="max-w-[640px] text-[28px] font-extrabold leading-tight text-white md:text-[36px]">
            <Words text="Learn how you can support clean water initiatives" />
          </h2>
          <Link href="/contact" className="jj-fade shrink-0 bg-[#ffc107] px-8 py-4 font-bold text-[#0f2a25] hover:brightness-110">
            Get in touch
          </Link>
        </Reveal>
      </section>
    </main>
  );
}