# PDF Report Generator

A Node.js API that reads sales-order data from SQLite, aggregates the data, and generates a PDF sales report with Playwright. Reports are created through an HTTP API and can then be downloaded from a separate endpoint.

## Project Structure

```text
pdf-report-generator/
├── src/
│   ├── app.js
│   ├── db/
│   │   ├── database.js
│   │   ├── schema.js
│   │   ├── seed.js
│   │   ├── reportData.js
│   │   └── test-report-data.js
│   ├── routes/
│   ├── services/
│   │   └── reportService.js
│   ├── templates/
│   │   └── reportHtml.js
│   └── scripts/
│       ├── generatePdf.js
│       ├── migrateStage5.js
│       ├── checkReportSchema.js
│       └── checkReportsIndex.js
├── data/
│   └── report.db
├── reports/
├── package.json
└── package-lock.json
```

## Technology Stack

- Node.js with ES modules
- Express 5 for the HTTP API
- SQLite using Node's built-in `node:sqlite` module
- Playwright Chromium for PDF generation

Node.js 22.5.0 or newer is recommended because the project uses `node:sqlite`.

## Dataset

The project uses a generated sales-order dataset stored in SQLite at `data/report.db`. The `orders` table contains:

| Column       | Type    | Description                            |
| ------------ | ------- | -------------------------------------- |
| `id`         | INTEGER | Auto-incrementing order identifier     |
| `customer`   | TEXT    | Customer name                          |
| `product`    | TEXT    | Product purchased                      |
| `amount`     | REAL    | Order amount                           |
| `created_at` | TEXT    | Order creation timestamp in ISO format |

The seed script creates 200 sample orders. Products include laptops, phones, keyboards, mice, monitors, and headsets. Customers and amounts are generated for demonstration purposes, and order dates are distributed across the previous 30 days.

The `reports` table stores the generated report ID, PDF path, creation timestamp, and unique idempotency key.

## Installation

```bash
npm install
npx playwright install chromium
```

## Run the Application

Seed or reset the sample dataset:

```bash
npm run seed
```

Start the API:

```bash
npm start
```

The server runs at `http://localhost:3000`.

Check that the API is running:

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{ "status": "ok" }
```

## API Usage

### Generate a report

The report-generation endpoint uses the HTTP `POST` method. An `Idempotency-Key` header is required. Reusing the same key returns the existing report instead of creating a duplicate.

```bash
curl -i -X POST http://localhost:3000/reports \
	-H "Idempotency-Key: report-001"
```

The first request returns HTTP `201 Created`:

```json
{
  "id": 1,
  "file": "/reports/1/file"
}
```

Repeating the request with the same key returns HTTP `200 OK` and the same report ID.

### Get report metadata

```bash
curl http://localhost:3000/reports/1
```

### Download proof

The generated PDF is downloaded with the HTTP `GET` method:

```bash
curl -o reports/downloaded-report-1.pdf \
	http://localhost:3000/reports/1/file
```

The generated file is also available locally at `reports/1.pdf` after a successful request. Opening the downloaded PDF verifies that the report was generated from the SQLite data.

## Aggregation SQL

The report uses the following SQLite aggregation queries.

### Total orders

```sql
SELECT COUNT(*) AS total_orders
FROM orders;
```

### Total revenue

```sql
SELECT SUM(amount) AS total_revenue
FROM orders;
```

### Top five products by revenue

```sql
SELECT product, SUM(amount) AS total_revenue
FROM orders
GROUP BY product
ORDER BY total_revenue DESC
LIMIT 5;
```

### Orders per day for the last seven days

```sql
SELECT
	DATE(created_at) AS order_date,
	COUNT(*) AS total_orders
FROM orders
WHERE created_at >= DATE('now', '-7 days')
GROUP BY DATE(created_at)
ORDER BY order_date ASC;
```

### All orders in the report

```sql
SELECT id, customer, product, amount, created_at
FROM orders
ORDER BY created_at ASC;
```

## Stage 4 and Stage 5

**Stage 4:** The application generates a PDF sales report from aggregated SQLite order data and exposes the report through an HTTP API.

**Stage 5:** The application adds idempotent report creation by storing a unique `Idempotency-Key` in SQLite, preventing duplicate reports when the same request is repeated.

The Stage 5 migration can be run with:

```bash
npm run migrate
```

## PDF Screenshot

Replace the placeholder below with a screenshot of the first page of a generated PDF. Save the image as `docs/pdf-first-page.png`.

![First page of generated PDF](docs/Screenshot%202026-08-24%20175235.png)

## Useful Commands

```bash
npm run generate:pdf  # Generate a test PDF directly
npm run check:schema  # Inspect the reports table schema
npm run check:index   # Inspect the idempotency index
npm run test          # Placeholder test command
```

## Generated Files

- `data/report.db` contains the local SQLite database.
- `reports/*.pdf` contains generated PDF reports.
- These runtime files are excluded from version control where configured by `.gitignore`.
