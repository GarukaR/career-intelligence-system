import "server-only";

import { chromium } from "playwright";

export type RenderPdfOptions = {
  html: string;
  baseUrl?: string;
  pdf?: {
    format?: "A4";
    printBackground?: boolean;
    marginMm?: number;
  };
};

export async function renderPdf({
  html,
  baseUrl,
  pdf,
}: RenderPdfOptions): Promise<Buffer> {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle" });

    // If you later reference CSS with relative URLs, use baseUrl + <base>.
    // For MVP we keep templates self-contained.
    void baseUrl;

    const marginMm = pdf?.marginMm ?? 18;
    const buffer = await page.pdf({
      format: pdf?.format ?? "A4",
      printBackground: pdf?.printBackground ?? true,
      margin: {
        top: `${marginMm}mm`,
        right: `${marginMm}mm`,
        bottom: `${marginMm}mm`,
        left: `${marginMm}mm`,
      },
    });

    return Buffer.from(buffer);
  } finally {
    await browser.close();
  }
}

