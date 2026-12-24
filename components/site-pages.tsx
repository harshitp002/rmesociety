import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, Clock3, Compass, Eye, HandHeart, Handshake, ImagePlus, Leaf, Mail, MapPin, Quote, Scale, ShieldCheck, Sprout, UsersRound } from "lucide-react";
import { brand, campaigns, events, faqs, image, programs, stories, team } from "@/content/site-data";
import { DonationForm, FAQList, MessageForm, ProgressBar } from "@/components/interactive";
import { Reveal } from "@/components/reveal";
import { AddToCartButton, BasketPanel } from "@/components/shop-cart";
import { HomeHero } from "@/components/home-hero";
import { CampaignGrid, PageHero, SectionHeading, StoryGrid, TeamGrid } from "@/components/sections";
import { EventsCalendar } from "@/components/events-calendar";
import { CommunityPageHero } from "@/components/community-page-hero";
import CharitySection from "./charity";
import DonationBanner from "./donate";
import ProgramsSection from "./ProgramsSection";
import VolunteerDonation from "./VolunteerDonation";
import DonationHero from "./DonationHero";
import TestimonialsSection from "./TestimonialsSection";
import ProgramImageSlider from "./ProgramImageSlider";
import DonateSupport from "./DonateSupport";
import LatestNews from "./LatestNews";
import Sponsors from "./Sponsors";
import { ContactPageSection } from "./contact";
import { OrganizationAccountability, OrganizationProfileOverview } from "./organization-profile";

function HomePage() {
  return (
    <>
      <HomeHero />
      <Sponsors />
      <CharitySection />
      <DonationBanner />
      <ProgramsSection />
      <VolunteerDonation />
      <DonationHero />
      <TestimonialsSection />
      <ProgramImageSlider />
      <DonateSupport />
      {/* <LatestNews /> */}

    </>
  );
}

