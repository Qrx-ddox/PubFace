import Link from "next/link";
import { PlateMark } from "@/components/Chrome";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <PlateMark id="404" />
      <h1 className="display mt-8 text-6xl text-ivory md:text-7xl">Not found</h1>
      <p className="measure mt-6 text-[14px] leading-7 text-ivory-dim">
        No page at this path. Public routes: index, infrastructure, architecture,
        maps, leadership, contact, legal.
      </p>
      <p className="mt-8">
        <Link
          href="/"
          className="font-mono text-[10px] tracking-[0.16em] text-gold uppercase no-underline hover:text-gold-2"
        >
          Return to index →
        </Link>
      </p>
    </div>
  );
}
