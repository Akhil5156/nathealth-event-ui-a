import type { Metadata } from "next";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "NATHEALTH | Annual Arogya Bharat Summit",
  description: "A national platform for healthcare collaboration, leadership and transformation."
};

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
