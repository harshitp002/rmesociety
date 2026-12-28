import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { programPages } from "@/components/program-pages";
import { programs } from "@/content/site-data";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((item) => item.slug === slug);

  if (!program) notFound();

  return {
    title: program.title,
    description: program.description,
  };
}

export default async function ProgramRoute({ params }: RouteProps) {
  const { slug } = await params;
  const Page = programPages[slug];

  if (!Page) notFound();

  return <Page />;
}