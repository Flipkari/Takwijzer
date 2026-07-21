import AppsAiClient from "./AppsAiClient";

export const metadata = {
  title: {
    absolute: "Geld verdienen met apps en AI | Takwijzer",
  },
  description:
    "Ontdek praktische manieren om apps en AI-tools te gebruiken voor online werk, diensten en digitale verdienmodellen.",
  alternates: {
    canonical: "https://takwijzer.nl/apps-en-ai",
  },
  openGraph: {
    title: "Geld verdienen met apps en AI | Takwijzer",
    description:
      "Ontdek praktische manieren om apps en AI-tools te gebruiken voor online werk, diensten en digitale verdienmodellen.",
    url: "https://takwijzer.nl/apps-en-ai",
  },
};

export default function Page() {
  return <AppsAiClient />;
}
