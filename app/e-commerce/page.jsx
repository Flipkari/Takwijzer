import EcommerceClient from "./EcommerceClient";

export const metadata = {
  title: {
    absolute: "Starten met e-commerce: mogelijkheden en stappen | Takwijzer",
  },
  description:
    "Ontdek hoe je kunt starten met e-commerce, welke verdienmodellen er zijn en welke stappen je als beginner kunt zetten.",
  alternates: {
    canonical: "https://takwijzer.nl/e-commerce",
  },
  openGraph: {
    title: "Starten met e-commerce: mogelijkheden en stappen | Takwijzer",
    description:
      "Ontdek hoe je kunt starten met e-commerce, welke verdienmodellen er zijn en welke stappen je als beginner kunt zetten.",
    url: "https://takwijzer.nl/e-commerce",
  },
};

export default function Page() {
  return <EcommerceClient />;
}
