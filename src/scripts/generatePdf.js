import { chromium } from "playwright";
import fs from "fs";
import getReportData from "../db/reportData.js";
import createReportHtml from "../templates/reportHtml.js";

async function generatePdf() {
  const reportData = getReportData();

  const html = createReportHtml(reportData);

  const browser = await chromium.launch();

  const page = await browser.newPage();

  await page.setContent(html);

  fs.mkdirSync("reports", { recursive: true });

  await page.pdf({
    path: "reports/test.pdf",
    format: "A4",
    printBackground: true,
  });

  await browser.close();

  console.log("PDF generated successfully.");

  if (fs.existsSync("reports/test.pdf")) {
    console.log("File: reports/test.pdf");
  }
}

generatePdf();
