import type { Metadata } from "next";
import { PageHead } from "@/components/Chrome";
import {
  DiagramPlate,
  IsolationMap,
  OnChainDiamond,
  RequestPath,
  ValidatorDuty,
} from "@/components/Diagrams";

export const metadata: Metadata = {
  title: "Maps",
};

const SYS = ["SIGN", "EXEC", "CTRL", "VAL", "ATTEST"] as const;

type Verb = "calls" | "admits" | "never" | "records" | "uses" | "self" | "signs";

const CELLS: Record<
  (typeof SYS)[number],
  Record<(typeof SYS)[number], { v: Verb; n?: string }>
> = {
  SIGN: {
    SIGN: { v: "self", n: "policy + threshold; no assembled key" },
    EXEC: { v: "never", n: "constructs" },
    CTRL: { v: "never", n: "admits" },
    VAL: { v: "signs", n: "duty only" },
    ATTEST: { v: "records", n: "emit" },
  },
  EXEC: {
    SIGN: { v: "calls", n: "never signs" },
    EXEC: { v: "self", n: "simulate / construct" },
    CTRL: { v: "never", n: "CTRL admits" },
    VAL: { v: "never" },
    ATTEST: { v: "records", n: "emit" },
  },
  CTRL: {
    SIGN: { v: "admits" },
    EXEC: { v: "admits" },
    CTRL: { v: "self", n: "emergency ⊂ cannot add risk" },
    VAL: { v: "admits" },
    ATTEST: { v: "records", n: "emit" },
  },
  VAL: {
    SIGN: { v: "uses", n: "duty via SIGN" },
    EXEC: { v: "never" },
    CTRL: { v: "never", n: "CTRL admits" },
    VAL: { v: "self", n: "attest / propose" },
    ATTEST: { v: "records", n: "emit" },
  },
  ATTEST: {
    SIGN: { v: "records" },
    EXEC: { v: "records" },
    CTRL: { v: "records" },
    VAL: { v: "records" },
    ATTEST: { v: "self", n: "examinable artifacts" },
  },
};

function Caption({ proves, withholds }: { proves: string; withholds: string }) {
  return (
    <figcaption className="mt-5 grid gap-6 border-t border-line pt-5 md:grid-cols-2">
      <div>
        <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
          Proves
        </p>
        <p className="mt-2 text-[13px] leading-6 text-ivory-dim">{proves}</p>
      </div>
      <div>
        <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
          Withholds
        </p>
        <p className="mt-2 text-[13px] leading-6 text-ivory-dim">{withholds}</p>
      </div>
    </figcaption>
  );
}

export default function MapsPage() {
  return (
    <>
      <PageHead
        id="MAPS"
        kicker="Composition · drawings"
        title="Maps"
        lead="Four drawings and one matrix. What the path is, where isolation sits, how the on-chain surface is cut, how a validator duty is signed. Captions state what is proven and what is withheld."
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-12 md:px-8">
          <div>
            <DiagramPlate id="MAP-A" title="Request path">
              <RequestPath />
            </DiagramPlate>
            <Caption
              proves="A request is linear. CTRL admits or drops. EXEC simulates and constructs; it does not sign. SIGN applies policy and threshold or there is no signature. Broadcast is isolated. ATTEST records after the fact."
              withholds="Threshold t-of-n, policy predicates, host geography, private capacity, and any client identity."
            />
          </div>

          <div>
            <DiagramPlate id="MAP-B" title="Isolation map">
              <IsolationMap />
            </DiagramPlate>
            <Caption
              proves="Public ingress, policy/CTRL, and EXEC construction are distinct segments. SIGN is unreachable from ingress. No assembled key exists on the signing segment. Broadcast is isolated egress."
              withholds="Segment addressing, hardware vendor/model, node locations, and facility mathematics."
            />
          </div>

          <div>
            <DiagramPlate id="MAP-C" title="On-chain diamond">
              <OnChainDiamond />
            </DiagramPlate>
            <Caption
              proves="EIP-2535 is the single entry. Facets: Access, Risk, Emergency, Domain. Storage is EIP-7201 namespaced. diamondCut is timelocked. Emergency freezes, repays, or revokes — it cannot add exposure."
              withholds="Facet addresses, role holders, timelock duration, and cut history."
            />
          </div>

          <div>
            <DiagramPlate id="MAP-D" title="Validator duty path">
              <ValidatorDuty />
            </DiagramPlate>
            <Caption
              proves="Duty clock enters SIGN. Slashing-db is inside that boundary. Threshold sign follows the check. Double-vote and surround-vote fail closed. Attest/propose is the duty out. Keys are not assembled."
              withholds="Client versions, peer topology, duty schedule, and threshold parameters."
            />
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
          <p className="kicker">System mapping</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-3xl text-ivory md:text-4xl">
              Who calls, who admits, who never
            </h2>
            <span className="font-mono text-[11px] tracking-[0.2em] text-gold">
              MTX-5
            </span>
          </div>
          <p className="measure mt-5 text-[14px] leading-7 text-ivory-dim">
            Rows are the actor. Columns are the object. EXEC never signs. SIGN
            never constructs. CTRL admits. ATTEST records. VAL uses SIGN.
            Emergency is a subset of CTRL and cannot add risk.
          </p>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[720px] border-t border-line text-left">
              <caption className="sr-only">
                System mapping matrix for SIGN, EXEC, CTRL, VAL, and ATTEST.
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th className="py-3 pr-3 font-mono text-[10px] font-normal tracking-[0.16em] text-ivory-mute uppercase">
                    From \ To
                  </th>
                  {SYS.map((col) => (
                    <th
                      key={col}
                      className="px-3 py-3 font-mono text-[11px] font-normal tracking-[0.16em] text-gold"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SYS.map((row) => (
                  <tr key={row} className="border-b border-line align-top">
                    <th className="py-4 pr-3 font-mono text-[11px] font-normal tracking-[0.16em] text-gold">
                      {row}
                    </th>
                    {SYS.map((col) => {
                      const cell = CELLS[row][col];
                      return (
                        <td key={col} className="px-3 py-4">
                          <p className="font-mono text-[11px] tracking-[0.08em] text-ivory">
                            {cell.v}
                          </p>
                          {cell.n ? (
                            <p className="mt-1 text-[11px] leading-4 text-ivory-mute">
                              {cell.n}
                            </p>
                          ) : null}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
