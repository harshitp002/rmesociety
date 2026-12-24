import {
  BookOpen,
  Building2,
  Droplets,
  HeartPulse,
  MapPin,
  ShieldCheck,
  UsersRound,
  Wallet,
} from "lucide-react";
import { Reveal } from "@/components/reveal";

const profileHighlights = [
  {
    value: "1998",
    label: "Society registered",
    note: "Registered on 2 January, beginning with children’s education in South-East Delhi.",
  },
  {
    value: "600",
    label: "Gram Panchayats",
    note: "Jal Jeevan Mission work across Baghpat and Bijnor, Uttar Pradesh.",
  },
  {
    value: "5,800",
    label: "Participants reported",
    note: "Across three Jal Jeevan Mission clusters only.",
  },
  {
    value: "₹5.04 crore",
    label: "FY 2025–26 turnover",
    note: "Reported turnover: ₹5,03,51,110.",
  },
];

const programmeAreas = [
  {
    icon: Droplets,
    title: "Jal Jeevan Mission",
    count: "5 projects",
    copy: "Water planning, committee training, field testing, school hygiene and village outreach.",
  },
  {
    icon: BookOpen,
    title: "Education and skills",
    count: "6 projects",
    copy: "Primary classes, libraries, computer and vocational training, and career coaching.",
  },
  {
    icon: UsersRound,
    title: "Women and minorities",
    count: "3 projects",
    copy: "Leadership camps, rights and scheme awareness, and International Women’s Day meetings.",
  },
  {
    icon: HeartPulse,
    title: "Health, safety and civic life",
    count: "5 projects",
    copy: "Eye screening, road safety, health sessions, plantation and national-day events.",
  },
];

const locations = [
  {
    place: "Badarpur, Delhi",
    work: "Primary learning for children outside school, library, computer and vocational training.",
  },
  {
    place: "Sangam Vihar, Delhi",
    work: "Community library.",
  },
  {
    place: "Baghpat, Uttar Pradesh",
    work: "Jal Jeevan Mission in 80 Gram Panchayats and health awareness.",
  },
  {
    place: "Bijnor, Uttar Pradesh",
    work: "Jal Jeevan Mission in 520 Gram Panchayats and health awareness.",
  },
  {
    place: "Bulandshahr, Uttar Pradesh",
    work: "Eye screening for truck drivers.",
  },
  {
    place: "Badaun, Uttar Pradesh",
    work: "Road safety advocacy.",
  },
  {
    place: "Kanpur, Uttar Pradesh",
    work: "Skills classes for SC, ST and OBC learners.",
  },
  {
    place: "Bahraich, Uttar Pradesh",
    work: "National Career Service Centre coaching for SC and ST learners; 35 students selected, as one reported figure.",
  },
];

const boardMembers = [
  ["President", "S. C. Shukla"],
  ["Secretary", "Shreya Sharma"],
  ["Joint Secretary", "Sanjay Sharma"],
  ["Treasurer", "Prema"],
  ["Executive members", "Hemant Sharma, Sumedh, Sandeep Sneha, Ram Phool and K. N. Pathak"],
];

const trainersAndExperts = [
  { name: "Dr. O. P. Mishra", qualification: "MSW", years: "12 years" },
  { name: "Ram Suresh", qualification: "Postgraduate", years: "11 years" },
  { name: "Aradhana Singh", qualification: "MA", years: "9 years" },
  { name: "Dr. Sagar Verma", qualification: "Postgraduate", years: "6 years" },
  { name: "Mohit Mehrotra", qualification: "MSW", years: "5 years" },
  { name: "Deep Narayan", qualification: "MA", years: "5 years" },
  { name: "Rajnish Tripathi", qualification: "Postgraduate", years: "3 years" },
  { name: "Pankaj Singh", qualification: "MSW", years: "2 years" },
  { name: "Amar Nath", qualification: "BA", years: "1 year" },
];

