"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  CalendarRange,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  List,
  MapPin,
  Search,
} from "lucide-react";
import { events } from "@/content/site-data";
import { CommunityPageHero } from "@/components/community-page-hero";
import { useLocale } from "@/components/locale-provider";

type ViewMode = "list" | "month" | "day";

const viewOptions: { value: ViewMode; label: string; icon: typeof List }[] = [
  { value: "list", label: "List", icon: List },
  { value: "month", label: "Month", icon: CalendarDays },
  { value: "day", label: "Day", icon: CalendarRange },
];

export function EventsCalendar() {
  const { t } = useLocale();
  const [query, setQuery] = useState("");
  const [view, setView] = useState<ViewMode>("list");
  const [month, setMonth] = useState("all");
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const months = useMemo(() => Array.from(new Set(events.map((event) => event.date.month))), []);
  const monthOptions = ["all", ...months];
  const monthIndex = monthOptions.indexOf(month);

  const filteredEvents = events.filter((event) => {
    const matchesMonth = month === "all" || event.date.month === month;
    const searchText = `${event.title} ${event.place} ${event.date.month} ${t(event.title)} ${t(event.place)} ${t(event.date.month)}`.toLowerCase();
    return matchesMonth && searchText.includes(query.trim().toLowerCase());
  });

  const shiftMonth = (amount: number) => {
    const nextIndex = (monthIndex + amount + monthOptions.length) % monthOptions.length;
    setMonth(monthOptions[nextIndex]);
  };

  const resetFilters = () => {
    setQuery("");
    setMonth("all");
    setView("list");
  };

  return (
    <>
      <CommunityPageHero
        eyebrow="Our activities"
        title="Events"
        description="Explore gatherings, programs and celebrations that bring our community together."
        variant="events"
      />

      <section className="relative z-10 bg-[#fffdfa] pb-16">
        <div className="container -mt-3">
          <div className="grid gap-3 rounded-[22px] border border-[#efe5d6] bg-white p-3 shadow-[0_14px_38px_rgba(18,55,46,0.08)] md:grid-cols-[1fr_auto] md:items-center md:p-4">
            <form
              className="flex min-w-0 flex-col gap-2 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
                setView("list");
              }}
            >
              <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-[#e8d7bd] bg-[#fdf8f3] px-4">
                <Search size={17} className="shrink-0 text-[#00715d]" />
                <span className="sr-only">{t("Search events")}</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t("Search events...")}
                  className="h-11 min-w-0 flex-1 bg-transparent text-[13px] text-[#12372e] outline-none placeholder:text-[#89918d]"
                />
              </label>
              <button type="submit" className="button button-green min-h-[44px] rounded-full px-5">
                <Search size={15} />
                {t("Find events")}
              </button>
            </form>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <div aria-label={t("Calendar view")} className="flex items-center rounded-full bg-[#f8f5ee] p-1">
                {viewOptions.map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={view === value}
                    onClick={() => setView(value)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[11px] font-bold transition-colors ${
                      view === value
                        ? "bg-[#fff0bd] text-[#12372e]"
                        : "text-[#6b7771] hover:text-[#12372e]"
                    }`}
                  >
                    <Icon size={14} />
                    {t(label)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-label={t("Previous event period")}
                onClick={() => shiftMonth(-1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-[#eee8de] bg-white text-[#12372e] transition hover:border-[#00715d] hover:bg-[#f4f8f4]"
              >
                <ChevronLeft size={17} />
              </button>
              <button
                type="button"
                aria-label={t("Next event period")}
                onClick={() => shiftMonth(1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-[#eee8de] bg-white text-[#12372e] transition hover:border-[#00715d] hover:bg-[#f4f8f4]"
              >
                <ChevronRight size={17} />
              </button>
              <button
                type="button"
                onClick={resetFilters}
                className="ml-1 rounded-full bg-[#fff0e8] px-4 py-2 text-[11px] font-bold text-[#00715d] transition hover:bg-[#e8f1eb]"
              >
                {t("All dates")}
              </button>
              <h2 className="ml-2 font-title text-[23px] font-extrabold tracking-[-0.03em] text-[#12372e] sm:text-[26px]">
                {month === "all" ? t("Community Events") : `${t(month)} ${t("Events")}`}
              </h2>
            </div>

            <div className="relative">
              <button
                type="button"
                aria-expanded={subscribeOpen}
                onClick={() => setSubscribeOpen((open) => !open)}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#00715d]/35 bg-white px-4 text-[11px] font-bold text-[#00715d] transition hover:bg-[#f1f7f2]"
              >
                <Bell size={14} />
                {t("Get event updates")}
                <ChevronDown size={13} className={`transition-transform ${subscribeOpen ? "rotate-180" : ""}`} />
              </button>
              {subscribeOpen && (
                <div className="absolute right-0 top-full z-20 mt-2 w-64 rounded-2xl border border-[#e7e5dc] bg-white p-4 shadow-xl">
                  <p className="mb-3 text-[12px] leading-5 text-[#667471]">
                    {t("Contact RME to hear about upcoming community events.")}
                  </p>
                  <Link href="/contact" className="inline-flex items-center gap-2 text-[12px] font-extrabold text-[#00715d]">
                    {t("Contact us")} <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          </div>

          {filteredEvents.length ? (
            <div
              className={`mt-5 ${
                view === "month"
                  ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                  : view === "day"
                    ? "grid gap-3"
                    : "grid gap-3"
              }`}
            >
              {filteredEvents.map((event) => (
                <article
                  key={event.title}
                  className={`group overflow-hidden rounded-[22px] border border-[#efe7dc] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#c5d8ca] hover:shadow-[0_18px_45px_rgba(18,55,46,0.09)] ${
                    view === "day" ? "grid sm:grid-cols-[180px_1fr]" : ""
                  }`}
                >
                  <Link
                    href={event.href}
                    className={`relative block overflow-hidden bg-[#eef1e8] ${
                      view === "month" ? "h-[155px]" : view === "day" ? "h-[170px] sm:h-full" : "h-[180px] sm:h-[210px]"
                    }`}
                  >
                    <span className="sr-only">{t("View")} {t(event.title)}</span>
                    <img
                      src={event.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 rounded-xl bg-white/95 px-3 py-2 text-center text-[#12372e] shadow-sm">
                      <span className="block text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#00715d]">{t(event.date.month)}</span>
                      <span className="block font-title text-[23px] font-extrabold leading-none">{event.date.day}</span>
                    </span>
                  </Link>
                  <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <p className="mb-2 inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#00715d]">
                        <CalendarDays size={13} />
                        {t(event.date.month)}
                      </p>
                      <h3 className="mb-2 text-[19px] font-extrabold leading-tight text-[#12372e] sm:text-[21px]">
                        <Link href={event.href} className="transition-colors hover:text-[#00715d]">{t(event.title)}</Link>
                      </h3>
                      <p className="mb-0 flex items-center gap-2 text-[13px] text-[#6b7771]">
                        <MapPin size={14} className="shrink-0 text-[#b58b18]" />
                        {t(event.place)}
                      </p>
                    </div>
                    <Link
                      href={event.href}
                      aria-label={`${t("More about")} ${t(event.title)}`}
                      className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f6f3eb] text-[#12372e] transition-colors hover:bg-[#ffc107]"
                    >
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-5 flex min-h-[230px] flex-col items-center justify-center rounded-[24px] bg-[#fdf8f3] px-6 py-10 text-center">
              <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#fff0bd] text-[#00715d]">
                <CalendarDays size={26} />
              </div>
              <h3 className="mb-2 text-[18px] font-extrabold text-[#12372e]">{t("No confirmed upcoming events are listed.")}</h3>
              <p className="mb-4 max-w-[360px] text-[13px] leading-6 text-[#74817b]">
                {t("Contact RME for current event information.")}
              </p>
              <Link href="/contact" className="text-[12px] font-extrabold text-[#00715d] hover:underline">
                {t("Contact RME")}
              </Link>
            </div>
          )}

          <div className="mt-7 flex items-center justify-between border-t border-[#e8e4da] pt-4 text-[11px] font-semibold text-[#77837d]">
            <span className="inline-flex items-center gap-1.5"><Clock3 size={13} /> {t("Community moments, shared together")}</span>
            <Link href="/contact" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00715d]">
              {t("Have an event idea?")} <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
