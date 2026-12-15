import type { Metadata } from "next";
import SpeaksPage from "./SpeaksPage";

export const metadata: Metadata = {
  title: "NATHEALTH Speaks | Healthcare Federation of India",
  description: "Leadership conversations, the Expert Series, regional roadshows and NATHEALTH’s perspectives on Indian healthcare."
};

export default function Page() {
  return <SpeaksPage />;
}
