import { NextResponse } from "next/server";

import { renderPdf } from "@/lib/pdf/renderPdf";

export const runtime = "nodejs";

export async function GET() {
  const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>PDF Smoke Test</title>
    <style>
      @page { size: A4; margin: 18mm; }
      html, body { padding: 0; margin: 0; }
      body { font-family: Arial, sans-serif; color: #111; font-size: 11pt; line-height: 1.3; }
      .h1 { font-size: 22pt; font-weight: 700; margin: 0; }
      .meta { font-size: 9.5pt; color: #555; margin-top: 4mm; }
      .rule { border-top: 1px solid #ddd; margin: 5mm 0; }
      .sectionTitle { font-weight: 700; font-size: 11pt; letter-spacing: 0.06em; }
      ul { margin: 2mm 0 0 0; padding-left: 4.5mm; }
      li { margin: 1.5mm 0; }
    </style>
  </head>
  <body>
    <div>
      <h1 class="h1">Career Intelligence System</h1>
      <div class="meta">This is a PDF export smoke test (Playwright).</div>
      <div class="rule"></div>
      <div class="sectionTitle">SUMMARY</div>
      <ul>
        <li>Deterministic HTML/CSS → PDF rendering with strict layout control.</li>
        <li>AI will output JSON only; formatting is handled by templates.</li>
      </ul>
    </div>
  </body>
</html>`;

  const pdfBuffer = await renderPdf({ html, pdf: { format: "A4" } });

  return new NextResponse(pdfBuffer, {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": 'inline; filename="smoke-test.pdf"',
      "cache-control": "no-store",
    },
  });
}

