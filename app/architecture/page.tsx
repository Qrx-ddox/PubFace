import type { Metadata } from "next";
import { PageHead } from "@/components/Chrome";
import {
  DiagramPlate,
  OnChainDiamond,
  RequestPath,
} from "@/components/Diagrams";
import { Matrix } from "@/components/Spec";
import { STANDARDS } from "@/lib/systems";

export const metadata: Metadata = {
  title: "Architecture",
};

const THEMES = [
  {
    id: "01",
    name: "Encrypted custody and the signing pipeline",
    body: "SIGN is the constraint the rest of the platform is built around. A request crosses isolated ingress, is translated at a single-purpose boundary, and is evaluated by policy that cannot be switched off in software. Only then do independent nodes run a threshold protocol. Intermediate states are not observable by the orchestration layer. Session keys are ephemeral. If policy or slashing checks fail, there is no signature.",
  },
  {
    id: "02",
    name: "Execution infrastructure",
    body: "EXEC constructs and routes. It does not sign. Pre-execution simulation against forked state kills non-viable paths before they reach SIGN. Adapters exist per family (EVM, zkEVM, Solana); the operator states intent, not a signing scheme. Quality after settlement is recorded. Inclusion, ordering, and venue outcome remain market-dependent and are not guaranteed.",
  },
  {
    id: "03",
    name: "Security architecture",
    body: "The threat model assumes compromise of any single host, operator, or segment. Each boundary presents a different surface. Signing infrastructure is unreachable from public ingress. Upgrade authority is timelocked and role-separated. Emergency controls freeze, repay, or revoke — they do not add exposure. Verification (Foundry fuzz and invariants, static analysis, adversarial review, forked-state simulation) is a merge gate.",
  },
  {
    id: "04",
    name: "Encryption and compliance as co-designed systems",
    body: "ATTEST is not a department bolted onto SIGN. Authorization, threshold, and examinable logs are properties of the protocol. What must be proven to a counterparty or an examiner is proven from artifacts. Classified parameters stay classified; this page does not enumerate them.",
  },
];

const COMPOSE = [
  {
    key: "Request path",
    value:
      "Ingress → isolation boundary → CTRL admission → EXEC construct/simulate → SIGN policy + threshold → isolated broadcast → ATTEST record.",
  },
  {
    key: "Key path",
    value:
      "Ceremony → shard seal → duty or transaction sign → no assemble → no export. Recovery is a second ceremony, not a file restore.",
  },
  {
    key: "On-chain surface",
    value:
      "EIP-2535 diamond as canonical entry. Facets for access, risk, emergency, and domain logic. EIP-7201 namespaced storage. diamondCut is timelocked. Emergency cannot open risk.",
  },
  {
    key: "Validator path",
    value:
      "Duty clock → slashing-db check inside the signing boundary → threshold sign → attest/propose. Failover does not move assembled keys.",
  },
  {
    key: "What is withheld",
    value:
      "Threshold t-of-n, hardware vendor/model, node locations, private capacity, facility mathematics, and any client identity. Available under authorization only.",
  },
];

export default function ArchitecturePage() {
  return (
    <>
      <PageHead
        id="ARCH"
        kicker="Composition · Co-Architecture"
        title="Architecture"
        lead="Four themes. One rule: encryption, policy, execution, and operations are designed together or they are not designed. Below is composition, not a brochure."
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl space-y-10 px-5 py-12 md:px-8">
          <DiagramPlate id="MAP-A" title="Request path">
            <RequestPath />
          </DiagramPlate>
          <DiagramPlate id="MAP-C" title="On-chain diamond">
            <OnChainDiamond />
          </DiagramPlate>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          {THEMES.map((theme) => (
            <article
              key={theme.id}
              className="grid gap-4 border-t border-line py-10 md:grid-cols-12"
            >
              <p className="font-mono text-[11px] tracking-[0.22em] text-gold md:col-span-2">
                {theme.id}
              </p>
              <div className="md:col-span-10">
                <h2 className="display text-3xl leading-none text-ivory">
                  {theme.name}
                </h2>
                <p className="measure mt-5 text-[15px] leading-7 text-ivory-dim">
                  {theme.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
          <p className="kicker">Composition</p>
          <h2 className="display mt-4 text-3xl text-ivory">How the systems connect</h2>
          <div className="mt-8">
            <Matrix rows={COMPOSE} />
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
          <p className="kicker">Standards</p>
          <h2 className="display mt-4 text-3xl text-ivory">Implemented, not cited</h2>
          <div className="mt-8">
            <Matrix rows={STANDARDS} />
          </div>
        </div>
      </section>
    </>
  );
}
