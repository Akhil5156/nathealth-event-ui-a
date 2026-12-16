import type { Metadata } from "next";

export const metadata: Metadata = { title: "Show Your Interest", description: "Register your interest in the 13th NATHEALTH Annual Arogya Bharat Summit 2027.", alternates: { canonical: "/v8/contact" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
