import type { Metadata } from "next";

export const metadata: Metadata = { title: "News", description: "Headlines and recent events from NATHEALTH, the Healthcare Federation of India.", alternates: { canonical: "/news" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
