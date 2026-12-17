import type { Metadata } from "next";

export const metadata: Metadata = { title: "Show Your Interest", description: "Register your interest in the 13th Annual Arogya Bharat Summit, 12–13 April 2027, New Delhi.", alternates: { canonical: "/v7/contact" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
