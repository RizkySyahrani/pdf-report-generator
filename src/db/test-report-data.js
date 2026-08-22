import getReportData from "./reportData.js";

const reportData = getReportData();

console.log(JSON.stringify(reportData, null, 2));
