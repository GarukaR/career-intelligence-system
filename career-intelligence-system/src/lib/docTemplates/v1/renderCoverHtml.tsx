import { docCssV1 } from "./styles";
import type { CoverLetterV1, ProfileHeader } from "./types";

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function metaLine(header: ProfileHeader) {
  const parts = [
    header.location,
    header.email,
    header.phone,
    header.links?.github,
    header.links?.linkedin,
    header.links?.portfolio,
  ].filter(Boolean);
  return parts.join(" · ");
}

export function renderCoverHtmlV1(header: ProfileHeader, cover: CoverLetterV1) {
  const css = docCssV1();
  const whyLis = cover.whyLines
    .slice(0, 3)
    .map((l) => `<li>${escapeHtml(l)}</li>`)
    .join("");
  const proofLis = cover.proofBullets
    .slice(0, 3)
    .map((b) => `<li>${escapeHtml(b)}</li>`)
    .join("");
  const closeLis = cover.closeLines
    .slice(0, 3)
    .map((l) => `<li>${escapeHtml(l)}</li>`)
    .join("");

  const body = `
<div class="doc">
  <header>
    <h1 class="headerName">${escapeHtml(header.fullName)}</h1>
    <div class="headerTitle">${escapeHtml(header.targetTitle)}</div>
    <div class="metaLine">${escapeHtml(metaLine(header))}</div>
    <div class="rule"></div>
  </header>

  <div class="metaLine">${escapeHtml(cover.dateText)}</div>
  <div style="margin-top: 5mm;">
    <div style="font-weight: 600;">${escapeHtml(cover.company)}</div>
    <div style="color: #555;">${escapeHtml(cover.roleTitle)}</div>
  </div>

  <div style="margin-top: 6mm;">Dear ${escapeHtml(cover.greeting)},</div>

  <section class="section">
    <h2 class="sectionTitle">WHY THIS ROLE</h2>
    <ul class="bullets">${whyLis}</ul>
  </section>

  <section class="section">
    <h2 class="sectionTitle">PROOF I CAN DO IT</h2>
    <ul class="bullets">${proofLis}</ul>
  </section>

  <section class="section">
    <h2 class="sectionTitle">NEXT STEP</h2>
    <ul class="bullets">${closeLis}</ul>
  </section>

  <div style="margin-top: 6mm;">Sincerely,</div>
  <div style="margin-top: 2mm; font-weight: 600;">${escapeHtml(
    header.fullName,
  )}</div>
</div>`.trim();

  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Cover Letter</title>
    <style>${css}</style>
  </head>
  <body>${body}</body>
</html>`;
}

