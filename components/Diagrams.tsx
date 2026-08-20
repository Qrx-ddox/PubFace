import type { ReactNode } from "react";

const MONO = "var(--font-num), 'IBM Plex Mono', ui-monospace, monospace";

function ArrowDefs({ p }: { p: string }) {
  return (
    <defs>
      <marker
        id={`${p}-fwd`}
        markerWidth="7"
        markerHeight="7"
        refX="6.2"
        refY="3.5"
        orient="auto"
      >
        <path
          d="M0.5 0.5 L6.2 3.5 L0.5 6.5"
          fill="none"
          stroke="#c4a36a"
          strokeWidth="0.8"
        />
      </marker>
      <marker
        id={`${p}-back`}
        markerWidth="7"
        markerHeight="7"
        refX="6.2"
        refY="3.5"
        orient="auto"
      >
        <path
          d="M0.5 0.5 L6.2 3.5 L0.5 6.5"
          fill="none"
          stroke="#7a7568"
          strokeWidth="0.8"
        />
      </marker>
    </defs>
  );
}

export function DiagramPlate({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <figure className="border border-line bg-ink">
      <div className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-2.5">
        <span className="font-mono text-[10px] tracking-[0.22em] text-gold uppercase">
          {id}
        </span>
        <span className="font-mono text-[10px] tracking-[0.14em] text-ivory-mute uppercase">
          {title}
        </span>
      </div>
      <div className="overflow-x-auto px-2 py-3 md:px-3">{children}</div>
    </figure>
  );
}

