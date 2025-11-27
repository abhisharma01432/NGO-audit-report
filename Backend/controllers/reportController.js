// import OpenAI from "openai";
// import dotenv from "dotenv";
// import { marked } from "marked";
// import puppeteer from "puppeteer";
// import fs from "fs";
// import path from "path";
// import axios from "axios";

// dotenv.config();

// export const generateAuditReport = async (req, res) => {
//   try {
//     /* -------------------------------
//         0️⃣ PARSE FRONTEND DATA
//     -------------------------------- */
//     const ngoData = JSON.parse(req.body.data);  // text fields

//     // Seal & Signature upload
//     let sealBase64 = "";
//     let signBase64 = "";

//     if (req.files?.sealImage) {
//       const file = req.files.sealImage[0];
//       sealBase64 = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;
//     }

//     if (req.files?.signImage) {
//       const file = req.files.signImage[0];
//       signBase64 = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;
//     }

//     /* -------------------------------
//         1️⃣ GENERATE AI REPORT
//     -------------------------------- */
//   const prompt = `
// You are a senior professional NGO auditor.

// Generate a highly structured, professional and well-formatted
// 15–20 page Annual NGO Audit Report.

// ⚠ IMPORTANT — ALWAYS FOLLOW THESE RULES:
// - Use clear section headings (H1, H2, H3)
// - EACH MAIN HEADING MUST START ON A NEW PAGE (use <div style="page-break-before: always;"></div>)
// - Provide financial data in table format
// - Use Markdown tables ONLY (| column | column |)
// - Every major section must include at least 1 detailed table
// - Tables must have proper headers and borders
// - Include summary tables, breakdown tables and comparison tables
// - Use bullet lists and subpoints
// - Make the content realistic and audit-appropriate
// - Maintain a formal and professional audit tone

// 📌 LENGTH REQUIREMENTS (MANDATORY):
// - Each section must contain 15–20 sentences
// - Each paragraph must be 10–15 sentences long
// - NO short or shallow explanations
// - NO summarizing — everything must be in-depth, descriptive and detailed
// -each and every heading should have bold and h3 tags

// 📌 TABLE REQUIREMENTS (MANDATORY):
// Every financial, operational, compliance and impact section MUST contain at least one properly formatted Markdown table using this exact structure:

// | Column 1 | Column 2 | Column 3 |
// |----------|----------|----------|
// | Data | Data | Data |

// Do not break table format. Use correct pipes, dashes and alignment.

// 📌 NEW PAGE RULE:
// Before every major section heading (like H1 or H2), ALWAYS add:
// <div style="page-break-before: always;"></div>

// This ensures each major section starts on a new page in the PDF.

// 📌 INCLUDE THE FOLLOWING SECTIONS IN THIS EXACT ORDER:

// <div style="page-break-before: always;"></div>
// # 1. Executive Summary
// (Write 10–20 sentences, deeply detailed, formal audit tone)

// <div style="page-break-before: always;"></div>
// # 2. NGO Overview
// (History, mission, registration details, operations — 10–20 sentences)

// <div style="page-break-before: always;"></div>
// # 3. Objectives & Vision
// (List objectives + each objective 4–5 sentences explanation)

// <div style="page-break-before: always;"></div>
// # 4. Audit Scope
// (Cover audit objectives, period covered, documents reviewed — 10–20 sentences)

// <div style="page-break-before: always;"></div>
// # 5. Financial Analysis
// (Must include minimum 2 tables + detailed financial commentary)

// <div style="page-break-before: always;"></div>
// # 6. Income & Expenditure Table
// (MUST include a complete detailed Markdown table with at least 5–7 columns)

// <div style="page-break-before: always;"></div>
// # 7. Program/Project Summary
// (Each program 2 paragraphs + one table)

// <div style="page-break-before: always;"></div>
// # 8. Key Achievements
// (Detailed bullets, outcomes + 10–20 sentences Provide extra tables, lists, data summaries)

// <div style="page-break-before: always;"></div>
// # 9. Compliance & Legal Overview
// (80G, 12A, FCRA compliance — 10–20 sentences + tables)

