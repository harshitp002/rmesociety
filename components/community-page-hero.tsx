"use client";

import {
  CalendarDays,
  HandHeart,
  Handshake,
  HeartHandshake,
  Mail,
  MessageCircle,
  Phone,
  Sprout,
  UsersRound,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";

type CommunityPageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  variant: "events" | "contact" | "volunteer" | "work";
};

export function CommunityPageHero({
  eyebrow,
  title,
  description,
  variant,
}: CommunityPageHeroProps) {
  const { t } = useLocale();
  return (
    <section className="relative isolate overflow-hidden bg-[#12372e] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -left-28 -top-32 h-[390px] w-[390px] rounded-full border border-white/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-20 h-[280px] w-[280px] rounded-full bg-white/[0.035]" />
      <div className="container relative grid min-h-[280px] items-center gap-8 pb-16 pt-12 sm:min-h-[300px] sm:pb-20 lg:grid-cols-[1fr_0.7fr] lg:pt-14">
        <div className="relative z-10 max-w-[620px]">
          <span className="eyebrow eyebrow-light">
            {t(eyebrow)}
          </span>
          <h1 className="mt-3 font-title text-[46px] font-extrabold leading-none tracking-[-0.05em] text-white sm:text-[62px] lg:text-[70px]">
            {t(title)}
          </h1>
          <p className="mb-0 mt-4 max-w-[540px] text-[15px] leading-7 text-white/75 sm:text-[16px]">
            {t(description)}
          </p>
        </div>

        <div aria-hidden="true" className="relative hidden h-[180px] items-center justify-center lg:flex">
          <div className="absolute right-[18%] top-0 h-36 w-36 rounded-full border border-white/15" />
          <div className="absolute right-[23%] top-5 h-28 w-28 rounded-full border border-[#ffc107]/20" />
          {variant === "events" && <EventsIllustration />}
          {variant === "contact" && <ContactIllustration />}
          {variant === "volunteer" && <VolunteerIllustration />}
          {variant === "work" && <WorkIllustration />}
        </div>
      </div>
      <div aria-hidden="true" className="absolute -bottom-8 left-[-5%] h-14 w-[110%] rounded-[50%] bg-[#fffdfa]" />
    </section>
  );
}

function EventsIllustration() {
  const { t } = useLocale();
  return (
    <div className="relative z-10 w-[166px] rotate-[-5deg] rounded-[20px] bg-[#fdf8ea] p-3 text-[#12372e] shadow-[12px_18px_35px_rgba(0,0,0,0.2)] transition-transform duration-500 hover:rotate-0">
      <div className="mb-3 flex items-center justify-between rounded-xl bg-[#ffc107] px-3 py-3">
        <span className="text-[9px] font-extrabold uppercase tracking-[0.12em]">{t("RME events")}</span>
        <CalendarDays size={18} />
      </div>
      <div className="grid grid-cols-4 gap-2 p-1">
        {Array.from({ length: 12 }, (_, index) => (
          <span
            key={index}
            className={`aspect-square rounded-[4px] ${index === 5 ? "bg-[#00715d]" : "bg-[#e6e8df]"}`}
          />
        ))}
      </div>
    </div>
  );
}

