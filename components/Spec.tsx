export function SpecBlock({
  id,
  name,
  fn,
  does,
  doesNot,
  requires,
}: {
  id: string;
  name: string;
  fn: string;
  does: string[];
  doesNot: string[];
  requires: string[];
}) {
  return (
    <section id={id.toLowerCase()} className="scroll-mt-24 border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-12 md:px-8 md:py-14">
        <div className="md:col-span-4">
          <p className="font-mono text-[11px] tracking-[0.22em] text-gold">{id}</p>
          <h2 className="display mt-3 text-3xl leading-none text-ivory md:text-4xl">{name}</h2>
          <p className="mt-5 text-[14px] leading-6 text-ivory-dim">{fn}</p>
        </div>
        <div className="grid gap-8 md:col-span-8 md:grid-cols-3">
          <SpecCol label="Does" items={does} />
          <SpecCol label="Does not" items={doesNot} />
          <SpecCol label="Requires" items={requires} />
        </div>
      </div>
    </section>
  );
}

function SpecCol({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">{label}</p>
      <ul className="mt-3 space-y-3 text-[13px] leading-6 text-ivory-dim">
        {items.map((item) => (
          <li key={item} className="border-t border-line pt-3">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Matrix({
  rows,
}: {
  rows: { key: string; value: string }[];
}) {
  return (
    <div className="border-t border-line">
      {rows.map((row) => (
        <div
          key={row.key}
          className="grid gap-2 border-b border-line py-3 md:grid-cols-12 md:gap-6"
        >
          <p className="font-mono text-[11px] tracking-[0.08em] text-gold md:col-span-3">
            {row.key}
          </p>
          <p className="text-[14px] leading-6 text-ivory-dim md:col-span-9">{row.value}</p>
        </div>
      ))}
    </div>
  );
}
