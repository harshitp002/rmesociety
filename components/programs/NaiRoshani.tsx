// "use client";

// import Link from "next/link";
// import { GraduationCap, HeartPulse, Landmark, Smartphone, Users, Wallet } from "lucide-react";
// import { useEffect, useRef, useState, type ReactNode } from "react";

// // Put your own photos in /public/images/nai-roshni/
// const IMG = "/images/nai-roshni";

// const stats = [
//   ["300", "women trained"],
//   ["12", "training batches of 25"],
//   ["6 days", "per training camp"],
//   ["₹600", "reported stipend per woman"],
// ];

// const topics = [
//   { Icon: HeartPulse, title: "Health and nutrition" },
//   { Icon: GraduationCap, title: "Education for girls" },
//   { Icon: Landmark, title: "Government schemes for minorities" },
//   { Icon: Users, title: "Women’s leadership development" },
//   { Icon: Smartphone, title: "Digital literacy" },
//   { Icon: Wallet, title: "Financial literacy" },
// ];

// const camp = [
//   ["Registration", "Women joined a batch of 25 participants."],
//   ["Group learning", "Each batch learned together over six days."],
//   ["Discussions", "Sessions gave space to talk about rights and opportunities."],
//   ["Support", "Lunch was provided, and the stipend went to each woman’s bank account."],
// ];

// const gallery = [
//   ["participants-1.jpg", "Training camp participants"],
//   ["participants-2.jpg", "Group session"],
//   ["products-1.jpg", "Handmade products"],
//   ["products-2.jpg", "Handmade products"],
// ];

// const css = `
// .jj-fade { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s ease; }
// .jj-img { clip-path: inset(0 100% 0 0); transition: clip-path 1.2s cubic-bezier(.77,0,.18,1); }
// .jj-mask { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .12em; margin-bottom: -.12em; }
// .jj-word { display: inline-block; transform: translateY(115%); transition: transform .8s cubic-bezier(.16,1,.3,1); }
// .jj-seen .jj-fade { opacity: 1; transform: none; }
// .jj-seen .jj-img { clip-path: inset(0); }
// .jj-seen .jj-word { transform: none; }
// @media (prefers-reduced-motion: reduce) {
//   .jj-fade, .jj-word { opacity: 1; transform: none; transition: none; }
//   .jj-img { clip-path: none; transition: none; }
// }
// `;

// function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
//   const ref = useRef<HTMLDivElement>(null);
//   const [seen, setSeen] = useState(false);

//   useEffect(() => {
//     if (!ref.current) return;
//     const observer = new IntersectionObserver(([entry]) => {
//       if (entry.isIntersecting) {
//         setSeen(true);
//         observer.disconnect();
//       }
//     }, { threshold: 0.1 });
//     observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, []);

//   return <div ref={ref} className={`${seen ? "jj-seen" : ""} ${className}`}>{children}</div>;
// }

// function Words({ text }: { text: string }) {
//   return (
//     <>
//       <span className="sr-only">{text}</span>
//       <span aria-hidden="true">
//         {text.split(" ").map((word, i) => (
//           <span key={i}>
//             <span className="jj-mask">
//               <span className="jj-word" style={{ transitionDelay: `${i * 80}ms` }}>{word}</span>
//             </span>{" "}
//           </span>
//         ))}
//       </span>
//     </>
//   );
// }

// function Title({ children }: { children: string }) {
//   return (
//     <h2 className="mb-10 border-l-4 border-[#ffc107] pl-4 text-[30px] font-extrabold leading-tight md:text-[40px]">
//       <Words text={children} />
//     </h2>
//   );
// }

// const wrap = "mx-auto max-w-[1140px] px-5";

// export default function NaiRoshniPage() {
//   return (
//     <main className="bg-[#f3f7f5] text-left text-[#17332d]">
//       <style>{css}</style>

//       {/* Split hero */}
//       <section className="bg-white">
//         <Reveal className={`${wrap} grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-24`}>
//           <div>
//             <p className="jj-fade mb-5 font-bold text-[#00715d]">Nai Roshni</p>
//             <h1 className="text-[38px] font-bold leading-[1.1] md:text-[56px]">
//               <Words text="Empowering women through knowledge and leadership" />
//             </h1>
//             <p className="jj-fade mt-6 text-[18px] leading-8 text-[#4b5f5a]">
//               Helping women build confidence, understand their rights and access opportunities through
//               leadership development.
//             </p>
//             <p className="jj-fade mt-6 border-l-4 border-[#ffc107] pl-4 text-[16px] leading-7">
//               Camps in East and South-East Delhi, supported by the Ministry of Minority Affairs.
//             </p>
//           </div>
//           <div className="jj-img aspect-[4/5] overflow-hidden bg-[#f3f7f5]">
//             <img src={`${IMG}/hero.jpg`} alt="Women at a Nai Roshni training camp" className="h-full w-full object-cover" />
//           </div>
//         </Reveal>
//       </section>