function ContactIllustration() {
  const { t } = useLocale();
  return (
    <div className="relative z-10 h-[166px] w-[240px]">
      <div className="absolute left-1 top-5 h-[128px] w-[190px] rotate-[-8deg] rounded-[20px] border border-white/60 bg-[#d8ebe1] shadow-[10px_16px_30px_rgba(0,0,0,0.14)]" />
      <div className="absolute right-2 top-1 w-[194px] rotate-[4deg] rounded-[19px] bg-[#fdf8ea] p-3.5 text-[#12372e] shadow-[12px_18px_35px_rgba(0,0,0,0.2)] transition-transform duration-500 hover:rotate-0">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#00715d] text-white">
            <Mail size={17} />
          </span>
          <div>
            <span className="block text-[9px] font-extrabold uppercase tracking-[0.12em]">{t("Contact RME")}</span>
            <span className="mt-1 block h-1.5 w-20 rounded-full bg-[#dce4dc]" />
          </div>
        </div>
        <div className="mt-3 rounded-xl bg-white p-2.5">
          <span className="block h-1.5 w-full rounded-full bg-[#e6e8df]" />
          <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-[#e6e8df]" />
          <span className="mt-2 block h-1.5 w-3/5 rounded-full bg-[#e6e8df]" />
        </div>
      </div>
      <span className="absolute bottom-1 left-0 grid h-12 w-12 place-items-center rounded-2xl bg-[#ffc107] text-[#12372e] shadow-lg">
        <MessageCircle size={21} />
      </span>
      <span className="absolute bottom-0 right-0 grid h-10 w-10 place-items-center rounded-full border-4 border-[#12372e] bg-white text-[#00715d]">
        <Phone size={15} />
      </span>
    </div>
  );
}

function VolunteerIllustration() {
  const { t } = useLocale();
  return (
    <div className="relative z-10 w-[224px] rotate-[3deg] rounded-[22px] bg-[#fdf8ea] p-4 text-[#12372e] shadow-[12px_18px_35px_rgba(0,0,0,0.2)] transition-transform duration-500 hover:rotate-0">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-extrabold uppercase tracking-[0.12em]">{t("Community crew")}</span>
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#ffc107]">
          <UsersRound size={18} />
        </span>
      </div>
      <div className="mt-4 flex items-center rounded-2xl bg-[#eaf4ed] p-3">
        <span className="grid h-12 w-12 place-items-center rounded-full border-[3px] border-[#fdf8ea] bg-[#00715d] text-white">
          <UsersRound size={22} />
        </span>
        <span className="-ml-2 grid h-12 w-12 place-items-center rounded-full border-[3px] border-[#fdf8ea] bg-[#ffc107] text-[#12372e]">
          <HandHeart size={20} />
        </span>
        <span className="-ml-2 grid h-12 w-12 place-items-center rounded-full border-[3px] border-[#fdf8ea] bg-[#d6e5d7] text-[#00715d]">
          <Sprout size={20} />
        </span>
        <span className="ml-auto text-[9px] font-extrabold text-[#23634f]">{t("Together")}</span>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-white px-3 py-2.5">
        <HeartHandshake size={16} className="text-[#00715d]" />
        <span className="text-[10px] font-bold">{t("Many ways to make a difference")}</span>
      </div>
    </div>
  );
}

function WorkIllustration() {
  const { t } = useLocale();
  return (
    <div className="relative z-10 h-[170px] w-[250px]">
      <div className="absolute left-0 top-3 w-[145px] rotate-[-7deg] rounded-[19px] bg-[#fdf8ea] p-3.5 text-[#12372e] shadow-[8px_14px_28px_rgba(0,0,0,0.16)]">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#dff0e4] text-[#00715d]">
          <Sprout size={19} />
        </span>
        <span className="mt-3 block text-[9px] font-extrabold uppercase tracking-[0.12em]">{t("RME Society")}</span>
        <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-[#dce4dc]" />
        <span className="mt-1.5 block h-1.5 w-3/5 rounded-full bg-[#dce4dc]" />
      </div>
      <div className="absolute right-0 top-7 w-[145px] rotate-[7deg] rounded-[19px] bg-white p-3.5 text-[#12372e] shadow-[8px_14px_28px_rgba(0,0,0,0.16)]">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#fff0bd] text-[#12372e]">
          <UsersRound size={19} />
        </span>
        <span className="mt-3 block text-[9px] font-extrabold uppercase tracking-[0.12em]">{t("Your community")}</span>
        <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-[#e6e8df]" />
        <span className="mt-1.5 block h-1.5 w-3/5 rounded-full bg-[#e6e8df]" />
      </div>
      <span className="absolute left-[94px] top-[61px] grid h-12 w-12 place-items-center rounded-2xl border-[5px] border-[#12372e] bg-[#ffc107] text-[#12372e] shadow-lg">
        <Handshake size={22} />
      </span>
    </div>
  );
}