function Node({
  x,
  y,
  w,
  h,
  n,
  id,
  sub,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  n: string;
  id: string;
  sub?: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill="#070705"
        stroke="#c4a36a"
        strokeWidth="0.75"
      />
      <text
        x={x + 8}
        y={y + 16}
        fill="#c4a36a"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.16em"
      >
        {n}
      </text>
      <text
        x={x + 8}
        y={y + 32}
        fill="#f3efe4"
        fontFamily={MONO}
        fontSize="11"
        letterSpacing="0.1em"
      >
        {id}
      </text>
      {sub ? (
        <text
          x={x + 8}
          y={y + 46}
          fill="#b7b1a3"
          fontFamily={MONO}
          fontSize="8"
          letterSpacing="0.04em"
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function fwd(p: string) {
  return `url(#${p}-fwd)`;
}
function back(p: string) {
  return `url(#${p}-back)`;
}

/** A. Request path — linear admit, reject from CTRL and SIGN. */
export function RequestPath() {
  const p = "rq";
  const y = 56;
  const h = 56;
  const w = 118;
  const xs = [20, 162, 304, 446, 588, 730, 872];
  const mid = y + h / 2;
  return (
    <svg
      viewBox="0 0 1020 248"
      className="h-auto w-full min-w-[760px]"
      role="img"
      aria-labelledby="rq-title"
    >
      <title id="rq-title">
        Request path: INGRESS to ISOLATION to CTRL admit to EXEC
        simulate/construct to SIGN policy and threshold to BROADCAST to ATTEST
        record. CTRL and SIGN may reject.
      </title>
      <ArrowDefs p={p} />
      <rect width="1020" height="248" fill="#070705" />
      <line
        x1="20"
        y1="36"
        x2="990"
        y2="36"
        stroke="rgba(196,163,106,0.22)"
        strokeWidth="0.6"
      />
      <text
        x="20"
        y="28"
        fill="#7a7568"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.2em"
      >
        REQ-PATH · ADMIT OR DROP · NO SIGNATURE WITHOUT POLICY
      </text>

      <Node x={xs[0]} y={y} w={w} h={h} n="01" id="INGRESS" sub="public" />
      <Node x={xs[1]} y={y} w={w} h={h} n="02" id="ISOLATION" sub="boundary" />
      <Node x={xs[2]} y={y} w={w} h={h} n="03" id="CTRL" sub="admit" />
      <Node x={xs[3]} y={y} w={w} h={h} n="04" id="EXEC" sub="simulate / construct" />
      <Node x={xs[4]} y={y} w={w} h={h} n="05" id="SIGN" sub="policy + threshold" />
      <Node x={xs[5]} y={y} w={w} h={h} n="06" id="BROADCAST" sub="isolated" />
      <Node x={xs[6]} y={y} w={w} h={h} n="07" id="ATTEST" sub="record" />

      {xs.slice(0, 6).map((x, i) => (
        <line
          key={`f-${i}`}
          x1={x + w}
          y1={mid}
          x2={xs[i + 1]}
          y2={mid}
          stroke="#c4a36a"
          strokeWidth="0.75"
          markerEnd={fwd(p)}
        />
      ))}

      {/* CTRL reject back */}
      <path
        d={`M ${xs[2] + w / 2} ${y + h} V 168 H 40`}
        fill="none"
        stroke="#7a7568"
        strokeWidth="0.75"
        strokeDasharray="3 2.5"
        markerEnd={back(p)}
      />
      <text
        x="48"
        y="164"
        fill="#7a7568"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.12em"
      >
        REJECT · CTRL · NO ADMIT
      </text>

      {/* SIGN reject back */}
      <path
        d={`M ${xs[4] + w / 2} ${y + h} V 210 H 40`}
        fill="none"
        stroke="#7a7568"
        strokeWidth="0.75"
        strokeDasharray="3 2.5"
        markerEnd={back(p)}
      />
      <text
        x="48"
        y="206"
        fill="#7a7568"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.12em"
      >
        REJECT · SIGN · NO SIGNATURE
      </text>
    </svg>
  );
}

/** Reduced request path for the home plate. */
export function RequestPathReduced() {
  const p = "rqr";
  const ids = [
    "INGRESS",
    "ISOLATION",
    "CTRL",
    "EXEC",
    "SIGN",
    "BROADCAST",
    "ATTEST",
  ];
  const xs = [16, 156, 296, 436, 576, 716, 856];
  const y = 28;
  return (
    <svg
      viewBox="0 0 1000 88"
      className="h-auto w-full min-w-[640px]"
      role="img"
      aria-labelledby="rqr-title"
    >
      <title id="rqr-title">
        Reduced request path: INGRESS, ISOLATION, CTRL, EXEC, SIGN, BROADCAST,
        ATTEST. CTRL and SIGN may reject.
      </title>
      <ArrowDefs p={p} />
      <rect width="1000" height="88" fill="#070705" />
      {ids.map((id, i) => (
        <g key={id}>
          <text
            x={xs[i]}
            y={y + 14}
            fill="#c4a36a"
            fontFamily={MONO}
            fontSize="8"
            letterSpacing="0.16em"
          >
            {String(i + 1).padStart(2, "0")}
          </text>
          <text
            x={xs[i]}
            y={y + 30}
            fill="#f3efe4"
            fontFamily={MONO}
            fontSize="10"
            letterSpacing="0.1em"
          >
            {id}
          </text>
          {i < ids.length - 1 ? (
            <line
              x1={xs[i] + 92}
              y1={y + 26}
              x2={xs[i + 1] - 8}
              y2={y + 26}
              stroke="#c4a36a"
              strokeWidth="0.7"
              markerEnd={fwd(p)}
            />
          ) : null}
        </g>
      ))}
      <text
        x={xs[2]}
        y={74}
        fill="#7a7568"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.12em"
      >
        REJECT
      </text>
      <text
        x={xs[4]}
        y={74}
        fill="#7a7568"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.12em"
      >
        REJECT
      </text>
      <line
        x1={xs[2] + 18}
        y1={58}
        x2={xs[2] + 18}
        y2={66}
        stroke="#7a7568"
        strokeWidth="0.7"
      />
      <line
        x1={xs[4] + 18}
        y1={58}
        x2={xs[4] + 18}
        y2={66}
        stroke="#7a7568"
        strokeWidth="0.7"
      />
    </svg>
  );
}

/** B. Isolation map — stacked segments; SIGN unreachable from ingress. */
export function IsolationMap() {
  const bands: {
    n: string;
    id: string;
    note: string;
    extra?: string;
    gap?: boolean;
  }[] = [
    { n: "01", id: "PUBLIC INGRESS", note: "reachable" },
    { n: "02", id: "POLICY / CTRL", note: "admit / refuse" },
    { n: "03", id: "EXEC CONSTRUCTION", note: "constructs · no keys" },
    {
      n: "04",
      id: "SIGN",
      note: "UNREACHABLE FROM INGRESS",
      extra: "no assembled key",
      gap: true,
    },
    { n: "05", id: "BROADCAST", note: "isolated egress" },
  ];

  let y = 36;
  const rows: { band: (typeof bands)[number]; y: number; h: number }[] = [];
  for (const band of bands) {
    if (band.gap) y += 22;
    const h = band.extra ? 64 : 48;
    rows.push({ band, y, h });
    y += h + 8;
  }

  return (
    <svg
      viewBox="0 0 1000 360"
      className="h-auto w-full min-w-[720px]"
      role="img"
      aria-labelledby="iso-title"
    >
      <title id="iso-title">
        Isolation map: public ingress, policy/CTRL, EXEC construction, SIGN
        unreachable from ingress with no assembled key, isolated broadcast.
      </title>
      <rect width="1000" height="360" fill="#070705" />
      <text
        x="28"
        y="24"
        fill="#7a7568"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.2em"
      >
        ISO-MAP · SEGMENTATION · SIGN IS NOT ON THE INGRESS NETWORK
      </text>
      <line
        x1="28"
        y1="32"
        x2="972"
        y2="32"
        stroke="rgba(196,163,106,0.22)"
        strokeWidth="0.6"
      />

      {rows.map(({ band, y: by, h }) => (
        <g key={band.n}>
          {band.gap ? (
            <g>
              <line
                x1="28"
                y1={by - 12}
                x2="972"
                y2={by - 12}
                stroke="#7a7568"
                strokeWidth="0.6"
                strokeDasharray="2 3"
              />
              <text
                x="500"
                y={by - 16}
                textAnchor="middle"
                fill="#7a7568"
                fontFamily={MONO}
                fontSize="8"
                letterSpacing="0.16em"
              >
                NO ROUTE FROM INGRESS
              </text>
            </g>
          ) : null}
          <rect
            x="28"
            y={by}
            width="944"
            height={h}
            fill="#070705"
            stroke="#c4a36a"
            strokeWidth="0.75"
          />
          <text
            x="44"
            y={by + 20}
            fill="#c4a36a"
            fontFamily={MONO}
            fontSize="9"
            letterSpacing="0.18em"
          >
            {band.n}
          </text>
          <text
            x="88"
            y={by + 20}
            fill="#f3efe4"
            fontFamily={MONO}
            fontSize="12"
            letterSpacing="0.12em"
          >
            {band.id}
          </text>
          <text
            x="956"
            y={by + 20}
            textAnchor="end"
            fill={band.extra ? "#e6c88a" : "#b7b1a3"}
            fontFamily={MONO}
            fontSize="9"
            letterSpacing="0.1em"
          >
            {band.note}
          </text>
          {band.extra ? (
            <text
              x="88"
              y={by + 42}
              fill="#e6c88a"
              fontFamily={MONO}
              fontSize="10"
              letterSpacing="0.14em"
            >
              {band.extra}
            </text>
          ) : null}
        </g>
      ))}
    </svg>
  );
}

/** C. On-chain diamond — EIP-2535 entry + four facets. */
export function OnChainDiamond() {
  const p = "dm";
  const cx = 500;
  const cy = 188;
  return (
    <svg
      viewBox="0 0 1000 360"
      className="h-auto w-full min-w-[720px]"
      role="img"
      aria-labelledby="dm-title"
    >
      <title id="dm-title">
        On-chain diamond: EIP-2535 entry, facets Access, Risk, Emergency,
        Domain. EIP-7201 namespaced storage. diamondCut is timelocked.
        Emergency cannot add exposure.
      </title>
      <ArrowDefs p={p} />
      <rect width="1000" height="360" fill="#070705" />
      <text
        x="28"
        y="24"
        fill="#7a7568"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.2em"
      >
        DIA-2535 · SINGLE ENTRY · TIMELOCKED CUT · NAMESPACED STORAGE
      </text>
      <line
        x1="28"
        y1="32"
        x2="972"
        y2="32"
        stroke="rgba(196,163,106,0.22)"
        strokeWidth="0.6"
      />

      {/* outer frame */}
      <rect
        x="28"
        y="44"
        width="944"
        height="292"
        fill="none"
        stroke="rgba(196,163,106,0.22)"
        strokeWidth="0.6"
      />

      {/* timelocked cut */}
      <rect
        x="400"
        y="56"
        width="200"
        height="36"
        fill="#070705"
        stroke="#c4a36a"
        strokeWidth="0.75"
      />
      <text
        x="500"
        y="71"
        textAnchor="middle"
        fill="#c4a36a"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.16em"
      >
        diamondCut
      </text>
      <text
        x="500"
        y="84"
        textAnchor="middle"
        fill="#f3efe4"
        fontFamily={MONO}
        fontSize="9"
        letterSpacing="0.12em"
      >
        TIMELOCKED
      </text>
      <line
        x1={cx}
        y1="92"
        x2={cx}
        y2="128"
        stroke="#c4a36a"
        strokeWidth="0.7"
        markerEnd={fwd(p)}
      />

      {/* diamond */}
      <polygon
        points={`${cx},${cy - 56} ${cx + 78},${cy} ${cx},${cy + 56} ${cx - 78},${cy}`}
        fill="#070705"
        stroke="#c4a36a"
        strokeWidth="1"
      />
      <text
        x={cx}
        y={cy - 6}
        textAnchor="middle"
        fill="#c4a36a"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.16em"
      >
        EIP-2535
      </text>
      <text
        x={cx}
        y={cy + 12}
        textAnchor="middle"
        fill="#f3efe4"
        fontFamily={MONO}
        fontSize="11"
        letterSpacing="0.18em"
      >
        ENTRY
      </text>

      {/* Access — north-west */}
      <rect
        x="56"
        y="72"
        width="200"
        height="52"
        fill="#070705"
        stroke="#c4a36a"
        strokeWidth="0.75"
      />
      <text
        x="72"
        y="92"
        fill="#c4a36a"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.16em"
      >
        FACET
      </text>
      <text
        x="72"
        y="110"
        fill="#f3efe4"
        fontFamily={MONO}
        fontSize="12"
        letterSpacing="0.12em"
      >
        ACCESS
      </text>
      <line
        x1="256"
        y1="98"
        x2={cx - 50}
        y2={cy - 20}
        stroke="#c4a36a"
        strokeWidth="0.65"
      />

      {/* Risk — north-east */}
      <rect
        x="744"
        y="72"
        width="200"
        height="52"
        fill="#070705"
        stroke="#c4a36a"
        strokeWidth="0.75"
      />
      <text
        x="760"
        y="92"
        fill="#c4a36a"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.16em"
      >
        FACET
      </text>
      <text
        x="760"
        y="110"
        fill="#f3efe4"
        fontFamily={MONO}
        fontSize="12"
        letterSpacing="0.12em"
      >
        RISK
      </text>
      <line
        x1="744"
        y1="98"
        x2={cx + 50}
        y2={cy - 20}
        stroke="#c4a36a"
        strokeWidth="0.65"
      />

      {/* Domain — south-west */}
      <rect
        x="56"
        y="248"
        width="200"
        height="52"
        fill="#070705"
        stroke="#c4a36a"
        strokeWidth="0.75"
      />
      <text
        x="72"
        y="268"
        fill="#c4a36a"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.16em"
      >
        FACET
      </text>
      <text
        x="72"
        y="286"
        fill="#f3efe4"
        fontFamily={MONO}
        fontSize="12"
        letterSpacing="0.12em"
      >
        DOMAIN
      </text>
      <line
        x1="256"
        y1="274"
        x2={cx - 50}
        y2={cy + 20}
        stroke="#c4a36a"
        strokeWidth="0.65"
      />

      {/* Emergency — south-east */}
      <rect
        x="744"
        y="236"
        width="200"
        height="72"
        fill="#070705"
        stroke="#c4a36a"
        strokeWidth="0.75"
      />
      <text
        x="760"
        y="256"
        fill="#c4a36a"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.16em"
      >
        FACET
      </text>
      <text
        x="760"
        y="274"
        fill="#f3efe4"
        fontFamily={MONO}
        fontSize="12"
        letterSpacing="0.12em"
      >
        EMERGENCY
      </text>
      <text
        x="760"
        y="292"
        fill="#e6c88a"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.08em"
      >
        cannot add exposure
      </text>
      <line
        x1="744"
        y1="272"
        x2={cx + 50}
        y2={cy + 20}
        stroke="#c4a36a"
        strokeWidth="0.65"
      />

      {/* EIP-7201 storage slab */}
      <rect
        x="300"
        y="292"
        width="400"
        height="28"
        fill="#070705"
        stroke="#c4a36a"
        strokeWidth="0.75"
      />
      <text
        x="500"
        y="310"
        textAnchor="middle"
        fill="#f3efe4"
        fontFamily={MONO}
        fontSize="9"
        letterSpacing="0.14em"
      >
        EIP-7201 · NAMESPACED STORAGE
      </text>
      <line
        x1={cx}
        y1={cy + 56}
        x2={cx}
        y2="292"
        stroke="#c4a36a"
        strokeWidth="0.7"
      />
    </svg>
  );
}

/** D. Validator duty path — clock → slashing-db (inside SIGN) → threshold → duty. */
export function ValidatorDuty() {
  const p = "vd";
  return (
    <svg
      viewBox="0 0 1000 260"
      className="h-auto w-full min-w-[720px]"
      role="img"
      aria-labelledby="vd-title"
    >
      <title id="vd-title">
        Validator duty path: clock to slashing-db inside SIGN to threshold sign
        to attest or propose. Fail-closed on double-vote or surround-vote.
      </title>
      <ArrowDefs p={p} />
      <rect width="1000" height="260" fill="#070705" />
      <text
        x="28"
        y="24"
        fill="#7a7568"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.2em"
      >
        VAL-DUTY · SLASHING-DB LIVES INSIDE SIGN · KEYS ARE NOT ASSEMBLED
      </text>
      <line
        x1="28"
        y1="32"
        x2="972"
        y2="32"
        stroke="rgba(196,163,106,0.22)"
        strokeWidth="0.6"
      />

      <Node x={28} y={88} w={140} h={56} n="01" id="CLOCK" sub="slot / epoch" />

      {/* SIGN boundary */}
      <rect
        x="216"
        y="56"
        width="500"
        height="168"
        fill="#070705"
        stroke="#c4a36a"
        strokeWidth="0.9"
      />
      <text
        x="232"
        y="76"
        fill="#c4a36a"
        fontFamily={MONO}
        fontSize="9"
        letterSpacing="0.2em"
      >
        SIGN · UNREACHABLE FROM INGRESS
      </text>
      <text
        x="680"
        y="76"
        textAnchor="end"
        fill="#e6c88a"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.1em"
      >
        no assembled key
      </text>

      <Node
        x={240}
        y={104}
        w={200}
        h={56}
        n="02"
        id="SLASHING-DB"
        sub="double / surround"
      />
      <Node
        x={488}
        y={104}
        w={200}
        h={56}
        n="03"
        id="THRESHOLD"
        sub="t-of-n sign"
      />

      <line
        x1="168"
        y1="116"
        x2="216"
        y2="116"
        stroke="#c4a36a"
        strokeWidth="0.75"
        markerEnd={fwd(p)}
      />
      <line
        x1="440"
        y1="132"
        x2="488"
        y2="132"
        stroke="#c4a36a"
        strokeWidth="0.75"
        markerEnd={fwd(p)}
      />

      <text
        x="240"
        y="184"
        fill="#7a7568"
        fontFamily={MONO}
        fontSize="8"
        letterSpacing="0.1em"
      >
        REFUSE IF CHECK FAILS · NO SIGNATURE
      </text>

      <Node
        x={764}
        y={88}
        w={208}
        h={56}
        n="04"
        id="ATTEST / PROPOSE"
        sub="duty out"
      />
      <line
        x1="716"
        y1="116"
        x2="764"
        y2="116"
        stroke="#c4a36a"
        strokeWidth="0.75"
        markerEnd={fwd(p)}
      />
    </svg>
  );
}
