import type { Metadata } from "next";
import VNextPage from "./VNextPage";

// The next version of the landing page, in review. Kept out of search engines until it replaces /.
export const metadata: Metadata = { robots: { index: false, follow: false }, alternates: { canonical: "/" } };

export default function Page() {
  return <VNextPage />;
}
