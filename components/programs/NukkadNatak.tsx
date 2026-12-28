"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

const IMG = "/images/programs";

const villages = [
  ["Hamidabad", "Faizullapur", "Goripur", "Jawaharnagar"],
  ["Rajpur", "Khera Islampur", "Faizpur Ninana", "Sultanpur Hatana"],
  ["Khedki", "Tyodi", "Sarurpur Klan", "Urajpur Mhenva"],
  ["Meetli", "Ahemadshahpur Padra", "Budhera", "Maheshpur"],
];

// Fill "place" only when you know where that photo was taken
const gallery = [
  { file: "/images/homegallery/gallery-nukkadnatak.png", place: "" },
  { file: "/images/gallery/programs/jal jeevan mission/baghu/gallery-nukkadnatak.png", place: "" },
  { file: "/images/homegallery/gallery-womenempowerment.png", place: "Community programme" },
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

export default function NukkadNatakPage() {
  return (
    <main className="bg-white text-left text-[#17332d]">
      <style>{css}</style>

      {/* Editorial header, then one wide photo */}
      <section className="pt-16 md:pt-24">
        <Reveal className={wrap}>
          <p className="jj-fade text-[16px] font-bold text-[#00715d]">Nukkad Natak · June 2022</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
            <h1 className="text-[38px] font-bold leading-[1.1] md:text-[60px]">
              <Words text="Taking awareness to the streets through theatre" />
            </h1>
            <p className="jj-fade border-l-2 border-[#ffc107] pl-5 text-[18px] leading-8 text-[#4b5f5a]">
              Community-based street performances that bring people together around important social messages.
            </p>
          </div>
          <div className="jj-img mt-12 aspect-[4/3] overflow-hidden bg-[#f3f7f5] md:aspect-[21/9]">
            <img src="/images/programs/nukkad-natak.png" alt="Street theatre performance" className="h-full w-full object-cover" />
          </div>
        </Reveal>
      </section>

      {/* Story with a heading that stays in view */}
      <section className="py-16 md:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <h2 className="text-[30px] font-bold leading-tight md:text-[38px]">
                <Words text="Why street theatre?" />
              </h2>
            </Reveal>
          </div>
          <Reveal>
            <div className="jj-fade space-y-6 text-[19px] leading-9">
              <p>A nukkad natak is a street play performed in open, shared spaces, where people already gather.</p>
              <p>
                It needs no hall or ticket. Voice, action and everyday situations make a public message easy
                to follow without reading, and invite people to respond.
              </p>
              <p className="text-[15px] leading-7 text-[#4b5f5a]">
                This describes our communication approach, not a measured result.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Photo mosaic */}
      <section className="bg-[#f3f7f5] py-16 md:py-24">
        <Reveal className={wrap}>
          <h2 className="mb-10 text-[30px] font-bold md:text-[38px]">
            <Words text="The programme in action" />
          </h2>
          <div className="grid gap-3 md:auto-rows-[220px] md:grid-cols-3">
            {gallery.map(({ file, place }, i) => (
              <figure
                key={file}
                className={`jj-img relative aspect-[4/3] overflow-hidden md:aspect-auto ${
                  i === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <img
                  src={file.startsWith("/") ? file : `${IMG}/${file}`}
                  alt={place ? `Street play in ${place}` : "Street play performance"}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <figcaption className="absolute bottom-0 left-0 bg-white px-3 py-2 text-[13px] font-bold">
                  {place ? `${place} · June 2022` : "June 2022"}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Villages as a clean index */}
      <section className="py-16 md:py-24">
        <Reveal className={wrap}>
          <h2 className="text-[30px] font-bold md:text-[38px]">
            <Words text="Where performances took place" />
          </h2>
          <p className="jj-fade mt-3 text-[#4b5f5a]">Selected villages from the June 2022 schedule.</p>
          <ul className="jj-fade mt-8 columns-2 gap-10 border-t-2 border-[#17332d] md:columns-4">
            {villages.flat().map((name) => (
              <li key={name} className="break-inside-avoid border-b border-[#17332d]/15 py-3 text-[17px]">
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Call to action */}
      <section className="bg-[#0f2a25] py-16 text-white">
        <Reveal className={`${wrap} flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between`}>
          <h2 className="text-[28px] font-bold text-white md:text-[36px]">
            <Words text="Partner with us to spread awareness" />
          </h2>
          <Link href="/contact" className="jj-fade shrink-0 bg-[#ffc107] px-8 py-4 font-bold text-[#0f2a25] hover:brightness-110">
            Partner with us
          </Link>
        </Reveal>
      </section>
    </main>
  );
}