"use client";
import { useEffect, useRef, useState } from "react";
import { states, places } from "../content/india-data";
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

// Projects are [name, period, what was done]. Source: RME Organisational Profile 2026
const library = ["Community library", "2018 onward", "Neighbourhood library run with the Department of Art & Culture, Government of Delhi."];
const testing = ["Field testing and school hygiene", "2024-25 and 2025-26", "Demonstrated Field Test Kits, visited households and ran school handwashing sessions."];
const outreach = ["Village outreach", "2025-26", "Village gatherings on drinking-water safety and sanitation in Baghpat and Bijnor."];
const health = ["Village health awareness", "2022-23 to 2025-26", "Health sessions on infection prevention and, in the latest two years, diarrhoea."];
const clusterNote = "Across three Jal Jeevan Mission clusters, 5,800 participants were reported. The figure is not split by district.";

// Same order as locations
const details = [
  {
    fact: ["8", "computers at the training centre"],
    projects: [
      ["Primary learning centre", "2022-23 to 2025-26", "Free primary classes at Basti Vikas Kendra, BIW Colony, for out-of-school children found through local surveys."],
      ["Computer training", "2022-23 and 2023-24", "Computer classes at the BIW centre, in space provided by the Delhi Urban Shelter Improvement Board."],
      ["Vocational training", "2016-17", "Vocational classes, including cutting and tailoring, with South Delhi Municipal Corporation."],
      library,
    ],
  },
  { fact: ["2018", "library running since"], projects: [library] },
  {
    fact: ["80", "Gram Panchayats under Jal Jeevan Mission"],
    note: clusterNote,
    projects: [
      ["Village water planning", "2022-23", "Mapped water sources with residents, held women’s meetings and convened Catch the Rain at Khekra."],
      ["Committee training", "2023-24", "Trained Village Water and Sanitation Committees in accounts, monthly charges and complaint handling."],
      testing, outreach, health,
      ["International Women’s Day", "March 2023 to 2026", "Village meetings and quizzes in Baghpat and Khekra."],
    ],
  },
  { fact: ["520", "Gram Panchayats under Jal Jeevan Mission"], note: clusterNote, projects: [testing, outreach, health] },
  {
    fact: ["6", "day eye camp"],
    projects: [["Truck-driver eye screening", "23 to 28 May 2022", "Eye camp at a bus stop on NH-334, supported by the Ministry of Road Transport & Highways."]],
  },
  {
    fact: ["300", "participants reported"],
    projects: [["Road safety advocacy", "2020-21", "One-day awareness programme at Manikapur, Musajhag, supported by the Ministry of Road Transport & Highways."]],
  },
  {
    fact: ["2023", "skills classes running since"],
    projects: [["Skills classes", "2023 onward", "Classes for SC, ST and OBC learners with the Department of SC/ST/OBC Welfare."]],
  },
  {
    fact: ["35", "students selected, as reported in the annual accounts"],
    projects: [["Career Service coaching", "2023-24 to 2025-26", "Special coaching for SC and ST learners with the Directorate General of Employment, Ministry of Labour & Employment."]],
  },
];

// [region, first index, end index] in locations
const groups = [["Delhi", 0, 2], ["Uttar Pradesh", 2, 8]];

const stats = [
  [600, "Gram Panchayats in Jal Jeevan Mission"],
  [8, "programme locations"],
  [2, "regions: Delhi and Uttar Pradesh"],
];

const FULL = [-15, -5, 590, 630];
const ZOOM = [140, 130, 190, 203];
// Colours are set as SVG attributes so the map never falls back to black
const fillFor = { "Uttar Pradesh": "#12635b", Delhi: "#4fb286" };

