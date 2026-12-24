"use client";

import { useState, type CSSProperties } from "react";
import { HandHeart, Play, X } from "lucide-react";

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
  return (
    <div className="relative z-10 flex flex-col items-center text-center text-white">
      <HandHeart size={70} strokeWidth={1.8} className="mb-7" />
      <p className="mb-2 text-[13px] font-medium">
        We Give Child A Gift Of A Education
      </p>
      <h2 className="mb-8 text-[30px] font-extrabold leading-tight lg:text-[36px]">
        {title}
      </h2>
      <a
        href={href}
        className={`flex h-[58px] min-w-[158px] items-center justify-center rounded-full px-9 text-[15px] font-extrabold transition ${buttonClass}`}
      >
        {label}
      </a>
    </div>
  );
}

export default function VolunteerDonation() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="w-full bg-white">
      <section className="relative isolate flex flex-col overflow-hidden bg-[#111111] md:block md:h-[420px]">
        {/* LEFT */}
        <div className="relative min-h-[420px] md:absolute md:inset-y-0 md:left-0 md:z-10 md:w-[33%]">
          {/* yellow torn line */}
          <div
            className={`absolute inset-0 hidden translate-x-[7px] bg-[#ffc107] md:block ${CUT}`}
            style={leftCutStyle}
          />
          <div
            className={`absolute inset-0 flex items-center justify-center bg-[#111111] px-4 ${CUT}`}
            style={leftCutStyle}
          >
            <div
              className="absolute inset-0 bg-cover bg-center grayscale"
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
        <div className="relative h-[390px] md:absolute md:inset-y-0 md:left-[29%] md:h-auto md:w-[42%]">
          <div
            className="absolute inset-0 bg-cover bg-center grayscale brightness-110"
            style={{ backgroundImage: "url('/images/donationbanner/donationbanner-vertical.webp')" }}
          />
          <div className="absolute inset-0 bg-white/10" />

          <button
            onClick={() => setVideoOpen(true)}
            aria-label="Play introduction video"
            className="absolute left-1/2 top-1/2 z-20 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ffc107] text-[#122f2a] transition hover:scale-110"
          >
            <span className="absolute inset-[8px] rounded-full border border-dashed border-[#122f2a]" />
            <Play size={20} fill="currentColor" />
          </button>
        </div>

        {/* RIGHT */}
        <div className="relative min-h-[420px] md:absolute md:inset-y-0 md:right-0 md:z-10 md:w-[34%]">
          <div
            className={`absolute inset-0 hidden -translate-x-[7px] bg-[#ffc107] md:block ${CUT}`}
            style={rightCutStyle}
          />
          <div
            className={`absolute inset-0 flex items-center justify-center bg-[#00715d] px-4 md:pl-8 ${CUT}`}
            style={rightCutStyle}
          >
            <div
              className="absolute inset-0 bg-cover bg-center grayscale"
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
              aria-label="Close video"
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