import { chromium } from "playwright";
import db from "../db/database.js";
import getReportData from "../db/reportData.js";
import createReportHtml from "../templates/reportHtml.js";

async function generateReport(idempotencyKey) {
  // 1. Check whether this idempotency key already exists
  const existingReport = db
    .prepare(
      `
      SELECT id, path, created_at
      FROM reports
      WHERE idempotency_key = ?
    `,
    )
    .get(idempotencyKey);

  if (existingReport) {
    return {
      existing: true,
      id: existingReport.id,
      path: existingReport.path,
    };
  }

  // 2. Generate report data
  const reportData = getReportData();

  // 3. Convert report data to HTML
  const html = createReportHtml(reportData);

  // 4. Launch browser
  const browser = await chromium.launch();

  try {
    const page = await browser.newPage();

    await page.setContent(html);

    // 5. Create database record
    const report = db
      .prepare(
        `
        INSERT INTO reports (
          path,
          created_at,
          idempotency_key
        )
        VALUES (?, ?, ?)
      `,
      )
      .run("", new Date().toISOString(), idempotencyKey);

    const reportId = report.lastInsertRowid;

    const reportPath = `reports/${reportId}.pdf`;

    // 6. Generate PDF
    await page.pdf({
      path: reportPath,
      format: "A4",
      printBackground: true,
    });

    // 7. Update database with PDF path
    db.prepare(
      `
      UPDATE reports
      SET path = ?
      WHERE id = ?
    `,
    ).run(reportPath, reportId);

    return {
      existing: false,
      id: reportId,
      path: reportPath,
    };
  } finally {
    await browser.close();
  }
}

export default generateReport;
