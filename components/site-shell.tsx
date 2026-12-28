"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MapPin, Menu, Phone, X, Send } from "lucide-react";
import { brand, navGroups, programs } from "@/content/site-data";
import { useLocale } from "@/components/locale-provider";

function Brand() {
  const { t } = useLocale();

  return (
    <Link
      href="/"
      aria-label={`${brand.name} ${t("Home")}`}
      className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12372e]"
    >
      <Image
        src="/images/brand/rme-primary-logo.png"
        alt="RME Society logo"
        width={96}
        height={96}
        priority
        className="h-18 w-18 shrink-0 object-contain"
      />
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const { locale, setLocale, t } = useLocale();
  const pathname = usePathname();

  const renderNavGroup = (group: (typeof navGroups)[number]) => {
    const groupIsCurrent = group.links.some((item) => item.href === pathname);

    return (
      <div className={`nav-group ${expandedGroup === group.label ? "is-expanded" : ""}`} key={group.label}>
        <button
          className="nav-trigger"
          aria-expanded={expandedGroup === group.label}
          aria-current={groupIsCurrent ? "page" : undefined}
          onClick={() => setExpandedGroup(expandedGroup === group.label ? null : group.label)}
        >
          {t(group.label)}<ChevronDown size={14} />
        </button>
        <div className="nav-menu">
          {group.links.map((item) => (
            <Link
              key={`${item.label}-${item.href}`}
              href={item.href}
              aria-current={item.href === pathname ? "page" : undefined}
              onClick={() => { setMenuOpen(false); setExpandedGroup(null); }}
            >
              {t(item.label)}
            </Link>
          ))}
        </div>
      </div>
    );
  };

  return (
    <header className="site-header">
      <div className="container nav-wrap overflow-visible">
        <Brand />
        <button className="icon-button mobile-toggle" aria-label={t(menuOpen ? "Close menu" : "Open menu")} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label={t("Main navigation")}>
          <Link className="nav-home" href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={() => { setMenuOpen(false); setExpandedGroup(null); }}>{t("Home")}</Link>
          {navGroups.filter((group) => group.label === "About Us").map(renderNavGroup)}
          {navGroups.filter((group) => group.label === "Programs").map(renderNavGroup)}
          <Link href="/gallery" aria-current={pathname === "/gallery" ? "page" : undefined} onClick={() => { setMenuOpen(false); setExpandedGroup(null); }}>{t("Gallery")}</Link>
          <Link href="/events" aria-current={pathname === "/events" ? "page" : undefined} onClick={() => { setMenuOpen(false); setExpandedGroup(null); }}>{t("Events")}</Link>
          {navGroups.filter((group) => group.label === "Contact Us").map(renderNavGroup)}
        </nav>
        <div className="nav-actions flex items-center gap-3">
          <div
            className="relative"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget) && expandedGroup === "language") {
                setExpandedGroup(null);
              }
            }}
            onKeyDown={(e) => e.key === "Escape" && setExpandedGroup(null)}
          >
            <button
              type="button"
              aria-expanded={expandedGroup === "language"}
              onClick={() => setExpandedGroup(expandedGroup === "language" ? null : "language")}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#12372e] px-3 py-2 text-[14px] font-bold text-[#12372e] transition-colors hover:border-[#00715d] hover:text-[#00715d]"
            >
              {locale === "en" ? "English" : "हिन्दी"}
              <ChevronDown
                size={14}
                className={`transition-transform ${expandedGroup === "language" ? "rotate-180" : ""}`}
              />
            </button>

            {expandedGroup === "language" && (
              <div className="absolute right-0 top-full z-50 mt-3 min-w-[180px] rounded-xl border border-[#12372e]/10 bg-white py-2 shadow-[0_18px_40px_rgba(18,55,46,0.14)]">
                {(["en", "hi"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-current={locale === code}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setLocale(code);
                      setMenuOpen(false);
                      setExpandedGroup(null);
                    }}
                    className={`block w-full px-5 py-2.5 text-left text-[14px] font-semibold hover:bg-[#f3f8f5] hover:text-[#00715d] ${locale === code ? "text-[#00715d]" : "text-[#12372e]"
                      }`}
                  >
                    {code === "en" ? "English" : "हिन्दी"}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link href="/donate-us" className="header-donate-link button button-small button-gold whitespace-nowrap">
            {t("Donate Now")} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}



type FooterLink = [label: string, href: string];
type SocialLink = [name: string, letter: string, href: string];

const quickLinks: FooterLink[] = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Gallery", "/gallery"],
  ["Events", "/events"],
  ["Volunteer with us", "/become-volunteer"],
  ["Work with us", "/work-with-us"],
  ["Contact", "/contact"],
];

const programLinks: FooterLink[] = programs.map(
  ({ title, href }): FooterLink => [title, href]
);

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
  const { t } = useLocale();

  return (
    <div>
      <Heading>{t(title)}</Heading>
      <ul className="space-y-4">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="flex items-center gap-2 text-[14px] transition hover:text-[#ffc107]">
              <ArrowUpRight size={15} />
              {t(label)}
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
  const { t } = useLocale();

  const subscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("Newsletter signup is not connected yet.");
  };

  return (
    <footer className="bg-gradient-to-r from-[#0b201c] to-[#122f2a] text-white/55">
      <div className="mx-auto max-w-[1140px] px-5">

        {/* NEWSLETTER */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-[28px] font-extrabold text-white md:text-[36px]">
              {t("Subscribe To Our Newsletter")}
            </h2>
            <p className="mt-2 text-[15px]">
              {t("Stay Connected With RME Society And Our Initiatives")}
            </p>
          </div>

          <div className="w-full md:max-w-[465px]">
            <form onSubmit={subscribe} className="flex gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("Enter Email")}
                aria-label={t("Email address")}
                className="h-12 min-w-0 flex-1 rounded-full bg-white px-5 text-[14px] text-[#122f2a] outline-none focus:ring-2 focus:ring-[#ffc107]"
              />

              <button
                type="submit"
                aria-label={t("Subscribe")}
                className="flex h-12 w-20 shrink-0 items-center justify-center rounded-full bg-[#ffc107] text-[#122f2a] transition hover:bg-[#e5ac00]"
              >
                <Send size={17} fill="currentColor" />
              </button>
            </form>

            {message && (
              <p role="status" className="mt-2 text-[13px]">
                {t(message)}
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
              {t(`${brand.fullName} (RME) was registered in New Delhi in 1998. Its programmes support education, village water, health, skills and community rights.`)}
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

          {/* PROGRAMS */}
          <LinkColumn title="Our Programs" links={programLinks} />

          {/* CONTACT DETAILS */}
          <div>
            <Heading>{t("Get In Touch")}</Heading>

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
        <div className="mx-auto flex max-w-[1140px] flex-col items-center gap-2 px-5 py-7 text-center">
          <p className="text-[13px] leading-6 text-white/70 sm:text-[14px]">
            © {new Date().getFullYear()}{" "}
            <span className="font-extrabold text-[#ffc107]">
              Ram Manohar Educational &amp; Samudai Bal Vikas Society
            </span>{" "}.{t("All Rights Reserved.")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-medium text-white/50 sm:text-[12px]">
            <Link href="/privacy-policy" className="transition hover:text-[#ffc107]">
              {t("Privacy Policy")}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms-conditions" className="transition hover:text-[#ffc107]">
              {t("Terms & Conditions")}
            </Link>
            <span aria-hidden="true">·</span>
            <span>
              {t("Design and developed by")}{" "}
              <a href="https://northropindia.com/" target="_blank" rel="noreferrer" className="text-white/75 transition hover:text-[#ffc107]">
                Northrop
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
