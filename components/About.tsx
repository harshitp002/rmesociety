import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const nav = [
  { id: "story", label: "Our story" },
  { id: "work", label: "Our work" },
  { id: "places", label: "Where we work" },
  { id: "supporters", label: "Supporters" },
];

const stats = [
  { value: "19", label: "projects and programmes in ten years" },
  { value: "5,800", label: "participants reported in three water mission clusters" },
  { value: "₹5.04 cr", label: "reported turnover, FY 2025-26" },
];

// One dot per Gram Panchayat in the water mission
const districts = [
  { name: "Baghpat", count: 80, dot: "bg-[#ffc107]" },
  { name: "Bijnor", count: 520, dot: "bg-[#7fd0c4]" },
];
const totalPanchayats = districts.reduce((sum, d) => sum + d.count, 0);

const milestones = [
  { year: "1998", text: "RME begins by supporting children’s education in Delhi." },
  { year: "2017-18", text: "300 women receive stipends through Nai Roshni leadership camps." },
  { year: "2021", text: "Village drinking water work starts in Baghpat and Bijnor." },
  { year: "2025-26", text: "Reported turnover reaches ₹5.04 crore." },
];

const steps = [
  { title: "Identify", copy: "Field teams map villages and visit households to learn what is needed." },
  { title: "Discuss", copy: "Women’s meetings and school sessions bring specific groups in." },
  { title: "Decide", copy: "Gram Sabhas and village committees decide on shared services." },
];

const programmes = [
  {
    title: "Village drinking water",
    count: "5 projects",
    copy: "Since 2021, preparing villages in Baghpat and Bijnor to plan, manage and test their own drinking water: source mapping, committee training, field test kits and school hygiene.",
  },
  {
    title: "Education and skills",
    count: "6 projects",
    copy: "A primary learning centre, computer and vocational training in Badarpur, community libraries, skills classes in Kanpur and career coaching in Bahraich.",
  },
  {
    title: "Women and minorities",
    count: "3 programmes",
    copy: "Nai Roshni leadership camps (300 women received stipends in 2017-18), minority and Urdu seminars, and International Women’s Day meetings.",
  },
  {
    title: "Health, safety and civic life",
    count: "5 programmes",
    copy: "Truck-driver eye screening, road safety, village health sessions, plantation drives and national day events.",
  },
];

const regions = [
  {
    name: "Delhi",
    places: [
      { place: "Badarpur", work: "Primary classes, library, computer and vocational training" },
      { place: "Sangam Vihar", work: "Community library" },
    ],
  },
  {
    name: "Uttar Pradesh",
    places: [
      { place: "Baghpat", work: "Water mission in 80 Gram Panchayats, health awareness" },
      { place: "Bijnor", work: "Water mission in 520 Gram Panchayats, health awareness" },
      { place: "Bulandshahr", work: "Eye screening for truck drivers" },
      { place: "Badaun", work: "Road safety advocacy" },
      { place: "Kanpur", work: "Skills classes for SC, ST and OBC learners" },
      { place: "Bahraich", work: "National Career Service Centre coaching" },
    ],
  },
];

const funders = [
  "Department of Art and Culture, Government of Delhi",
  "Directorate of Technical Education & Training",
  "Delhi Social Welfare Board",
  "Rotary Club of Delhi",
  "South East District-3010",
  "Our well-wishers and stakeholders",
];

/* ------------------------------------------------------------------ */
/* Shared styles                                                       */
/* ------------------------------------------------------------------ */

const ink = "text-[#12372e]";
const muted = "text-[#4d5f57]";
const section = "scroll-mt-20 py-20 md:py-28";
const eyebrow = "text-[12px] font-extrabold uppercase tracking-[0.18em]";
const h2 = "font-title text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[48px]";
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc107]";

