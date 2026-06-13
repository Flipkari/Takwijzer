import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fields, getField } from "@/data/fields";
import { FieldIconSvg } from "@/components/icons";
import { FieldArt } from "@/components/illustrations/FieldArt";
import { ProsCons } from "@/components/ProsCons";
import { Steps } from "@/components/Steps";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return fields.map((f) => ({ slug: f.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const field = getField(params.slug);
  if (!field) return { title: "Vakgebied niet gevonden" };
  return {
    title: `${field.name} — ${field.tagline}`,
    description: field.blurb,
    openGraph: {
      title: `${field.name} — ${field.tagline}`,
      description: field.blurb,
    },
  };
}

export default function FieldPage({ params }: { params: { slug: string } }) {
  const field = getField(params.slug);
  if (!field) notFound();

  const index = fields.findIndex((f) => f.slug === field.slug);
  const next = fields[(index + 1) % fields.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `Beginnen met ${field.name}`,
    description: field.description,
    step: field.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.body,
    })),
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pb-12 pt-32 md:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-cream-dark/60 to-cream" />
          <div
            className="absolute -top-24 left-1/2 h-80 w-[620px] -translate-x-1/2 rounded-full blur-3xl"
            style={{ backgroundColor: `${field.color}26` }}
          />
        </div>

        <div className="container-page">
          <nav
            aria-label="Kruimelpad"
            className="mb-8 flex items-center gap-2 text-sm text-forest/50"
          >
            <Link href="/" className="transition-colors hover:text-forest">
              Home
            </Link>
            <span aria-hidden>/</span>
            <Link href="/#vakgebieden" className="transition-colors hover:text-forest">
              Vakgebieden
            </Link>
            <span aria-hidden>/</span>
            <span className="text-forest/80">{field.name}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="max-w-2xl">
              <div
                className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl"
                style={{ backgroundColor: `${field.color}1F`, color: field.color }}
              >
                <FieldIconSvg name={field.icon} className="h-8 w-8" />
              </div>
              <h1 className="text-balance text-4xl leading-[1.08] text-forest sm:text-5xl md:text-6xl">
                {field.name}
              </h1>
              <p className="mt-3 text-xl font-medium" style={{ color: field.color }}>
                {field.tagline}
              </p>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-forest/75">
                {field.description}
              </p>
            </div>

            <Reveal delay={0.1} className="hidden lg:block">
              <div className="relative rounded-[2rem] border border-forest/10 bg-cream/60 p-6 shadow-soft backdrop-blur-sm">
                <FieldArt icon={field.icon} color={field.color} className="h-56 w-full" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Voor wie */}
      <section className="py-10">
        <div className="container-page">
          <Reveal>
            <div className="rounded-3xl border border-forest/10 bg-cream-dark/40 p-8 md:p-10">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-dark">
                Voor wie is dit?
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {field.forWho.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-forest/80">
                    <span
                      className="mt-1.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-cream"
                      style={{ backgroundColor: field.color }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    <span className="text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Voor- en nadelen */}
      <section className="py-10">
        <div className="container-page">
          <ProsCons pros={field.pros} cons={field.cons} accent={field.color} />
        </div>
      </section>

      {/* Stappenplan */}
      <section className="py-14 md:py-20">
        <div className="container-page">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-dark">
                Stappenplan
              </span>
              <h2 className="mt-2 text-3xl font-bold text-forest md:text-4xl">
                Zo begin je met {field.name}
              </h2>
              <p className="mt-3 text-pretty leading-relaxed text-forest/70">
                Een rustig pad voor beginners. Geen beloftes — wel een heldere
                volgorde om vandaag te starten.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 max-w-2xl">
            <Steps steps={field.steps} accent={field.color} />
          </div>
        </div>
      </section>

      {/* Volgende vakgebied */}
      <section className="py-10">
        <div className="container-page">
          <Link
            href={`/vakgebieden/${next.slug}`}
            className="focus-ring group flex flex-col items-start justify-between gap-4 rounded-3xl border border-forest/10 bg-cream-dark/50 p-8 transition-colors hover:bg-cream-dark sm:flex-row sm:items-center"
          >
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-sage-dark">
                Volgend vakgebied
              </span>
              <p className="mt-1 text-2xl font-bold text-forest">{next.name}</p>
            </div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-forest/15 transition-all group-hover:translate-x-1 group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        </div>
      </section>
    </article>
  );
}
