import { Familjen_Grotesk, Newsreader } from "next/font/google";
import { Landing } from "@/components/landing";
import "./landing.css";

/**
 * `/` is the front door; the app lives at `/overview/`.
 *
 * ⚠️ The redirect below is load-bearing, and it runs BEFORE first paint on
 * purpose. Three kinds of visitor reach `/`, and only one should see the
 * landing:
 *
 *   1. A newcomer: no board in this browser, no query string. Sees the landing.
 *   2. A returning user: a board exists (`pursuit.doc` in localStorage). Sent
 *      straight to the app; showing them a marketing page every visit would
 *      be a regression.
 *   3. A handoff: the browser extension and the bookmarklet both open
 *      `/?add=1&...` to capture a posting, and saved searches arrive the same
 *      way. ANY query string means a handoff, and it is carried across intact,
 *      or the capture is silently lost. The extension needs no release for
 *      this.
 *
 * It's an inline script rather than an effect so the landing never flashes at
 * someone who is being redirected. Wrapped in try: if storage is blocked, the
 * newcomer path is the safe default.
 */
const ROUTE_BEFORE_PAINT =
  "try{var s=location.search,h=location.hash;" +
  "if(s||localStorage.getItem('pursuit.doc')){location.replace('/overview/'+s+h)}" +
  "}catch(e){}";

// Theme contract (bobi-design): data-theme on <html>, localStorage "theme",
// the device setting by default, set before paint so there's no flash.
const THEME_BEFORE_PAINT =
  "try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){" +
  "t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}" +
  "document.documentElement.setAttribute('data-theme',t)}catch(e){}";

/* Brand fonts via next/font, as the Bobi Labs kit does. It downloads them at
 * BUILD time and serves them from this site, which matters twice: the
 * production CSP is font-src 'self' (a Google Fonts <link> was blocked live on
 * 12-11 and fell back to system faces), and the exported app has to keep
 * working offline. Cost: a local build needs the network once. */
const display = Familjen_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const read = Newsreader({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-read", display: "swap" });

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: ROUTE_BEFORE_PAINT + THEME_BEFORE_PAINT }} />
      <div className={display.variable + " " + read.variable}>
        <Landing />
      </div>
    </>
  );
}
