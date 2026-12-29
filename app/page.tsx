import VNextPage from "./vnext/VNextPage";

// The main landing page, served at / (user, 2026-12-29: "do for nathealth-event.vercel.app, first version"). Built in app/vnext.
// The previous landing page (app/v8) stays reachable at /v8; /vnext forwards here (next.config.ts). Inner pages are /v7/*.
export default function Page() {
  return <VNextPage />;
}
