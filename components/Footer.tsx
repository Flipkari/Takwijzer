import Link from "next/link";
import { fields } from "@/data/fields";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 overflow-hidden bg-forest text-cream">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden />
      <div className="container-page relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <Logo className="h-9 w-9" />
              <span className="text-xl font-bold tracking-tight">Takwijzer</span>
            </Link>
            <p className="mt-4 max-w-xs text-pretty leading-relaxed text-cream/70">
              Er zijn veel manieren om online inkomen op te bouwen. Wij geven je
              een eerlijk overzicht — rustig, opbouwend en zonder gouden bergen.
            </p>
          </div>

          <div className="md:col-span-5 md:col-start-6">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-amber-light">
              De vakgebieden
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {fields.map((f) => (
                <li key={f.slug}>
                  <Link
                    href={`/vakgebieden/${f.slug}`}
                    className="text-cream/80 transition-colors hover:text-cream"
                  >
                    {f.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 md:col-start-10">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-amber-light">
              Takwijzer
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <Link href="/over-ons" className="text-cream/80 transition-colors hover:text-cream">
                  Over ons
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream/80 transition-colors hover:text-cream">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/#nieuwsbrief" className="text-cream/80 transition-colors hover:text-cream">
                  Nieuwsbrief
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-8 text-sm text-cream/60 sm:flex-row sm:items-center">
          <p>© {year} Takwijzer. Met geduld gemaakt.</p>
          <p className="max-w-md text-pretty">
            Takwijzer is educatief. Wij geven geen financieel advies — beslissingen
            blijven altijd van jou.
          </p>
        </div>
      </div>
    </footer>
  );
}

function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M16 29V14" stroke="#F5F2EB" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M16 18c-2.4-2-5-2.2-7-1.4M16 15c2.2-2.2 4.8-2.6 6.8-1.8"
        stroke="#7A9E7E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="9" r="6.5" fill="#7A9E7E" />
      <circle cx="11.5" cy="12" r="4" fill="#F5F2EB" opacity="0.9" />
      <circle cx="21" cy="11.5" r="3.6" fill="#C8913A" />
    </svg>
  );
}
