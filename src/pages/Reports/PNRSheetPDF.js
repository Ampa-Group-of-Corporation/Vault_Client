import logoImage from "../../components/assets/Images/xlsLogo.png";
import Helpers from "../../utills/Helpers";

const MONTH_NAMES = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

/**
 * API shape:
 *   { "Mayiladuturai": { "May": 1250, "June": 1250 }, "Chennai": { "May": 23750, ... } }
 * -> { months: ["May","June",...], rows: [{ branch, values: [1250, 1250, ...] }] }
 *
 * Months are ordered starting from the report's from_date month, so a
 * Nov -> Feb range still comes out Nov, Dec, Jan, Feb.
 * Export this so your Excel generator can reuse it too.
 */
export const normalizePNRData = (data, fromDate) => {
  const obj =
    data && typeof data === "object" && !Array.isArray(data) ? data : {};

  let startMonth = 0;
  const m = String(fromDate || "").match(/^\d{4}-(\d{2})/);
  if (m) {
    startMonth = Number(m[1]) - 1;
  } else if (fromDate && !isNaN(new Date(fromDate))) {
    startMonth = new Date(fromDate).getMonth();
  }

  const order = (name) => {
    const i = MONTH_NAMES.indexOf(String(name).trim().toLowerCase());
    return i < 0 ? 99 : (i - startMonth + 12) % 12;
  };

  const monthSet = new Set();
  Object.values(obj).forEach((branchData) =>
    Object.keys(branchData || {}).forEach((month) => monthSet.add(month)),
  );
  const months = [...monthSet].sort((a, b) => order(a) - order(b));

  const rows = Object.entries(obj).map(([branch, branchData]) => ({
    branch,
    values: months.map((month) => branchData?.[month]),
  }));

  return { months, rows };
};

export function generatePNRSheetTemplate(data, formData) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}-${date.getFullYear()}`;
  };

  const formatAmount = (v) =>
    v === null || v === undefined || v === "" ? "-" : Helpers.priceFormate(v);

  const { months, rows } = normalizePNRData(data, formData?.from_date);

  // Cumulative total of one branch across all periods
  const rowSum = (row) =>
    row.values.reduce((sum, v) => sum + Number(v || 0), 0);

  const headHtml = `
    <tr>
      <th>Branch</th>
      ${months.map((m) => `<th>${m}</th>`).join("")}
      <th>Total</th>
    </tr>`;

  const bodyHtml = rows.length
    ? rows
        .map(
          (row) => `
      <tr>
        <td>${row.branch}</td>
        ${row.values.map((v) => `<td>${formatAmount(v)}</td>`).join("")}
        <td style="font-weight:bold;">${formatAmount(rowSum(row))}</td>
      </tr>`,
        )
        .join("")
    : `<tr><td colspan="${months.length + 2}" class="no-data">No records found</td></tr>`;

  // Total row: sum of every branch for each month
  const bodyTotal = rows.length
    ? `<tr class="total-row" style="font-weight:bold;background:#eceff1;">
        <td style="font-weight:bold;">Total</td>
        ${months
          .map((_, i) => {
            const monthTotal = rows.reduce(
              (sum, row) => sum + Number(row.values[i] || 0),
              0,
            );
            return `<td style="font-weight:bold;">${formatAmount(monthTotal)}</td>`;
          })
          .join("")}
        <td style="font-weight:bold;">${formatAmount(
          rows.reduce((sum, row) => sum + rowSum(row), 0),
        )}</td>
      </tr>`
    : "";

  return `
  <html>
    <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>P &amp; L Sheet Report</title>

    <style>
      html, body { height: auto; }
      body {
        font-family: Arial, sans-serif;
        background: #fff;
        margin: 0;
        padding: 10px 20px;
      }

      .header-container {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-bottom: 10px;
        gap: 10px;
        text-align: center;
      }

      .logo {
        width: 80px;
        height: 70px;
        object-fit: contain;
      }

      .header-container h2 {
        margin: 5px 0;
        font-size: 20px;
        font-weight: bold;
      }

      .header-container p {
        font-size: 13px;
        margin: 2px 0;
        text-align: center;
      }

      .rule {
        text-align: center;
        font-size: 11px;
        font-weight: bold;
        margin: 10px 0;
        line-height: 1.4;
      }

      .section-title {
        background-color: #eceff1;
        font-weight: bold;
        padding: 8px;
        text-align: center;
        margin-top: 10px;
      }

      .section-text { margin: 8px 0 4px; font-size: 14px; }
      .meta-info { font-size: 13px; margin: 2px 0 8px; }

      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12px;
      }

      th, td {
        border: 1px solid #888;
        padding: 10px;
        text-align: center;
        white-space: nowrap;
      }

      th { background-color: #d0d7db; }
      .total-row td { font-weight: bold !important; background: #eceff1; }
      .no-data { padding: 30px; font-style: italic; color: #666; }

      @media print {
        html, body {
          height: auto !important;
          overflow: visible !important;
          margin: 0 !important;
          padding: 0 6mm !important;
        }
        @page { size: A4 landscape; margin: 2mm; }
        * {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        tr, td, th { page-break-inside: avoid; break-inside: avoid; }
        thead { display: table-header-group; }
        tbody { display: table-row-group; }
      }
    </style>
  </head>

  <body>
    <div class="page">
      <div id="reportHeader">
        <div class="header-container">
          <img src="${logoImage}" class="logo" />
          <div>
            <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
            <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
          </div>
        </div>
        <div class="rule">
          LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82)
          AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES 1984 / PUDUCHERRY CHIT FUNDS RULES
        </div>
        <h2 class="section-title">P &amp; L Sheet Report</h2>
        <h4 class="section-text">Chit ID: ${formData?.chit_id || "-"}</h4>
      </div>

      <table id="collectionTable">
        <thead>${headHtml}</thead>
        <tbody>${bodyHtml}</tbody>
        <tbody>${bodyTotal}</tbody>
      </table>
    </div>
  </body>
  </html>
  `;
}

export default generatePNRSheetTemplate;
