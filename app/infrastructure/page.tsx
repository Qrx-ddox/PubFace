import type { Metadata } from "next";
import { PageHead } from "@/components/Chrome";
import { SpecBlock } from "@/components/Spec";
import { SYSTEMS } from "@/lib/systems";

export const metadata: Metadata = {
  title: "Infrastructure",
};

export default function InfrastructurePage() {
  return (
    <>
      <PageHead
        id="INFRA"
        kicker="Systems · does / does not / requires"
        title="Infrastructure"
        lead="Five named systems. Each has a function, a refusal list, and operating prerequisites. This is the public contract of the platform — not a yield, not a facility term sheet."
      />
      {SYSTEMS.map((sys) => (
        <SpecBlock
          key={sys.id}
          id={sys.id}
          name={sys.name}
          fn={sys.fn}
          does={sys.does}
          doesNot={sys.doesNot}
          requires={sys.requires}
        />
      ))}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-12 md:px-8">
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.22em] text-gold">HIST</p>
            <h2 className="display mt-3 text-3xl leading-none text-ivory">
              Operating history
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-[14px] leading-7 text-ivory-dim">
              Management-represented operating history — not a promise, not a
              projection, not a solicitation — includes infrastructure that has
              secured more than $7 billion in staked assets across eight
              networks, 1,300+ validators, zero slashing events, and validator
              uptime represented at 99.9%+. Figures are historical and
              represented by management. They are not a guarantee of future
              performance, capacity, or availability.
            </p>
            <p className="mt-6 text-[13px] leading-6 text-ivory-mute">
              Classified operating parameters (threshold values, hardware
              identity, node geography, private capacity) are not on this
              profile. Request via info@qorex.sh.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
