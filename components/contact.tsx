"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, HandHeart, Leaf, Mail, MapPin, Phone } from "lucide-react";
import { ContactEnquiryForm } from "@/components/contact-form";
import { useLocale } from "@/components/locale-provider";
import { brand } from "@/content/site-data";

const mapQuery = encodeURIComponent(brand.address);

const contactMethods = [
  {
    icon: MapPin,
    title: "Visit us",
    lines: [brand.address],
    href: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  },
  {
    icon: Mail,
    title: "Email us",
    lines: [brand.email],
    href: `mailto:${brand.email}`,
  },
  {
    icon: Phone,
    title: "Call us",
    lines: [brand.phoneDisplay, "+91 98998 04012"],
    href: `tel:${brand.phone}`,
  },
];

export function ContactPageSection() {
  const { t } = useLocale();

  return (
    <>
      <section
        aria-labelledby="contact-heading"
        className="relative isolate flex min-h-[260px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#12372e_0%,#0b5b49_58%,#00715d_100%)] px-5 pb-[76px] pt-12 text-white sm:min-h-[300px] sm:px-8 sm:pb-[88px]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,193,7,0.16),transparent_68%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-8 h-48 w-64 -rotate-12 rounded-[45%] bg-[#ffc107]/10 blur-2xl" />
        <HandHeart
          aria-hidden="true"
          className="pointer-events-none absolute right-[9%] top-8 hidden h-24 w-24 rotate-[-12deg] text-[#ffc107]/60 sm:block"
          strokeWidth={0.9}
        />
        <Leaf
          aria-hidden="true"
          className="pointer-events-none absolute right-[4%] top-4 hidden h-16 w-16 rotate-[28deg] text-[#d8ebe1]/60 sm:block"
          strokeWidth={0.8}
        />

        <div className="relative z-10 mx-auto w-full max-w-[820px] text-center">
          <div className="mb-3 flex items-center justify-center gap-4 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#d8ebe1] sm:text-xs">
            <span className="h-px w-8 bg-[#ffc107]" />
            {t("We would love to hear from you")}
            <span className="h-px w-8 bg-[#ffc107]" />
          </div>
          <h1 id="contact-heading" className="font-title text-[clamp(2rem,5vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">
            {t("Contact us")}
          </h1>
          <p className="mx-auto mt-4 max-w-[600px] text-[14px] leading-6 text-white/80 sm:text-[16px]">
            {t(`Reach out to ${brand.name} to volunteer, support our work or ask a question.`)}
          </p>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 105"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[68px] w-full sm:h-[82px]"
        >
          <path
            d="M0 39C140 1 270 35 405 62c150 30 277 16 418-9 142-25 252 8 379 26 111 15 173-4 238-32v58H0Z"
            fill="#ffc107"
            fillOpacity="0.72"
          />
          <path
            d="M0 56C137 14 269 46 409 72c148 27 273 11 414-12 144-23 255 13 383 29 109 14 171-4 234-30v46H0Z"
            fill="#f7f5ee"
          />
        </svg>
      </section>

      <section
        aria-label={t("Contact details and enquiry form")}
        className="relative overflow-hidden bg-[#f7f5ee] px-4 pb-16 pt-3 sm:px-7 sm:pb-20 lg:px-10"
      >
        <div className="relative z-10 mx-auto max-w-[1180px]">
          <div className="grid overflow-hidden rounded-[22px] border border-[#dfe8df] bg-white/90 shadow-[0_12px_34px_rgba(18,55,46,0.08)] md:grid-cols-3">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <div
                  key={method.title}
                  className={`flex min-w-0 items-center gap-3 px-4 py-4 sm:px-5 ${
                    index < contactMethods.length - 1
                      ? "border-b border-[#e5ebe3] md:border-b-0 md:border-r"
                      : ""
                  }`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf4ed] text-[#00715d]">
                    <Icon aria-hidden="true" size={19} strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="mb-1 text-[13px] font-extrabold text-[#12372e] sm:text-sm">
                      {t(method.title)}
                    </h2>
                    <div className="space-y-0.5 text-[11px] leading-[1.4] text-[#52675e] sm:text-xs">
                      {method.lines.map((line) => (
                        <a
                          key={line}
                          href={method.href}
                          target={method.title === "Visit us" ? "_blank" : undefined}
                          rel={method.title === "Visit us" ? "noreferrer" : undefined}
                          className="block truncate transition-colors hover:text-[#00715d]"
                        >
                          {line}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-[1.12fr_0.88fr]">
            <div className="flex min-w-0 flex-col gap-5">
              <div className="rounded-[22px] border border-[#dfe8df] bg-white/90 p-5 shadow-[0_10px_30px_rgba(18,55,46,0.06)] sm:p-7">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#00715d]">
                  {t("Write to us")}
                </span>
                <h2 className="mb-2 mt-2 font-title text-[27px] font-extrabold leading-tight tracking-[-0.03em] text-[#12372e] sm:text-[35px]">
                  {t("How can we help?")}
                </h2>
                <p className="mb-6 text-[13px] leading-6 text-[#68766f]">
                  {t("Share a little about what you need and we will help you find the right way to connect.")}
                </p>
                <ContactEnquiryForm />
              </div>

              <div className="grid overflow-hidden rounded-[22px] border border-[#dfe8df] bg-white/90 shadow-[0_10px_30px_rgba(18,55,46,0.06)] sm:grid-cols-[1fr_0.95fr]">
                <div className="relative min-h-[190px] overflow-hidden bg-[#eaf4ed] sm:min-h-[205px]">
                  <iframe
                    title={t(`${brand.name} location map`)}
                    src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[190px] w-full border-0"
                  />
                </div>
                <div className="flex flex-col justify-center px-5 py-5 sm:px-6">
                  <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1bd] text-[#12372e]">
                    <MapPin aria-hidden="true" size={19} />
                  </span>
                  <h2 className="text-[14px] font-extrabold text-[#12372e]">
                    {t("Visit our centre")}
                  </h2>
                  <p className="mb-0 mt-1 text-[11px] leading-5 text-[#52675e]">
                    {brand.address}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#b8d5c4] px-3 py-1.5 text-[11px] font-extrabold text-[#00715d] transition-colors hover:bg-[#eaf4ed]"
                  >
                    {t("Open directions")} <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-5">
              <article className="flex flex-1 flex-col overflow-hidden rounded-[22px] border border-[#dfe8df] bg-white shadow-[0_10px_30px_rgba(18,55,46,0.08)]">
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#12372e]">
                  <Image
                    src="/images/help/help11.png"
                    alt={t("Children and community members gathered together in South East Delhi")}
                    fill
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center bg-[linear-gradient(135deg,#fffdfa_0%,#eaf4ed_100%)] px-5 py-5">
                  <div className="flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#00715d]">
                    <span className="h-px w-6 bg-[#ffc107]" />
                    {t(brand.name)}
                  </div>
                  <p className="mt-2 font-title text-[19px] font-extrabold leading-snug text-[#12372e] sm:text-[22px]">
                    {t("Community-led change since 1998")}
                  </p>
                  <p className="mb-0 mt-1 text-[12px] leading-6 text-[#52675e]">
                    {t("Every conversation helps us build stronger, more inclusive communities.")}
                  </p>
                </div>
              </article>

              <section
                aria-labelledby="donation-heading"
                className="grid overflow-hidden rounded-[22px] border border-[#dfe8df] bg-white/90 shadow-[0_10px_30px_rgba(18,55,46,0.06)] sm:grid-cols-[0.78fr_1.22fr]"
              >
                <div className="flex min-h-[150px] items-center justify-center border-b border-[#e5ebe3] bg-[#fdf8ea] p-5 sm:border-b-0 sm:border-r">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#12372e] text-[#ffc107]">
                    <HandHeart aria-hidden="true" size={42} strokeWidth={1.5} />
                  </span>
                </div>
                <div className="flex flex-col justify-center px-5 py-5">
                  <h2
                    id="donation-heading"
                    className="font-title text-[20px] font-extrabold leading-tight text-[#12372e] sm:text-[22px]"
                  >
                    {t("Support our community work")}
                  </h2>
                  <p className="mb-0 mt-2 text-[12px] leading-5 text-[#52675e]">
                    {t("Your support helps RME continue education, water, health and skills programmes with local communities.")}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <Link
                      href="/donate-us"
                      className="inline-flex w-fit items-center gap-2 rounded-full bg-[#ffc107] px-4 py-2 text-[12px] font-extrabold text-[#12372e] transition-colors hover:bg-[#ffcf3d]"
                    >
                      {t("Donate Now")} <ArrowRight size={14} />
                    </Link>
                    <a
                      href={`mailto:${brand.email}`}
                      className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#00715d] underline decoration-[#ffc107] underline-offset-4"
                    >
                      {t("Ask us a question")} <ArrowRight size={13} />
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
