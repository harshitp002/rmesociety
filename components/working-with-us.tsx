"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent } from "react";
import {
  ArrowRight,
  HandHeart,
  Heart,
  Leaf,
  Mail,
  Phone,
  UsersRound,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { brand } from "@/content/site-data";

const opportunities = [
  {
    icon: HandHeart,
    label: "Volunteer your time",
    href: "/become-volunteer",
  },
  {
    icon: UsersRound,
    label: "Build a partnership",
    href: "/contact",
  },
  {
    icon: Heart,
    label: "Support our work",
    href: "/donate-us",
  },
];

export default function WorkingWithUsPage() {
  const { t } = useLocale();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") ?? "");
    const lastName = String(formData.get("lastName") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = encodeURIComponent(`Work with RME - ${firstName} ${lastName}`);
    const body = encodeURIComponent(
      [
        `Name: ${firstName} ${lastName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        "",
        message,
      ].join("\n"),
    );

    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section
        aria-labelledby="working-with-us-heading"
        className="relative isolate flex min-h-[245px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#12372e_0%,#0b5b49_55%,#00715d_100%)] px-5 pb-[70px] pt-10 text-white sm:min-h-[280px] sm:px-8 sm:pb-[82px] sm:pt-12"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,193,7,0.18),transparent_68%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-8 h-48 w-64 -rotate-12 rounded-[45%] bg-[#ffc107]/10 blur-2xl" />
        <Heart aria-hidden="true" className="pointer-events-none absolute right-[8%] top-5 hidden h-12 w-12 text-[#ffc107]/80 sm:block" strokeWidth={1} />
        <Leaf aria-hidden="true" className="pointer-events-none absolute right-[3%] top-10 hidden h-20 w-20 rotate-[28deg] text-[#d8ebe1]/60 sm:block" strokeWidth={0.8} />

        <div className="relative z-10 mx-auto w-full max-w-[900px] text-center">
          <div className="mb-3 flex items-center justify-center gap-4 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#d8ebe1] sm:text-xs">
            <span aria-hidden="true" className="h-px w-8 bg-[#ffc107]" />
            {t("Work with RME")}
            <span aria-hidden="true" className="h-px w-8 bg-[#ffc107]" />
          </div>
          <h1 id="working-with-us-heading" className="font-title text-[clamp(1.75rem,5vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.035em]">
            {t("Let’s build something good, together.")}
          </h1>
          <span aria-hidden="true" className="mx-auto mt-2 block h-1 w-20 -rotate-2 rounded-full bg-[#ffc107]" />
          <p className="mx-auto mt-3 max-w-[700px] text-[13px] leading-5 text-white/85 sm:text-[15px] sm:leading-6">
            {t("Bring your ideas, time or support to community-led work across education, health, skills and more.")}
          </p>
        </div>

        <svg aria-hidden="true" viewBox="0 0 1440 115" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[68px] w-full sm:h-[80px]">
          <path d="M0 19C120 13 182 74 350 83c146 8 220-36 382-26 152 9 228 47 379 26 127-18 214-80 329-61v93H0Z" fill="#ffc107" fillOpacity="0.72" />
          <path d="M0 42C127 30 190 85 354 92c146 7 221-33 380-25 151 8 232 43 378 23 126-17 215-71 328-55v80H0Z" fill="#f7f5ee" />
        </svg>
      </section>

      <section aria-label={t("Ways to work with RME")} className="relative overflow-hidden bg-[#f7f5ee] px-4 pb-14 pt-4 sm:px-7 sm:pb-16 sm:pt-5 lg:px-10">
        <div className="relative z-10 mx-auto max-w-[1180px]">
          <section aria-labelledby="why-join-heading" className="relative overflow-hidden rounded-[20px] border border-[#dfe8df] bg-white px-5 py-5 shadow-[0_8px_24px_rgba(18,55,46,0.06)] sm:px-7 sm:py-6">
            <Leaf aria-hidden="true" className="pointer-events-none absolute right-4 top-4 h-16 w-16 rotate-[28deg] text-[#b8d5c4]/60 sm:right-6 sm:h-20 sm:w-20" strokeWidth={0.9} />
            <div className="relative z-10">
              <div className="mb-2 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eaf4ed] text-[#00715d]">
                  <UsersRound aria-hidden="true" size={22} strokeWidth={1.8} />
                </span>
                <span aria-hidden="true" className="h-7 w-[2px] bg-[#ffc107]" />
                <h2 id="why-join-heading" className="font-title text-[18px] font-extrabold tracking-[-0.02em] text-[#12372e] sm:text-[21px]">
                  {t("Good work grows through connection.")}
                </h2>
              </div>
              <div className="space-y-2 pl-0.5 text-[12px] leading-[1.65] text-[#40564d] sm:space-y-2.5 sm:text-[13px]">
                <p>{t("RME Society works with communities to create opportunities in education, health, skills development and social awareness. We welcome people and organisations who share our commitment to inclusive, community-led change.")}</p>
                <p>{t("Whether you want to volunteer your time, explore a partnership or support a programme, tell us a little about your interest and our team will be glad to connect.")}</p>
              </div>
            </div>
          </section>

          <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-2">
            <form onSubmit={handleSubmit} className="rounded-[20px] border border-[#dfe8df] bg-[linear-gradient(145deg,#fdf8ea_0%,#fffdfa_100%)] p-4 shadow-[0_8px_24px_rgba(18,55,46,0.07)] sm:p-5">
              <h2 className="font-title text-[20px] font-extrabold leading-tight tracking-[-0.02em] text-[#12372e] sm:text-[22px]">
                {t("Start a conversation")}
              </h2>
              <span aria-hidden="true" className="mt-1.5 block h-[3px] w-16 -rotate-2 rounded-full bg-[#ffc107]" />
              <p className="mt-2 text-[10px] leading-4 text-[#52675e] sm:text-[11px]">
                {t("Share your details and what you have in mind.")}
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <label className="col-span-1 grid gap-1.5 text-[11px] font-bold text-[#40564d]">
                  {t("First name")}
                  <input name="firstName" autoComplete="given-name" required placeholder={t("First name")} className="h-10 w-full rounded-full border border-[#dfe5e2] bg-white px-3 text-[11px] text-[#12372e] outline-none placeholder:text-[#77837d] focus:border-[#00715d] focus:ring-2 focus:ring-[#00715d]/20 sm:text-xs" />
                </label>
                <label className="col-span-1 grid gap-1.5 text-[11px] font-bold text-[#40564d]">
                  {t("Last name")}
                  <input name="lastName" autoComplete="family-name" required placeholder={t("Last name")} className="h-10 w-full rounded-full border border-[#dfe5e2] bg-white px-3 text-[11px] text-[#12372e] outline-none placeholder:text-[#77837d] focus:border-[#00715d] focus:ring-2 focus:ring-[#00715d]/20 sm:text-xs" />
                </label>
                <label className="col-span-2 grid gap-1.5 text-[11px] font-bold text-[#40564d]">
                  {t("Email address")}
                  <span className="relative">
                    <Mail aria-hidden="true" className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#00715d]" />
                    <input name="email" type="email" autoComplete="email" required placeholder={t("you@example.com")} className="h-10 w-full rounded-full border border-[#dfe5e2] bg-white pl-9 pr-3 text-[11px] text-[#12372e] outline-none placeholder:text-[#77837d] focus:border-[#00715d] focus:ring-2 focus:ring-[#00715d]/20 sm:text-xs" />
                  </span>
                </label>
                <label className="col-span-2 grid gap-1.5 text-[11px] font-bold text-[#40564d]">
                  {t("Mobile number")}
                  <span className="relative">
                    <Phone aria-hidden="true" className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#00715d]" />
                    <input name="phone" type="tel" autoComplete="tel" required placeholder="+91" className="h-10 w-full rounded-full border border-[#dfe5e2] bg-white pl-9 pr-3 text-[11px] text-[#12372e] outline-none placeholder:text-[#77837d] focus:border-[#00715d] focus:ring-2 focus:ring-[#00715d]/20 sm:text-xs" />
                  </span>
                </label>
                <label className="col-span-2 grid gap-1.5 text-[11px] font-bold text-[#40564d]">
                  {t("Your message")}
                  <textarea name="message" rows={4} required placeholder={t("Tell us how you would like to work with RME")} className="min-h-[90px] w-full resize-y rounded-[16px] border border-[#dfe5e2] bg-white px-3.5 py-3 text-[11px] text-[#12372e] outline-none placeholder:text-[#77837d] focus:border-[#00715d] focus:ring-2 focus:ring-[#00715d]/20 sm:text-xs" />
                </label>
              </div>

              <div className="mt-3 space-y-2">
                <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#12372e] px-5 py-2.5 text-[12px] font-extrabold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#00715d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc107]">
                  {t("Send enquiry")} <ArrowRight aria-hidden="true" size={16} />
                </button>
                <p className="mb-0 text-center text-[10px] leading-4 text-[#68766f]">
                  {t("This opens your email app with the message details filled in.")}
                </p>
              </div>
            </form>

            <section aria-label={t("Join our community")} className="flex flex-col rounded-[20px] border border-[#dfe8df] bg-white p-4 shadow-[0_8px_24px_rgba(18,55,46,0.07)] sm:p-5">
              <div className="relative min-h-[210px] flex-1 overflow-hidden rounded-[17px] bg-[#eaf4ed] sm:min-h-[245px]">
                <Image src="/images/help/help11.png" alt={t("Children and community members gathered together in South East Delhi")} fill priority sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover object-center" />
              </div>
              <p className="mt-3 border-l-[3px] border-[#ffc107] pl-3 text-[12px] leading-[1.55] text-[#40564d] sm:text-[13px]">
                {t("Every collaboration helps us strengthen communities and create lasting opportunities.")}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {opportunities.map(({ icon: Icon, label, href }) => (
                  <Link key={label} href={href} className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[#eaf4ed] px-3.5 py-2 text-[11px] font-extrabold text-[#12372e] transition-colors hover:bg-[#d8ebe1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00715d] sm:text-xs">
                    <Icon aria-hidden="true" className="h-[17px] w-[17px] text-[#00715d]" strokeWidth={1.8} />
                    {t(label)}
                  </Link>
                ))}
              </div>
            </section>
          </div>

          <aside className="relative mt-5 overflow-hidden rounded-[18px] bg-[linear-gradient(100deg,#12372e_0%,#0b5b49_58%,#00715d_100%)] px-5 py-4 text-white shadow-[0_8px_22px_rgba(18,55,46,0.14)] sm:px-8">
            <svg aria-hidden="true" viewBox="0 0 1440 65" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full opacity-20">
              <path d="M0 10c163 44 259 36 420 24 147-11 236-41 382-23 169 21 255 40 410 24 100-10 166-24 228-29v59H0Z" fill="#ffc107" />
            </svg>
            <div className="relative flex items-center justify-center gap-4 sm:gap-5">
              <HandHeart aria-hidden="true" className="h-10 w-10 shrink-0 text-[#ffc107] sm:h-12 sm:w-12" strokeWidth={1.5} />
              <span aria-hidden="true" className="h-8 w-px shrink-0 bg-white/60" />
              <p className="mb-0 text-center text-[13px] font-semibold leading-5 sm:text-[17px]">
                {t("Together, we can build a more inclusive and resilient community.")}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
