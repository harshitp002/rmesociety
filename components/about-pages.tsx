import Link from "next/link";
import type { ReactNode } from "react";
import { LocalizedText as T } from "@/components/locale-provider";

const sections = [
  { label: "About Us", href: "/about" },
  { label: "Our Journey", href: "/about/our-journey" },
  { label: "Our Team", href: "/about/our-team" },
  { label: "Our Approach", href: "/about/our-approach" },
  { label: "Impact & Achievements", href: "/about/impact-achievements" },
  { label: "Governance", href: "/about/governance" },
];

function AboutSectionLayout({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-[#f7faf8] py-12 text-[#12372e] sm:py-16">
      <div className="container">
        <nav aria-label="About sections" className="mb-10 flex flex-wrap gap-2">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              aria-current={section.label === title ? "page" : undefined}
              className={`rounded-full border px-4 py-2 text-[13px] font-bold transition-colors ${
                section.label === title
                  ? "border-[#12372e] bg-[#12372e] text-white"
                  : "border-[#d8e5dd] bg-white text-[#34584d] hover:border-[#00715d] hover:text-[#00715d]"
              }`}
            >
              <T text={section.label} />
            </Link>
          ))}
        </nav>
        <header className="mb-10 max-w-[760px]">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#497064]">
            <T text="About RME Society" />
          </p>
          <h1 className="mt-3 font-title text-[38px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[52px]">
            <T text={title} />
          </h1>
          <p className="mb-0 mt-4 text-[16px] leading-8 text-[#52675e]">
            <T text={description} />
          </p>
        </header>
        {children}
      </div>
    </div>
  );
}

export function OurJourneyPage() {
  const milestones = [
    ["1998", "RME was registered in New Delhi and began supporting children’s education."],
    ["2016–18", "Women took part in Nai Roshni leadership camps, rights awareness and skills activities."],
    ["2021", "RME began village drinking-water work under the Jal Jeevan Mission."],
    ["2025–26", "Education, water, health and skills programmes continued with communities in Delhi and Uttar Pradesh."],
  ];

  return (
    <AboutSectionLayout
      title="Our Journey"
      description="A timeline of RME’s work alongside children, women and communities since 1998."
    >
      <ol className="max-w-[850px] border-l-2 border-[#c9ddd3]">
        {milestones.map(([year, story]) => (
          <li key={year} className="relative pb-8 pl-8 last:pb-0">
            <span aria-hidden="true" className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4 border-[#f7faf8] bg-[#00715d]" />
            <h2 className="m-0 font-title text-[24px] font-extrabold">{year}</h2>
            <p className="mb-0 mt-2 text-[15px] leading-7 text-[#52675e]"><T text={story} /></p>
          </li>
        ))}
      </ol>
    </AboutSectionLayout>
  );
}

export function OurTeamPage() {
  const people = [
    ["Dr. O. P. Mishra", "MSW", "12 years"],
    ["Ram Suresh", "Postgraduate", "11 years"],
    ["Aradhana Singh", "MA", "9 years"],
    ["Dr. Sagar Verma", "Postgraduate", "6 years"],
    ["Mohit Mehrotra", "MSW", "5 years"],
    ["Deep Narayan", "MA", "5 years"],
    ["Rajnish Tripathi", "Postgraduate", "3 years"],
    ["Pankaj Singh", "MSW", "2 years"],
    ["Amar Nath", "BA", "1 year"],
  ];

  return (
    <AboutSectionLayout
      title="Our Team"
      description="Meet the trainers and experts whose experience supports RME’s community programmes."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {people.map(([name, qualification, experience]) => (
          <article key={name} className="rounded-2xl border border-[#e1e9e3] bg-white p-6">
            <h2 className="m-0 text-[18px] font-extrabold">{name}</h2>
            <p className="mb-0 mt-2 text-[14px] text-[#52675e]">
              {qualification} <span aria-hidden="true">·</span> {experience} <T text="with RME" />
            </p>
          </article>
        ))}
      </div>
      <p className="mb-0 mt-5 text-[12px] leading-6 text-[#6b7a72]">
        <T text="Team details are based on RME’s 2026 organisational profile." />
      </p>
    </AboutSectionLayout>
  );
}

export function OurApproachPage() {
  const steps = [
    ["Identify", "Field teams map villages and visit households to understand local priorities."],
    ["Discuss", "Women’s meetings, school sessions and community discussions bring local voices into the process."],
    ["Decide", "Gram Sabhas and village committees help decide how shared services and activities should work."],
  ];

  return (
    <AboutSectionLayout
      title="Our Approach"
      description="RME works with communities to identify priorities, shape practical responses and support local participation."
    >
      <ol className="grid gap-4 md:grid-cols-3">
        {steps.map(([title, detail], index) => (
          <li key={title} className="list-none rounded-2xl border border-[#e1e9e3] bg-white p-6 sm:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#12372e] font-title text-[18px] font-extrabold text-[#ffc107]">
              {index + 1}
            </span>
            <h2 className="mb-0 mt-5 text-[21px] font-extrabold"><T text={title} /></h2>
            <p className="mb-0 mt-3 text-[15px] leading-7 text-[#52675e]"><T text={detail} /></p>
          </li>
        ))}
      </ol>
    </AboutSectionLayout>
  );
}

export function ImpactAchievementsPage() {
  const achievements = [
    ["600", "Gram Panchayats included in Jal Jeevan Mission work across Baghpat and Bijnor."],
    ["5,800", "Participants reported across three Jal Jeevan Mission clusters; this is not a district-by-district total."],
    ["19", "Projects and programmes documented across education, water, skills, health and community rights."],
    ["₹5.04 crore", "Reported turnover for financial year 2025–26."],
  ];

  return (
    <AboutSectionLayout
      title="Impact & Achievements"
      description="Selected programme and organisational figures reported in RME’s 2026 profile and annual reports."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.map(([value, description]) => (
          <article key={value} className="rounded-2xl border border-[#e1e9e3] bg-white p-6 sm:p-8">
            <p className="m-0 font-title text-[34px] font-extrabold leading-tight text-[#00715d] sm:text-[42px]">{value}</p>
            <p className="mb-0 mt-3 text-[15px] leading-7 text-[#52675e]"><T text={description} /></p>
          </article>
        ))}
      </div>
      <p className="mb-0 mt-5 text-[12px] leading-6 text-[#6b7a72]">
        <T text="Figures reflect the specific scope and reporting periods stated above." />
      </p>
    </AboutSectionLayout>
  );
}