//       {/* Figures band */}
//       <section className="bg-[#00715d] py-12 text-white">
//         <Reveal className={wrap}>
//           <h2 className="mb-6 text-[16px] font-bold text-white">Programme figures, 2017–18</h2>
//           <dl className="jj-fade grid grid-cols-2 gap-8 lg:grid-cols-4">
//             {stats.map(([value, label]) => (
//               <div key={label} className="flex flex-col-reverse justify-end border-l border-white/30 pl-5">
//                 <dt className="mt-2 text-[15px]">{label}</dt>
//                 <dd className="text-[44px] font-bold leading-none text-[#ffc107] md:text-[60px]">{value}</dd>
//               </div>
//             ))}
//           </dl>
//         </Reveal>
//       </section>

//       {/* Topics as large rows */}
//       <section className="py-16 md:py-24">
//         <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
//           <div className="lg:sticky lg:top-28 lg:self-start">
//             <Reveal>
//               <h2 className="text-[32px] font-bold leading-tight md:text-[44px]">
//                 <Words text="What women learned" />
//               </h2>
//               <p className="jj-fade mt-4 text-[18px] leading-8">Six subjects for daily life, work and leadership.</p>
//             </Reveal>
//           </div>
//           <ul>
//             {topics.map(({ Icon, title }) => (
//               <li key={title}>
//                 <Reveal>
//                   <div className="jj-fade mb-3 flex items-center gap-6 bg-white p-6 md:p-8">
//                     <span className="flex h-16 w-16 shrink-0 items-center justify-center bg-[#0f2a25] text-[#ffc107]">
//                       <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
//                     </span>
//                     <h3 className="text-[20px] font-bold leading-7 md:text-[24px]">{title}</h3>
//                   </div>
//                 </Reveal>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       {/* Camp experience on dark */}
//       <section className="bg-[#0f2a25] py-16 text-white md:py-24">
//         <Reveal className={wrap}>
//           <h2 className="mb-10 text-[32px] font-bold text-white md:text-[44px]">
//             <Words text="Inside a training camp" />
//           </h2>
//           <ol className="grid gap-px bg-white/20 md:grid-cols-2">
//             {camp.map(([title, text], i) => (
//               <li key={title} className="jj-fade bg-[#0f2a25] py-8 md:px-8" style={{ transitionDelay: `${i * 150}ms` }}>
//                 <span aria-hidden="true" className="text-[44px] font-bold leading-none text-[#ffc107]">0{i + 1}</span>
//                 <h3 className="mt-4 text-[24px] font-bold text-white">{title}</h3>
//                 <p className="mt-2 text-[17px] leading-7 text-white/75">{text}</p>
//               </li>
//             ))}
//           </ol>
//         </Reveal>
//       </section>

//       {/* Photo mosaic */}
//       <section className="bg-white py-16 md:py-24">
//         <Reveal className={wrap}>
//           <h2 className="mb-10 text-[32px] font-bold md:text-[44px]">
//             <Words text="Participants and their work" />
//           </h2>
//           <div className="grid gap-4 md:grid-cols-12">
//             {gallery.map(([file, caption], i) => (
//               <figure key={file} className={i === 0 || i === 3 ? "md:col-span-7" : "md:col-span-5"}>
//                 <div className="jj-img h-[300px] overflow-hidden bg-[#f3f7f5] md:h-[380px]" style={{ transitionDelay: `${i * 120}ms` }}>
//                   <img src={`${IMG}/${file}`} alt={caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
//                 </div>
//                 <figcaption className="mt-2 text-[14px] font-bold">{caption}</figcaption>
//               </figure>
//             ))}
//           </div>
//         </Reveal>
//       </section>

//       {/* Call to action */}
//       <section className="bg-[#ffc107] py-16 md:py-20">
//         <Reveal className={wrap}>
//           <h2 className="max-w-[760px] text-[32px] font-bold leading-tight text-[#0f2a25] md:text-[48px]">
//             <Words text="Support women’s leadership and empowerment" />
//           </h2>
//           <Link href="/contact" className="jj-fade mt-8 inline-block bg-[#0f2a25] px-9 py-4 font-bold text-white hover:bg-[#00715d]">
//             Get in touch
//           </Link>
//         </Reveal>
//       </section>
//     </main>
//   );
// }

"use client";

import Link from "next/link";
import { GraduationCap, HeartPulse, Landmark, Smartphone, Users, Wallet } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Put your own photos in /public/images/nai-roshni/
const IMG = "/images/profile";

const stats = [
  ["300", "women trained"],
  ["12", "training batches of 25"],
  ["6 days", "per training camp"],
  ["₹600", "reported stipend per woman"],
];