const financialYears = [
  { year: "2022–23", amount: "₹2,86,56,392", change: "Base year", width: "57%" },
  { year: "2023–24", amount: "₹2,82,27,472", change: "−1.5%", width: "56%" },
  { year: "2024–25", amount: "₹2,23,03,590", change: "−21.0%", width: "44%" },
  { year: "2025–26", amount: "₹5,03,51,110", change: "+125.8%", width: "100%" },
];

const safeguards = [
  "Child safeguarding",
  "Prevention of sexual exploitation, abuse and harassment",
  "Confidential complaints",
  "Financial accountability",
  "Anti-fraud measures",
];

export function OrganizationProfileOverview() {
  return (
    <>
      <section className="section-pad bg-[#fbf9f2]">
        <div className="container">
          <Reveal className="mb-10 max-w-[740px]">
            <span className="eyebrow">RME at a glance · 2026 profile</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[48px]">
              Local roots, work across communities.
            </h2>
            <p className="mb-0 mt-4 text-[16px] leading-8 text-[#5b6963]">
              RME’s work connects a long-standing education initiative in Delhi with village-level programmes in Uttar Pradesh.
            </p>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {profileHighlights.map((item, index) => (
              <Reveal key={item.label}>
                <article className={`h-full rounded-[22px] border p-6 transition-transform duration-300 hover:-translate-y-1 ${index === 1 ? "border-[#12372e] bg-[#12372e] text-white" : "border-[#e8e4d7] bg-white text-[#12372e]"}`}>
                  <strong className={`block text-[28px] font-extrabold leading-tight tracking-[-0.04em] sm:text-[32px] ${index === 1 ? "text-[#ffc107]" : "text-[#12372e]"}`}>
                    {item.value}
                  </strong>
                  <span className={`mt-2 block text-[12px] font-extrabold uppercase tracking-[0.1em] ${index === 1 ? "text-white" : "text-[#497064]"}`}>
                    {item.label}
                  </span>
                  <p className={`mb-0 mt-3 text-[13px] leading-6 ${index === 1 ? "text-white/75" : "text-[#68766f]"}`}>
                    {item.note}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mb-0 mt-5 text-[11px] leading-5 text-[#718078]">
            Figures are reported in RME’s 2026 organisational profile. The participant figure covers three Jal Jeevan Mission clusters only; financial years run from April to March.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container">
          <Reveal className="mb-10 max-w-[760px]">
            <span className="eyebrow">Nineteen projects and programmes</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[48px]">
              Four connected areas of work.
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {programmeAreas.map(({ icon: Icon, title, count, copy }) => (
              <Reveal key={title} className="h-full">
                <article className="group h-full rounded-[22px] border border-[#e8e4d7] bg-[#fffdfa] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d8bd5a] hover:shadow-[0_16px_38px_rgba(18,55,46,0.07)]">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#fff1bd] text-[#12372e] transition-colors group-hover:bg-[#12372e] group-hover:text-[#ffc107]">
                    <Icon size={22} />
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#947000]">{count}</span>
                  <h3 className="mb-2 mt-2 text-[18px] font-extrabold leading-tight text-[#12372e]">{title}</h3>
                  <p className="mb-0 text-[13px] leading-6 text-[#68766f]">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad section-soft">
        <div className="container">
          <Reveal className="mb-10 max-w-[760px]">
            <span className="eyebrow">Where the work happens</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[48px]">
              From Delhi neighbourhoods to Uttar Pradesh villages.
            </h2>
            <p className="mb-0 mt-4 text-[15px] leading-7 text-[#5b6963]">
              The 2026 profile records programmes in Delhi and six Uttar Pradesh locations. RME is registered to operate across India.
            </p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {locations.map((location) => (
              <Reveal key={location.place}>
                <article className="h-full rounded-[18px] border border-[#e4e1d6] bg-white/90 p-5 transition-transform duration-300 hover:-translate-y-1">
                  <span className="mb-3 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#00715d]">
                    <MapPin size={14} /> {location.place}
                  </span>
                  <p className="mb-0 text-[13px] leading-6 text-[#65736c]">{location.work}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mb-0 mt-5 text-[12px] leading-6 text-[#65736c]">
            Nai Roshni camps also ran in East and South-East Delhi, alongside minority-awareness and Urdu-language events in Delhi.
          </p>
        </div>
      </section>
    </>
  );
}

export function OrganizationAccountability() {
  return (
    <>
      <section className="section-pad bg-white">
        <div className="container">
          <Reveal className="mb-10 max-w-[760px]">
            <span className="eyebrow">Governance and public record</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[48px]">
              A society with its responsibilities in view.
            </h2>
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal className="h-full">
              <article className="h-full rounded-[24px] bg-[#12372e] p-7 text-white sm:p-9">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-[15px] bg-white/10 text-[#ffc107]">
                  <Building2 size={22} />
                </span>
                <h3 className="mb-5 text-[22px] font-extrabold">Registration and standing</h3>
                <dl className="space-y-4">
                  <div className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:justify-between sm:gap-5">
                    <dt className="text-[12px] font-bold text-white/60">Legal status</dt>
                    <dd className="m-0 text-[13px] font-semibold sm:text-right">Non-profit society · Societies Registration Act, 1860</dd>
                  </div>
                  <div className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:justify-between sm:gap-5">
                    <dt className="text-[12px] font-bold text-white/60">Registration</dt>
                    <dd className="m-0 text-[13px] font-semibold sm:text-right">S-32391 · 2 January 1998</dd>
                  </div>
                  <div className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:justify-between sm:gap-5">
                    <dt className="text-[12px] font-bold text-white/60">CSR-1</dt>
                    <dd className="m-0 text-[13px] font-semibold sm:text-right">CSR00082328 · approved 4 December 2024</dd>
                  </div>
                  <div className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:justify-between sm:gap-5">
                    <dt className="text-[12px] font-bold text-white/60">NGO Darpan ID</dt>
                    <dd className="m-0 text-[13px] font-semibold sm:text-right">DL/2010/0025989</dd>
                  </div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-5">
                    <dt className="text-[12px] font-bold text-white/60">Area of operation</dt>
                    <dd className="m-0 text-[13px] font-semibold sm:text-right">All India</dd>
                  </div>
                </dl>
              </article>
            </Reveal>

            <Reveal className="h-full">
              <article className="h-full rounded-[24px] border border-[#e8e4d7] bg-[#fbf9f2] p-7 sm:p-9">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#fff1bd] text-[#12372e]">
                  <UsersRound size={22} />
                </span>
                <h3 className="mb-5 text-[22px] font-extrabold text-[#12372e]">Governing body</h3>
                <dl className="space-y-4">
                  {boardMembers.map(([role, name]) => (
                    <div key={role} className="flex flex-col gap-1 border-b border-[#e3dfd1] pb-3 last:border-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-5">
                      <dt className="text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#497064]">{role}</dt>
                      <dd className="m-0 text-[13px] font-semibold leading-6 text-[#40534b] sm:max-w-[66%] sm:text-right">{name}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad section-soft">
        <div className="container">
          <Reveal className="mb-9 max-w-[760px]">
            <span className="eyebrow">People behind the programmes</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[46px]">
              Experience built through years of service.
            </h2>
            <p className="mb-0 mt-4 text-[14px] leading-7 text-[#5b6963]">
              The 2026 profile lists nine trainers and experts; six had contributed to RME for five or more years.
            </p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {trainersAndExperts.map((person) => (
              <Reveal key={person.name}>
                <article className="flex h-full items-center justify-between gap-4 rounded-[17px] border border-[#e4e1d6] bg-white p-4 sm:p-5">
                  <div>
                    <h3 className="mb-1 text-[15px] font-extrabold text-[#12372e]">{person.name}</h3>
                    <p className="mb-0 text-[11px] font-semibold text-[#718078]">{person.qualification}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#fff1bd] px-3 py-1.5 text-[10px] font-extrabold text-[#775d08]">
                    {person.years}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#12372e] text-white">
        <div className="container grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:gap-16">
          <Reveal>
            <span className="eyebrow eyebrow-light">Financial overview</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-white sm:text-[48px]">
              Reported turnover, year by year.
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-white/70">
              RME’s annual reports show ₹12,95,38,564 in combined turnover across FY 2022–23 to FY 2025–26, averaging ₹3.24 crore a year.
            </p>
            <div className="mt-7 flex items-center gap-3 rounded-[18px] border border-white/15 bg-white/[0.05] p-5">
              <Wallet className="shrink-0 text-[#ffc107]" size={23} />
              <p className="mb-0 text-[12px] leading-6 text-white/75">
                Turnover is presented as reported in the profile and annual reports; it is not a donation balance or programme budget.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="overflow-hidden rounded-[24px] bg-white p-5 text-[#12372e] sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf4ed] text-[#00715d]">
                  <Wallet size={19} />
                </span>
                <div>
                  <h3 className="mb-0 text-[18px] font-extrabold">Annual turnover</h3>
                  <p className="mb-0 text-[11px] text-[#75827b]">Financial year · April to March</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[510px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#e8e8df] text-[10px] uppercase tracking-[0.1em] text-[#718078]">
                      <th className="py-3 pr-3 font-extrabold">Year</th>
                      <th className="py-3 pr-3 font-extrabold">Reported turnover</th>
                      <th className="py-3 text-right font-extrabold">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {financialYears.map((year) => (
                      <tr key={year.year} className="border-b border-[#f0efe9] last:border-0">
                        <th scope="row" className="py-4 pr-3 text-[12px] font-extrabold">{year.year}</th>
                        <td className="py-4 pr-3">
                          <span className="block text-[12px] font-bold">{year.amount}</span>
                          <span aria-hidden="true" className="mt-2 block h-1.5 overflow-hidden rounded-full bg-[#edf0e9]">
                            <span className="block h-full rounded-full bg-[#00715d]" style={{ width: year.width }} />
                          </span>
                        </td>
                        <td className="py-4 text-right text-[12px] font-bold text-[#55746a]">{year.change}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mb-0 mt-4 text-[10px] leading-5 text-[#748079]">
                Source: RME Annual Reports, FY 2022–23 to FY 2025–26. Bar lengths are proportional to reported turnover.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad section-soft">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <Reveal>
            <span className="eyebrow">Accountability and care</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[46px]">
              Safeguards are part of the work.
            </h2>
            <p className="mb-0 mt-4 text-[15px] leading-7 text-[#5b6963]">
              RME’s 2026 profile describes ongoing work to strengthen procedures, with staff orientation and communication for volunteers, partners and participants.
            </p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {safeguards.map((item, index) => (
              <Reveal key={item}>
                <div className={`flex min-h-[72px] items-center gap-3 rounded-[17px] border p-4 text-[13px] font-bold leading-5 ${index === 0 ? "border-[#12372e] bg-[#12372e] text-white" : "border-[#e4e1d6] bg-white text-[#40534b]"}`}>
                  <ShieldCheck className={`shrink-0 ${index === 0 ? "text-[#ffc107]" : "text-[#00715d]"}`} size={19} />
                  {item}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="container">
          <p className="mb-0 mt-10 border-t border-[#e4e1d6] pt-5 text-[11px] leading-5 text-[#718078]">
            Source: RME Organisational Profile (2026) and RME Annual Reports for FY 2022–23, 2023–24, 2024–25 and 2025–26. Activity findings summarise results and observations reported by RME.
          </p>
        </div>
      </section>
    </>
  );
}
