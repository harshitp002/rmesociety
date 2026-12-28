"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LocalizedImage as Image } from "@/components/localized-image";
import { useLocale } from "@/components/locale-provider";
import data from "@/content/gallery-data.json";

type Photo = { src: string; program: string; place: string; year: number; month: number };
const photos = data as Photo[];

const names: Record<string, string> = {
  "jal-jeevan-mission-awareness": "Jal Jeevan Mission Awareness",
  "nukkad-natak": "Nukkad Natak",
  library: "Library",
  "computer-training": "Computer Training",
  "sdmc-csd": "SDMC(CSD)",
  "aadabi-kidmat": "Aadabi Kidmat",
  awareness: "Awareness",
  "nai-roshani": "Nai Roshani",
};
// Any other program folder still shows, under its folder name
const slugs = [...new Set([...Object.keys(names), ...photos.map((p) => p.program)])];
const PREVIEW = 20; // photos per program on the All tab
const PAGE = 24; // photos per place before "Load more"

// Takes one photo from each place in turn, so every place appears in the preview
function mix(items: Photo[]) {
  const queues = [...new Set(items.map((p) => p.place))].map((place) => items.filter((p) => p.place === place));
  const out: Photo[] = [];
  for (let i = 0; out.length < items.length; i++) queues.forEach((q) => q[i] && out.push(q[i]));
  return out;
}

// Collage: blocks of 8 fill exactly 3 rows. Leftovers stretch to close the last row.
// function span(i: number, total: number) {
//   const full = total - (total % 8);
//   if (i < full) {
//     if (i % 8 === 0) return `col-span-2 row-span-2 ${Math.floor(i / 8) % 2 ? "md:col-start-3" : ""}`;
//     return i % 8 === 5 ? "col-span-2" : "";
//   }
//   if (i !== total - 1) return "";
//   const rest = total - full;
//   const wide = ["md:col-span-1", "md:col-span-4", "md:col-span-3", "md:col-span-2"][rest % 4];
//   return `${rest % 2 ? "col-span-2" : ""} ${wide}`;
// }

function span(i: number, total: number) {
  if (total <= 4) return ""; // 1 to 4 photos: one simple row
  const full = total - (total % 8);
  if (i >= full) return ""; // leftover photos are not stretched
  if (i % 8 === 0) return `md:col-span-2 md:row-span-2 ${Math.floor(i / 8) % 2 ? "md:col-start-3" : ""}`;
  return i % 8 === 5 ? "md:col-span-2" : "";
}

const css = `
.gp-word, .gp-rise { opacity: 0; animation: gp-in .8s cubic-bezier(.16,1,.3,1) forwards; }
.gp-word { display: inline-block; }
.gp-line { transform: scaleX(0); animation: gp-line .8s ease .6s forwards; }
@keyframes gp-in { from { opacity: 0; transform: translateY(32px) rotate(4deg); } to { opacity: 1; transform: none; } }
@keyframes gp-line { to { transform: scaleX(1); } }
@media (prefers-reduced-motion: reduce) { .gp-word, .gp-rise, .gp-line { animation: none; opacity: 1; transform: none; } }
`;

// Each word comes in after the one before it
const words = (text: string, start: number, color: string) =>
  text.split(" ").map((word, i) => (
    <span key={i}>
      <span className={`gp-word ${color}`} style={{ animationDelay: `${(start + i) * 0.14}s` }}>{word}</span>{" "}
    </span>
  ));

