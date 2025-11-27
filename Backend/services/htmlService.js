import { sanitizeHtml, escapeForTemplate } from "../utils/helpers.js";
import { marked } from "marked";

export function buildHtmlFromMarkdown(aiText, ngoData, sealBase64, signBase64) {
  const rawHtml = marked.parse(aiText);
  const safeHtml = escapeForTemplate(sanitizeHtml(rawHtml));

  return `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { font-family: Arial; margin: 32px; line-height: 1.55; }
    h1, h2 { border-left: 4px solid #333; padding-left: 8px; }
    table { width: 100%; border-collapse: collapse; }
    td, th { border: 1px solid #444; padding: 8px; }
  </style>
</head>
<body>

<div class="title-page">
  <h1>Annual NGO Audit Report</h1>
  <h3>${ngoData.ngoName || "NGO Name"}</h3>
</div>

<div style="page-break-after: always;"></div>

${safeHtml}

<div class="signature-block">
  ${sealBase64 ? `<img src="${sealBase64}" width="120" />` : ""}
  ${signBase64 ? `<img src="${signBase64}" width="140" />` : ""}
</div>

</body>
</html>
`;
}
