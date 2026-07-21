import { notFound } from "next/navigation";
import { getAlleSlugs, getArtikel, getGerelateerdeArtikelen } from "@/lib/artikelen";
import { ROUTES } from "@/lib/routes";
import ArtikelTemplate from "@/components/artikelen/ArtikelTemplate";

export function generateStaticParams() {
  return getAlleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const artikel = await getArtikel(params.slug);
  if (!artikel) return {};

  const { title, description, slug } = artikel.article;
  const url = `https://takwijzer.nl/${slug}`;

  return {
    title: { absolute: `${title} | Takwijzer` },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  };
}

export default async function ArtikelPagina({ params }) {
  const artikel = await getArtikel(params.slug);
  if (!artikel) notFound();

  const { article, Content } = artikel;
  const hoofdroute = ROUTES.find((r) => r.sleutel === article.mainRoute);
  const gerelateerd = await getGerelateerdeArtikelen(article.mainRoute, article.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    author: { "@type": "Organization", name: article.author },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: `https://takwijzer.nl/${article.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArtikelTemplate article={article} hoofdroute={hoofdroute} gerelateerd={gerelateerd}>
        <Content />
      </ArtikelTemplate>
    </>
  );
}
