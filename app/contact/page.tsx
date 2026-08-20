import type { Metadata } from "next";
import { PageHead } from "@/components/Chrome";
import { Matrix } from "@/components/Spec";

export const metadata: Metadata = {
  title: "Contact",
};

const ROWS = [
  { key: "General", value: "info@qorex.sh" },
  { key: "Director", value: "Daniel Nielsen · d@qorex.sh · Chicago" },
  {
    key: "qorex.sh",
    value:
      "Authorized-access only. Institutional materials are issued under authorization. This public profile does not open that gate and does not host those documents.",
  },
  {
    key: "Do not send",
    value:
      "Retail account requests, unsolicited allocations, or anything that treats this page as a subscription or an offering memorandum.",
  },
  {
    key: "Status",
    value: "This page is not an offer, a solicitation, or a recommendation.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHead
        id="MAIL"
        kicker="Correspondence"
        title="Contact"
        lead="Mail only. No public intake form. No public chat. Authorized materials are not attached here."
      />
      <section>
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
          <div className="grid gap-px bg-line md:grid-cols-2">
            <div className="bg-ink p-8">
              <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                General
              </p>
              <a
                href="mailto:info@qorex.sh"
                className="display mt-4 block text-4xl leading-none text-ivory no-underline hover:text-gold-2 md:text-5xl"
              >
                info@qorex.sh
              </a>
            </div>
            <div className="bg-ink p-8">
              <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                Director
              </p>
              <a
                href="mailto:d@qorex.sh"
                className="display mt-4 block text-4xl leading-none text-ivory no-underline hover:text-gold-2 md:text-5xl"
              >
                d@qorex.sh
              </a>
              <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-ivory-mute uppercase">
                Daniel Nielsen · Chicago
              </p>
            </div>
          </div>
          <div className="mt-12">
            <Matrix rows={ROWS} />
          </div>
        </div>
      </section>
    </>
  );
}
