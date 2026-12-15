import type { Metadata } from "next";
import { Familjen_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";

/* Brand fonts for the whole site, self-hosted by next/font (see globals.css). */
const display = Familjen_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const read = Newsreader({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-read", display: "swap" });

const description =
  "Capture jobs from anywhere, triage them on a pipeline, and score them against your own profile. Free, local-first — your data never leaves your browser.";

export const metadata: Metadata = {
  // Share cards need absolute URLs; a static export has no request to infer
  // them from. Self-hosters change this to their own domain.
  metadataBase: new URL("https://pursuit.bobilabs.dev"),
  title: "Bobi-Pursuit — your job hunt, organized and scored",
  description,
  openGraph: {
    type: "website",
    siteName: "Bobi-Pursuit",
    title: "Bobi-Pursuit — your job hunt, organized and scored",
    description,
    images: [{ url: "/og.png", width: 1280, height: 640, alt: "Bobi-Pursuit by Bobi Labs: a local-first job pipeline" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${display.variable} ${read.variable}`}>
      {/* `overflow-x-hidden` is belt-and-braces: the shell is a `h-dvh` flex
          column whose only scrollers are internal, so the page itself should
          never scroll in either axis.

          The colours come from the token layer in `globals.css`, not from a
          palette utility — `bg-background`/`text-foreground` are the same two
          classes the self-hosted dashboard's body wears, so the two products
          start from an identical canvas. */}
      <body className="overflow-x-hidden bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