// <div style="page-break-before: always;"></div>
// # 10. Recommendations
// (Provide extra tables, lists, data summarie 10–20 bullet recommendations, each 2–3 sentences)

// <div style="page-break-before: always;"></div>
// # 11. Future Roadmap
// (Strategic goals, expansion plan — 10–20 sentences)

// <div style="page-break-before: always;"></div>
// # 12. Annexures
// (Provide extra tables, lists, data summaries)

// Expand every section into multiple paragraphs (minimum 6–10 sentences per paragraph).
// Increase length by adding detailed analysis, explanations, bullet points, tables, risks,
// findings and observations.

// NGO DATA:
// ${JSON.stringify(ngoData, null, 2)}
// `;


//     const completion = await axios.post(
//       "https://openrouter.ai/api/v1/chat/completions",
//       {
//         model: "openai/gpt-oss-20b:free",
//         messages: [
//           { role: "system", content: "You are a senior audit expert." },
//           { role: "user", content: prompt },
//         ],
//         max_tokens: 5000,
//       },
//       {
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
//         },
//       }
//     );

//     const text = completion.data.choices?.[0]?.message?.content || "No content generated.";

//     /* -------------------------------
//         2️⃣ MARKDOWN → HTML
//     -------------------------------- */
//     const htmlContent = marked(text);

//     /* -------------------------------
//         3️⃣ FINAL HTML (Seal + Sign Included)
//     -------------------------------- */
//     const finalHTML = `
// <html>
// <head>
// <style>
//   body {
//     font-family: Arial, sans-serif;
//     margin: 40px;
//     line-height: 1.6;
//     font-size: 18px;
//   }

//   h1, h2, h3 {
//     color: #222;
//     margin-bottom: 10px;
//     border-left: 4px solid #070707ff;
//     padding-left: 10px;
    
//   }

//   table {
//     width: 100%;
//     border-collapse: collapse;
//     margin: 25px 0;
//   }
//   th, td {
//     border: 1px solid #444;
//     padding: 10px;
//   }

//   .signature-block {
//     margin-top: 60px;
//     display: flex;
//     justify-content: space-between;
//   }
// </style>
// </head>

// <body>

// <div class="title-page">
//   <h1>Annual NGO Audit Report</h1>
//   <h3>${ngoData.ngoName || "NGO Name"}</h3>
// </div>

// <div style="page-break-after: always;"></div>

// ${htmlContent}

// <div class="signature-block">
//   <div>
//     ${sealBase64 ? `<img src="${sealBase64}" width="140" />` : ""}
//     <p><b>NGO Seal</b></p>
//   </div>

//   <div>
//     ${signBase64 ? `<img src="${signBase64}" width="160" />` : ""}
//     <p><b>Auditor Signature</b></p>
//   </div>
// </div>

// </body>
// </html>
// `;

//     /* -------------------------------
//         4️⃣ HTML → PDF
//     -------------------------------- */
//     const browser = await puppeteer.launch({
//       headless: "new",
//       args: ["--no-sandbox"],
//     });

//     const page = await browser.newPage();
//     await page.setContent(finalHTML, { waitUntil: "networkidle0" });

//     const pdfBuffer = await page.pdf({
//       format: "A4",
//       printBackground: true,
//     });

//     await browser.close();

//     res.set({
//       "Content-Type": "application/pdf",
//       "Content-Disposition": 'attachment; filename="Audit_Report.pdf"',
//     });

//     return res.send(pdfBuffer);

//   } catch (error) {
//     console.error("❌ Error:", error);
//     res.status(500).json({ message: "Error generating PDF", error: error.message });
//   }
// };
// controllers/reportController.js
// import dotenv from "dotenv";
// import { marked } from "marked";
// import puppeteer from "puppeteer";
// import axios from "axios";

// dotenv.config();

// {/*  Helpers */}

// const toBase64 = (file) =>
//   file ? `data:${file.mimetype};base64,${file.buffer.toString("base64")}` : "";

