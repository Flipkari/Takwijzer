import dynamic from "next/dynamic";
import S1_Intro from "@/components/sections/S1_Intro";
import S2_Vraag from "@/components/sections/S2_Vraag";
import S3_Takken from "@/components/sections/S3_Takken";
import S5_Eerlijkheid from "@/components/sections/S5_Eerlijkheid";
import S6_Stats from "@/components/sections/S6_Stats";
import S7_Quiz from "@/components/sections/S7_Quiz";

// Zwaarste sectie (horizontale pinned scroll) wordt apart geladen / code-split.
const S4_Verhaal = dynamic(() => import("@/components/sections/S4_Verhaal"), {
  loading: () => <div className="h-screen w-full bg-forest" aria-hidden />,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Takwijzer",
  url: "https://takwijzer.nl",
  description:
    "Ontdek eerlijke manieren om geld te verdienen vanuit huis. 8 bewezen methoden, gratis gidsen, geen hype.",
  inLanguage: "nl-NL",
  publisher: {
    "@type": "Organization",
    name: "Takwijzer",
    url: "https://takwijzer.nl",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <S1_Intro />
      <S2_Vraag />
      <S3_Takken />
      <S4_Verhaal />
      <S5_Eerlijkheid />
      <S6_Stats />
      <S7_Quiz />
    </>
  );
}
