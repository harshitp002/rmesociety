"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";

const photos = [
  { src: "/images/help/help11.png", title: "Education", size: "col-span-2 row-span-2", from: "gl-left" },
  { src: "/images/help/help22.png", title: "Village drinking water", size: "col-span-2", from: "gl-top" },
  { src: "/images/help/help11.png", title: "Skills training", size: "", from: "gl-bottom" },
  { src: "/images/help/help22.png", title: "Health camps", size: "", from: "gl-right" },
  { src: "/images/help/help22.png", title: "Women’s meetings", size: "col-span-2", from: "gl-left" },
  { src: "/images/help/help11.png", title: "Plantation drives", size: "col-span-2", from: "gl-right" },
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
@media (prefers-reduced-motion: reduce) {
  .gl-word, .gl-item { opacity: 1; transform: none; transition: none; }
  .gl-line { width: 90px; transition: none; }
}
`;

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [seen, setSeen] = useState(false);
  const [current, setCurrent] = useState(0);
  const { t } = useLocale();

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
  const control = "rounded-full bg-[#ffc107] px-4 py-2 text-sm font-bold text-[#12372e] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc107]";

  return (
    <section ref={root} className={`relative bg-[#0f3b32] px-5 py-16 text-white [overflow-x:clip] md:py-24 ${seen ? "gl-seen" : ""}`}>
      <style>{css}</style>
      <div className="relative mx-auto max-w-7xl">
        <header className="mx-auto mb-10 max-w-[680px] text-center">
          <h2 className="text-[36px] font-extrabold leading-tight text-white sm:text-[52px]">
            {t("Our work in pictures").split(" ").map((word, i) => (
              <span key={word}>
                <span className="gl-word" style={{ transitionDelay: `${i * 120}ms` }}>{word}</span>{" "}
              </span>
            ))}
          </h2>
          <span aria-hidden="true" className="gl-line mx-auto mt-4 block h-1.5 rounded-full bg-[#ffc107]" />
          <p className="mt-4 text-[16px] leading-7 text-white/80">
            {t("Classrooms, village meetings and community drives from Delhi and Uttar Pradesh.")}
          </p>
        </header>

        <ul className="m-0 grid list-none auto-rows-[170px] grid-cols-2 gap-3 p-0 sm:auto-rows-[230px] md:grid-cols-4 md:gap-4">
          {photos.map(({ src, title, size, from }, i) => (
            <li key={title} className={`gl-item ${from} ${size}`} style={{ transitionDelay: `${i * 120}ms` }}>
              <button
                type="button"
                aria-label={t(`Open photo: ${title}`)}
                onClick={() => { setCurrent(i); dialog.current?.showModal(); }}
                className="group relative block h-full w-full overflow-hidden rounded-2xl ring-1 ring-white/15 transition duration-300 hover:ring-2 hover:ring-[#ffc107] focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#ffc107]"
              >
                <img src={src} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0f3b32]/95 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 text-left text-[14px] font-extrabold sm:text-[17px]">
                  {t(title)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        aria-label={t("Photo viewer")}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        className="w-[min(92vw,900px)] rounded-2xl bg-[#12372e] p-3 text-white backdrop:bg-black/80"
      >
        <img src={photos[current].src} alt={t(photos[current].title)} className="max-h-[70vh] w-full object-contain" />
        <div className="mt-3 flex items-center justify-between gap-3">
          <button type="button" aria-label={t("Previous photo")} onClick={() => move(-1)} className={control}>{t("Previous photo")}</button>
          <p className="mb-0 flex-1 text-center font-bold">{t(photos[current].title)}</p>
          <button type="button" aria-label={t("Next photo")} onClick={() => move(1)} className={control}>{t("Next photo")}</button>
          <button type="button" aria-label={t("Close photo viewer")} onClick={() => dialog.current?.close()} className={control}>{t("Close")}</button>
        </div>
      </dialog>
    </section>
  );
}