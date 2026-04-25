import { NextResponse } from "next/server";

import { renderPdf } from "@/lib/pdf/renderPdf";
import { exampleCv, exampleHeader } from "@/lib/docTemplates/v1/example";
import { renderCvHtmlV1 } from "@/lib/docTemplates/v1/renderCvHtml";

export const runtime = "nodejs";

export async function GET() {
  const html = renderCvHtmlV1(exampleHeader, exampleCv);
  const pdfBuffer = await renderPdf({ html, pdf: { format: "A4" } });

  return new NextResponse(pdfBuffer, {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": 'inline; filename="cv-v1.pdf"',
      "cache-control": "no-store",
    },
  });
}

