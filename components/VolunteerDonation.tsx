"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HandHeart, X } from "lucide-react";
import { useLocale } from "@/components/locale-provider";

// Torn edges: [x%, y%] points, top to bottom
type Point = [number, number];
const LEFT_EDGE: Point[] = [
  [94, 0], [98.5, 7], [94.5, 10], [90, 14], [94, 20], [96.5, 26], [93, 31],
  [97, 38], [92.5, 41], [96, 52], [92, 56], [90.5, 66], [93, 73], [91.5, 79],
  [95.5, 90], [98.5, 94], [96, 100],
];
const RIGHT_EDGE: Point[] = [
  [11, 0], [8, 5], [10, 8], [7.5, 16], [10, 24], [8.5, 31], [6, 39], [10, 42],
  [6.5, 49], [5, 56], [12, 59], [9, 68], [6, 75], [8, 83], [4.5, 92], [2, 100],
];

const toPoints = (edge: Point[]) => edge.map(([x, y]) => `${x}% ${y}%`).join(", ");
const leftClip = `polygon(0 0, ${toPoints(LEFT_EDGE)}, 0 100%)`;
const rightClip = `polygon(100% 0, ${toPoints(RIGHT_EDGE)}, 100% 100%)`;
type CutStyle = CSSProperties & { "--cut": string };
const leftCutStyle: CutStyle = { "--cut": leftClip };
const rightCutStyle: CutStyle = { "--cut": rightClip };

const CUT = "md:[clip-path:var(--cut)]";
const BG =
  "absolute inset-0 bg-cover bg-center grayscale transition-transform duration-700 ease-out motion-safe:group-hover:scale-110";

const ANIMATIONS = `
@media (prefers-reduced-motion: no-preference) {
  .vd-left, .vd-right, .vd-center, .vd-item { opacity: 0; }

  .vd-show .vd-left   { animation: vd-from-left .9s cubic-bezier(.2,.8,.2,1) both; }
  .vd-show .vd-right  { animation: vd-from-right .9s cubic-bezier(.2,.8,.2,1) both; }
  .vd-show .vd-center { animation: vd-zoom 1.4s ease-out .2s both; }
  .vd-show .vd-item   { animation: vd-up .7s ease-out both; }

  .vd-show .vd-float { animation: vd-float 3s ease-in-out 1.6s infinite; }
}

@keyframes vd-from-left  { from { opacity: 0; transform: translateX(-100%); } to { opacity: 1; transform: none; } }
@keyframes vd-from-right { from { opacity: 0; transform: translateX(100%); }  to { opacity: 1; transform: none; } }
@keyframes vd-zoom  { from { opacity: 0; transform: scale(1.15); } to { opacity: 1; transform: none; } }
@keyframes vd-up    { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
@keyframes vd-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
`;

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

function Content({
  title,
  href,
  label,
  buttonClass,
}: {
  title: string;
  href: string;
  label: string;
  buttonClass: string;
}) {
  const { t } = useLocale();

  return (
    <div className="relative z-10 flex flex-col items-center text-center text-white">
      <div className="vd-item mb-7" style={delay(0.5)}>
        <HandHeart size={70} strokeWidth={1.8} className="vd-float" />
      </div>
      <p className="vd-item mb-2 text-[13px] font-medium" style={delay(0.65)}>
        {t("We Give Child A Gift Of A Education")}
      </p>
      <h2
        className="vd-item mb-8 text-[30px] font-extrabold leading-tight lg:text-[36px]"
        style={delay(0.8)}
      >
        {t(title)}
      </h2>
      {/* wrapper animates, so the link's hover movement still works */}
      <div className="vd-item" style={delay(0.95)}>
        <a
          href={href}
          className={`flex h-[58px] min-w-[158px] items-center justify-center rounded-full px-9 text-[15px] font-extrabold transition duration-300 hover:shadow-lg active:scale-95 motion-safe:hover:-translate-y-1 ${buttonClass}`}
        >
          {t(label)}
        </a>
      </div>
    </div>
  );
}

export default function VolunteerDonation() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [show, setShow] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLocale();

  // Start the animations when the banner scrolls into view
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full bg-white">
      <style>{ANIMATIONS}</style>

      <section
        ref={sectionRef}
        className={`relative isolate flex flex-col overflow-hidden bg-[#111111] md:block md:h-[420px] ${show ? "vd-show" : ""}`}
      >
        {/* LEFT */}
        <div className="vd-left group relative min-h-[420px] md:absolute md:inset-y-0 md:left-0 md:z-10 md:w-[33%]">
          {/* yellow torn line */}
          <div
            className={`absolute inset-0 hidden translate-x-[7px] bg-[#ffc107] md:block ${CUT}`}
            style={leftCutStyle}
          />
          <div
            className={`absolute inset-0 flex items-center justify-center overflow-hidden bg-[#111111] px-4 ${CUT}`}
            style={leftCutStyle}
          >
            <div
              className={BG}
              style={{ backgroundImage: "url('/images/donationbanner/donationbanner-top.webp')" }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(270deg,#0c0c0c_0%,#0c0c0c_25%,rgba(12,12,12,0.9)_55%,rgba(12,12,12,0.76)_100%)]" />
            <Content
              title="Become A Volunteer?"
              href="/become-volunteer"
              label="Contact Now"
              buttonClass="bg-[#00715d] text-white hover:bg-[#005c4b]"
            />
          </div>
        </div>

        {/* CENTER */}
        <div className="group relative h-[390px] overflow-hidden md:absolute md:inset-y-0 md:left-[29%] md:h-auto md:w-[42%]">
          <div className="vd-center absolute inset-0">
            <div
              className={`${BG} brightness-110`}
              style={{ backgroundImage: "url('/images/donationbanner/donationbanner-vertical.webp')" }}
            />
            <div className="absolute inset-0 bg-white/10" />
          </div>
        </div>

        {/* RIGHT */}
        <div className="vd-right group relative min-h-[420px] md:absolute md:inset-y-0 md:right-0 md:z-10 md:w-[34%]">
          <div
            className={`absolute inset-0 hidden -translate-x-[7px] bg-[#ffc107] md:block ${CUT}`}
            style={rightCutStyle}
          />
          <div
            className={`absolute inset-0 flex items-center justify-center overflow-hidden bg-[#00715d] px-4 md:pl-8 ${CUT}`}
            style={rightCutStyle}
          >
            <div
              className={BG}
              style={{ backgroundImage: "url('/images/donationbanner/donationbanner-bottom.webp')" }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#00715d_0%,#00715d_15%,rgba(0,113,93,0.78)_35%,rgba(0,90,74,0.55)_65%,rgba(30,45,42,0.65)_100%)]" />
            <Content
              title="Make Donation To Us?"
              href="/donate-us"
              label="Donate Now"
              buttonClass="bg-[#ffc107] text-[#122f2a] hover:bg-[#e5ac00]"
            />
          </div>
        </div>
      </section>

      {/* VIDEO MODAL */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl rounded-xl bg-black p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setVideoOpen(false)}
              aria-label={t("Close video")}
              className="absolute -top-12 right-0 rounded-full bg-white p-2 text-black"
            >
              <X size={22} />
            </button>
            <video
              controls
              autoPlay
              className="aspect-video w-full rounded-lg"
              src="/videos/charity-intro.mp4"
            />
          </div>
        </div>
      )}
    </div>
  );
}