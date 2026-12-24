import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SitePage } from "@/components/site-pages";
import { brand, siteRoutes } from "@/content/site-data";

type RouteProps = { params: Promise<{ slug?: string[] }> };

function routeSlug(slug?: string[]) {
  return slug?.join("/") ?? "";
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const slug = routeSlug((await params).slug);
  const route = siteRoutes.find((item) => item.path === (slug ? `/${slug}` : "/"));
  return {
    title: !slug ? "Stronger communities, brighter futures" : route?.title ?? "Page not found",
    description: `Explore community campaigns, upcoming gatherings and ways to support your neighbors with ${brand.name}.`,
    openGraph: { title: route?.title ? `${route.title} | ${brand.name}` : brand.name, description: "Local action. Lasting change." },
  };
}

export default async function Page({ params }: RouteProps) {
  const slug = routeSlug((await params).slug);
  const routeExists = siteRoutes.some((route) => route.path === (slug ? `/${slug}` : "/"));
  if (!routeExists && !["home", "home-9"].includes(slug)) notFound();
  return <SitePage slug={slug} />;
}
