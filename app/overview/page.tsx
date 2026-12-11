import PipelineApp from "@/components/pipeline-app";

/**
 * `/overview/` — the app's home tab, and where everyone lands once they're past
 * the front door. It lived at `/` until the 12-11 facelift put the landing
 * there; `app/page.tsx` forwards returning users and every capture handoff
 * here before paint, query string included.
 */
export default function OverviewPage() {
  return <PipelineApp initialTab="overview" />;
}
