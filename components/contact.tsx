"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { CommunityPageHero } from "@/components/community-page-hero";
import { ContactEnquiryForm } from "@/components/contact-form";
import { useLocale } from "@/components/locale-provider";
import { brand } from "@/content/site-data";

const orgName = brand.name;
const emailAddress = brand.email;
const phone = `${brand.phoneDisplay}, +91 98998 04012`;
const telephoneLink = `tel:${brand.phone}`;
const address = brand.address;
const mapQuery = encodeURIComponent(address);

const contactCards = [
  {
    icon: MapPin,
    title: "Visit us",
    detail: address,
    action: "Get directions",
    href: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
    external: true,
  },
  {
    icon: Phone,
    title: "Call us",
    detail: "Have a question? Talk to our team.",
    action: phone,
    href: telephoneLink,
  },
  {
    icon: Mail,
    title: "Email us",
    detail: "For general information and support.",
    action: emailAddress,
    href: `mailto:${emailAddress}`,
  },
];

export function ContactPageSection() {
  const { t } = useLocale();
  return (
    <>
      <CommunityPageHero
        eyebrow="We would love to hear from you"
        title="Contact us"
        description={`Reach out to ${orgName} to volunteer, support our work or ask a question.`}
        variant="contact"
      />

      <section className="relative z-10 bg-[#fffdfa] pb-16">
        <div className="container -mt-2">
          <div className="grid gap-3 md:grid-cols-3">
            {contactCards.map(({ icon: Icon, title, detail, action, href, external }) => (
              <a
                key={title}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="group flex min-h-[205px] flex-col rounded-[20px] border border-[#eee8de] bg-white p-6 shadow-[0_12px_30px_rgba(18,55,46,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#c5d8ce] hover:shadow-[0_18px_38px_rgba(18,55,46,0.11)] sm:p-7"
              >
                <span className="mb-5 grid h-11 w-11 place-items-center rounded-[14px] bg-[#eaf4ed] text-[#00715d] transition-colors group-hover:bg-[#ffc107] group-hover:text-[#12372e]">
                  <Icon size={20} />
                </span>
                <span className="font-title text-[18px] font-extrabold text-[#12372e]">{t(title)}</span>
                <span className="mb-4 mt-2 text-[12px] leading-5 text-[#6b7771]">{t(detail)}</span>
                <span className="mt-auto inline-flex items-center gap-1 text-[12px] font-extrabold text-[#00715d]">
                  {t(action)} <ArrowUpRight size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f5ee] py-14 sm:py-20">
        <div className="container grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <span className="eyebrow">{t("Come say hello")}</span>
            <h2 className="mt-2 font-title text-[32px] font-extrabold leading-tight tracking-[-0.035em] text-[#12372e] sm:text-[42px]">
              {t("Visit our centre")}
            </h2>
            <p className="mt-3 text-[14px] leading-7 text-[#69766f]">{address}</p>
            <div className="mt-6 overflow-hidden rounded-[20px] border border-[#e5e2d9] bg-white p-2 shadow-[0_14px_34px_rgba(18,55,46,0.07)]">
              <iframe
                title={t(`${orgName} location map`)}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                loading="lazy"
                className="h-[270px] w-full rounded-[14px] border-0"
              />
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[12px] font-extrabold text-[#00715d] hover:underline"
            >
              {t("Open directions")} <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="rounded-[24px] border border-[#eee8de] bg-white p-5 shadow-[0_16px_40px_rgba(18,55,46,0.07)] sm:p-8">
            <span className="eyebrow">{t("Write to us")}</span>
            <h2 className="mb-2 mt-2 font-title text-[28px] font-extrabold tracking-[-0.03em] text-[#12372e] sm:text-[36px]">
              {t("How can we help?")}
            </h2>
            <p className="mb-7 text-[13px] leading-6 text-[#748079]">
              {t("Share a little about what you need and we will help you find the right way to connect.")}
            </p>
            <ContactEnquiryForm />
          </div>
        </div>
      </section>

      <section className="bg-[#00715d] px-5 py-10 text-center text-white">
        <h2 className="font-title text-[25px] font-extrabold sm:text-[32px]">{t("Prefer to call?")}</h2>
        <a
          href={telephoneLink}
          className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#ffc107] px-6 text-[13px] font-extrabold text-[#12372e] transition hover:bg-[#ffcf3d]"
        >
          <Phone size={16} /> {t("Call")} {phone}
        </a>
      </section>
    </>
  );
}
