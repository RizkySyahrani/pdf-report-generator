import "./db/schema.js";
import express from "express";
import path from "path";
import healthRouter from "./routes/health.routes.js";
import db from "./db/database.js";
import generateReport from "./services/reportService.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/health", healthRouter);
//
app.post("/reports", async (req, res) => {
  try {
    const idempotencyKey = req.get("Idempotency-Key");

    if (!idempotencyKey) {
      return res.status(400).json({
        error: "Idempotency-Key header is required",
      });
    }

    const report = await generateReport(idempotencyKey);

    const statusCode = report.existing ? 200 : 201;

    res.status(statusCode).json({
      id: report.id,
      file: `/reports/${report.id}/file`,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to generate report",
    });
  }
});

// Get a specific report
app.get("/reports/:id", (req, res) => {
  const report = db
    .prepare(
      `
      SELECT id, path, created_at
      FROM reports
      WHERE id = ?
    `,
    )
    .get(req.params.id);

  if (!report) {
    return res.status(404).json({
      error: "Report not found",
    });
  }

  res.json({
    id: report.id,
    path: report.path,
    created_at: report.created_at,
    file: `/reports/${report.id}/file`,
  });
});
// Get the PDF file of a specific report
app.get("/reports/:id/file", (req, res) => {
  const report = db
    .prepare(
      `
      SELECT path
      FROM reports
      WHERE id = ?
    `,
    )
    .get(req.params.id);

  if (!report) {
    return res.status(404).json({
      error: "Report not found",
    });
  }

  res.sendFile(path.resolve(report.path));
});

app.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});
