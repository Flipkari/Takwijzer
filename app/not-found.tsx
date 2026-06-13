import Link from "next/link";
import { ButtonLink } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-6 pt-24">
      <div className="text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-dark">
          404
        </span>
        <h1 className="mt-4 text-balance text-4xl font-bold text-forest md:text-5xl">
          Deze pagina bestaat (nog) niet
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-forest/70">
          De pagina die je zoekt konden we niet vinden. Keer terug naar de start
          en kies een andere richting.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Terug naar home</ButtonLink>
          <Link
            href="/#vakgebieden"
            className="focus-ring inline-flex items-center rounded-full border border-forest/20 px-6 py-3 font-semibold text-forest transition-colors hover:bg-forest/5"
          >
            Bekijk de vakgebieden
          </Link>
        </div>
      </div>
    </section>
  );
}