// const sanitizeHtml = (s) => {
//   if (!s) return "";
//   // Remove script tags and on* attributes (basic)
//   return String(s)
//     .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
//     .replace(/\son\w+="[^"]*"/gi, "")
//     .replace(/\son\w+='[^']*'/gi, "");
// };

// // Escape backticks and ${ so template literal never breaks
// const escapeForTemplate = (s) =>
//   String(s || "")
//     .replace(/`/g, "&#96;")
//     .replace(/\$\{/g, "&#36;{");

// /* Small retry helper for AI call */
// async function retryAxiosPost(url, body, opts = {}, retries = 2, delay = 800) {
//   let attempt = 0;
//   while (true) {
//     try {
//       return await axios.post(url, body, opts);
//     } catch (err) {
//       if (attempt >= retries) throw err;
//       attempt++;
//       await new Promise((r) => setTimeout(r, delay));
//       delay *= 2;
//     }
//   }
// }

// {/* Main Controller */}

// export const generateAuditReport = async (req, res) => {
//   let browser;
//   try {
//     // 0) Parse safe JSON input
//     let ngoData = {};
//     try {
//       ngoData = JSON.parse(req.body.data || "{}");
//     } catch (err) {
//       return res.status(400).json({ ok: false, message: "Invalid JSON in 'data' field." });
//     }

//     // 1) Files (seal/sign)
//     const sealBase64 = toBase64(req.files?.sealImage?.[0]);
//     const signBase64 = toBase64(req.files?.signImage?.[0]);

//     // 2) Build AI prompt (concise, clear, deterministic)
//     const prompt = `
// You are a senior NGO auditor. Produce a long-form, structured annual audit report with headings, markdown tables and clear page breaks.
// Rules:
// - Each major section must start with: <div style="page-break-before: always;"></div>
// - Use Markdown tables where needed.
// - Formal audit tone, factual and non-repetitive.
// - Sections (in order): Executive Summary, NGO Overview, Objectives & Vision, Audit Scope, Financial Analysis, Income & Expenditure Table, Program Summary, Key Achievements, Compliance & Legal Review, Recommendations, Future Roadmap, Annexures.
// Use the provided NGO JSON to fill realistic details:

// NGO DATA:
// ${JSON.stringify(ngoData || {}, null, 2)}
// `;

//     // 3) Call AI (OpenRouter) with retry + timeout
//     const aiBody = {
//       model: "openai/gpt-oss-20b:free",
//       max_tokens: 5200,
//       temperature: 0.35,
//       messages: [
//         { role: "system", content: "You are a professional audit expert. Be precise and factual." },
//         { role: "user", content: prompt },
//       ],
//     };

//     const aiOpts = {
//       headers: {
//         Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
//         "Content-Type": "application/json",
//       },
//       timeout: 40000,
//     };

//     const aiResp = await retryAxiosPost("https://openrouter.ai/api/v1/chat/completions", aiBody, aiOpts, 2, 1000);
//     const aiText = aiResp?.data?.choices?.[0]?.message?.content || "";

//     if (!aiText || aiText.trim().length < 20) {
//       return res.status(502).json({ ok: false, message: "AI returned empty content. Try again." });
//     }

//     // 4) Convert Markdown -> HTML
//     const rawHtmlFromMd = marked.parse(aiText);

//     // 5) Sanitize & escape to avoid template literal break / XSS
//     const sanitizedHtml = sanitizeHtml(rawHtmlFromMd);
//     const safeHtml = escapeForTemplate(sanitizedHtml);

//     // 6) Build final HTML template using String.raw (safe)
//     const finalHTML = String.raw`
// <!doctype html>
// <html>
// <head>
//   <meta charset="utf-8" />
//   <meta name="viewport" content="width=device-width,initial-scale=1" />
//   <style>
//     body { font-family: Arial, sans-serif; margin: 32px; font-size: 16px; line-height: 1.55; color: #111; }
//     h1, h2, h3 { border-left: 4px solid #333; padding-left: 10px; margin-bottom: 12px; }
//     table { width:100%; border-collapse: collapse; margin: 20px 0; font-size: 15px; }
//     th, td { border: 1px solid #444; padding: 8px; text-align: left; vertical-align: top; }
//     .title-page { text-align: center; margin-top: 60px; }
//     .signature-block { margin-top: 40px; display:flex; justify-content: space-between; align-items: center; }
//     .small { font-size: 12px; color: #555; }
//     /* Page-break helper used by AI content; keep default print behavior */
//   </style>
// </head>
// <body>