function SectionHeading({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <header className="max-w-[720px]">
      <p className={`${eyebrow} text-[#3f6b60]`}>{kicker}</p>
      <h2 className={`${h2} mt-3`}>{title}</h2>
      {intro && <p className={`mt-5 text-[17px] leading-8 ${muted}`}>{intro}</p>}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function AboutPage() {
  return (
    <div className={ink}>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-[#12372e] pb-32 pt-16 text-white md:pb-40 md:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#7fd0c4]/10 blur-3xl"
        />
        <div className="container relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <p className={`${eyebrow} inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[#ffc107]`}>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#ffc107]" />
              About RME · Since 1998
            </p>
            <h1 className="mt-7 font-title text-[42px] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[64px] xl:text-[72px]">
              From one Delhi settlement to{" "}
              <span className="relative whitespace-nowrap text-[#ffc107]">600 village councils.</span>
            </h1>
            <p className="mt-7 max-w-[560px] text-[18px] leading-8 text-white/80">
              Ram Manohar Educational &amp; Samudai Bal Vikas Society (RME) began in 1998 by supporting
              children’s education. Today it also works on water, health and skills in Uttar Pradesh.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="#work" className={`button button-gold ${focusRing}`}>
                See our work
              </Link>
              <Link
                href="/contact"
                className={`button border-white/40 text-white hover:bg-white hover:text-[#12372e] ${focusRing}`}
              >
                Contact RME
              </Link>
            </div>
          </div>

          <figure className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
            <div className="mb-6 flex items-end justify-between gap-4">
              <p className="font-title text-[44px] font-extrabold leading-none tracking-[-0.03em] text-white">
                {totalPanchayats}
              </p>
              <p className="max-w-[180px] text-right text-[13px] leading-5 text-white/70">
                Gram Panchayats in our Jal Jeevan Mission work
              </p>
            </div>
            <div aria-hidden="true" className="grid grid-cols-[repeat(25,minmax(0,1fr))] gap-[3px] sm:gap-[5px]">
              {districts.flatMap(({ name, count, dot }) =>
                Array.from({ length: count }, (_, i) => (
                  <span key={`${name}-${i}`} className={`aspect-square rounded-full ${dot}`} />
                ))
              )}
            </div>
            <figcaption className="mt-6 border-t border-white/10 pt-5 text-[14px] leading-6 text-white/80">
              <p className="sr-only">Each dot is one Gram Panchayat in our Jal Jeevan Mission work.</p>
              <ul className="flex flex-wrap gap-x-8 gap-y-2">
                {districts.map(({ name, count, dot }) => (
                  <li key={name} className="flex items-center gap-2 font-bold text-white">
                    <span aria-hidden="true" className={`h-3 w-3 rounded-full ${dot}`} />
                    {name}
                    <span className="font-semibold text-white/60">{count}</span>
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Stats (overlapping the hero) ---------- */}
      <div className="container relative z-10 -mt-20">
        <dl className="grid overflow-hidden rounded-[24px] bg-white shadow-[0_24px_60px_-20px_rgba(18,55,46,0.35)] ring-1 ring-[#12372e]/10 md:grid-cols-3">
          {stats.map(({ value, label }, i) => (
            <div
              key={label}
              className={`flex flex-col p-7 sm:p-9 ${i > 0 ? "border-t border-[#12372e]/10 md:border-l md:border-t-0" : ""}`}
            >
              <dt className={`order-2 mt-2 text-[14px] leading-6 ${muted}`}>{label}</dt>
              <dd className="font-title text-[40px] font-extrabold leading-none tracking-[-0.03em] sm:text-[48px]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ---------- Section nav ---------- */}
      <nav
        aria-label="About page sections"
        className="sticky top-0 z-30 mt-14 border-y border-[#12372e]/10 bg-white/85 backdrop-blur-md"
      >
        <ul className="container flex gap-2 overflow-x-auto py-3">
          {nav.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`block whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-bold transition-colors hover:bg-[#e8f3f0] ${focusRing}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ---------- Photo ---------- */}
      <div className="container mt-12">
        <figure className="relative h-[280px] overflow-hidden rounded-[28px] sm:h-[520px]">
          <Image
            src="/images/help/help11.png"
            alt="Children and community members in South East Delhi"
            fill
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#12372e]/70 via-transparent to-transparent" />
          <figcaption className="absolute bottom-5 left-5 right-5 text-[14px] font-semibold text-white sm:bottom-8 sm:left-8">
            South East Delhi, where our work began.
          </figcaption>
        </figure>
      </div>

      {/* ---------- Story ---------- */}
      <section id="story" className={section}>
        <div className="container grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading kicker="Our story" title="Why we exist" />
            <blockquote className="mt-8 border-l-4 border-[#ffc107] pl-6 text-[22px] font-semibold leading-[1.5] sm:text-[28px]">
              To strengthen the position and well-being of underserved communities by bringing together
              education, health and livelihoods.
            </blockquote>
            <p className={`mt-6 max-w-[560px] text-[16px] leading-8 ${muted}`}>
              We work with women, children, small and marginal farmers and other vulnerable groups, using
              rights-based and remedial approaches.
            </p>
          </div>

          <div className="space-y-14">
            <div>
              <h3 className="text-[20px] font-extrabold">Milestones</h3>
              <ol className="relative mt-6 border-l-2 border-[#12372e]/15 pl-8">
                {milestones.map(({ year, text }) => (
                  <li key={year} className="relative pb-8 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-white bg-[#ffc107] ring-2 ring-[#12372e]/15"
                    />
                    <p className="font-title text-[22px] font-extrabold">{year}</p>
                    <p className={`mt-1 text-[15px] leading-7 ${muted}`}>{text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="text-[20px] font-extrabold">How a project takes shape</h3>
              <ol className="mt-6 grid gap-4">
                {steps.map(({ title, copy }, i) => (
                  <li key={title} className="flex gap-5 rounded-[20px] bg-[#f4f8f6] p-6">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#12372e] font-title text-[18px] font-extrabold text-[#ffc107]"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h4 className="text-[20px] font-extrabold">
                        <span className="sr-only">Step {i + 1}: </span>
                        {title}
                      </h4>
                      <p className={`mb-0 mt-1 text-[15px] leading-7 ${muted}`}>{copy}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Work ---------- */}
      <section id="work" className={`${section} bg-[#e8f3f0]`}>
        <div className="container">
          <SectionHeading
            kicker="Our work"
            title="What we do"
            intro="Four areas of work, carried out with the communities they serve."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {programmes.map(({ title, count, copy }, i) => (
              <article
                key={title}
                className="group flex flex-col rounded-[24px] bg-white p-7 ring-1 ring-[#12372e]/10 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(18,55,46,0.35)] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span aria-hidden="true" className="font-title text-[15px] font-extrabold text-[#3f6b60]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-[#ffc107]/25 px-3 py-1 text-[13px] font-bold text-[#12372e]">
                    {count}
                  </span>
                </div>
                <h3 className="mt-6 text-[24px] font-extrabold leading-tight sm:text-[28px]">{title}</h3>
                <p className="mb-0 mt-3 text-[16px] leading-8 text-[#2f473f]">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Places ---------- */}
      <section id="places" className={section}>
        <div className="container">
          <SectionHeading
            kicker="Where we work"
            title="Delhi and Uttar Pradesh"
            intro="Delhi and six Uttar Pradesh locations. Registered to operate across India."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_2fr]">
            {regions.map(({ name, places }) => (
              <div key={name} className="rounded-[24px] border border-[#12372e]/10 p-7 sm:p-8">
                <div className="flex items-baseline justify-between border-b-4 border-[#ffc107] pb-4">
                  <h3 className="text-[22px] font-extrabold">{name}</h3>
                  <span className={`text-[13px] font-bold ${muted}`}>
                    {places.length} {places.length === 1 ? "location" : "locations"}
                  </span>
                </div>
                <ul className={places.length > 2 ? "grid gap-x-10 sm:grid-cols-2" : ""}>
                  {places.map(({ place, work }) => (
                    <li key={place} className="flex gap-3 border-b border-[#12372e]/10 py-5 last:border-b-0">
                      <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#7fd0c4]" />
                      <div>
                        <strong className="block text-[18px]">{place}</strong>
                        <span className={`text-[14px] leading-6 ${muted}`}>{work}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Supporters ---------- */}
      <section id="supporters" className="scroll-mt-20 border-t border-[#12372e]/10 bg-[#f4f8f6] py-20">
        <div className="container grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className={`${eyebrow} text-[#3f6b60]`}>Supporters</p>
            <h2 className="mt-3 font-title text-[28px] font-extrabold leading-tight sm:text-[34px]">
              With thanks to our resource providers
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {funders.map((f) => (
              <li
                key={f}
                className="flex items-center rounded-[16px] bg-white px-5 py-4 text-[16px] font-semibold ring-1 ring-[#12372e]/10"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Call to action ---------- */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="relative overflow-hidden rounded-[32px] bg-[#ffc107] px-8 py-14 sm:px-14 md:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-white/25"
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <h2 className={`${h2} max-w-[640px]`}>Give your time, ideas or support.</h2>
              <div className="flex flex-wrap gap-3">
                <Link href="/become-volunteer" className={`button button-green ${focusRing}`}>
                  Volunteer with us
                </Link>
                <Link href="/contact" className={`button button-outline ${focusRing}`}>
                  Contact RME
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
