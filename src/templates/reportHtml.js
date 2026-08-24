function createReportHtml(reportData) {
  const { totalOrders, totalRevenue, topProducts, ordersPerDay, orders } = reportData;

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />

        <title>Sales Report</title>

        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 40px;
            color: #222;
          }

          h1 {
            margin-bottom: 5px;
          }

          .date {
            color: #666;
            margin-bottom: 30px;
          }

          .summary {
            display: flex;
            gap: 20px;
            margin-bottom: 30px;
          }

          .summary-card {
            border: 1px solid #ddd;
            padding: 20px;
            width: 200px;
          }

          .summary-card h2 {
            margin: 0 0 10px;
            font-size: 14px;
          }

          .summary-card p {
            margin: 0;
            font-size: 24px;
            font-weight: bold;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
          }

          th,
          td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
          }

          th {
            font-weight: bold;
          }

          tr {
            break-inside: avoid;
          }

          thead {
            display: table-header-group;
          }

          h2 {
            margin-top: 30px;
          }
        </style>
      </head>

      <body>
        <h1>Sales Report</h1>

        <p class="date">
          Generated: ${new Date().toLocaleDateString()}
        </p>

        <div class="summary">
          <div class="summary-card">
            <h2>Total Orders</h2>
            <p>${totalOrders}</p>
          </div>

          <div class="summary-card">
            <h2>Total Revenue</h2>
            <p>$${Number(totalRevenue).toFixed(2)}</p>
          </div>
        </div>

        <h2>Top 5 Products by Revenue</h2>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Revenue</th>
            </tr>
          </thead>

          <tbody>
            ${topProducts
              .map(
                (product) => `
                  <tr>
                    <td>${product.product}</td>
                    <td>$${Number(product.total_revenue).toFixed(2)}</td>
                  </tr>
                `,
              )
              .join("")}
          </tbody>
        </table>

        <h2>Orders Per Day — Last 7 Days</h2>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Total Orders</th>
            </tr>
          </thead>
          <h2>All Orders</h2>

<table>
  <thead>
    <tr>
      <th>ID</th>
      <th>Customer</th>
      <th>Product</th>
      <th>Amount</th>
      <th>Date</th>
    </tr>
  </thead>

  <tbody>
    ${orders
      .map(
        (order) => `
          <tr>
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.product}</td>
            <td>$${Number(order.amount).toFixed(2)}</td>
            <td>${order.created_at}</td>
          </tr>
        `,
      )
      .join("")}
  </tbody>
</table>

          <tbody>
            ${ordersPerDay
              .map(
                (day) => `
                  <tr>
                    <td>${day.order_date}</td>
                    <td>${day.total_orders}</td>
                  </tr>
                `,
              )
              .join("")}
          </tbody>
        </table>

      </body>
    </html>
  `;
}

export default createReportHtml;
