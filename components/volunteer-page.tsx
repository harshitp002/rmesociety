"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  BookOpen,
  Droplets,
  HeartHandshake,
  HeartPulse,
  Laptop,
  Mail,
  Phone,
  Sprout,
  UsersRound,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { brand } from "@/content/site-data";

const interests = [
  { label: "Education and children", icon: BookOpen },
  { label: "Water and environment", icon: Droplets },
  { label: "Health and awareness", icon: HeartPulse },
  { label: "Digital and skills training", icon: Laptop },
  { label: "Women and community programmes", icon: UsersRound },
  { label: "Community events and outreach", icon: Sprout },
];

const volunteerImages = [
  {
    src: "/images/help/help11.png",
    alt: "Children and community members gathered together in South East Delhi",
  },
  {
    src: "/images/profile/nai-roshni-camp.jpg",
    alt: "Participants at a Nai Roshni leadership development training camp",
  },
  {
    src: "/images/profile/computer-class.jpg",
    alt: "A computer class in progress at the BIW Colony centre",
  },
];

export default function VolunteerWithUsPage() {
  const { t } = useLocale();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      volunteerImages.length < 2
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % volunteerImages.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") ?? "");
    const lastName = String(formData.get("lastName") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const selectedInterests = formData.getAll("interests").map(String);
    const subject = encodeURIComponent(`Volunteer interest - ${firstName} ${lastName}`);
    const body = encodeURIComponent(
      [
        `Name: ${firstName} ${lastName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Areas of interest: ${selectedInterests.length ? selectedInterests.join(", ") : "Not specified"}`,
      ].join("\n"),
    );

    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section
        aria-labelledby="volunteer-heading"
        className="relative isolate flex min-h-[190px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#12372e_0%,#0b5b49_58%,#00715d_100%)] px-5 py-9 text-white sm:min-h-[220px] sm:py-11"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,193,7,0.16),transparent_68%)]" />
        <svg aria-hidden="true" viewBox="0 0 1440 150" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          <path d="M905 150c125-24 220-34 310-64 92-31 160-62 225-86v150H905Z" fill="#ffc107" fillOpacity="0.62" />
          <path d="M990 150c117-24 203-36 292-67 61-21 112-44 158-68v135H990Z" fill="#fdf8ea" />
        </svg>
        <div className="relative z-10 mx-auto text-center">
          <div className="mb-2 flex items-center justify-center gap-4 text-[#ffc107]">
            <span aria-hidden="true" className="h-[2px] w-9 rounded-full bg-[#ffc107]" />
            <HeartHandshake aria-hidden="true" className="h-9 w-9 text-white" strokeWidth={1.6} />
            <span aria-hidden="true" className="h-[2px] w-9 rounded-full bg-[#ffc107]" />
          </div>
          <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#d8ebe1] sm:text-xs">
            {t("Join the RME community")}
          </p>
          <h1 id="volunteer-heading" className="font-title text-[clamp(2rem,4vw,2.8rem)] font-extrabold leading-tight tracking-[-0.025em] text-white">
            {t("Volunteer with us")}
          </h1>
        </div>
      </section>

      <section
        aria-label={t("Volunteer opportunities")}
        className="relative overflow-hidden bg-[#f7f5ee] px-4 pb-16 pt-5 sm:px-7 sm:pb-20 sm:pt-7 lg:px-10"
      >
        <div className="mx-auto max-w-[1100px]">
          <div className="relative rounded-[22px] bg-[linear-gradient(110deg,#fdf8ea_0%,#fffdfa_100%)] px-6 py-5 shadow-[0_8px_24px_rgba(18,55,46,0.05)] sm:px-10">
            <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-1 rounded-full bg-[linear-gradient(#00715d,#ffc107)] sm:left-10" />
            <p className="mx-auto mb-0 max-w-[900px] text-center text-[13px] leading-6 text-[#40564d] sm:text-[14px] sm:leading-7">
              {t("Share your time, skills or interests through community activities and programmes. Tell us a little about yourself and the work you would like to support, and we will get back to you.")}
            </p>
          </div>

          <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <form
              onSubmit={handleSubmit}
              className="rounded-[22px] border border-[#dfe8df] bg-white p-5 shadow-[0_10px_30px_rgba(18,55,46,0.06)] sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#eaf4ed] text-[#00715d]">
                  <UsersRound aria-hidden="true" size={25} strokeWidth={1.8} />
                </span>
                <div>
                  <h2 className="mb-0 font-title text-[21px] font-extrabold leading-tight tracking-[-0.02em] text-[#12372e] sm:text-[24px]">
                    {t("Become a volunteer")}
                  </h2>
                  <p className="mb-0 mt-1 text-[12px] leading-5 text-[#68766f] sm:text-[13px]">
                    {t("Tell us how you would like to contribute.")}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <label className="col-span-1 grid gap-1.5 text-[11px] font-bold text-[#40564d] sm:text-xs">
                  {t("First name")}
                  <input
                    name="firstName"
                    autoComplete="given-name"
                    required
                    placeholder={t("First name")}
                    className="h-11 w-full rounded-xl border border-[#dfe5e2] bg-white px-3 text-[12px] text-[#12372e] outline-none placeholder:text-[#77837d] focus:border-[#00715d] focus:ring-2 focus:ring-[#00715d]/20 sm:text-[13px]"
                  />
                </label>
                <label className="col-span-1 grid gap-1.5 text-[11px] font-bold text-[#40564d] sm:text-xs">
                  {t("Last name")}
                  <input
                    name="lastName"
                    autoComplete="family-name"
                    required
                    placeholder={t("Last name")}
                    className="h-11 w-full rounded-xl border border-[#dfe5e2] bg-white px-3 text-[12px] text-[#12372e] outline-none placeholder:text-[#77837d] focus:border-[#00715d] focus:ring-2 focus:ring-[#00715d]/20 sm:text-[13px]"
                  />
                </label>
                <label className="col-span-2 grid gap-1.5 text-[11px] font-bold text-[#40564d] sm:text-xs">
                  {t("Email address")}
                  <span className="relative">
                    <Mail aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00715d]" />
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder={t("you@example.com")}
                      className="h-11 w-full rounded-xl border border-[#dfe5e2] bg-white pl-10 pr-3 text-[12px] text-[#12372e] outline-none placeholder:text-[#77837d] focus:border-[#00715d] focus:ring-2 focus:ring-[#00715d]/20 sm:text-[13px]"
                    />
                  </span>
                </label>
                <label className="col-span-2 grid gap-1.5 text-[11px] font-bold text-[#40564d] sm:text-xs">
                  {t("Mobile number")}
                  <span className="relative">
                    <Phone aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00715d]" />
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="+91"
                      className="h-11 w-full rounded-xl border border-[#dfe5e2] bg-white pl-10 pr-3 text-[12px] text-[#12372e] outline-none placeholder:text-[#77837d] focus:border-[#00715d] focus:ring-2 focus:ring-[#00715d]/20 sm:text-[13px]"
                    />
                  </span>
                </label>
              </div>

              <fieldset className="mt-5">
                <legend className="mb-2 text-[14px] font-extrabold text-[#12372e] sm:text-[15px]">
                  {t("What would you like to help with?")}
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {interests.map(({ label, icon: Icon }) => (
                    <label
                      key={label}
                      className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-xl bg-[#f5f8f3] px-3 py-2 text-[11px] leading-4 text-[#40564d] transition-colors hover:bg-[#eaf4ed] sm:text-xs"
                    >
                      <input
                        type="checkbox"
                        name="interests"
                        value={label}
                        className="h-4 w-4 shrink-0 accent-[#00715d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00715d]"
                      />
                      <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#00715d]" strokeWidth={1.8} />
                      <span>{t(label)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#12372e] px-6 text-[12px] font-extrabold text-white shadow-[0_5px_13px_rgba(18,55,46,0.14)] transition-colors hover:bg-[#00715d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc107]"
                >
                  {t("Send volunteer interest")} <ArrowRight aria-hidden="true" size={16} />
                </button>
                <p className="mb-0 text-[10px] leading-4 text-[#68766f]">
                  {t("Your email app will open with your details ready to send.")}
                </p>
              </div>
            </form>

            <div className="relative flex min-h-[320px] flex-col items-center justify-center px-2 py-3 sm:min-h-[380px] sm:px-4 lg:min-h-0">
              <div aria-hidden="true" className="absolute inset-x-3 inset-y-4 rotate-[-5deg] rounded-[30px] bg-[#ffc107] sm:inset-x-5 sm:inset-y-6" />
              <div className="relative h-full min-h-[310px] w-full overflow-hidden rounded-[24px] border-[6px] border-white bg-[#eaf4ed] shadow-[0_12px_24px_rgba(18,55,46,0.16)] sm:min-h-[360px]">
                {volunteerImages.map((image, index) => (
                  <Image
                    key={image.src}
                    src={image.src}
                    alt={index === activeImage ? t(image.alt) : ""}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    className={`object-cover object-center transition-opacity duration-700 ${
                      index === activeImage ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  />
                ))}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12372e]/90 via-[#12372e]/40 to-transparent px-5 pb-6 pt-20 text-white">
                  <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#ffc107]">
                    {t("Community-led since 1998")}
                  </p>
                  <p className="mb-0 font-title text-[21px] font-extrabold leading-tight sm:text-[25px]">
                    {t("Share your time. Strengthen your community.")}
                  </p>
                </div>
              </div>
              <div className="relative z-10 mt-3 flex items-center justify-center gap-2" role="group" aria-label={t("Volunteer photos")}>
                {volunteerImages.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    aria-pressed={index === activeImage}
                    aria-label={`${t("Show photo")} ${index + 1}`}
                    onClick={() => setActiveImage(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      index === activeImage ? "w-6 bg-[#00715d]" : "w-2.5 bg-[#b8d5c4] hover:bg-[#ffc107]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-[22px] border border-[#dfe8df] bg-white px-5 py-5 sm:flex-row sm:items-center sm:px-7">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff1bd] text-[#12372e]">
                <HeartHandshake aria-hidden="true" size={20} />
              </span>
              <div>
                <h2 className="mb-1 text-[14px] font-extrabold text-[#12372e]">{t("Have a question before you join?")}</h2>
                <p className="mb-0 text-[12px] leading-5 text-[#68766f]">{t("Get in touch with the RME team and we will be glad to help.")}</p>
              </div>
            </div>
            <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#b8d5c4] px-5 py-2.5 text-[12px] font-extrabold text-[#00715d] transition-colors hover:bg-[#eaf4ed]">
              {t("Contact RME")} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
