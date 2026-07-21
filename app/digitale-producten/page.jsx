import DigitaleProductenClient from "./DigitaleProductenClient";

export const metadata = {
  title: {
    absolute: "Digitale producten maken en verkopen | Takwijzer",
  },
  description:
    "Ontdek hoe je digitale producten kunt bedenken, maken en online verkopen zonder fysieke voorraad of verzending.",
  alternates: {
    canonical: "https://takwijzer.nl/digitale-producten",
  },
  openGraph: {
    title: "Digitale producten maken en verkopen | Takwijzer",
    description:
      "Ontdek hoe je digitale producten kunt bedenken, maken en online verkopen zonder fysieke voorraad of verzending.",
    url: "https://takwijzer.nl/digitale-producten",
  },
};

export default function Page() {
  return <DigitaleProductenClient />;
}
