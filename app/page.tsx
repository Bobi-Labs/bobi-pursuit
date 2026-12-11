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

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: ROUTE_BEFORE_PAINT + THEME_BEFORE_PAINT }} />
      {/* Brand fonts (Familjen Grotesk, Newsreader). This page alone loads them
          from Google Fonts; the app stays dependency-free and offline-capable,
          and without the network this page falls back to system faces cleanly. */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;600;700&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap"
      />
      <Landing />
    </>
  );
}
