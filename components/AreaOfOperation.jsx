"use client";
import { useEffect, useRef, useState } from "react";
import { states, places } from "./india-data";
import { useLocale } from "@/components/locale-provider";

const locations = [
  ["Badarpur", "Badarpur, Delhi", "Primary classes, library, computer and vocational training"],
  ["Sangam Vihar", "Sangam Vihar, Delhi", "Community library"],
  ["Baghpat", "Baghpat", "Jal Jeevan Mission in 80 Gram Panchayats, health awareness"],
  ["Bijnor", "Bijnor", "Jal Jeevan Mission in 520 Gram Panchayats, health awareness"],
  ["Bulandshahr", "Bulandshahr", "Eye screening for truck drivers"],
  ["Budaun", "Badaun", "Road safety advocacy"],
  ["Kanpur Nagar", "Kanpur", "Skills classes for SC, ST and OBC learners"],
  ["Bahraich", "Bahraich", "National Career Service Centre coaching"],
];

// Same order as locations
const groups = [["Delhi", 0, 2], ["Uttar Pradesh", 2, 8]];

const stats = [
  [600, "Gram Panchayats in Jal Jeevan Mission"],
  [8, "programme locations"],
  [2, "regions: Delhi and Uttar Pradesh"],
];

const FULL = [-15, -5, 590, 630];
const ZOOM = [140, 130, 190, 203];
// Colours are set as SVG attributes so the map never falls back to black
const fillFor = { "Uttar Pradesh": "#12635b", Delhi: "#f28c38" };

