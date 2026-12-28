import type { ComponentType } from "react";
import { programs } from "@/content/site-data";
import { ProgramDetailPage } from "@/components/site-pages";
import JalJeevanMissionPage from "@/components/programs/JalJeevanMission";
import NukkadNatakProgramPage from "@/components/programs/NukkadNatak";
import VocationalTrainingPage from "@/components/programs/sdmc";
import NaiRoshaniProgramPage from "@/components/programs/NaiRoshani";

type Program = (typeof programs)[number];

function getProgram(slug: Program["slug"]): Program {
  const program = programs.find((item) => item.slug === slug);
  if (!program) {
    throw new Error(`Missing program data for "${slug}".`);
  }
  return program;
}

export function JalJeevanMissionAwarenessPage() {
  return <JalJeevanMissionPage />;
}

export function NukkadNatakPage() {
  return <NukkadNatakProgramPage />;
}

export function LibraryPage() {
  return <ProgramDetailPage program={getProgram("library")} />;
}

export function ComputerTrainingPage() {
  return <ProgramDetailPage program={getProgram("computer-training")} />;
}

export function SDMCCSDPage() {
  return <VocationalTrainingPage />;
}

export function AdabiKhidmatPage() {
  return <ProgramDetailPage program={getProgram("aadabi-kidmat")} />;
}

export function AwarenessPage() {
  return <ProgramDetailPage program={getProgram("awareness")} />;
}

export function NaiRoshaniPage() {
  return <NaiRoshaniProgramPage />;
}

export const programPages: Record<string, ComponentType | undefined> = {
  "jal-jeevan-mission-awareness": JalJeevanMissionAwarenessPage,
  "nukkad-natak": NukkadNatakPage,
  library: LibraryPage,
  "computer-training": ComputerTrainingPage,
  "sdmc-csd": SDMCCSDPage,
  "aadabi-kidmat": AdabiKhidmatPage,
  awareness: AwarenessPage,
  "nai-roshani": NaiRoshaniPage,
};