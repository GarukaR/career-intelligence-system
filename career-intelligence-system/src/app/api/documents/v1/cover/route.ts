import { NextResponse } from "next/server";

import { renderPdf } from "@/lib/pdf/renderPdf";
import { exampleCover, exampleHeader } from "@/lib/docTemplates/v1/example";
import { renderCoverHtmlV1 } from "@/lib/docTemplates/v1/renderCoverHtml";

export const runtime = "nodejs";

export async function GET() {
  const html = renderCoverHtmlV1(exampleHeader, exampleCover);
  const pdfBuffer = await renderPdf({ html, pdf: { format: "A4" } });

  return new NextResponse(pdfBuffer, {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": 'inline; filename="cover-v1.pdf"',
      "cache-control": "no-store",
    },
  });
}