export default function AreaOfOperation() {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(null); // location under the mouse or keyboard focus
  const [progress, setProgress] = useState(0); // 0 to 1, drives the counters
  const [box, setBox] = useState(FULL);
  const boxRef = useRef(FULL);
  const root = useRef(null);
  const { t } = useLocale();
  const seen = progress > 0;

  useEffect(() => {
    let id;
    const o = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      o.disconnect();
      let start;
      const tick = (now) => {
        start ??= now - 16;
        const p = Math.min((now - start) / 1800, 1);
        setProgress(1 - (1 - p) ** 3);
        if (p < 1) id = requestAnimationFrame(tick);
      };
      id = requestAnimationFrame(tick);
    }, { threshold: 0.15 });
    o.observe(root.current);
    return () => { o.disconnect(); cancelAnimationFrame(id); };
  }, []);

  useEffect(() => {
    if (!seen || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % locations.length), 3000);
    return () => clearInterval(t);
  }, [seen, paused]);

  useEffect(() => {
    const from = boxRef.current, to = zoom ? ZOOM : FULL, start = performance.now();
    let id;
    const step = (now) => {
      const p = Math.max(0, Math.min((now - start) / 900, 1)), e = 1 - (1 - p) ** 3;
      boxRef.current = from.map((v, i) => v + (to[i] - v) * e);
      setBox(boxRef.current);
      if (p < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [zoom]);

  const s = box[2] / FULL[2];
  const select = (i) => { setActive(i); setZoom(true); };
  const shown = hover ?? active;
  const [key, shownNameEnglish] = locations[shown];
  const shownName = t(shownNameEnglish);
  const [tipX, tipY] = places[key].at;
  const tipWidth = (shownName.length * 6.6 + 20) * s;
  const hoverProps = (i) => ({
    onMouseEnter: () => setHover(i), onMouseLeave: () => setHover(null),
    onFocus: () => setHover(i), onBlur: () => setHover(null),
  });

  return (
    <section ref={root} className="scroll-mt-24 bg-white px-5 py-16 text-[#12372e] md:py-24">
      <div className="mx-auto grid max-w-7xl items-stretch gap-10 lg:grid-cols-2 lg:gap-14"
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <div className="relative flex flex-col rounded-[32px] bg-[#eef6f4] p-4 sm:p-8">
          <button type="button" onClick={() => setZoom(!zoom)}
            className="absolute right-4 top-4 z-10 rounded-full bg-[#12372e] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#12635b]">
            {t(zoom ? "Show all of India" : "Zoom in")}
          </button>
            <svg viewBox={box.join(" ")} className="mt-10 h-auto w-full lg:h-0 lg:flex-1" role="group" aria-label={t("Map of India showing RME programme locations")}>
              {states.map((st) => (
                <path key={st.name} d={st.d} fill={fillFor[st.name] || "#c5ddd7"} stroke="#ffffff" strokeWidth={0.8 * s}>
                  <title>{t(st.name)}</title>
                </path>
              ))}
              {places[key].d && <path d={places[key].d} fill="#ffc107" />}
              {locations.map(([k, label], i) => {
                const [x, y] = places[k].at;
                const on = i === shown;
                return (
                  <g {...hoverProps(i)} key={k} role="button" tabIndex={0} aria-label={`${t("Show")} ${t(label)}`} aria-pressed={on}
                    onClick={() => select(i)}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i); } }}
                    className="cursor-pointer">
                    <circle cx={x} cy={y} r={9 * s} fill="transparent" />
                    {on && <circle cx={x} cy={y} r={10 * s} fill="#ffc107" className="animate-ping [transform-box:fill-box] [transform-origin:center]" />}
                    <circle cx={x} cy={y} r={(on ? 6 : 4) * s} fill={on ? "#ffc107" : "#ffffff"} stroke="#12372e" strokeWidth={1.5 * s} />
                  </g>
                );
              })}
              <g className="pointer-events-none" aria-hidden="true">
                <rect x={tipX - tipWidth / 2} y={tipY - 36 * s} width={tipWidth} height={24 * s} rx={12 * s} fill="#12372e" />
                <path d={`M${tipX - 5 * s} ${tipY - 13 * s}h${10 * s}l${-5 * s} ${5 * s}z`} fill="#12372e" />
                <text x={tipX} y={tipY - 20 * s} textAnchor="middle" fontSize={11.5 * s} fontWeight="700" fill="#ffffff">{shownName}</text>
              </g>
            </svg>
          <p className="mb-0 mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] font-semibold">
            {Object.entries(fillFor).map(([label, color]) => (
              <span key={label} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-3 w-3 rounded-sm" style={{ background: color }} />{t(label)}
              </span>
            ))}
          </p>
        </div>

        <div className="flex flex-col">
          <h2 className="font-title text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[42px]">
            {t("Driving change in Delhi and Uttar Pradesh")}
          </h2>
          <p className="mt-3 text-[16px] leading-7 text-[#4d5f57]">
            {t("Water, education, skills and health programmes, worked out with local communities.")}
          </p>

          <dl className="mt-6 grid grid-cols-3 divide-x divide-[#12372e]/15 border-y border-[#12372e]/15 py-4">
            {stats.map(([value, label]) => (
              <div key={label} className="flex flex-col px-3 first:pl-0 sm:px-5">
                <dt className="order-2 mt-1 text-[12px] font-semibold leading-5 text-[#4d5f57]">{t(label)}</dt>
                <dd className="mb-0 font-title text-[36px] font-extrabold leading-none tabular-nums text-[#12635b]">
                  {Math.round(value * progress)}
                </dd>
              </div>
            ))}
          </dl>

          {groups.map(([group, from, to]) => (
            <div key={group} className="mt-6">
              <h3 className="mb-2 flex items-center gap-2 text-[16px] font-extrabold">
                <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ background: fillFor[group] }} />
                {t(group)}
              </h3>
              <ul>
                {locations.slice(from, to).map(([k, label, text], n) => {
                  const i = from + n, on = i === shown;
                  return (
                    <li key={k} className="border-b border-[#12372e]/10">
                      <button type="button" onClick={() => select(i)} aria-pressed={i === active} {...hoverProps(i)}
                        className={`grid w-full gap-x-4 rounded-[10px] px-3 py-2.5 text-left transition-colors sm:grid-cols-[130px_1fr] sm:items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#12635b] ${on ? "bg-[#12372e] text-white" : "hover:bg-[#eef6f4]"}`}>
                        <span className="text-[15px] font-extrabold">{t(label.replace(", Delhi", ""))}</span>
                        <span className={`text-[13px] leading-5 ${on ? "text-white/85" : "text-[#4d5f57]"}`}>{t(text)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <p className="mb-0 mt-auto pt-5 text-[13px] leading-6 text-[#4d5f57]">
            {t("Nai Roshni camps also ran in East and South-East Delhi, and minority awareness events in Delhi. RME is registered to operate across India.")}
          </p>
        </div>
      </div>
    </section>
  );
}