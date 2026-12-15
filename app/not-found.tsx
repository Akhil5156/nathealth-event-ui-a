"use client";

import { Breadcrumb, ThemeBtn, V7Frame } from "./v7/shared";

export default function NotFound() {
  return (
    <V7Frame inner cta={false}>
      <Breadcrumb title="Page Not Found" />
      <section className="ez-section ez-center">
        <div className="ez-container">
          <p>This page does not exist or has moved.</p>
          <div className="ez-mt-btn"><ThemeBtn href="/v7">Back to Home</ThemeBtn></div>
        </div>
      </section>
    </V7Frame>
  );
}