export function GovernancePage() {
  const board = [
    ["President", "S. C. Shukla"],
    ["Secretary", "Shreya Sharma"],
    ["Joint Secretary", "Sanjay Sharma"],
    ["Treasurer", "Prema"],
    ["Executive members", "Hemant Sharma, Sumedh, Sandeep Sneha, Ram Phool and K. N. Pathak"],
  ];
  const records = [
    ["Legal status", "Non-profit society under the Societies Registration Act, 1860"],
    ["Registration", "S-32391 · 2 January 1998"],
    ["CSR-1", "CSR00082328 · approved 4 December 2024"],
    ["NGO Darpan ID", "DL/2010/0025989"],
  ];

  return (
    <AboutSectionLayout
      title="Governance"
      description="RME’s governing body, registration details and organisational safeguards."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl bg-[#12372e] p-6 text-white sm:p-8">
          <h2 className="mb-5 text-[22px] font-extrabold"><T text="Governing body" /></h2>
          <dl className="space-y-4">
            {board.map(([role, name]) => (
              <div key={role} className="border-b border-white/15 pb-3 last:border-0 last:pb-0">
                <dt className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#c9f2d3]"><T text={role} /></dt>
                <dd className="mb-0 mt-1 text-[14px] leading-6">{name}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="rounded-2xl border border-[#e1e9e3] bg-white p-6 sm:p-8">
          <h2 className="mb-5 text-[22px] font-extrabold"><T text="Registration and public record" /></h2>
          <dl className="space-y-4">
            {records.map(([label, value]) => (
              <div key={label} className="border-b border-[#e1e9e3] pb-3 last:border-0 last:pb-0">
                <dt className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#497064]"><T text={label} /></dt>
                <dd className="mb-0 mt-1 text-[14px] leading-6">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <p className="mb-0 mt-5 text-[12px] leading-6 text-[#6b7a72]">
        <T text="Safeguarding, complaints, financial accountability and anti-fraud measures are identified in RME’s 2026 organisational profile." />
      </p>
    </AboutSectionLayout>
  );
}