export default function AreaOfOperation() {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [paused, setPaused] = useState(false);
  const [chosen, setChosen] = useState(false); // stops auto-rotation once the user picks a place
  const [pick, setPick] = useState({ i: 0, n: 0 }); // open project for a location
  const [progress, setProgress] = useState(0); // 0 to 1, drives the counters
  const [box, setBox] = useState(FULL);
  const [motionOk, setMotionOk] = useState(false);
  const boxRef = useRef(FULL);
  const root = useRef(null);
  const { t } = useLocale();
  const seen = progress > 0;
  const rotating = seen && !chosen && !paused && motionOk;

  useEffect(() => {
    setMotionOk(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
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
    if (!rotating) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % locations.length), 6000);
    return () => clearTimeout(timer);
  }, [rotating, active]);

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
  const select = (i) => { setActive(i); setZoom(true); setChosen(true); };
  const [key, englishName, summary] = locations[active];
  const shownName = t(englishName);
  const { fact, note, projects } = details[active];
  const n = pick.i === active ? pick.n : 0;
  const [tipX, tipY] = places[key].at;
  const tipWidth = (shownName.length * 6.6 + 20) * s;

  return (
    <section ref={root} className="scroll-mt-24 bg-white px-5 py-16 text-[#12372e] md:py-24">
      <style>{`@keyframes rme-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
        .rme-scroll::-webkit-scrollbar { width: 8px }
        .rme-scroll::-webkit-scrollbar-track { background: #e3f1ee; border-radius: 99px }
        .rme-scroll::-webkit-scrollbar-thumb { background: #12635b; border-radius: 99px }
        @supports not selector(::-webkit-scrollbar) { .rme-scroll { scrollbar-width: thin; scrollbar-color: #12635b #e3f1ee } }`}</style>
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col items-center gap-3 text-center">
          <h2 className="m-0 font-title text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[42px]">
            {t("Driving change in Delhi and Uttar Pradesh")}
          </h2>
          <p className="m-0 max-w-2xl text-[16px] leading-7 text-[#4d5f57]">
            {t("Water, education, skills and health programmes, worked out with local communities.")}
          </p>
        </header>

        <dl className="mt-6 grid grid-cols-3 divide-x divide-[#12372e]/15 border-y border-[#12372e]/15 py-5">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col items-center gap-3 px-3 text-center sm:px-6">
              <dt className="order-2 max-w-[180px] text-[13px] font-semibold leading-5 text-[#4d5f57]">{t(label)}</dt>
              <dd className="m-0 font-title text-[36px] font-extrabold leading-none tabular-nums text-[#12635b] sm:text-[44px]">
                {Math.round(value * progress)}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 grid gap-5 lg:grid-cols-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          {/* Left: map */}
          <div className="relative flex flex-col rounded-[32px] bg-[#eef6f4] p-4 sm:p-6 lg:h-[760px]">
              <button type="button" onClick={() => setZoom(!zoom)}
                className="absolute right-4 top-4 z-10 cursor-pointer rounded-full border border-white/40 bg-black px-4 py-2 text-[13px] font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                {t(zoom ? "Show all of India" : "Zoom in")}
              </button>
              <svg viewBox={box.join(" ")} className="mb-3 mt-12 h-auto w-full lg:h-0 lg:min-h-0 lg:flex-1" role="group" aria-label={t("Map of India showing RME programme locations")}>
                {states.map((st) => (
                  <path key={st.name} d={st.d} fill={fillFor[st.name] || "#c5ddd7"} stroke="#ffffff" strokeWidth={0.8 * s}>
                    <title>{t(st.name)}</title>
                  </path>
                ))}
                {places[key].d && <path d={places[key].d} fill="#ffc107" />}
                {locations.map(([k, label], i) => {
                  const [x, y] = places[k].at;
                  const on = i === active;
                  return (
                    <g key={k} role="button" tabIndex={0} aria-label={`${t("Show")} ${t(label)}`} aria-pressed={on}
                      onClick={() => select(i)}
                      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i); } }}
                      className="cursor-pointer">
                      <circle cx={x} cy={y} r={9 * s} fill="transparent" />
                      {on && <circle cx={x} cy={y} r={10 * s} fill="#ffc107" className="motion-safe:animate-ping [transform-box:fill-box] [transform-origin:center]" />}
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
              <div className="flex shrink-0 flex-wrap justify-center gap-x-6 gap-y-2 rounded-full bg-white px-4 py-2 text-[14px] font-bold text-[#12372e]">
                {Object.entries(fillFor).map(([label, color]) => (
                  <span key={label} className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ background: color }} />{t(label)}
                  </span>
                ))}
              </div>
          </div>

          {/* Right: choose a place, then read the work. Fixed height, so the page never shifts */}
          <div className="flex h-[720px] flex-col overflow-hidden rounded-[32px] border border-[#12372e]/10 bg-white shadow-sm lg:h-[760px]">
            <div className="space-y-3 border-b border-[#12372e]/10 p-5">
              {/* <p className="m-0 rounded-xl bg-[#d5ede4] px-3 py-2 text-[14px] font-bold text-[#12372e]">{t("Select a place to see it on the map and its programmes below.")}</p> */}
              {groups.map(([group, from, to]) => (
                <div key={group}>
                  <h3 className="mb-2 flex items-center gap-2 text-[13px] font-extrabold">
                    <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ background: fillFor[group] }} />
                    {t(group)}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {locations.slice(from, to).map(([k, label], offset) => {
                      const i = from + offset, on = i === active;
                      return (
                        <button key={k} type="button" onClick={() => select(i)} aria-pressed={on}
                          className={`relative overflow-hidden flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3 py-2 text-[13px] font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#12635b] ${on ? "border-[#12372e] bg-[#12372e] text-[#d5ede4]" : "border-[#d5ede4] bg-[#d5ede4] text-[#12372e] hover:border-[#12635b]"}`}>
                          {t(label.replace(", Delhi", ""))}
                          {on && rotating && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left bg-[#ffc107]" style={{ animation: "rme-fill 6s linear both" }} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div key={active} className="rme-scroll mb-4 mr-2 min-h-0 flex-1 overflow-y-scroll" aria-live={chosen ? "polite" : "off"}>
              <div className="mx-5 mt-5 ">
                <h3 className="m-0 font-title text-[30px] font-extrabold leading-tight">{t(englishName.replace(", Delhi", ""))}</h3>
                <p className="m-0 text-[14px] font-semibold leading-6">{t(summary)}</p>
                <p className="mb-0 mt-3 flex items-center gap-3">
                  <span className="font-title text-[52px] font-extrabold leading-none text-[#12635b]">{fact[0]}</span>
                  <span className="max-w-[220px] text-[13px] font-bold leading-5">{t(fact[1])}</span>
                </p>
              </div>
              <div className="px-5 pb-5">
              <ul className="mt-5 border-t border-[#12372e]/15">
                {projects.map(([name, period, work], j) => (
                  <li key={name} className="border-b border-[#12372e]/15">
                    <button type="button" onClick={() => { setPick({ i: active, n: j }); setChosen(true); }} aria-expanded={j === n}
                      className="flex w-full items-center gap-3 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#12635b]">
                      <span aria-hidden="true" className={`h-8 w-1 shrink-0 rounded-full ${j === n ? "bg-[#12635b]" : "bg-[#12372e]/10"}`} />
                      <span>
                        <span className="block text-[15px] font-extrabold leading-5">{t(name)}</span>
                        <span className="block text-[12px] font-semibold text-[#12635b]">{t(period)}</span>
                      </span>
                    </button>
                    {j === n && <p className="m-0 pb-2 pl-4 text-[14px] leading-1 text-[#4d5f57]">{t(work)}</p>}
                  </li>
                ))}
              </ul>
              {note && <p className="mb-0 mt-4  text-[12px] leading-5 text-[#12635b]">{t(note)}</p>}
              </div>
            </div>
          </div>
        </div>

        <p className="mb-0 mt-8 border-t border-[#12372e]/15 pt-5 text-[13px] leading-6 text-[#4d5f57]">
          {t("Nai Roshni camps also ran in East and South-East Delhi, and minority awareness events in Delhi. RME is registered to operate across India.")}
        </p>
      </div>
    </section>
  );
}