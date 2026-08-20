import type { Metadata } from "next";
import { PageHead } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "Legal",
};

const CLAUSES = [
  {
    id: "01",
    title: "What this site is",
    body: "An institutional public profile of Qorex. It describes, at a high level, privately structured digital-asset infrastructure: a signing and custody pipeline, execution and routing, a risk control plane, validator operations, and compliance attestation. It is informational.",
  },
  {
    id: "02",
    title: "What this site is not",
    body: "Not an offer to sell. Not a solicitation of an offer to buy. Not a recommendation of any security, digital asset, loan, facility, or other instrument. Not financial, investment, legal, tax, or regulatory advice. Not a prospectus, private-placement memorandum, or marketing deck for a raise.",
  },
  {
    id: "03",
    title: "Operating history",
    body: "Any scale figures or historical statements on this site are management-represented operating history. They are not audited unless separately stated in authorized materials. They are not a guarantee of principal, return, distribution, timing, capacity, uptime, or future performance. Past operation is not indicative of future results.",
  },
  {
    id: "04",
    title: "Authorization",
    body: "Detailed architecture, examination materials, and any private documentation are issued only under authorization. The site at qorex.sh is authorized-access only. Publication of this public profile is not a waiver of confidentiality over any other material.",
  },
  {
    id: "05",
    title: "No reliance on terms",
    body: "Nothing here is a representation that Qorex will transact, allocate, raise, custody, execute, or operate on any particular terms, or at all. Recipients conduct their own diligence and consult their own counsel.",
  },
  {
    id: "06",
    title: "Jurisdiction",
    body: "Registration, licensing, and marketing rules vary by jurisdiction. Recipients are responsible for their own compliance. Qorex does not invite action that would be unlawful where the reader sits.",
  },
];

export default function LegalPage() {
  return (
    <>
      <PageHead
        id="LEGAL"
        kicker="Notice"
        title="Legal"
        lead="Read this as a boundary, not as a disclaimer footer. If a sentence on another page conflicts with this page, this page controls."
      />
      <section>
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          {CLAUSES.map((c) => (
            <article
              key={c.id}
              className="grid gap-4 border-t border-line py-8 md:grid-cols-12"
            >
              <p className="font-mono text-[11px] tracking-[0.22em] text-gold md:col-span-2">
                {c.id}
              </p>
              <div className="md:col-span-10">
                <h2 className="display text-2xl text-ivory">{c.title}</h2>
                <p className="measure mt-3 text-[14px] leading-7 text-ivory-dim">
                  {c.body}
                </p>
              </div>
            </article>
          ))}
          <p className="border-t border-line pt-8 font-mono text-[11px] text-ivory-mute">
            Correspondence:{" "}
            <a href="mailto:info@qorex.sh" className="text-ivory-dim">
              info@qorex.sh
            </a>
            . © Qorex.
          </p>
        </div>
      </section>
    </>
  );
}