const topics = [
  { Icon: HeartPulse, title: "Health and nutrition" },
  { Icon: GraduationCap, title: "Education for girls" },
  { Icon: Landmark, title: "Government schemes for minorities" },
  { Icon: Users, title: "Women’s leadership development" },
  { Icon: Smartphone, title: "Digital literacy" },
  { Icon: Wallet, title: "Financial literacy" },
];

const camp = [
  ["Registration", "Women joined a batch of 25 participants."],
  ["Group learning", "Each batch learned together over six days."],
  ["Discussions", "Sessions gave space to talk about rights and opportunities."],
  ["Support", "Lunch was provided, and the stipend went to each woman’s bank account."],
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

function Row({ title, image, alt, flip = false, children }: { title: string; image: string; alt: string; flip?: boolean; children: ReactNode }) {
  return (
    <Reveal>
      <div className={`${wrap} grid items-center gap-8 py-14 md:grid-cols-2 md:gap-16`}>
        <div>
          <h2 className="mb-6 font-title text-[30px] font-extrabold leading-tight tracking-[-0.02em] md:text-[40px]">
            <Words text={title} />
          </h2>
          <div className="jj-fade">{children}</div>
        </div>
        <div className={`jj-img aspect-[4/3] overflow-hidden bg-[#f3f7f5] ${flip ? "md:order-first" : ""}`}>
          <img src={image.startsWith("/") ? image : `${IMG}/${image}`} alt={alt} loading="lazy" className="h-full w-full object-cover" />
        </div>
      </div>
    </Reveal>
  );
}

export default function NaiRoshniPage() {
  return (
    <main className="bg-white text-left text-[#12372e]">
      <style>{css}</style>

      {/* Same hero style as the home page */}
      <section className="relative isolate flex min-h-[600px] items-end lg:min-h-[680px]">
        <img src="/images/profile/nai-roshni-camp.jpg" alt="Women at a Nai Roshni training camp" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(7,37,30,.92)_0%,rgba(7,37,30,.55)_45%,rgba(7,37,30,0)_75%)]" />
        <Reveal className="container pb-12 pt-40 text-white">
          <h1 className="max-w-[820px] font-title text-[clamp(36px,5.6vw,68px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
            <Words text="Empowering women through knowledge and leadership." />
          </h1>
          <p className="jj-fade mt-5 max-w-[580px] text-[17px] leading-8 text-white/90">
            Nai Roshni leadership camps help women build confidence, understand their rights and access
            opportunities.
          </p>
          <div className="jj-fade mt-8 flex flex-wrap gap-3">
            <Link href="/donate-us" className="button button-gold rounded-full">Donate Now</Link>
            <Link href="/contact" className="button rounded-full border-white/60 text-white hover:bg-white hover:text-[#12372e]">
              Get in touch
            </Link>
          </div>
        </Reveal>
      </section>

      <Row title="About Nai Roshni" image="/images/programs/nai-roshani.png" alt="Nai Roshni programme">
        <p className="text-[18px] leading-8">
          RME organised leadership development camps in East and South-East Delhi, with support from the
          Ministry of Minority Affairs.
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-6">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end border-l-4 border-[#ffc107] pl-4">
              <dt className="mt-1 text-[14px]">{label}</dt>
              <dd className="font-title text-[34px] font-extrabold leading-none">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[13px] text-[#4b5f5a]">Figures from 2017–18.</p>
      </Row>

      <div className="bg-[#f3f7f5]">
        <Row title="What women learned" image="/images/homegallery/gallery-nairoshani.png" alt="Women participating in Nai Roshni activities" flip>
          <ul>
            {topics.map(({ Icon, title }) => (
              <li key={title} className="flex items-center gap-4 border-b border-[#12372e]/15 py-3.5 text-[17px] font-bold">
                <Icon size={24} aria-hidden="true" className="shrink-0 text-[#00715d]" />
                {title}
              </li>
            ))}
          </ul>
        </Row>
      </div>

      <Row title="Inside a training camp" image="self-help-bags.jpg" alt="Women’s skills and self-help products">
        <ul className="space-y-5">
          {camp.map(([title, text]) => (
            <li key={title}>
              <h3 className="text-[19px] font-extrabold">{title}</h3>
              <p className="mt-1 text-[16px] leading-7 text-[#4b5f5a]">{text}</p>
            </li>
          ))}
        </ul>
      </Row>

      {/* Call to action */}
      <section className="bg-[#12372e] py-16 text-white">
        <Reveal className={`${wrap} flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between`}>
          <h2 className="max-w-[660px] font-title text-[28px] font-extrabold leading-tight text-white md:text-[38px]">
            <Words text="Support women’s leadership and empowerment" />
          </h2>
          <Link href="/donate-us" className="jj-fade button button-gold shrink-0 rounded-full">Donate Now</Link>
        </Reveal>
      </section>
    </main>
  );
}