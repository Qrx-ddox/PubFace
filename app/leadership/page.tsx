import type { Metadata } from "next";
import { PageHead } from "@/components/Chrome";
import { Matrix } from "@/components/Spec";

export const metadata: Metadata = {
  title: "Leadership",
};

const ROWS = [
  { key: "Name", value: "Daniel Nielsen" },
  { key: "Role", value: "Director / Co-Founder & Chief Technology Officer" },
  { key: "Seat", value: "Chicago" },
  { key: "Mail", value: "d@qorex.sh" },
  {
    key: "Owns",
    value:
      "Architecture across SIGN, EXEC, CTRL, VAL, and ATTEST. Modular contract surface (EIP-2535 / EIP-7201), zkEVM paths, multi-network execution, validator operations.",
  },
  {
    key: "Does not",
    value:
      "This page does not invent a biography, prior employers, education, or performance record. Further material is provided under authorization.",
  },
];

export default function LeadershipPage() {
  return (
    <>
      <PageHead
        id="LEAD"
        kicker="Directory · operational fact"
        title="Leadership"
        lead="One public principal. Title, seat, mail, and system ownership. Nothing else is fabricated here."
      />
      <section>
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
          <p className="display text-5xl leading-none text-ivory md:text-7xl">
            Daniel Nielsen
          </p>
          <p className="mt-4 font-mono text-[12px] tracking-[0.14em] text-gold uppercase">
            Director / Co-Founder &amp; CTO · Chicago
          </p>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] tracking-[0.2em] text-gold">
            <span>SIGN</span>
            <span>EXEC</span>
            <span>CTRL</span>
            <span>VAL</span>
            <span>ATTEST</span>
          </p>
          <div className="mt-10">
            <Matrix rows={ROWS} />
          </div>
          <p className="measure mt-10 text-[14px] leading-7 text-ivory-dim">
            Correspondence on architecture and authorized review:{" "}
            <a href="mailto:d@qorex.sh" className="text-ivory">
              d@qorex.sh
            </a>
            . General correspondence:{" "}
            <a href="mailto:info@qorex.sh" className="text-ivory">
              info@qorex.sh
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
