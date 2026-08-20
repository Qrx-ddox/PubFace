import Link from "next/link";
import { PlateMark } from "@/components/Chrome";
import { DiagramPlate, RequestPathReduced } from "@/components/Diagrams";
import { SYSTEMS } from "@/lib/systems";

const PLATES = [
  { href: "/maps/", label: "Maps", id: "MAPS" },
  { href: "/infrastructure/", label: "Infrastructure", id: "INFRA" },
  { href: "/architecture/", label: "Architecture", id: "ARCH" },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-8 md:px-8 md:pt-14 md:pb-10">
          <PlateMark id="IDX-01" />
          <h1 className="display mt-8 text-[22vw] leading-[0.72] tracking-[0.02em] text-ivory sm:text-[10rem] md:text-[12rem]">
            QOREX
          </h1>
          <p className="measure mt-8 text-[16px] leading-7 text-ivory-dim">
            Privately structured digital-asset infrastructure. Five systems;
            signing is the constraint.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] tracking-[0.2em] text-gold">
            {SYSTEMS.map((sys) => (
              <span key={sys.id}>{sys.id}</span>
            ))}
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <p className="kicker">Contents</p>
            <Link
              href="/infrastructure/"
              className="font-mono text-[10px] tracking-[0.16em] text-gold uppercase no-underline hover:text-gold-2"
            >
              Full spec →
            </Link>
          </div>
          <ol>
            {SYSTEMS.map((sys, i) => (
              <li key={sys.id} className="border-t border-line last:border-b">
                <Link
                  href={`/infrastructure/#${sys.id.toLowerCase()}`}
                  className="grid items-baseline gap-2 py-5 no-underline hover:text-ivory md:grid-cols-12"
                >
                  <span className="font-mono text-[11px] tracking-[0.2em] text-gold md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[13px] tracking-[0.16em] text-ivory md:col-span-2">
                    {sys.id}
                  </span>
                  <span className="display text-2xl leading-none text-ivory md:col-span-4">
                    {sys.name}
                  </span>
                  <span className="text-[13px] leading-6 text-ivory-dim md:col-span-5">
                    {sys.fn}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
            <p className="kicker">Request path</p>
            <p className="font-mono text-[10px] tracking-[0.16em] text-ivory-mute uppercase">
              CTRL and SIGN may reject
            </p>
          </div>
          <DiagramPlate id="MAP-A / REDUCED" title="Ingress → attest">
            <RequestPathReduced />
          </DiagramPlate>
          <nav className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
            {PLATES.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group no-underline"
              >
                <span className="block font-mono text-[10px] tracking-[0.2em] text-gold">
                  {p.id}
                </span>
                <span className="display mt-1 block text-2xl leading-none text-ivory group-hover:text-gold-2">
                  {p.label} →
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-12 md:px-8">
          <div className="md:col-span-4">
            <p className="kicker">Correspondence</p>
            <dl className="mt-6 space-y-4 font-mono text-[12px] leading-6">
              <div>
                <dt className="text-ivory-mute">General</dt>
                <dd>
                  <a
                    href="mailto:info@qorex.sh"
                    className="text-ivory no-underline hover:text-gold-2"
                  >
                    info@qorex.sh
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-ivory-mute">Director / Co-Founder &amp; CTO</dt>
                <dd>
                  Daniel Nielsen ·{" "}
                  <a
                    href="mailto:d@qorex.sh"
                    className="text-ivory no-underline hover:text-gold-2"
                  >
                    d@qorex.sh
                  </a>
                  · Chicago
                </dd>
              </div>
            </dl>
          </div>
          <div className="border-t border-line pt-8 md:col-span-8 md:border-t-0 md:border-l md:pl-10 md:pt-0">
            <p className="kicker">Boundary</p>
            <p className="measure mt-5 text-[14px] leading-7 text-ivory-dim">
              This page is an index. It is not an offer, a solicitation, or a
              document dump. Scale figures, if stated elsewhere, are
              management-represented operating history — not a guarantee.
              Classified parameters stay classified.
            </p>
            <p className="mt-6">
              <Link
                href="/legal/"
                className="font-mono text-[10px] tracking-[0.16em] text-gold uppercase no-underline hover:text-gold-2"
              >
                Legal notice →
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
