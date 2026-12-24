"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MapPin, Menu, Phone, X, Send } from "lucide-react";
import { brand, navGroups } from "@/content/site-data";

function Brand() {
  return (
    <Link href="/" className="brand" aria-label={`${brand.name} home`}>
      <Image
        className="brand-logo"
        src="/images/brand/rme-primary-logo.png"
        alt=""
        width={58}
        height={58}
        priority
      />
      <span>{brand.name}</span>
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  const renderNavGroup = (group: (typeof navGroups)[number]) => (
    <div className={`nav-group ${expandedGroup === group.label ? "is-expanded" : ""}`} key={group.label}>
      <button className="nav-trigger" aria-expanded={expandedGroup === group.label} onClick={() => setExpandedGroup(expandedGroup === group.label ? null : group.label)}>
        {group.label}<ChevronDown size={14} />
      </button>
      <div className="nav-menu">
        {group.links.map((item) => (
          <Link key={`${item.label}-${item.href}`} href={item.href} onClick={() => { setMenuOpen(false); setExpandedGroup(null); }}>{item.label}</Link>
        ))}
      </div>
    </div>
  );

  return (
    <header className="site-header">
      {/* <div className="topline">
        <div className="container topline-inner">
          <span><MapPin size={14} /> {brand.tagline}</span>
          <div className="topline-links">
            <a href={`mailto:${brand.email}`}><Mail size={14} /> {brand.email}</a>
            <a href={`tel:${brand.phone}`}><Phone size={14} /> {brand.phoneDisplay}</a>
          </div>
        </div>
      </div> */}
      <div className="container nav-wrap">
        <Brand />
        <button className="icon-button mobile-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <Link className="nav-home" href="/" onClick={() => { setMenuOpen(false); setExpandedGroup(null); }}>Home</Link>
          <Link href="/about" onClick={() => { setMenuOpen(false); setExpandedGroup(null); }}>About Us</Link>
          {navGroups.filter((group) => group.label === "Programs").map(renderNavGroup)}
          <Link href="/gallery" onClick={() => { setMenuOpen(false); setExpandedGroup(null); }}>Gallery</Link>
          <Link href="/events" onClick={() => { setMenuOpen(false); setExpandedGroup(null); }}>Events</Link>
          {navGroups.filter((group) => group.label === "Contact Us").map(renderNavGroup)}
        </nav>
        <div className="nav-actions">
          <Link href="/donate-us" className="button button-small button-gold">Donate Now <ArrowRight size={16} /></Link>
        </div>
      </div>
    </header>
  );
}



type FooterLink = [label: string, href: string];
type SocialLink = [name: string, letter: string, href: string];

const quickLinks: FooterLink[] = [
  ["About Us", "/about"],
  ["Our News", "/news"],
  ["Our Campaign", "/campaigns"],
  ["FAQ", "/faq"],
  ["Get A Quote", "/quote"],
];

const services: FooterLink[] = [
  ["Our Causes", "/causes"],
  ["Education Support", "/education"],
  ["Our Campaign", "/campaigns"],
  ["Food Support", "/food"],
  ["Health Support", "/health"],
];

const socials: SocialLink[] = [
  ["Facebook", "f", "#"],
  ["Vimeo", "v", "#"],
  ["Twitter", "t", "#"],
  ["LinkedIn", "in", "#"],
];

function Heading({ children }: { children: ReactNode }) {
  return (
    <>
      <h3 className="text-[21px] font-extrabold text-white">{children}</h3>
      <div aria-hidden="true" className="mb-7 mt-4 flex gap-1.5">
        <span className="h-px w-11 bg-white/70" />
        <span className="h-px w-2 bg-white/70" />
        <span className="h-px w-2 bg-white/70" />
      </div>
    </>
  );
}

function LinkColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <Heading>{title}</Heading>
      <ul className="space-y-4">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="flex items-center gap-2 text-[14px] transition hover:text-[#ffc107]">
              <ArrowUpRight size={15} />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}


export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const subscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("Newsletter signup is not connected yet.");
  };

  return (
    <footer className="bg-gradient-to-r from-[#0b201c] to-[#122f2a] text-white/55">
      <div className="mx-auto max-w-[1140px] px-5">

        {/* NEWSLETTER */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-[30px] font-extrabold text-white md:text-[36px]">
              Subscribe To Our Newsletter
            </h2>
            <p className="mt-2 text-[15px]">
              Stay Connected With RME Society And Our Initiatives
            </p>
          </div>

          <div className="w-full md:max-w-[465px]">
            <form onSubmit={subscribe} className="flex gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email"
                aria-label="Email address"
                className="h-12 min-w-0 flex-1 rounded-full bg-white px-5 text-[14px] text-[#122f2a] outline-none focus:ring-2 focus:ring-[#ffc107]"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-12 w-20 shrink-0 items-center justify-center rounded-full bg-[#ffc107] text-[#122f2a] transition hover:bg-[#e5ac00]"
              >
                <Send size={17} fill="currentColor" />
              </button>
            </form>

            {message && (
              <p role="status" className="mt-2 text-[13px]">
                {message}
              </p>
            )}
          </div>
        </div>

        {/* FOOTER COLUMNS */}
        <div className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.55fr_1fr_1.15fr_1.1fr]">

          {/* ABOUT SOCIETY */}
          <div>
            <p className="text-[26px] font-extrabold text-white">
              RME Society
            </p>

            <p className="mt-6 max-w-[310px] text-[14px] leading-[26px]">
              {brand.fullName} (RME) was registered in New Delhi in 1998.
              Its programmes support education, village water, health,
              skills and community rights.
            </p>

            <div className="mt-8 flex gap-3">
              {socials.map(([name, letter, href]) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[14px] font-extrabold text-white transition hover:border-[#ffc107] hover:text-[#ffc107]"
                >
                  {letter}
                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <LinkColumn title="Quick Links" links={quickLinks} />

          {/* SERVICES */}
          <LinkColumn title="Our Services" links={services} />

          {/* CONTACT DETAILS */}
          <div>
            <Heading>Get In Touch</Heading>

            <ul className="space-y-5 text-[14px]">

              <li className="flex gap-3">
                <MapPin
                  size={18}
                  className="shrink-0 text-[#ffc107]"
                />
                <span>{brand.address}</span>
              </li>

              <li className="flex gap-3">
                <Phone
                  size={18}
                  className="shrink-0 text-[#ffc107]"
                />
                <a href={`tel:${brand.phone}`}>
                  {brand.phoneDisplay}
                </a>
              </li>

              <li className="flex gap-3">
                <Phone
                  size={18}
                  className="shrink-0 text-[#ffc107]"
                />
                <a href="tel:+919899804012">
                  +91 98998 04012
                </a>
              </li>

              <li className="flex gap-3">
                <Mail
                  size={18}
                  className="shrink-0 text-[#ffc107]"
                />
                <a href={`mailto:${brand.email}`}>
                  {brand.email}
                </a>
              </li>

            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-4 px-5 py-6 text-[13.5px] font-bold text-white md:flex-row">

          <p>
            Copyright © {new Date().getFullYear()}{" "}
            <span className="text-[#ffc107]">RME Society</span>.
            All Rights Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/terms">Terms &amp; Conditions</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/cookies">Cookie Settings</Link>
          </div>

        </div>
      </div>
    </footer>
  );
}
