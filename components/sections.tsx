import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { brand, campaigns, events, stories, team } from "@/content/site-data";
import { ProgressBar } from "@/components/interactive";
import { Reveal } from "@/components/reveal";
import { LocalizedText } from "@/components/locale-provider";

const galleryImages = [
  { src: "/images/sponsors/sponsors1.jpg", alt: "Community event" },
  { src: "/images/sponsors/sponsors2.jpg", alt: "Team activity" },
  { src: "/images/sponsors/sponsors3.jpg", alt: "Education program" },
  { src: "/images/sponsors/sponsors4.jpg", alt: "Community support" },
  { src: "/images/sponsors/sponsors5.jpg", alt: "Volunteer activity" },
  { src: "/images/sponsors/sponsors6.jpg", alt: "Community gathering" },
];

export function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string | ReactNode; copy?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <span className="eyebrow"><LocalizedText text={eyebrow} /></span>
      <h2 className="font-heading">{typeof title === "string" ? <LocalizedText text={title} /> : title}</h2>
      {copy && <p><LocalizedText text={copy} /></p>}
    </div>
  );
}

export function PageHero({ title, eyebrow = `${brand.name} community`, imageUrl }: { title: string | ReactNode; eyebrow?: string | ReactNode; imageUrl?: string }) {
  const localizedTitle = typeof title === "string" ? <LocalizedText text={title} /> : title;
  const localizedEyebrow = typeof eyebrow === "string" ? <LocalizedText text={eyebrow} /> : eyebrow;

  return (
    <section className="page-hero" style={imageUrl ? { backgroundImage: `linear-gradient(90deg, rgba(11, 48, 39, .87), rgba(11, 48, 39, .53)), url("${imageUrl}")` } : undefined}>
      <div className="container page-hero-content">
        <span className="eyebrow eyebrow-light">{localizedEyebrow}</span>
        <h1>{localizedTitle}</h1>
        <div className="breadcrumbs"><Link href="/"><LocalizedText text="Home" /></Link><span>/</span><span>{localizedTitle}</span></div>
      </div>
    </section>
  );
}

export function CauseCard({ item, index = 0 }: { item: (typeof campaigns)[number]; index?: number }) {
  return (
    <Reveal className={`cause-card cause-card-${index % 3}`}>
      <Link href={item.href} className="card-image-link">
        <img className="card-image" src={item.image} alt="" loading="lazy" />
        <span className="sr-only"><LocalizedText text="Read about" /> <LocalizedText text={item.title} /></span>
        <span className="category-tag"><LocalizedText text={item.category} /></span>
      </Link>
      <div className="cause-card-content">
        <h3><Link href={item.href}><LocalizedText text={item.title} /></Link></h3>
        <p><LocalizedText text={item.description} /></p>
        <ProgressBar raised={item.raised} goal={item.goal} />
        <Link className="card-link" href={item.href}><LocalizedText text="Campaign details" /> <ArrowUpRight size={17} /></Link>
      </div>
    </Reveal>
  );
}

export function CampaignGrid({ limit }: { limit?: number }) {
  return <div className="campaign-grid">{campaigns.slice(0, limit).map((item, index) => <CauseCard key={item.title} item={item} index={index} />)}</div>;
}

export function EventList({ limit }: { limit?: number }) {
  return (
    <div className="event-list">
      {events.slice(0, limit).map((event) => (
        <Reveal key={event.title} className="event-row">
          <Link className="event-photo" href={event.href}><img src={event.image} alt="" loading="lazy" /></Link>
          <div className="event-date"><span><LocalizedText text={event.date.month} /></span><strong>{event.date.day}</strong></div>
          <div className="event-info"><h3><Link href={event.href}><LocalizedText text={event.title} /></Link></h3><p><MapPin size={15} /><LocalizedText text={event.place} /></p></div>
          <Link className="round-arrow" href={event.href}><span className="sr-only"><LocalizedText text="View" /> <LocalizedText text={event.title} /></span><ArrowUpRight size={19} /></Link>
        </Reveal>
      ))}
    </div>
  );
}

export function StoryGrid({ limit, compact = false }: { limit?: number; compact?: boolean }) {
  return (
    <div className={`story-grid ${compact ? "story-grid-compact" : ""}`}>
      {stories.slice(0, limit).map((story) => (
        <Reveal className="story-card" key={story.title}>
          <Link href={story.href} className="story-image"><img src={story.image} alt="" loading="lazy" /></Link>
          <div className="story-meta"><span><LocalizedText text={story.category} /></span><span><CalendarDays size={14} /><LocalizedText text={story.date} /></span></div>
          <h3><Link href={story.href}><LocalizedText text={story.title} /></Link></h3>
          <Link href={story.href} className="card-link"><LocalizedText text="Read the story" /> <ArrowRight size={16} /></Link>
        </Reveal>
      ))}
    </div>
  );
}

export function TeamGrid() {
  return <div className="team-grid">{team.map((person) => <Reveal className="team-card" key={person.name}><img src={person.image} alt="" loading="lazy" /><div><h3><LocalizedText text={person.name} /></h3><p><LocalizedText text={person.role} /></p><Link href="/team-details"><span className="sr-only"><LocalizedText text="More about" /> <LocalizedText text={person.name} /></span><ArrowUpRight size={17} /></Link></div></Reveal>)}</div>;
}



export function DonationBanner() {
  return (
    <section className="donation-banner">
      <div className="container donation-banner-inner">
        <div><span className="eyebrow eyebrow-light"><LocalizedText text="Give what you can" /></span><h2><LocalizedText text="Make kindness part of someone’s everyday." /></h2><p><LocalizedText text="Your gift helps local programs keep showing up." /></p></div>
        <Link className="button button-gold" href="/donate-us"><LocalizedText text="Make a difference" /> <ArrowRight size={17} /></Link>
      </div>
    </section>
  );
}
