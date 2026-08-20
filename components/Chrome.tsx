import type { ReactNode } from "react";
import Link from "next/link";

const NAV = [
  { href: "/", label: "Index" },
  { href: "/infrastructure/", label: "Infrastructure" },
  { href: "/architecture/", label: "Architecture" },
  { href: "/maps/", label: "Maps" },
  { href: "/leadership/", label: "Leadership" },
  { href: "/contact/", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3.5 md:px-8">
        <Link href="/" className="flex items-baseline gap-3 no-underline hover:text-ivory">
          <span className="display text-[22px] leading-none tracking-[0.18em] text-ivory">
            QOREX
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.22em] text-gold uppercase sm:inline">
            Public profile
          </span>
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-x-5 gap-y-1 font-mono text-[10px] tracking-[0.16em] uppercase text-ivory-dim">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-ivory-dim no-underline hover:text-gold-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 font-mono text-[10px] leading-relaxed tracking-[0.08em] text-ivory-mute md:flex-row md:items-start md:justify-between md:px-8">
        <p className="max-w-xl uppercase">
          Not an offer, solicitation, or recommendation. Operating figures, if shown, are
          management-represented history — not a promise.
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1 uppercase">
          <a href="mailto:info@qorex.sh" className="text-ivory-dim no-underline hover:text-gold-2">
            info@qorex.sh
          </a>
          <Link href="/legal/" className="text-ivory-dim no-underline hover:text-gold-2">
            Legal
          </Link>
          <span>qorex.sh · authorized access</span>
        </p>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-ink text-ivory">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PlateMark({ id }: { id: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <p className="kicker">Public · Profile · 2026</p>
      <span className="font-mono text-[11px] tracking-[0.2em] text-gold">{id}</span>
    </div>
  );
}

export function PageHead({
  id,
  kicker,
  title,
  lead,
}: {
  id: string;
  kicker: string;
  title: string;
  lead: string;
}) {
  return (
    <div className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <PlateMark id={id} />
        <p className="mt-6 font-mono text-[10px] tracking-[0.22em] text-ivory-mute uppercase">
          {kicker}
        </p>
        <h1 className="display mt-4 text-5xl leading-none text-ivory md:text-7xl">{title}</h1>
        <p className="measure mt-8 text-[15px] leading-7 text-ivory-dim">{lead}</p>
      </div>
    </div>
  );
}
