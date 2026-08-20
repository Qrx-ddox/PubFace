import Link from "next/link";
import { STANDARDS, SYSTEMS } from "@/lib/systems";

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <p className="kicker">Public profile · not an offer</p>
          <h1 className="display mt-6 text-[18vw] leading-[0.8] tracking-[-0.04em] text-ivory sm:text-[9rem] md:text-[11rem]">
            Qorex
          </h1>
          <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
            <p className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase md:col-span-3">
              What this is
            </p>
            <p className="measure text-[16px] leading-7 text-ivory-dim md:col-span-7">
              Privately structured digital-asset infrastructure. Five systems:
              encrypted custody and signing, execution and routing, a risk
              control plane, validator operations, and compliance attestation.
              This page is an index. It is not a solicitation and not a document
              dump.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          <div className="mb-4 flex items-baseline justify-between">
            <p className="kicker">Systems</p>
            <Link
              href="/infrastructure/"
              className="font-mono text-[10px] tracking-[0.16em] text-gold uppercase no-underline hover:text-gold-2"
            >
              Full spec →
            </Link>
          </div>
          <ul>
            {SYSTEMS.map((sys) => (
              <li key={sys.id} className="border-t border-line">
                <Link
                  href={`/infrastructure/#${sys.id.toLowerCase()}`}
                  className="grid items-start gap-2 py-5 no-underline hover:text-ivory md:grid-cols-12"
                >
                  <span className="font-mono text-[12px] tracking-[0.18em] text-gold md:col-span-2">
                    {sys.id}
                  </span>
                  <span className="display text-2xl leading-none text-ivory md:col-span-4">
                    {sys.name}
                  </span>
                  <span className="text-[13px] leading-6 text-ivory-dim md:col-span-6">
                    {sys.fn}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          <p className="kicker">Standards in the stack</p>
          <p className="measure mt-4 text-[14px] leading-6 text-ivory-mute">
            Engineering facts. Not badges. Implementation detail beyond this
            list is under authorization.
          </p>
          <div className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {STANDARDS.map((row) => (
              <div key={row.key} className="bg-ink p-5">
                <p className="font-mono text-[11px] tracking-[0.12em] text-gold">
                  {row.key}
                </p>
                <p className="mt-3 text-[13px] leading-6 text-ivory-dim">{row.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-12 md:px-8">
          <div className="md:col-span-4">
            <p className="kicker">Facts</p>
            <dl className="mt-6 space-y-4 font-mono text-[12px] leading-6">
              <div>
                <dt className="text-ivory-mute">Correspondence</dt>
                <dd>
                  <a href="mailto:info@qorex.sh" className="text-ivory no-underline hover:text-gold-2">
                    info@qorex.sh
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-ivory-mute">Director / Co-Founder &amp; CTO</dt>
                <dd>
                  Daniel Nielsen ·{" "}
                  <a href="mailto:d@qorex.sh" className="text-ivory no-underline hover:text-gold-2">
                    d@qorex.sh
                  </a>
                  · Chicago
                </dd>
              </div>
              <div>
                <dt className="text-ivory-mute">Authorized materials</dt>
                <dd className="text-ivory-dim">
                  qorex.sh is authorized-access only. Nothing on this profile
                  opens that gate.
                </dd>
              </div>
            </dl>
          </div>
          <div className="border-t border-line pt-8 md:col-span-8 md:border-t-0 md:border-l md:pl-10 md:pt-0">
            <p className="kicker">Boundary</p>
            <p className="measure mt-5 text-[14px] leading-7 text-ivory-dim">
              Scale figures, if stated elsewhere on this site, are
              management-represented operating history. They are not a
              guarantee of principal, return, capacity, uptime, or future
              performance. Facility terms, client identities, and classified
              parameters are not published here.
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
