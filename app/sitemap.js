import { getAlleSlugs } from "@/lib/artikelen";

const baseUrl = "https://takwijzer.nl";

export default function sitemap() {
  const vastePaginas = [
    { url: baseUrl },
    { url: `${baseUrl}/affiliate-marketing` },
    { url: `${baseUrl}/apps-en-ai` },
    { url: `${baseUrl}/bloggen-en-seo` },
    { url: `${baseUrl}/contact` },
    { url: `${baseUrl}/digitale-producten` },
    { url: `${baseUrl}/disclaimer` },
    { url: `${baseUrl}/e-commerce` },
    { url: `${baseUrl}/freelancen` },
    { url: `${baseUrl}/over-ons` },
    { url: `${baseUrl}/privacy` },
  ];

  // Artikelen (content/artikelen/*.mdx) automatisch meenemen — nieuwe
  // artikelen verschijnen zo vanzelf in de sitemap, zonder deze lijst
  // handmatig te hoeven bijwerken.
  const artikelen = getAlleSlugs().map((slug) => ({ url: `${baseUrl}/${slug}` }));

  return [...vastePaginas, ...artikelen];
}
