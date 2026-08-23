import { chromium } from "playwright";
import db from "./src/db/database.js";
import getReportData from "./src/db/reportData.js";
import createReportHtml from "./reportHtml.js";

async function generateReport() {
  const reportData = getReportData();

  const html = createReportHtml(reportData);

  const browser = await chromium.launch();

  try {
    const page = await browser.newPage();

    await page.setContent(html);

    const report = db
      .prepare(
        `
        INSERT INTO reports (path, created_at)
        VALUES (?, ?)
      `,
      )
      .run("", new Date().toISOString());

    const reportId = report.lastInsertRowid;

    const reportPath = `reports/${reportId}.pdf`;

    await page.pdf({
      path: reportPath,
      format: "A4",
      printBackground: true,
    });

    db.prepare(
      `
      UPDATE reports
      SET path = ?
      WHERE id = ?
    `,
    ).run(reportPath, reportId);

    return {
      id: reportId,
      path: reportPath,
    };
  } finally {
    await browser.close();
  }
}

export default generateReport;
