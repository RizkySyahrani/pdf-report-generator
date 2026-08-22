import db from "./database.js";

function getReportData() {
  const totalOrders = db
    .prepare(
      `
        SELECT COUNT(*) AS total_orders FROM orders`,
    )
    .get();

  const totalRevenue = db
    .prepare(
      `
        SELECT SUM(amount) AS total_revenue FROM orders`,
    )
    .get();

  const toProducts = db
    .prepare(
      `
        SELECT product, SUM(amount) AS total_revenue
        FROM orders
        GROUP BY product
        ORDER BY total_revenue DESC
        LIMIT 5`,
    )
    .all();

  const ordersPerDay = db
    .prepare(
      `
        SELECT
            DATE(created_at) AS order_date,
          COUNT(*) AS total_orders
            FROM orders
            WHERE (created_at) >= DATE('now', '-7 days')
            GROUP BY DATE(created_at)
            ORDER BY order_date ASC`,
    )
    .all();

  const orders = db
    .prepare(
      `
    SELECT
      id,
      customer,
      product,
      amount,
      created_at
    FROM orders
    ORDER BY created_at ASC
  `,
    )
    .all();

  return {
    totalOrders: totalOrders.total_orders,
    totalRevenue: totalRevenue.total_revenue,
    topProducts: toProducts,
    ordersPerDay,
    orders,
  };
}

export default getReportData;
