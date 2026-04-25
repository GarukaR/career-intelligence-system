export function docCssV1() {
  return `
@page { size: A4; margin: 18mm; }

:root{
  --text: #111;
  --muted: #555;
  --rule: #ddd;
}

html, body { padding: 0; margin: 0; }
body{
  font-family: Arial, sans-serif;
  color: var(--text);
  font-size: 11pt;
  line-height: 1.3;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

.doc{ }

.headerName{
  font-size: 22pt;
  font-weight: 700;
  margin: 0;
}
.headerTitle{
  font-size: 11pt;
  font-weight: 600;
  margin: 1.5mm 0 0 0;
}
.metaLine{
  margin-top: 3mm;
  font-size: 9.5pt;
  color: var(--muted);
  word-break: break-word;
}
.rule{ border-top: 1px solid var(--rule); margin: 5mm 0; }

.section{ margin-top: 6mm; }
.sectionTitle{
  font-weight: 700;
  font-size: 11pt;
  letter-spacing: 0.06em;
  margin: 0;
}

.block{ margin-top: 4mm; break-inside: avoid; page-break-inside: avoid; }
.blockTitleRow{
  display: flex;
  gap: 6mm;
  align-items: baseline;
  justify-content: space-between;
}
.blockTitle{
  font-weight: 600;
  font-size: 11pt;
  margin: 0;
}
.blockStack{
  color: var(--muted);
  font-size: 9.5pt;
  margin: 0;
  flex-shrink: 0;
}

ul.bullets{
  margin: 2mm 0 0 0;
  padding-left: 4.5mm;
}
ul.bullets li{ margin: 1.5mm 0; }

.skillsLine{
  margin-top: 2.5mm;
  font-size: 10.5pt;
}
.skillsLabel{ font-weight: 700; }
.links{
  margin-top: 2mm;
  font-size: 9.5pt;
  color: var(--muted);
}
  `.trim();
}

