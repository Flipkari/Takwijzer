import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { branches, getBranch, getAdjacentBranches } from "@/lib/branches";
import BranchDetail from "@/components/sections/BranchDetail";

export function generateStaticParams() {
  return branches.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const branch = getBranch(params.slug);
  if (!branch) return { title: "Tak niet gevonden" };

  const description = `${branch.tagline} Niveau: ${branch.difficulty}. Inkomsten €${branch.income.min.toLocaleString(
    "nl-NL"
  )}–€${branch.income.max.toLocaleString("nl-NL")} per maand.`;

  return {
    title: `${branch.name} — Takwijzer`,
    description,
    openGraph: {
      title: `${branch.name} — Takwijzer`,
      description,
      type: "article",
      locale: "nl_NL",
    },
  };
}

export default function TakPage({ params }: { params: { slug: string } }) {
  const branch = getBranch(params.slug);
  if (!branch) notFound();

  const { prev, next } = getAdjacentBranches(params.slug);

  return <BranchDetail branch={branch} prev={prev} next={next} />;
}
