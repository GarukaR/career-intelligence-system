import { docCssV1 } from "./styles";
import type { CvContentV1, ProfileHeader } from "./types";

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

export function renderCvHtmlV1(header: ProfileHeader, cv: CvContentV1) {
  const css = docCssV1();
  const summaryLis = cv.summaryLines
    .slice(0, 3)
    .map((l) => `<li>${escapeHtml(l)}</li>`)
    .join("");

  const skillsLines = (
    [
      ["Languages", cv.skillsByCategory.Languages],
      ["Frontend", cv.skillsByCategory.Frontend],
      ["Backend", cv.skillsByCategory.Backend],
      ["Databases", cv.skillsByCategory.Databases],
      ["Testing", cv.skillsByCategory.Testing],
      ["Tools", cv.skillsByCategory.Tools],
    ] as const
  )
    .filter(([, items]) => items && items.length > 0)
    .map(([label, items]) => {
      const joined = (items ?? []).map(escapeHtml).join(", ");
      return `<div class="skillsLine"><span class="skillsLabel">${escapeHtml(
        label,
      )}:</span> ${joined}</div>`;
    })
    .join("");

  const projectsBlocks = cv.projects
    .map((p) => {
      const bullets = p.bullets
        .slice(0, 4)
        .map((b) => `<li>${escapeHtml(b)}</li>`)
        .join("");
      const links = [p.repoUrl, p.liveUrl].filter(Boolean).join(" · ");
      const linksHtml = links
        ? `<div class="links">${escapeHtml(links)}</div>`
        : "";

      return `
<div class="block">
  <div class="blockTitleRow">
    <p class="blockTitle">${escapeHtml(p.name)}</p>
    <p class="blockStack">${escapeHtml(p.stack)}</p>
  </div>
  <ul class="bullets">${bullets}</ul>
  ${linksHtml}
</div>`.trim();
    })
    .join("");

  const educationBlocks =
    cv.education && cv.education.length > 0
      ? `
<section class="section">
  <h2 class="sectionTitle">EDUCATION</h2>
  ${cv.education
    .map((e) => {
      const details = e.details
        ? `<div class="metaLine">${escapeHtml(e.details)}</div>`
        : "";
      return `<div class="block"><p class="blockTitle">${escapeHtml(
        `${e.degree}, ${e.institution}`,
      )}</p>${details}</div>`;
    })
    .join("")}
</section>`.trim()
      : "";

  const body = `
<div class="doc">
  <header>
    <h1 class="headerName">${escapeHtml(header.fullName)}</h1>
    <div class="headerTitle">${escapeHtml(header.targetTitle)}</div>
    <div class="metaLine">${escapeHtml(metaLine(header))}</div>
    <div class="rule"></div>
  </header>

  <section class="section">
    <h2 class="sectionTitle">SUMMARY</h2>
    <ul class="bullets">${summaryLis}</ul>
  </section>

  <section class="section">
    <h2 class="sectionTitle">SKILLS</h2>
    ${skillsLines}
  </section>

  <section class="section">
    <h2 class="sectionTitle">PROJECTS</h2>
    ${projectsBlocks}
  </section>

  ${educationBlocks}
</div>`.trim();

  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>CV</title>
    <style>${css}</style>
  </head>
  <body>${body}</body>
</html>`;
}