function Dropdown({ label, value, options, onChange, alignRight = false }: {
  alignRight?: boolean; label: string; value: string; options: [string, string][]; onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const escape = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);

  return (
    <div ref={box} className="relative min-w-0">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-2 text-left text-[#12372e] hover:bg-[#e8f4ee]">
        <span className="min-w-0">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#00715d]">{label}</span>
          <span className="block truncate text-[14px] font-extrabold capitalize">{options.find(([v]) => v === value)?.[1] ?? label}</span>
        </span>
        <span aria-hidden="true" className={`h-2 w-2 shrink-0 border-b-2 border-r-2 border-current transition-transform ${open ? "translate-y-0.5 -rotate-[135deg]" : "-translate-y-0.5 rotate-45"}`} />
      </button>
      {open && (
        <ul className={`${alignRight ? "right-0 md:left-0 md:right-auto" : "left-0"} absolute top-full z-30 m-0 mt-2 max-h-80 w-60 list-none overflow-y-auto rounded-2xl border border-[#12372e]/10 bg-white p-2 shadow-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}>
          {options.map(([v, text]) => (
            <li key={v}>
              <button type="button" onClick={() => { onChange(v); setOpen(false); }} aria-pressed={v === value}
                className={`w-full rounded-xl px-4 py-2.5 text-left text-[14px] font-semibold capitalize ${v === value ? "bg-[#00715d] text-white" : "text-[#12372e] hover:bg-[#e8f4ee]"}`}>
                {text}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function GalleryPage() {
  const { t } = useLocale();
  const [tab, setTab] = useState("all");
  const [year, setYear] = useState(0);
  const [place, setPlace] = useState("");
  const [sort, setSort] = useState("latest");
  const [limits, setLimits] = useState<Record<string, number>>({});
  const [viewer, setViewer] = useState<{ list: Photo[]; i: number }>({ list: [], i: 0 });
  const dialog = useRef<HTMLDialogElement>(null);
  const top = useRef<HTMLElement>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("program");
    if (p && slugs.includes(p)) setTab(p);
  }, []);

  const name = (slug: string) => t(names[slug] ?? slug.replace(/-/g, " "));
  const choose = (slug: string) => {
    setTab(slug); setYear(0); setPlace(""); setLimits({});
    const url = new URL(window.location.href);
    if (slug === "all") url.searchParams.delete("program");
    else url.searchParams.set("program", slug);
    window.history.replaceState(window.history.state, "", url);
    top.current?.scrollIntoView({ block: "start" });
  };

  const tabPhotos = photos.filter((p) => tab === "all" || p.program === tab);
  const places = [...new Set(tabPhotos.map((p) => p.place).filter(Boolean))].sort();
  const inPlace = tabPhotos.filter((p) => !place || p.place === place);
  const years = [...new Set(inPlace.map((p) => p.year).filter(Boolean))].sort((a, b) => b - a);
  const filtered = inPlace.filter((p) => !year || p.year === year);
  // Data is newest first. For oldest first, reverse the dated photos and keep undated ones last
  const list = sort === "latest" ? filtered : [...filtered.filter((p) => p.year).reverse(), ...filtered.filter((p) => !p.year)];

  const current = viewer.list[viewer.i];
  const move = (step: number) => setViewer((v) => ({ ...v, i: (v.i + step + v.list.length) % v.list.length }));
  const caption = (p: Photo) => [p.place ? t(p.place) : "", name(p.program), p.year || ""].filter(Boolean).join(" · ");
  const about = "text-[14px] font-bold text-[#00715d] underline";
  const yellow = "rounded-full bg-[#00715d] px-6 py-3 text-[14px] font-extrabold text-white hover:bg-[#005c4b]";

  const collage = (items: Photo[], all: Photo[]) => (
    <ul className="m-0 grid list-none grid-flow-dense auto-rows-[140px] grid-cols-2 gap-2 p-0 md:auto-rows-[190px] md:grid-cols-4 md:gap-3">
      {items.map((p, i) => (
        <li key={p.src} className={span(i, items.length)}>
          <button type="button" onClick={() => { setViewer({ list: all, i: all.indexOf(p) }); dialog.current?.showModal(); }}
            aria-label={`${t("Open photo")}: ${caption(p)}, ${i + 1}`}
            className="group relative block h-full w-full overflow-hidden rounded-2xl bg-[#f1f6f4] ring-[#00715d] hover:ring-4 focus-visible:ring-4">
            <Image src={p.src} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-2 pt-8 text-left text-white">
              <span className="block truncate text-[13px] font-extrabold">{p.place ? t(p.place) : name(p.program)}</span>
              <span className="block truncate text-[11px] font-semibold text-white/80">{name(p.program)}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <style>{css}</style>
      <header className="relative isolate overflow-hidden bg-gradient-to-b from-[#e8f4ee] to-white px-5 pb-6 pt-16 text-center text-[#12372e] md:pt-24">
        {/* Soft circles for depth */}
        <span aria-hidden="true" className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full border-[40px] border-[#00715d]/5" />
        <span aria-hidden="true" className="absolute -right-24 -top-10 -z-10 h-80 w-80 rounded-full border-[44px] border-[#ffc107]/15" />
        <h1 className="m-0 font-title text-[40px] font-extrabold leading-[1.1] tracking-[-0.03em] md:text-[60px]">
          {words(t("A community,"), 0, "text-[#12372e]")}
          {words(t("seen in moments."), 2, "text-[#00715d]")}
        </h1>
        <span aria-hidden="true" className="gp-line mx-auto mt-4 block h-1.5 w-24 rounded-full bg-[#ffc107]" />
        <p className="gp-rise mx-auto mb-0 mt-4 max-w-xl text-[16px] leading-7 text-[#4d5f57]" style={{ animationDelay: ".8s" }}>
          {t("A visual glimpse of the people, learning and programs that shape RME’s work.")}
        </p>
      </header>

      <section ref={top} className="scroll-mt-24 bg-[#e8f4ee] pb-20 text-[#12372e]">
        <div className="container">
          <div>
          <div role="group" aria-label={t("Filter photos")} className="relative z-20 -translate-y-1 rounded-3xl border border-[#12372e]/10 bg-white p-2 shadow-lg">
            <div className="grid grid-cols-2 gap-1 md:grid-cols-4 md:divide-x md:divide-[#12372e]/10">
              <Dropdown label={t("Program")} value={tab} onChange={choose}
                options={[["all", t("All programs")], ...slugs.map((slug): [string, string] => [slug, name(slug)])]} />
              <Dropdown label={t("Place")} value={place} alignRight onChange={(v) => { setPlace(v); setYear(0); setLimits({}); }}
                options={[["", t("All places")], ...places.map((pl): [string, string] => [pl, t(pl)])]} />
              <Dropdown label={t("Year")} value={String(year)} onChange={(v) => { setYear(Number(v)); setLimits({}); }}
                options={[["0", t("All years")], ...years.map((y): [string, string] => [String(y), String(y)])]} />
              <Dropdown label={t("Sort")} value={sort} alignRight onChange={setSort}
                options={[["latest", t("Latest first")], ["oldest", t("Oldest first")]]} />
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            {(tab !== "all" || place || year > 0) && <button type="button" onClick={() => choose("all")} className={about}>{t("Clear filters")}</button>}
            {tab !== "all" && names[tab] && <Link href={`/programs/${tab}`} className={`ml-auto ${about}`}>{t("About this program")}</Link>}
          </div>

          {!list.length && <p className="py-16 text-center font-bold">{t("No photos found for this selection.")}</p>}

          {tab === "all"
            ? slugs.map((slug) => {
                const items = mix(list.filter((p) => p.program === slug));
                if (!items.length) return null;
                return (
                  <div key={slug} className="mt-14">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <h2 className="m-0 font-title text-[26px] font-extrabold capitalize">{name(slug)}</h2>
                      {names[slug] && <Link href={`/programs/${slug}`} className={about}>{t("About this program")}</Link>}
                    </div>
                    {collage(items.slice(0, PREVIEW), items)}
                    <div className="mt-5 text-center">
                      <button type="button" className={yellow} onClick={() => choose(slug)}>{t("View program photos")}: {name(slug)} ({items.length})</button>
                    </div>
                  </div>
                );
              })
            : [...new Set(list.map((p) => p.place))].sort().map((place) => {
                const items = list.filter((p) => p.place === place);
                const limit = limits[place] ?? PAGE;
                return (
                  <div key={place} className="mt-14">
                    <h2 className="mb-4 font-title text-[26px] font-extrabold">
                      {place ? t(place) : name(tab)} <span className="text-[14px]">({items.length})</span>
                    </h2>
                    {collage(items.slice(0, limit), items)}
                    {limit < items.length && (
                      <div className="mt-5 text-center">
                        <button type="button" className={yellow} onClick={() => setLimits({ ...limits, [place]: limit + PAGE })}>{t("Load more")} ({limit}/{items.length})</button>
                      </div>
                    )}
                  </div>
                );
              })}

          {tab !== "all" && names[tab] && (
            <p className="mb-0 mt-10 text-center">
              <Link href={`/programs/${tab}`} className={about}>{t("About this program")}</Link>
            </p>
          )}
          </div>
        </div>
      </section>

      <dialog ref={dialog} aria-label={t("Photo viewer")}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); }}
        className="m-auto w-[min(94vw,1000px)] rounded-2xl bg-[#12372e] p-3 text-white backdrop:bg-black/85">
        {current && (
          <>
            <div className="relative h-[70vh]">
              <Image src={current.src} alt={caption(current)} fill sizes="94vw" className="object-contain" />
            </div>
            <p className="my-3 text-center text-[14px] font-bold">{caption(current)} ({viewer.i + 1}/{viewer.list.length})</p>
            <div className="flex justify-center gap-3">
              <button type="button" className={yellow} onClick={() => move(-1)}>{t("Previous")}</button>
              <button type="button" className={yellow} onClick={() => move(1)}>{t("Next")}</button>
              <button type="button" className={yellow} onClick={() => dialog.current?.close()}>{t("Close")}</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}