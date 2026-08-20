import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Shell } from "@/components/Chrome";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const ui = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ui",
  display: "swap",
});

const num = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-num",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://qorex.sh"),
  title: {
    default: "Qorex",
    template: "%s · Qorex",
  },
  description:
    "Public profile. Digital-asset infrastructure: signing pipeline, execution/routing, control plane, validator operations, compliance attestation.",
  openGraph: {
    title: "Qorex",
    description:
      "Public profile. Signing, execution, control plane, validator operations, compliance attestation.",
    type: "website",
    siteName: "Qorex",
  },
  twitter: {
    card: "summary",
    title: "Qorex",
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${ui.variable} ${num.variable}`}
    >
      <body className="min-h-dvh bg-ink antialiased">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
