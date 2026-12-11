/* The front door at `/`.
 *
 * It sells one idea, the one the product actually runs on: job boards rank by
 * fit alone, so good roles tie, and Pursuit ranks by fit times how much you'd
 * stand out. Three sample rows that all score 72 on fit prove it in one glance.
 *
 * Companies are the fictional sample set from lib/seed, so no real employer and
 * nothing from the maintainer's own pipeline appears on a public page. Scores are
 * illustrative of the rule, and the page says these are sample roles.
 *
 * A server component with no state: it prerenders to plain HTML, which is what a
 * recruiter opening the link on a phone should get, fast and complete. The app
 * lives at /overview/, and app/page.tsx sends returning users there before paint. */

interface Row {
  title: string;
  company: string;
  fit: number;
  standout: number;
}

const ROWS: Row[] = [
  { title: "Founding Product Engineer", company: "Tessellate Health", fit: 72, standout: 88 },
  { title: "LLM-backed document triage tool", company: "Northwind Ledger", fit: 72, standout: 84 },
  { title: "Senior Product Engineer, internal tools", company: "Northwind Freight", fit: 72, standout: 64 },
];

const priority = (r: Row) => Math.round((r.fit * r.standout) / 100);

export function Landing() {
  return (
    <main className="mk">
      <div className="mk-frame">
        <header className="mk-top">
          {/* Lockup per the Bobi Labs brand README: the studio mark, then the
              words in the text colour. Mark files copied unchanged from the kit,
              one per ground, switched on the page's own theme. */}
          <span className="mk-brand">
            <img className="mk-mark-light" src="/brand/bobi-mark-light.svg" alt="" />
            <img className="mk-mark-dark" src="/brand/bobi-mark.svg" alt="" />
            Bobi-Pursuit
          </span>
          <nav className="mk-nav" aria-label="Main">
            <a href="/jobsites/">Job sites</a>
            <a href="/howitworks/">How it works</a>
            <a href="https://github.com/Bobi-Labs/bobi-pursuit">Source</a>
          </nav>
        </header>

        <section className="mk-hero">
          <h1 className="mk-h1 mk-formula">fit &times; stand&#8209;out</h1>
          <p className="mk-lede">
            Job boards rank by fit alone, so good roles tie. The self-hosted edition of Pursuit also scores whether
            you&rsquo;d stand out from the other applicants, and ranks by both. The free app here scores fit.
          </p>

          <div className="mk-rows">
            {ROWS.map((r) => (
              <div key={r.title} className="mk-r">
                <span className="mk-r-name">
                  <span className="mk-title">{r.title}</span>
                  <span className="mk-co">{r.company}</span>
                </span>
                <span className="mk-score">
                  {r.fit}
                  <small>fit</small>
                </span>
                <span className="mk-score">
                  {r.standout}
                  <small>stand-out</small>
                </span>
                <span className="mk-score mk-score-lit">
                  {priority(r)}
                  <small>priority</small>
                </span>
              </div>
            ))}
          </div>
          <p className="mk-more">Three sample roles, all fit 72. Only one of them goes first.</p>

          <div className="mk-cta">
            <a className="mk-btn mk-btn-primary" href="/overview/">Open Pursuit</a>
            <a className="mk-btn mk-btn-quiet" href="/howitworks/">How it works</a>
          </div>
          <p className="mk-more">Free, no account. Your board stays in your browser.</p>
        </section>
      </div>
    </main>
  );
}
