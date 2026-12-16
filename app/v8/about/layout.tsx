import type { Metadata } from "next";

export const metadata: Metadata = { title: "About NATHEALTH", description: "The Healthcare Federation of India: a credible and unified voice of the healthcare ecosystem since 2012.", alternates: { canonical: "/v8/about" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
