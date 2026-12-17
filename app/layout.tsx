import type { Metadata, Viewport } from "next";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SITE } from "./site";

const title = "13th Annual Arogya Bharat Summit | NATHEALTH";
const description = "The 13th Annual Arogya Bharat Summit, 12–13 April 2027, New Delhi. Policymakers, healthcare leaders, innovators and investors on one stage. Show your interest.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: "%s | 13th Annual Arogya Bharat Summit" },
  description,
  openGraph: { type: "website", siteName: "NATHEALTH", title, description, images: ["/images/generic/share.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/generic/share.jpg"] }
};

export const viewport: Viewport = { themeColor: "#000D44" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // extensions (rulers, translators, dark-mode tools) write attributes onto <html> before React loads
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* Lenis smooth scroll. lerp 0.07 is a heavier glide than the 0.1 default, close to the Evenza template's ScrollSmoother (smooth: 2) */}
        <ReactLenis root options={{ lerp: 0.07, anchors: true }} />
        {children}
      </body>
    </html>
  );
}
