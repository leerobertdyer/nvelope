/**
 * App Store screenshots shown in the landing page showcase.
 *
 * To add a 4th (or 5th) screenshot: drop the PNG in
 * `public/images/screenshots/` and add one entry below — the showcase grid
 * in `src/Pages/Home.tsx` renders however many are listed here.
 */
export interface AppScreenshot {
  /** Path under /public, e.g. "/images/screenshots/envelopes.png". */
  src: string;
  /** Short caption shown under the screenshot. */
  caption: string;
  /** Alt text for accessibility/SEO — describe what's visible, not just the caption. */
  alt: string;
}

export const APP_SCREENSHOTS: AppScreenshot[] = [
  {
    src: "/images/screenshots/envelopes.png",
    caption: "Envelopes",
    alt: "Nvelopes app screen showing spending envelopes for groceries, fun, bills, and more",
  },
  {
    src: "/images/screenshots/payments.png",
    caption: "Bills & Payments",
    alt: "Nvelopes app screen listing upcoming bills and payments with due dates and amounts",
  },
  {
    src: "/images/screenshots/snowball.png",
    caption: "Debt Snowball",
    alt: "Nvelopes app screen showing a debt snowball payoff plan with total debt and payoff date",
  },
];