function AboutPage() {
  const resourceProviders = [
    "Department of Art and Culture, Government of Delhi",
    "Directorate of Technical Education & Training",
    "Delhi Social Welfare Board",
    "Rotary Club of Delhi",
    "South East District-3010",
    "Our well-wishers and stakeholders",
  ];
  const milestones = [
    {
      label: "The beginning",
      title: "A school, and a starting point",
      copy: "RME was registered in New Delhi while its Chief Functionary ran a primary school in a South East Delhi slum.",
    },
    {
      label: "New Delhi",
      title: "Rooted in local realities",
      copy: "The work began close to the everyday needs of children and families in the community.",
    },
    {
      label: "Beyond Delhi",
      title: "A wider sphere of action",
      copy: "The Chief Functionary also helped implement Government-sponsored schemes in Delhi, Haryana and Uttar Pradesh.",
    },
  ];
  const values = [
    {
      icon: Scale,
      title: "Equity",
      copy: "Keep women, children and weaker sections at the center of community development.",
    },
    {
      icon: ShieldCheck,
      title: "Rights-led action",
      copy: "Use rights-based and remedial approaches to help people move toward their rights.",
    },
    {
      icon: Leaf,
      title: "Care for the future",
      copy: "Support eco-friendly activities alongside health and income-generation programs.",
    },
    {
      icon: BookOpen,
      title: "Learning that opens doors",
      copy: "Build on a history that began with a primary school and continues through learning initiatives.",
    },
  ];
  const workSteps = [
    {
      icon: Compass,
      title: "Identify",
      copy: "Field teams map villages and visit households to understand local needs.",
    },
    {
      icon: UsersRound,
      title: "Discuss",
      copy: "Women’s meetings and school sessions bring specific groups into the conversation.",
    },
    {
      icon: Sprout,
      title: "Decide",
      copy: "Gram Sabhas and village committees provide a forum for decisions about shared services.",
    },
  ];
  const community = [
    {
      icon: UsersRound,
      title: "Women and families",
      copy: "A central part of RME's commitment to consolidating the status of the poor and excluded.",
    },
    {
      icon: BookOpen,
      title: "Children",
      copy: "The first school in South East Delhi remains an important part of the society's story.",
    },
    {
      icon: Sprout,
      title: "Small and marginal farmers",
      copy: "Included in the mission to advance socio-economic development and access to rights.",
    },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#f7f4e9] py-14 sm:py-20 lg:min-h-[640px] lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-48 -top-40 -z-10 h-[620px] w-[620px] rounded-full border border-[#d6bd69]/35" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-12 -z-10 h-[360px] w-[360px] rounded-full border border-[#d6bd69]/35" />
        <div className="container grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal className="relative z-10">
            <span className="eyebrow">{brand.fullName} <span className="h-px w-8 bg-[#d6aa25]" /> New Delhi</span>
            <h1 className="mt-6 max-w-[680px] text-[43px] font-extrabold leading-[1.02] tracking-[-0.055em] text-[#12372e] sm:text-[58px] lg:text-[68px]">
              A small beginning.
              <span className="mt-2 block text-[#d9a600]">A more hopeful future.</span>
            </h1>
            <p className="mt-7 max-w-[610px] text-[16px] leading-8 text-[#53665e] sm:text-[17px]">
              Registered in 1998, RME grew from a primary school in a South East Delhi slum into a society working for the rights and well-being of women, children and communities.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#programs" className="button button-green">Explore our programs <ArrowRight size={17} /></Link>
              <Link href="/contact" className="button button-outline">Start a conversation</Link>
            </div>
            <div className="mt-9 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.13em] text-[#62736c]">
              <span className="h-px w-9 bg-[#d6aa25]" />
              Community first · New Delhi
            </div>
          </Reveal>

          <Reveal className="relative mx-auto w-full max-w-[650px] pb-12 pl-2 sm:pl-8">
            <div className="group relative h-[340px] overflow-hidden rounded-[34px] sm:h-[465px] lg:h-[500px]">
              <Image
                src="/images/help/help11.png"
                alt="Children and community members gathered together in South East Delhi"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
              />
              <span className="absolute left-5 top-5 rounded-full border border-white/70 bg-[#fbf9f2]/95 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#12372e] sm:left-7 sm:top-7">
                People · Possibility · Progress
              </span>
            </div>
            <div className="absolute -bottom-1 right-0 h-[145px] w-[145px] overflow-hidden rounded-[25px] border-[7px] border-[#f7f4e9] bg-white sm:h-[190px] sm:w-[190px]">
              <Image
                src="/images/help/help22.png"
                alt="Children taking part in a classroom activity"
                fill
                sizes="190px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-2 left-0 flex items-center gap-3 rounded-2xl bg-[#12372e] px-5 py-4 text-white shadow-[0_12px_35px_rgba(18,55,46,0.18)] transition-transform duration-300 hover:-translate-y-1">
              <HandHeart className="text-[#ffc107]" size={27} />
              <div>
                <strong className="block text-[18px] leading-tight">Community-rooted</strong>
                <span className="mt-1 block text-[12px] text-white/75">A community-rooted journey</span>
              </div>
            </div>
            <div aria-hidden="true" className="absolute -right-4 -top-7 hidden h-[112px] w-[112px] items-center justify-center rounded-full border border-[#d6aa25]/60 bg-[#f7f4e9]/90 text-center text-[10px] font-extrabold uppercase leading-5 tracking-[0.14em] text-[#12372e] animate-spin [animation-duration:24s] lg:flex">
              Rooted in care<br />growing together
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[#fbf9f2]">
        <div className="container">
          <Reveal className="mb-12 max-w-[700px]">
            <span className="eyebrow">Our story, in motion</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[50px]">
              One local beginning. A wider horizon.
            </h2>
            <p className="mb-0 mt-4 max-w-[620px] text-[16px] leading-8 text-[#5b6963]">
              RME's journey connects education, public initiatives and a long-standing commitment to people often left out of opportunity.
            </p>
          </Reveal>
          <div className="relative grid gap-5 md:grid-cols-3 md:gap-7">
            <div aria-hidden="true" className="absolute left-[8%] right-[8%] top-[25px] hidden h-px bg-[#d8c77d] md:block" />
            {milestones.map((milestone) => (
              <Reveal key={milestone.label} className="relative">
                <article className="group h-full rounded-[24px] border border-[#e8e4d7] bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#d7b645] hover:shadow-[0_24px_60px_rgba(18,55,46,0.09)] sm:p-8">
                  <div className="relative z-10 mb-7 flex items-center justify-between">
                    <span className="rounded-full bg-[#fff3c4] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#775d08] transition-colors duration-300 group-hover:bg-[#e4b719]">
                      {milestone.label}
                    </span>
                  </div>
                  <h3 className="mb-3 text-[22px] font-extrabold leading-tight text-[#12372e]">{milestone.title}</h3>
                  <p className="mb-0 text-[15px] leading-7 text-[#5b6963]">{milestone.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <OrganizationProfileOverview />

      <section className="section-pad bg-white">
        <div className="container grid items-center gap-11 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <Reveal className="relative">
            <div className="absolute -left-5 -top-5 h-24 w-24 rounded-tl-[32px] border-l-2 border-t-2 border-[#e4b719]" />
            <div className="relative overflow-hidden rounded-[28px]">
              <Image
                src="/images/help/help22.png"
                alt="A classroom activity reflecting RME's roots in education"
                width={900}
                height={700}
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="h-[320px] w-full object-cover transition-transform duration-700 hover:scale-[1.04] sm:h-[430px]"
              />
              <div className="absolute bottom-4 left-4 rounded-xl bg-[#12372e] px-4 py-3 text-white">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#ffc107]">A belief that endures</span>
                <span className="mt-1 block text-[13px] font-semibold">Opportunity begins with people.</span>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">Why this work matters</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[48px]">
              Built around people, not a one-size-fits-all answer.
            </h2>
            <p className="mt-5 text-[16px] leading-8 text-[#5b6963]">
              RME's story began in a neighborhood school and grew through work with communities and public initiatives. That grounding shapes a people-first focus: strengthen the status of those often overlooked, support access to rights, and create practical paths to health and income.
            </p>
            <Link href="/#programs" className="mt-6 inline-flex items-center gap-2 text-[14px] font-extrabold text-[#12372e] transition-colors hover:text-[#bb8d00]">
              See the programs in action <ArrowUpRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[#12372e] text-white">
        <div className="container">
          <Reveal className="mx-auto mb-12 max-w-[760px] text-center">
            <span className="eyebrow eyebrow-light">Our north star</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-white sm:text-[50px]">
              A vision held high. A mission put to work.
            </h2>
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal className="h-full">
              <article className="group relative h-full overflow-hidden rounded-[28px] border border-white/15 bg-white/[0.055] p-7 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.09] sm:p-10">
                <div className="relative">
                  <span className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ffc107]/15 text-[#ffc107] transition-transform duration-500 group-hover:rotate-[-8deg]">
                    <Eye size={27} />
                  </span>
                  <p className="eyebrow eyebrow-light">Our vision</p>
                  <h3 className="mb-4 mt-2 text-[27px] font-extrabold text-white">A community where everyone counts.</h3>
                  <p className="mb-0 text-[16px] leading-8 text-white/75">
                    We are committed to consolidating the status of the poor, specially women, child and weaker section of the community.
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal className="h-full">
              <article className="group relative h-full overflow-hidden rounded-[28px] bg-[#f1c431] p-7 text-[#12372e] transition-all duration-500 hover:-translate-y-1 sm:p-10">
                <div className="relative">
                  <span className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#12372e]/10 text-[#12372e] transition-transform duration-500 group-hover:rotate-[8deg]">
                    <HandHeart size={27} />
                  </span>
                  <p className="eyebrow">Our mission</p>
                  <h3 className="mb-4 mt-2 text-[27px] font-extrabold">Rights, opportunity and wellbeing.</h3>
                  <p className="mb-0 text-[15px] leading-7 text-[#28483d]">
                    Ensuring the socio economic development of weaker section, small and marginal farmers deprived and debarred women and children towards their rights with the help of various activities especially eco-friendly, health &amp; income generation programs through rights based and remedial approaches.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad section-soft">
        <div className="container">
          <Reveal className="mb-11 max-w-[720px]">
            <span className="eyebrow">The principles behind the programs</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[48px]">
              Values with their feet on the ground.
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, copy }) => (
              <Reveal key={title} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-[22px] border border-[#e5e2d7] bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#e0bb45] hover:shadow-[0_20px_50px_rgba(18,55,46,0.08)]">
                  <span className="relative mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff1bd] text-[#947000] transition-colors duration-300 group-hover:bg-[#12372e] group-hover:text-[#ffc107]">
                    <Icon size={23} />
                  </span>
                  <h3 className="relative mb-2 text-[19px] font-extrabold text-[#12372e]">{title}</h3>
                  <p className="relative mb-0 text-[14px] leading-6 text-[#5b6963]">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#f7f4e9] py-16 sm:py-20">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <Reveal>
              <span className="eyebrow">How the work moves</span>
              <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[48px]">
                From local need to lasting possibility.
              </h2>
            </Reveal>
            <Reveal>
              <p className="mb-1 max-w-[560px] text-[16px] leading-8 text-[#5b6963]">
                RME’s field approach identifies local needs, discusses them with community members and supports decisions through village forums.
              </p>
            </Reveal>
          </div>
          <div className="relative mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
            <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-10 hidden border-t border-dashed border-[#c7a936] md:block" />
            {workSteps.map(({ icon: Icon, title, copy }) => (
              <Reveal key={title} className="relative">
                <article className="group relative h-full rounded-[24px] bg-white p-6 shadow-[0_10px_35px_rgba(18,55,46,0.045)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(18,55,46,0.1)] sm:p-8">
                  <div className="relative z-10 mb-8">
                    <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full border-[5px] border-[#f7f4e9] bg-[#12372e] text-[#ffc107] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                      <Icon size={23} />
                    </span>
                  </div>
                  <h3 className="mb-3 text-[21px] font-extrabold text-[#12372e]">{title}</h3>
                  <p className="mb-0 text-[14px] leading-7 text-[#5b6963]">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">People at the heart of the work</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[48px]">
              The community is more than a story. It is the reason.
            </h2>
            <p className="mt-5 text-[16px] leading-8 text-[#5b6963]">
              RME's mission names the people it stands alongside. Their rights, opportunity and wellbeing shape the work.
            </p>
            <Link href="/become-volunteer" className="mt-5 inline-flex items-center gap-2 text-[14px] font-extrabold text-[#12372e] transition-colors hover:text-[#bb8d00]">
              Join the community effort <ArrowRight size={17} />
            </Link>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-3">
            {community.map(({ icon: Icon, title, copy }, index) => (
              <Reveal key={title} className="h-full">
                <article className={`group relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-[22px] p-5 transition-transform duration-500 hover:-translate-y-2 sm:p-6 ${index === 1 ? "bg-[#f3c531] text-[#12372e]" : "bg-[#12372e] text-white"}`}>
                  <span className={`relative flex h-12 w-12 items-center justify-center rounded-xl ${index === 1 ? "bg-[#12372e]/10 text-[#12372e]" : "bg-white/10 text-[#ffc107]"}`}>
                    <Icon size={23} />
                  </span>
                  <div className="relative mt-8">
                    <h3 className="mb-2 text-[18px] font-extrabold">{title}</h3>
                    <p className={`mb-0 text-[13px] leading-6 ${index === 1 ? "text-[#28483d]" : "text-white/75"}`}>{copy}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fbf9f2] py-16 md:py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">With gratitude</span>
            <h2 className="mt-3 font-title text-[38px] font-extrabold leading-tight text-[#12372e] sm:text-[48px]">
              Acknowledgement
            </h2>
            <p className="mt-5 text-[16px] leading-8 text-[#5b6963]">
              We are extremely grateful to our Resource Providers for their financial assistance, which has enabled us to carry out our activities in the manner desired. We are particularly grateful to:
            </p>
          </Reveal>
          <div className="grid content-start gap-3 sm:grid-cols-2">
            {resourceProviders.map((provider) => (
              <Reveal key={provider}>
                <div className="group flex min-h-[76px] items-center gap-4 rounded-2xl border border-[#e9e9e2] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#d9b540]">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#12372e] transition-transform duration-300 group-hover:scale-110">
                    <span className="h-2 w-2 rounded-full bg-[#ffc107]" />
                  </span>
                  <span className="text-[14px] font-semibold leading-6 text-[#25443a]">{provider}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <OrganizationAccountability />

      <section className="container pb-16 md:pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] bg-[#12372e] px-7 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-14 lg:py-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border border-white/10" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-[-130px] right-[18%] h-64 w-64 rounded-full border border-[#ffc107]/15" />
            <div className="relative max-w-[650px]">
              <span className="eyebrow eyebrow-light">The next chapter is shared</span>
              <h2 className="mt-3 font-title text-[32px] font-extrabold leading-tight text-white sm:text-[42px]">
                Help opportunity reach further.
              </h2>
              <p className="mb-0 mt-3 text-[15px] leading-7 text-white/75">
                Bring your time, ideas or support to work that centers women, children and communities.
              </p>
            </div>
            <div className="relative mt-7 flex flex-wrap gap-3 lg:mt-0">
              <Link href="/become-volunteer" className="button button-gold">Volunteer with us <ArrowRight size={17} /></Link>
              <Link href="/contact" className="button border-white/35 text-white hover:bg-white hover:text-[#12372e]">Contact RME</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function CausesPage() {
  return <><PageHero title="Small acts, lasting change." eyebrow="Our community campaigns" imageUrl={image("photo-1488521787991-ed7bbaae773c")} /><section className="section-pad section-soft"><div className="container"><SectionHeading eyebrow="Choose a place to start" title="Campaigns shaped by our community." copy="Every campaign starts with a local idea and a practical plan. Find the one that speaks to you." /><CampaignGrid /><div className="center-action"><Link className="button button-outline" href="/donate-us">Support the work <ArrowRight size={17} /></Link></div></div></section></>;
}

function CauseDetailPage() {
  const campaign = campaigns[0];
  return (
    <><PageHero title={campaign.title} eyebrow={campaign.category} imageUrl={campaign.image} /><section className="section-pad container detail-layout">
      <article className="article-content"><img className="article-cover" src={campaign.image} alt="Children taking part in a community learning program" /><div className="article-meta"><span>{campaign.category}</span><span>Community-led since 2024</span></div><h2>Every child deserves a place to wonder.</h2><p>For many children, a welcoming space to learn can make all the difference. This campaign helps local partners create safe, joyful places where young people can read, ask questions and find encouragement.</p><p>With neighbors leading the way, donations support books and supplies, after-school learning sessions and small improvements to shared spaces. Together, we can make sure every learner feels seen and supported.</p><h3>How your gift helps</h3><ul className="check-list"><li><CheckCircle2 size={18} /> $25 fills a shelf with new and pre-loved books</li><li><CheckCircle2 size={18} /> $50 provides hands-on learning materials</li><li><CheckCircle2 size={18} /> $100 helps fund a month of mentoring sessions</li></ul><blockquote><Quote size={22} /><p>When a young person has someone in their corner, the possibilities start to feel real.</p></blockquote></article>
      <aside className="detail-sidebar"><div className="sidebar-card"><span className="eyebrow">Help this campaign grow</span><h3>Every contribution matters.</h3><ProgressBar raised={campaign.raised} goal={campaign.goal} /><p>Your gift supports learning opportunities shaped by local families and educators.</p><Link href="/donate-us" className="button button-green button-full">Give to this campaign <ArrowRight size={17} /></Link></div><div className="sidebar-card sidebar-contact"><ShieldCheck size={24} /><h3>Thoughtful giving</h3><p>We share regular updates so you can see the progress your support makes possible.</p></div></aside>
    </section></>
  );
}

function DonatePage() {
  const featuredPrograms = programs.slice(0, 3);
  const programIcons = [Sprout, UsersRound, BookOpen];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#062c25] pb-14 pt-12 text-white sm:pb-20 sm:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full border border-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-[320px] w-[320px] rounded-full bg-white/[0.025]" />
        <div className="container relative">
          <div className="max-w-[760px]">
            <span className="eyebrow eyebrow-light">
              <HandHeart size={18} className="text-[#ffc107]" />
              Give with purpose
            </span>
            <h1 className="mt-3 font-title text-[40px] font-extrabold leading-[1.06] tracking-[-0.045em] text-white sm:text-[54px] lg:text-[62px]">
              Help community-led change <span className="text-[#ffc107]">grow.</span>
            </h1>
            <p className="mb-0 mt-4 max-w-[650px] text-[14px] leading-7 text-white/75 sm:text-[16px]">
              Your support helps RME continue work shaped around learning, awareness and
              community development. Choose a gift that feels right for you.
            </p>
          </div>

          <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
            <DonationForm />

            <div className="relative min-h-[350px] overflow-hidden rounded-[24px] border border-white/15 bg-[#e8eee7] shadow-[0_20px_50px_rgba(0,0,0,0.2)] sm:min-h-[450px]">
              <img
                src="/images/donationbanner/donationbanner-vertical.webp"
                alt="Community members taking part in a local support activity"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12372e]/70 via-transparent to-transparent" />
              <div className="absolute left-5 top-5 h-32 w-36 overflow-hidden rounded-[18px] border-[5px] border-white shadow-xl sm:h-40 sm:w-44">
                <img
                  src="/images/donationbanner/donationbanner-top.webp"
                  alt="Children sharing a meal"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute bottom-5 right-5 h-32 w-40 overflow-hidden rounded-[18px] border-[5px] border-white shadow-xl sm:h-40 sm:w-48">
                <img
                  src="/images/donationbanner/donationbanner-bottom.webp"
                  alt="A child smiling"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute bottom-7 left-5 max-w-[210px] rounded-xl bg-[#fdf8ea] px-4 py-3 text-[#12372e] shadow-lg sm:bottom-8 sm:left-7">
                <span className="block text-[9px] font-extrabold uppercase tracking-[0.13em] text-[#00715d]">
                  RME Society
                </span>
                <span className="mt-1 block font-title text-[14px] font-extrabold leading-snug sm:text-[16px]">
                  Every act of care helps communities move forward.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fffdfa] py-14 sm:py-20">
        <div className="container">
          <div className="mx-auto max-w-[680px] text-center">
            <span className="eyebrow">Where your care can grow</span>
            <h2 className="mt-2 font-title text-[30px] font-extrabold leading-tight tracking-[-0.035em] text-[#12372e] sm:text-[40px]">
              Support work rooted in community.
            </h2>
            <p className="mt-3 text-[13px] leading-7 text-[#69766f] sm:text-[14px]">
              Explore a few of RME&apos;s program areas and learn more about the work your
              generosity can help sustain.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {featuredPrograms.map((program, index) => {
              const Icon = programIcons[index];
              return (
                <article
                  key={program.slug}
                  className="group rounded-[20px] border border-[#eee8de] bg-white p-6 shadow-[0_12px_30px_rgba(18,55,46,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#c5d8ce] hover:shadow-[0_18px_38px_rgba(18,55,46,0.1)]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-[#eaf4ed] text-[#00715d] transition-colors group-hover:bg-[#ffc107] group-hover:text-[#12372e]">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 font-title text-[17px] font-extrabold text-[#12372e]">
                    {program.title}
                  </h3>
                  <p className="mb-4 mt-2 text-[12px] leading-6 text-[#6b7771]">
                    {program.description}
                  </p>
                  <Link
                    href={program.href}
                    className="inline-flex items-center gap-2 text-[11px] font-extrabold text-[#00715d]"
                  >
                    Explore this program <ArrowRight size={14} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f5ee] py-10 sm:py-12">
        <div className="container flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="eyebrow">Questions about giving?</span>
            <h2 className="mb-0 mt-2 font-title text-[23px] font-extrabold text-[#12372e] sm:text-[28px]">
              We would be glad to hear from you.
            </h2>
          </div>
          <Link href="/contact" className="button button-green">
            Contact RME <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

function VolunteerPage() {
  return (
    <>
      <CommunityPageHero
        eyebrow="Join the RME community"
        title="Bring your time. Find your people."
        description="Share your interests and skills, and explore ways to take part in community programs."
        variant="volunteer"
      />
      <section className="relative z-10 bg-[#fffdfa] py-12 sm:py-16">
        <div className="container grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <span className="eyebrow">Many ways to make a difference</span>
            <h2 className="mt-2 font-title text-[32px] font-extrabold leading-tight tracking-[-0.035em] text-[#12372e] sm:text-[40px]">
              There is a place for you here.
            </h2>
            <p className="mt-3 text-[14px] leading-7 text-[#69766f]">
              RME volunteers can contribute to community activities in different ways. Tell us what
              interests you, and we can start a conversation about a suitable opportunity.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {[
                { title: "Flexible", copy: "Share your availability and interests." },
                { title: "Welcoming", copy: "Let us know how you would like to contribute." },
                { title: "Community-led", copy: "Take part in work rooted in local needs." },
              ].map((item) => (
                <div key={item.title} className="rounded-[16px] border border-[#eee8de] bg-white p-4">
                  <strong className="font-title text-[14px] font-extrabold text-[#12372e]">{item.title}</strong>
                  <p className="mb-0 mt-1 text-[12px] leading-5 text-[#748079]">{item.copy}</p>
                </div>
              ))}
            </div>
            <div className="mt-7">
              <h3 className="font-title text-[14px] font-extrabold text-[#12372e]">Explore our program areas</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {programs.map((program) => (
                  <Link
                    key={program.slug}
                    href={program.href}
                    className="rounded-full border border-[#dce8df] bg-[#f5f8f3] px-3 py-2 text-[11px] font-bold text-[#23634f] transition hover:border-[#00715d] hover:bg-[#eaf4ed]"
                  >
                    {program.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-[#eee8de] bg-white p-5 shadow-[0_16px_40px_rgba(18,55,46,0.07)] sm:p-8">
            <span className="eyebrow">Take the first step</span>
            <h2 className="mb-2 mt-2 font-title text-[27px] font-extrabold tracking-[-0.03em] text-[#12372e] sm:text-[32px]">
              Tell us what you are interested in
            </h2>
            <p className="mb-6 text-[13px] leading-6 text-[#748079]">
              A few details will help us understand how you would like to get involved.
            </p>
            <MessageForm kind="volunteer" />
          </div>
        </div>
      </section>
    </>
  );
}

function WorkWithUsPage() {
  const opportunities = [
    {
      icon: HandHeart,
      title: "Volunteer your time",
      copy: "Share your time, skills or interests through community activities and programs.",
      href: "/become-volunteer",
      action: "Explore volunteering",
    },
    {
      icon: Handshake,
      title: "Build a partnership",
      copy: "Start a conversation with RME about shared priorities and ways to work together.",
      href: "/contact",
      action: "Talk with our team",
    },
    {
      icon: BookOpen,
      title: "Support a program",
      copy: "Discover RME's program areas and get in touch to discuss how you can support the work.",
      href: "/contact",
      action: "Get in touch",
    },
  ];

  return (
    <>
      <CommunityPageHero
        eyebrow="Work with RME"
        title="Let's build something good, together."
        description="There are many ways to connect with our work. Find the path that feels right for you."
        variant="work"
      />
      <section className="relative z-10 bg-[#fffdfa] py-12 sm:py-16">
        <div className="container">
          <div className="mx-auto max-w-[650px] text-center">
            <span className="eyebrow">Find your way to take part</span>
            <h2 className="mt-2 font-title text-[32px] font-extrabold tracking-[-0.035em] text-[#12372e] sm:text-[42px]">
              Good work grows through connection.
            </h2>
            <p className="mt-3 text-[14px] leading-7 text-[#69766f]">
              Whether you want to contribute your time, explore a partnership or learn about a
              program, we would be glad to hear from you.
            </p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {opportunities.map(({ icon: Icon, title, copy, href, action }) => (
              <article
                key={title}
                className="group flex min-h-[270px] flex-col rounded-[22px] border border-[#eee8de] bg-white p-6 shadow-[0_12px_30px_rgba(18,55,46,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#c5d8ce] hover:shadow-[0_18px_38px_rgba(18,55,46,0.11)] sm:p-7"
              >
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-[15px] bg-[#eaf4ed] text-[#00715d] transition-colors group-hover:bg-[#ffc107] group-hover:text-[#12372e]">
                  <Icon size={22} />
                </span>
                <h3 className="font-title text-[19px] font-extrabold text-[#12372e]">{title}</h3>
                <p className="mb-6 mt-2 text-[13px] leading-6 text-[#6b7771]">{copy}</p>
                <Link
                  href={href}
                  className="mt-auto inline-flex items-center gap-2 text-[12px] font-extrabold text-[#00715d]"
                >
                  {action} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#12372e] py-10 text-white sm:py-12">
        <div className="container flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="eyebrow eyebrow-light">Start a conversation</span>
            <h2 className="mb-0 mt-2 font-title text-[24px] font-extrabold sm:text-[30px]">
              Have an idea or question?
            </h2>
          </div>
          <Link href="/contact" className="button button-green">
            Contact RME <Mail size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

function EventsPage() {
  return <EventsCalendar />;
}

function EventDetailPage() {
  const event = events[0];
  return <><PageHero title={event.title} eyebrow="Community event" imageUrl={event.image} /><section className="section-pad container detail-layout"><article className="article-content"><img className="article-cover" src={event.image} alt="Neighbors sharing a meal at a community gathering" /><div className="event-detail-facts"><span><CalendarDays size={17} /> Saturday, June 14 · 12:00–3:00 pm</span><span><MapPin size={17} /> {event.place}</span><span><Clock3 size={17} /> Doors open at 11:45 am</span></div><h2>Good food tastes even better together.</h2><p>Join neighbors for an afternoon of shared dishes, music and conversation. Bring a favorite recipe if you like; there will be plenty to enjoy either way.</p><p>All ages are welcome. The venue is wheelchair accessible, and vegetarian options will be available.</p><Link className="button button-green" href="/contact">Save your place <ArrowRight size={17} /></Link></article><aside className="detail-sidebar"><div className="sidebar-card"><span className="eyebrow">You are invited</span><h3>Come as you are.</h3><p>Free to attend. Donations are welcome but never expected.</p><Link href="/contact" className="button button-green button-full">Ask a question <ArrowRight size={17} /></Link></div></aside></section></>;
}

function BlogPage({ grid = false }: { grid?: boolean }) {
  return <><PageHero title="Notes from around here." eyebrow="Stories and updates" imageUrl={image("photo-1529156069898-49953e39b3ac")} /><section className="section-pad container"><div className="section-topline"><SectionHeading eyebrow="The latest from our neighbors" title="Good things worth sharing." /><Link className="text-link" href="/blog-grid">{grid ? "List view" : "Explore the grid"} <ArrowRight size={16} /></Link></div><StoryGrid /></section></>;
}

function BlogDetailPage() {
  const story = stories[0];
  return <><PageHero title={story.title} eyebrow={`${story.category} · ${story.date}`} imageUrl={story.image} /><section className="section-pad container detail-layout"><article className="article-content"><img className="article-cover" src={story.image} alt="A community garden cared for by local volunteers" /><div className="article-meta"><span>{story.category}</span><span>{story.date}</span></div><h2>A shared patch of earth can bring a whole block closer.</h2><p>On a quiet corner, a few neighbors turned an unused patch of ground into a place to grow herbs, vegetables and friendships. The garden is now an open invitation: come by, learn something and take home what is ready.</p><p>Each week, volunteers meet to care for the beds. Young gardeners help choose what to plant, and older neighbors pass along the tips they have gathered over a lifetime.</p><blockquote><Quote size={22} /><p>We came for the tomatoes. We stayed because this feels like our place.</p></blockquote><h3>Growing something together</h3><p>{brand.name} helped connect the first group of neighbors with tools, starter plants and a local garden mentor. The people who use the garden now guide what happens next.</p><Link href="/our-causes" className="button button-outline">Explore our campaigns <ArrowRight size={17} /></Link></article><aside className="detail-sidebar"><div className="sidebar-card"><span className="eyebrow">More good work</span><h3>Find a way to join in.</h3><p>Support local projects or lend a hand at an upcoming gathering.</p><Link href="/become-volunteer" className="button button-green button-full">Volunteer with us <ArrowRight size={17} /></Link></div></aside></section></>;
}

function FAQPage() {
  return <><PageHero title="Good questions, clear answers." eyebrow="Here to help" imageUrl={image("photo-1529156069898-49953e39b3ac")} /><section className="section-pad container faq-layout"><div><SectionHeading eyebrow="Frequently asked" title="A few things people often wonder." /><p>Have another question? Reach us and a real person from our team will be glad to help.</p><Link className="text-link" href="/contact">Get in touch <ArrowRight size={16} /></Link></div><FAQList items={faqs} /></section><DonationBanner /></>;
}

function ContactPage() {
  return <ContactPageSection />;
}

function TeamPage() {
  return <><PageHero title="People make the work." eyebrow="Meet our team" imageUrl={image("photo-1511632765486-a01980e01a18")} /><section className="section-pad container"><SectionHeading eyebrow="Neighbors, organizers, helpers" title="A small team with a big-hearted community." copy="Our staff and volunteers bring different skills, stories and perspectives to the work." /><TeamGrid /></section></>;
}

function TeamDetailPage() {
  return <><PageHero title={team[0].name} eyebrow={team[0].role} imageUrl={team[0].image} /><section className="section-pad container split-section"><div className="split-photo"><img src={team[0].image} alt={team[0].name} /></div><div><SectionHeading eyebrow="Community partnerships" title="Listening is where the good work begins." /><p>Amara works with residents, local groups and small businesses to turn neighborhood ideas into supported projects. Her favorite part of the role is seeing a new connection become a lasting partnership.</p><Link href="/contact" className="button button-green">Connect with our team <ArrowRight size={17} /></Link></div></section></>;
}

function ShopPage() {
  const products = [
    { name: `${brand.name} Field Notes`, price: "$12", image: image("photo-1455390582262-044cdead277a", 900) },
    { name: "Grow Together Tote", price: "$18", image: image("photo-1590874103328-eac38a683ce7", 900) },
    { name: "Neighborly Recipe Cards", price: "$9", image: image("photo-1490645935967-10de6ba17061", 900) },
  ];
  return <><PageHero title="A little something with a lot of heart." eyebrow="Community shop" imageUrl={image("photo-1523275335684-37898b6baf30")} /><section className="section-pad container"><SectionHeading eyebrow="Made to share" title="Small keepsakes, big community spirit." copy="Every purchase supports local programs. This sample shop is a front-end demonstration." /><div className="product-grid">{products.map((product) => <article className="product-card" key={product.name}><img src={product.image} alt={product.name} loading="lazy" /><h3>{product.name}</h3><span>{product.price}</span><Link className="button button-outline" href="/product-details">See details <ArrowRight size={16} /></Link></article>)}</div></section></>;
}

function ProductPage() {
  return <><PageHero title={`${brand.name} Field Notes`} eyebrow="Community shop" imageUrl={image("photo-1455390582262-044cdead277a")} /><section className="section-pad container product-detail"><img src={image("photo-1455390582262-044cdead277a")} alt="A notebook ready for new ideas" /><div><span className="eyebrow">Made for ideas worth keeping</span><h2>A notebook for your next good idea.</h2><p>A compact, recycled-paper notebook for sketches, lists and the little plans that make a neighborhood feel more connected.</p><strong className="product-price">$12</strong><p className="form-note">Product orders are not processed in this demo.</p><AddToCartButton /></div></section></>;
}

function CartPage({ checkout = false }: { checkout?: boolean }) {
  return <><PageHero title={checkout ? "Review your details." : "Your basket"} eyebrow="Community shop" /><section className="section-pad container cart-page"><BasketPanel checkout={checkout} /></section></>;
}

function GalleryPage() {
  const galleryImages = [
    {
      src: "/images/help/help11.png",
      title: "Community, together",
      category: "People",
      alt: "Children and community members gathered together in South East Delhi",
    },
    {
      src: "/images/profile/jal-jeevan-team.jpg",
      title: "Jal Jeevan Mission field team",
      category: "Water",
      alt: "RME team meeting beside a Jal Jeevan Mission banner",
    },
    {
      src: "/images/profile/computer-class.jpg",
      title: "Computer training in Badarpur",
      category: "Skills",
      alt: "A computer class in progress at the BIW Colony centre",
    },
    {
      src: "/images/programs/library.png",
      title: "Library",
      category: "Learning",
      alt: "Community library program",
    },
    {
      src: "/images/programs/nukkad-natak.png",
      title: "Nukkad Natak",
      category: "Culture",
      alt: "Nukkad Natak street theatre program",
    },
    {
      src: "/images/help/help22.png",
      title: "Learning in action",
      category: "Children",
      alt: "Children taking part in a classroom activity",
    },
    {
      src: "/images/profile/nai-roshni-camp.jpg",
      title: "Nai Roshni leadership camp",
      category: "Women",
      alt: "Participants at a Nai Roshni leadership development training camp",
    },
  ];
  const programGalleries = [
    {
      title: "Jal Jeevan Mission Awareness",
      focus: "Program focus · Water awareness",
      images: [
        {
          src: "/images/profile/jal-jeevan-team.jpg",
          alt: "RME team meeting beside a Jal Jeevan Mission banner",
          caption: "Jal Jeevan Mission team",
        },
        {
          src: "/images/profile/jal-jeevan-village.jpg",
          alt: "Group photograph from Jal Jeevan Mission field activities",
          caption: "Village field activities",
        },
      ],
    },
    {
      title: "Learning & Digital Skills",
      focus: "Program focus · Library · Computer Training · Nai Roshani",
      images: [
        {
          src: "/images/profile/computer-class.jpg",
          alt: "A computer class in progress at the BIW Colony centre",
          caption: "Computer training",
        },
        {
          src: "/images/profile/computer-learning.jpg",
          alt: "Learners writing and working at computers",
          caption: "Digital skills practice",
        },
        {
          src: "/images/profile/tailoring-class.jpg",
          alt: "Women sewing at machines in BIW Colony, Badarpur",
          caption: "Vocational training",
        },
        {
          src: "/images/profile/tailoring-practice.jpg",
          alt: "Trainees practising cutting on newspaper",
          caption: "Cutting and tailoring",
        },
      ],
    },
    {
      title: "Culture & Community Action",
      focus: "Program focus · Nukkad Natak · Aadabi Kidmat · SDMC(CSD)",
      images: [
        {
          src: "/images/programs/nukkad-natak.png",
          alt: "Nukkad Natak program",
          caption: "Nukkad Natak",
        },
        {
          src: "/images/programs/aadabi-kidmat.png",
          alt: "Aadabi Kidmat program",
          caption: "Aadabi Kidmat",
        },
        {
          src: "/images/programs/sdmc-csd.png",
          alt: "SDMC(CSD) program",
          caption: "SDMC(CSD)",
        },
      ],
    },
    {
      title: "Women, Leadership & Enterprise",
      focus: "Program focus · Nai Roshni · Self-help group skills",
      images: [
        {
          src: "/images/profile/nai-roshni-camp.jpg",
          alt: "Participants at a Nai Roshni leadership development training camp",
          caption: "Nai Roshni leadership camp",
        },
        {
          src: "/images/profile/self-help-purse.jpg",
          alt: "Handmade purse shown by a self-help group member",
          caption: "Self-help group enterprise",
        },
        {
          src: "/images/profile/self-help-bags.jpg",
          alt: "Handmade bags made by self-help group women",
          caption: "Skills and enterprise",
        },
      ],
    },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#f7f4e9] py-14 sm:py-20 lg:min-h-[calc(100vh-90px)] lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-32 -z-10 h-[520px] w-[520px] rounded-full border border-[#d6bd69]/35" />
      <div className="container grid items-center gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
        <Reveal className="relative z-10">
          <span className="eyebrow">RME Society <span className="h-px w-8 bg-[#d6aa25]" /> Gallery</span>
          <h1 className="mt-5 max-w-[560px] text-[42px] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#12372e] sm:text-[56px] lg:text-[62px]">
            A community,
            <span className="mt-2 block text-[#d9a600]">seen in moments.</span>
          </h1>
          <p className="mt-6 max-w-[490px] text-[16px] leading-8 text-[#5b6963]">
            A visual glimpse of the people, learning and programs that shape RME’s work.
          </p>
          <Link href="/#programs" className="button button-green mt-7">
            Explore our programs <ArrowRight size={17} />
          </Link>
          <div className="mt-10 flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.14em] text-[#718078]">
            <span className="h-px w-9 bg-[#d6aa25]" />
            People · Learning · Community
          </div>
        </Reveal>

        <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[175px] sm:gap-4 lg:auto-rows-[180px] lg:grid-cols-4">
          {galleryImages.map((imageItem, index) => {
            const layout = index === 0
              ? "col-span-2 row-span-2"
              : index === 1
                ? "lg:row-span-2"
                : index === galleryImages.length - 1
                  ? "lg:col-span-2"
                  : "";

            return (
              <Reveal
                key={imageItem.src}
                className={`group relative min-h-0 overflow-hidden rounded-[22px] bg-[#e8e4d7] shadow-[0_8px_24px_rgba(18,55,46,0.08)] ${layout}`}
              >
                <figure className="absolute inset-0">
                  <Image
                    src={imageItem.src}
                    alt={imageItem.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102d25]/80 via-[#102d25]/5 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex translate-y-2 flex-col p-4 text-white opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-5">
                    <span className="mb-1 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#ffd34f] sm:text-[10px]">
                      {imageItem.category}
                    </span>
                    <span className="text-[15px] font-extrabold leading-tight sm:text-[18px]">
                      {imageItem.title}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container">
          <Reveal className="mb-10 max-w-[700px]">
            <SectionHeading
              eyebrow="Program activity gallery"
              title="Explore the work, one initiative at a time."
              copy="Browse moments from RME’s program areas, arranged in flexible photo collages."
            />
          </Reveal>

          <div className="overflow-hidden rounded-[28px] border border-[#e7e5dc] bg-[#fbf9f2]">
            {programGalleries.map((gallery) => (
              <section key={gallery.title} className="program-gallery-event border-b border-[#e7e5dc] px-5 py-8 last:border-b-0 sm:px-8 sm:py-10">
                <Reveal className="mb-5">
                  <h3 className="border-l-[5px] border-[#12372e] pl-3 text-[23px] font-extrabold leading-tight text-[#12372e] sm:text-[27px]">
                    {gallery.title}
                  </h3>
                  <p className="mb-0 mt-2 pl-[17px] text-[13px] font-semibold text-[#7b8a83]">
                    {gallery.focus}
                  </p>
                </Reveal>
                <div className="program-event-gallery" data-count={gallery.images.length}>
                  {gallery.images.map((galleryImage) => (
                    <Reveal
                      key={galleryImage.src}
                      className="group relative min-h-0 overflow-hidden rounded-[16px] bg-[#e5e8df]"
                    >
                      <figure className="absolute inset-0">
                        <Image
                          src={galleryImage.src}
                          alt={galleryImage.alt}
                          fill
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#102d25]/75 via-transparent to-transparent" />
                        <figcaption className="absolute inset-x-0 bottom-0 p-4 text-[14px] font-extrabold text-white sm:text-[16px]">
                          {galleryImage.caption}
                        </figcaption>
                      </figure>
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ProgramImagePlaceholder({
  programTitle,
  label,
  className = "",
}: {
  programTitle: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label} photo placeholder for ${programTitle}`}
      className={`group relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-[24px] border border-dashed border-[#b8c9bd] bg-[#edf1e9] p-6 text-center ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(#9fb8a9_0.7px,transparent_0.7px)] [background-size:14px_14px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-44 w-44 rounded-full border border-[#d6aa25]/30 transition-transform duration-700 group-hover:scale-125"
      />
      <div className="relative flex flex-col items-center">
        <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#12372e] shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
          <ImagePlus size={25} strokeWidth={1.7} />
        </span>
        <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#497064]">
          Image placeholder
        </span>
        <span className="mt-1 text-[14px] font-bold text-[#12372e]">{label}</span>
      </div>
    </div>
  );
}

function ProgramDetailPage({ program }: { program: (typeof programs)[number] }) {
  const featuredImage = program.profileDetails.find((detail) => detail.image)?.image;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#f7f4e9] py-14 sm:py-20 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-32 -z-10 h-[520px] w-[520px] rounded-full border border-[#d6bd69]/35" />
        <div className="container grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="relative z-10">
            <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#718078]">
              <Link href="/" className="transition-colors hover:text-[#12372e]">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#programs" className="transition-colors hover:text-[#12372e]">Programs</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-[#12372e]">{program.title}</span>
            </nav>
            <span className="eyebrow">{program.category} <span className="h-px w-8 bg-[#d6aa25]" /> RME Program</span>
            <h1 className="mt-5 max-w-[650px] text-[42px] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#12372e] sm:text-[56px] lg:text-[62px]">
              {program.title}
            </h1>
            <p className="mt-6 max-w-[560px] text-[17px] leading-8 text-[#5b6963]">
              {program.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="button button-green">Ask about this program <ArrowRight size={17} /></Link>
              <Link href="/#programs" className="button button-outline">All programs</Link>
            </div>
          </Reveal>

          <Reveal className="relative mx-auto w-full max-w-[650px]">
            {featuredImage ? (
              <div className="relative min-h-[350px] overflow-hidden rounded-[24px] sm:min-h-[470px]">
                <Image
                  src={featuredImage.src}
                  alt={featuredImage.alt}
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.035]"
                />
              </div>
            ) : (
              <ProgramImagePlaceholder
                programTitle={program.title}
                label="Add a featured program photo"
                className="min-h-[350px] sm:min-h-[470px]"
              />
            )}
            <div className="absolute -bottom-4 left-5 rounded-2xl bg-[#12372e] px-5 py-4 text-white shadow-[0_12px_35px_rgba(18,55,46,0.18)] sm:left-8">
              <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#ffc107]">Program focus</span>
              <span className="mt-1 block max-w-[260px] text-[14px] font-semibold">{program.focusPoints.slice(0, 2).join(" · ")}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">Program overview</span>
            <h2 className="mt-3 font-title text-[36px] font-extrabold leading-tight text-[#12372e] sm:text-[46px]">
              A closer look at {program.title}.
            </h2>
            <p className="mt-5 text-[16px] leading-8 text-[#5b6963]">
              {program.description}
            </p>
          </Reveal>
          <Reveal>
            <div className="rounded-[24px] bg-[#12372e] p-7 text-white sm:p-9">
              <span className="eyebrow eyebrow-light">Areas of focus</span>
              <ul className="mt-6 space-y-4">
                {program.focusPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[15px] font-semibold leading-6 text-white/85">
                    <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#ffc107]" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {program.profileDetails.length > 0 && (
        <section className="section-pad bg-white">
          <div className="container">
            <Reveal className="mb-10 max-w-[740px]">
              <SectionHeading
                eyebrow="From RME’s 2026 organisational profile"
                title={`Programme records: ${program.title}`}
                copy="Selected activities and reported observations from RME’s project records."
              />
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {program.profileDetails.map((detail) => (
                <Reveal key={`${detail.period}-${detail.title}`} className="h-full">
                  <article className="h-full overflow-hidden rounded-[22px] border border-[#e7e5dc] bg-[#fbf9f2]">
                    {detail.image && (
                      <div className="relative h-[220px] overflow-hidden bg-[#e8e4d7]">
                        <Image
                          src={detail.image.src}
                          alt={detail.image.alt}
                          fill
                          sizes="(min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                        />
                      </div>
                    )}
                    <div className="p-6 sm:p-7">
                      <span className="eyebrow">{detail.period}</span>
                      <h3 className="mb-3 mt-3 text-[20px] font-extrabold leading-tight text-[#12372e]">{detail.title}</h3>
                      <p className="mb-0 text-[14px] leading-7 text-[#5b6963]">{detail.copy}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-pad section-soft">
        <div className="container">
          <Reveal className="mb-10">
            <SectionHeading
              eyebrow="Photo gallery"
              title={`Moments from ${program.title}`}
              copy="Add more programme photos here to build on the selected moments shown above."
            />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["Featured activity", "People and participation", "Program in action"].map((label, index) => (
              <Reveal key={label} className={index === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
                <ProgramImagePlaceholder
                  programTitle={program.title}
                  label={label}
                  className={index === 0 ? "min-h-[280px] sm:min-h-[360px] lg:min-h-[300px]" : "min-h-[280px]"}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container pb-16 md:pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[#12372e] px-7 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-14 lg:py-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border border-white/10" />
            <div className="relative max-w-[620px]">
              <span className="eyebrow eyebrow-light">Get involved</span>
              <h2 className="mt-3 font-title text-[32px] font-extrabold leading-tight text-white sm:text-[40px]">
                Interested in {program.title}?
              </h2>
              <p className="mb-0 mt-3 text-[15px] leading-7 text-white/75">
                Contact RME to learn more about this program or ways to support the work.
              </p>
            </div>
            <div className="relative mt-7 flex flex-wrap gap-3 lg:mt-0">
              <Link href="/contact" className="button button-gold">Contact RME <ArrowRight size={17} /></Link>
              <Link href="/become-volunteer" className="button border-white/35 text-white hover:bg-white hover:text-[#12372e]">Volunteer</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function PolicyPage({ privacy = false }: { privacy?: boolean }) {
  return <><PageHero title={privacy ? "Privacy, plainly explained." : "A few shared guidelines."} eyebrow={`${brand.name} information`} /><section className="section-pad container policy-copy"><h2>{privacy ? "Your information matters." : "Using this community website."}</h2><p>This sample page gives the project a clear place for its policy information. Replace this section with reviewed, organization-specific text before publishing.</p><h3>{privacy ? "Information you choose to share" : "Community standards"}</h3><p>Information entered into demo forms on this site is not sent to a server. A live organization should explain what it collects, why it is collected and how visitors can contact the team with questions.</p><h3>Contact</h3><p>Questions about this sample content? Email {brand.email}.</p></section></>;
}

function NotFoundPage() {
  return <><PageHero title="That page took a different path." eyebrow="Page not found" /><section className="section-pad container not-found"><p>Try one of the community links below to find your way.</p><Link href="/" className="button button-green">Back to home <ArrowRight size={17} /></Link></section></>;
}

export function SitePage({ slug }: { slug: string }) {
  const program = programs.find((item) => item.href === `/${slug}`);
  if (program) return <ProgramDetailPage program={program} />;

  switch (slug) {
    case "": case "home": case "home-2": case "home-3": case "home-4": case "home-5": case "home-6": case "home-7": case "home-8": case "home-9": return <HomePage />;
    case "about": return <AboutPage />;
    case "our-causes": return <CausesPage />;
    case "cause-details": return <CauseDetailPage />;
    case "donate-us": return <DonatePage />;
    case "become-volunteer": return <VolunteerPage />;
    case "work-with-us": return <WorkWithUsPage />;
    case "events": return <EventsPage />;
    case "events-details": return <EventDetailPage />;
    case "gallery": return <GalleryPage />;
    case "blog": return <BlogPage />;
    case "blog-grid": return <BlogPage grid />;
    case "blog-details": return <BlogDetailPage />;
    case "faq": return <FAQPage />;
    case "contact": return <ContactPage />;
    case "our-team": return <TeamPage />;
    case "team-details": return <TeamDetailPage />;
    case "shop": return <ShopPage />;
    case "product-details": return <ProductPage />;
    case "cart": return <CartPage />;
    case "checkout": return <CartPage checkout />;
    case "terms-conditions": return <PolicyPage />;
    case "privacy-policy": return <PolicyPage privacy />;
    default: return <NotFoundPage />;
  }
}
