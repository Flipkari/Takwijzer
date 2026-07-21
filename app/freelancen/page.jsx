import FreelancenClient from "./FreelancenClient";
import { getArtikel } from "@/lib/artikelen";

const UITGELICHTE_SLUGS = [
  "klanten-opvolgen-zonder-tijd",
  "follow-up-email-na-offerte",
  "klanten-opvolgen-geen-reactie",
];

export const metadata = {
  title: {
    absolute: "Starten als freelancer vanuit huis | Takwijzer",
  },
  description:
    "Ontdek hoe je als freelancer vanuit huis kunt beginnen, welke diensten je kunt aanbieden en hoe je jouw eerste klanten vindt.",
  alternates: {
    canonical: "https://takwijzer.nl/freelancen",
  },
  openGraph: {
    title: "Starten als freelancer vanuit huis | Takwijzer",
    description:
      "Ontdek hoe je als freelancer vanuit huis kunt beginnen, welke diensten je kunt aanbieden en hoe je jouw eerste klanten vindt.",
    url: "https://takwijzer.nl/freelancen",
  },
};

export default async function Page() {
  const gidsen = await Promise.all(UITGELICHTE_SLUGS.map((slug) => getArtikel(slug)));
  const uitgelichteGidsen = gidsen
    .filter(Boolean)
    .map((a) => ({ article: a.article }));

  return <FreelancenClient uitgelichteGidsen={uitgelichteGidsen} />;
}
