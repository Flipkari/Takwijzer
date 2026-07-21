import BloggenSeoClient from "./BloggenSeoClient";

export const metadata = {
  title: {
    absolute: "Bloggen en SEO: bouw duurzaam online bereik op | Takwijzer",
  },
  description:
    "Leer hoe bloggen en SEO samenwerken om bezoekers aan te trekken en stap voor stap een duurzaam online bereik op te bouwen.",
  alternates: {
    canonical: "https://takwijzer.nl/bloggen-en-seo",
  },
  openGraph: {
    title: "Bloggen en SEO: bouw duurzaam online bereik op | Takwijzer",
    description:
      "Leer hoe bloggen en SEO samenwerken om bezoekers aan te trekken en stap voor stap een duurzaam online bereik op te bouwen.",
    url: "https://takwijzer.nl/bloggen-en-seo",
  },
};

export default function Page() {
  return <BloggenSeoClient />;
}