//   <div class="title-page">
//     <h1>Annual NGO Audit Report</h1>
//     <h3>${ngoData?.ngoName || "NGO Name"}</h3>
//     <p class="small">${ngoData?.registrationNumber || ""}</p>
//   </div>

//   <div style="page-break-after: always;"></div>

//   ${safeHtml}

//   <div class="signature-block">
//     <div style="text-align:center">
//       ${sealBase64 ? `<img src="${sealBase64}" width="120" style="display:block;margin-bottom:6px;">` : ""}
//       <div class="small"><strong>NGO Seal</strong></div>
//     </div>
//     <div style="text-align:center">
//       ${signBase64 ? `<img src="${signBase64}" width="140" style="display:block;margin-bottom:6px;">` : ""}
//       <div class="small"><strong>Auditor Signature</strong></div>
//     </div>
//   </div>

// </body>
// </html>
// `;

//     //  Puppeteer — launch, render, produce PDF with header/footer (page numbers)
//     browser = await puppeteer.launch({
//       headless: "new",
//       args: [
//         "--no-sandbox",
//         "--disable-setuid-sandbox",
//         "--disable-dev-shm-usage",
//         "--disable-gpu",
//       ],
//     });

//     const page = await browser.newPage();

//     // Set content and wait for DOM
//     await page.setContent(finalHTML, { waitUntil: "domcontentloaded" });

//     // Add small delay to allow images (seal/sign) to load (if present)
//     if (sealBase64 || signBase64) {
//       await new Promise((resolve) => setTimeout(resolve, 400));
//  // tiny wait for embedded images
//     }

//     // Create header/footer templates for page numbers
//     const footerTemplate = `
//       <div style="font-size:10px; width:100%; text-align:center; color:#666; padding:4px 8px;">
//         <span class="pageNumber"></span> / <span class="totalPages"></span>
//       </div>`;

//     const pdfBuffer = await page.pdf({
//       format: "A4",
//       printBackground: true,
//       margin: { top: "28mm", right: "12mm", bottom: "16mm", left: "12mm" },
//       displayHeaderFooter: true,
//       headerTemplate: `<div></div>`,
//       footerTemplate,
//     });

//     //  Send PDF
//     res.setHeader("Content-Type", "application/pdf");
//     res.setHeader("Content-Disposition", `attachment; filename="Audit_Report.pdf"`);
//     return res.send(pdfBuffer);
//   } catch (err) {
//     console.error("❌ generateAuditReport ERROR:", err);
//     const msg = err?.response?.data || err?.message || "Internal server error";
//     return res.status(500).json({ ok: false, message: "Failed to generate PDF", error: msg });
//   } finally {
//     try {
//       if (browser) await browser.close();
//     } catch (closeErr) {
//       console.warn("Warning: failed to close browser:", closeErr?.message || closeErr);
//     }
//   }
// };
import { toBase64 } from "../utils/helpers.js";
import { generateAuditAI } from "../services/aiService.js";
import { buildHtmlFromMarkdown } from "../services/htmlService.js";
import { generatePDF } from "../services/pdfService.js";

export const generateAuditReport = async (req, res) => {
  try {
    const ngoData = JSON.parse(req.body.data || "{}");

    const sealBase64 = toBase64(req.files?.sealImage?.[0]);
    const signBase64 = toBase64(req.files?.signImage?.[0]);

    const aiText = await generateAuditAI(ngoData, process.env.OPENROUTER_API_KEY);

    const html = buildHtmlFromMarkdown(aiText, ngoData, sealBase64, signBase64);

    const pdf = await generatePDF(html);

    res.setHeader("Content-Type", "application/pdf");
    res.send(pdf);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed", error: err.message });
  }
};
