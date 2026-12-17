import V8Page from "./v8/V8Page";

// The main landing page, served at / (user, 2026-12-17). Built in app/v8; /v8 redirects here (next.config.ts). Inner pages are /v7/*.
export default function Page() {
  return <V8Page />;
}
