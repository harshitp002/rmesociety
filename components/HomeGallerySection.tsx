"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, Droplets, Expand, GraduationCap, HeartPulse, Sprout, Users, X } from "lucide-react";

// Replace each src with a real photo of that activity
const photos = [
  { src: "/images/help/help11.png", title: "Education", Icon: BookOpen, size: "col-span-2 row-span-2", from: "gl-left" },
  { src: "/images/help/help22.png", title: "Village drinking water", Icon: Droplets, size: "col-span-2", from: "gl-top" },
  { src: "/images/help/help11.png", title: "Skills training", Icon: GraduationCap, size: "", from: "gl-bottom" },
  { src: "/images/help/help22.png", title: "Health camps", Icon: HeartPulse, size: "", from: "gl-right" },
  { src: "/images/help/help22.png", title: "Women’s meetings", Icon: Users, size: "col-span-2", from: "gl-left" },
  { src: "/images/help/help11.png", title: "Plantation drives", Icon: Sprout, size: "col-span-2", from: "gl-right" },
];

const css = `
.gl-word { display: inline-block; opacity: 0; transform: translateY(30px) rotate(6deg); transition: opacity .6s ease, transform .8s cubic-bezier(.16,1,.3,1); }
.gl-item { opacity: 0; transition: opacity .8s ease, transform 1s cubic-bezier(.16,1,.3,1); }
.gl-left { transform: translateX(-70px); }
.gl-right { transform: translateX(70px); }
.gl-top { transform: translateY(-70px); }
.gl-bottom { transform: translateY(70px); }
.gl-seen .gl-word, .gl-seen .gl-item { opacity: 1; transform: none; }
.gl-line { width: 0; transition: width 1s ease .7s; }
.gl-seen .gl-line { width: 90px; }
.gl-photo { animation: gl-drift 14s ease-in-out infinite alternate; }
.gl-shine { transform: translateX(-160%) skewX(-20deg); }
.group:hover .gl-shine { transform: translateX(420%) skewX(-20deg); transition: transform .9s ease; }
.gl-blob { animation: gl-float 9s ease-in-out infinite alternate; }
dialog[open] { animation: gl-pop .4s cubic-bezier(.16,1,.3,1); }
@keyframes gl-drift { to { transform: scale(1.12); } }
@keyframes gl-float { to { transform: translate(40px, 50px); } }
@keyframes gl-pop { from { opacity: 0; transform: scale(.85); } }
@media (prefers-reduced-motion: reduce) {
  .gl-word, .gl-item { opacity: 1; transform: none; transition: none; }
  .gl-line { width: 90px; transition: none; }
  .gl-photo, .gl-blob, dialog[open] { animation: none; }
  .gl-shine { display: none; }
}
`;

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [seen, setSeen] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const move = (step: number) => setCurrent((c) => (c + step + photos.length) % photos.length);
  const arrow = "flex h-11 w-11 items-center justify-center rounded-full bg-[#ffc107] text-[#12372e]";

  return (
    <section ref={root} className={`relative bg-[#0f3b32] px-5 py-16 text-white [overflow-x:clip] md:py-24 ${seen ? "gl-seen" : ""}`}>
      <style>{css}</style>
      <div aria-hidden="true" className="gl-blob pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-[#7fd0c4]/10 blur-2xl" />
      <div aria-hidden="true" className="gl-blob pointer-events-none absolute bottom-10 right-12 h-80 w-80 rounded-full bg-[#ffc107]/10 blur-2xl" />
      <div className="relative mx-auto max-w-7xl">
        <header className="mx-auto mb-10 max-w-[680px] text-center">
          <h2 className="text-[36px] font-extrabold leading-tight text-white sm:text-[52px]">
            {"Our work in pictures".split(" ").map((word, i) => (
              <span key={word}>
                <span className="gl-word" style={{ transitionDelay: `${i * 120}ms` }}>{word}</span>{" "}
              </span>
            ))}
          </h2>
          <span aria-hidden="true" className="gl-line mx-auto mt-4 block h-1.5 rounded-full bg-[#ffc107]" />
          <p className="mt-4 text-[16px] leading-7 text-white/80">
            Classrooms, village meetings and community drives from Delhi and Uttar Pradesh.
          </p>
        </header>

        <ul className="m-0 grid list-none auto-rows-[170px] grid-cols-2 gap-3 p-0 sm:auto-rows-[230px] md:grid-cols-4 md:gap-4">
          {photos.map(({ src, title, Icon, size, from }, i) => (
            <li key={title} className={`gl-item ${from} ${size}`} style={{ transitionDelay: `${i * 120}ms` }}>
              <button
                type="button"
                aria-label={`Open photo: ${title}`}
                onClick={() => { setCurrent(i); dialog.current?.showModal(); }}
                className="group relative block h-full w-full overflow-hidden rounded-2xl ring-1 ring-white/15 transition duration-500 hover:-translate-y-2 hover:ring-4 hover:ring-[#ffc107] focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#ffc107]"
              >
                <img src={src} alt="" className="gl-photo h-full w-full object-cover" style={{ animationDelay: `${i * -2}s` }} />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0f3b32]/95 via-transparent to-transparent" />
                <span aria-hidden="true" className="gl-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/25" />
                <Expand aria-hidden="true" size={20} className="absolute right-4 top-4 opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 right-3 flex items-center gap-2 text-left text-[14px] font-extrabold transition-transform duration-500 group-hover:-translate-y-2 sm:text-[17px]">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ffc107] text-[#0f3b32] transition-transform duration-500 group-hover:rotate-[360deg]">
                    <Icon size={18} />
                  </span>
                  {title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        className="w-[min(92vw,900px)] rounded-2xl bg-[#12372e] p-3 text-white backdrop:bg-black/80"
      >
        <img src={photos[current].src} alt={photos[current].title} className="max-h-[70vh] w-full object-contain" />
        <div className="mt-3 flex items-center justify-between gap-3">
          <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={arrow}><ChevronLeft /></button>
          <p className="mb-0 flex-1 text-center font-bold">{photos[current].title}</p>
          <button type="button" aria-label="Next photo" onClick={() => move(1)} className={arrow}><ChevronRight /></button>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={arrow}><X /></button>
        </div>
      </dialog>
    </section>
  );
}