import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import {
  GovernancePage,
  ImpactAchievementsPage,
  OurApproachPage,
  OurJourneyPage,
  OurTeamPage,
} from "@/components/about-pages";

const pages: Record<string, { title: string; component: ComponentType }> = {
  "our-journey": { title: "Our Journey", component: OurJourneyPage },
  "our-team": { title: "Our Team", component: OurTeamPage },
  "our-approach": { title: "Our Approach", component: OurApproachPage },
  "impact-achievements": { title: "Impact & Achievements", component: ImpactAchievementsPage },
  governance: { title: "Governance", component: GovernancePage },
};

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return { title: page.title };
}

export default async function AboutSectionRoute({ params }: RouteProps) {
  const { slug } = await params;
  const Page = pages[slug]?.component;
  if (!Page) notFound();
  return <Page />;
}
