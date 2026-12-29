import logoImage from "../../components/assets/Images/xlsLogo.png";

// Reasons chosen by the payment team. Every other reason is a branch reason.
const PAYMENT_TEAM_REASONS = [
  "Cheque not approved",
  "Cheque dispatched",
  "Cheque not prepared",
  "Pre-Approval pending with MD",
  "Pending with Branch",
];

// Users type the remarks, so escape them before adding to the HTML
const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const formatText = (value) => {
  if (value === null || value === undefined || value === "") return "-";
  return escapeHtml(value);
};

// The API returns one issue_description. Show it under the team that wrote it.
const getRemarks = (item) => {
  const isPayment = PAYMENT_TEAM_REASONS.includes(item.issue_type);
  return {
    branch: isPayment ? "-" : formatText(item.issue_description),
    payment: isPayment ? formatText(item.issue_description) : "-",
  };
};

export function generatePendingPrizedDetailsTemplate(data, formData = {}) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    return `${String(date.getDate()).padStart(2, "0")}.${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}.${date.getFullYear()}`;
  };

  const formatAmount = (val) => {
    if (val === null || val === undefined || val === "") return "-";
    const num = Number(val);
    if (isNaN(num)) return String(val);
    return num.toLocaleString("en-IN");
  };

  const list = Array.isArray(data) ? data : data?.data || [];

  // ✅ Total of Prize Amount across all rows
  const totalPrizeAmount = list.reduce(
    (sum, item) => sum + (Number(item.prize_amount) || 0),
    0,
  );

  // Same order as the 15 table headers
  const rows = list
    .map((item, index) => {
      const remarks = getRemarks(item);
      return `
      <tr>
        <td>${index + 1}</td>
        <td>${formatText(item.branch || formData?.branch)}</td>
        <td>${formatText(item.full_name)}</td>
        <td>${formatText(item.chit_id)}</td>
        <td>${formatText(item.lot_no)}</td>
        <td>${formatAmount(item.prize_amount)}</td>
        <td>${formatText(item.auction_no)}</td>
        <td>${formatDate(item.auction_date)}</td>
        <td>${formatText(item.total_auction_no)}</td>
        <td>${formatAmount(item.sub_paid_bw)}</td>
        <td>${formatAmount(item.future_due)}</td>
        <td>${formatText(item.issue_type)}</td>
        <td>${remarks.branch}</td>
        <td>${remarks.payment}</td>
        <td>${formatText(item.remark)}</td>
      </tr>
    `;
    })
    .join("");

  return `
  <html>
    <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pending Prize Amount Details</title>

    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }

      body {
        font-family: Arial, sans-serif;
        background: #fff;
        margin: 0;
        padding: 16px 24px;
        color: #000;
      }

      @page {
        size: A4 landscape;
        margin: 10mm;
      }

      /* ── HEADER — compact single row: logo + company name + address ── */
      .header-container {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        margin-bottom: 6px;
      }

      .logo {
        width: 40px;
        height: 40px;
        object-fit: contain;
      }

      .header-text {
        text-align: center;
      }

      .company-name {
        font-size: 14px;
        font-weight: bold;
      }

      .company-sub {
        font-size: 11px;
        margin-top: 2px;
      }

      /* ── TITLE BAND — grey banner, matches the sample design ── */
      .report-title {
        text-align: center;
        background: #eef1f9;
        font-size: 15px;
        font-weight: bold;
        padding: 8px 0;
        margin: 8px 0 6px;
      }

      /* ── DATE RANGE — single centered bold line, matches sample ── */
      .filter-row {
        text-align: center;
        font-size: 11.5px;
        font-weight: bold;
        margin-bottom: 12px;
      }

      .filter-row .label {
        margin-right: 6px;
      }

      .filter-row .val {
        font-weight: bold;
        margin-right: 24px;
      }

      /* ── TABLE — full bordered grid, matches sample ── */
      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 4px;
        font-size: 9px;
        table-layout: fixed;
      }

      thead {
        display: table-header-group;
      }

      thead tr th {
        text-align: center;
        font-weight: bold;
        font-size: 9px;
        padding: 5px 3px;
        background: #eef1f9;
        border: 1px solid #b9c0cc;
      }

      tbody tr td {
        padding: 4px 3px;
        vertical-align: middle;
        text-align: center;
        word-wrap: break-word;
        border: 1px solid #b9c0cc;
      }

      tr {
        page-break-inside: avoid;
        break-inside: avoid;
      }

      /* Column widths — total 100% */
      .col-sno     { width: 3%; }
      .col-branch  { width: 8%; }
      .col-name    { width: 10%; }
      .col-chitid  { width: 9%; }
      .col-chitno  { width: 5%; }
      .col-prize   { width: 7%; }
      .col-ano     { width: 5%; }
      .col-date    { width: 7%; }
      .col-total   { width: 5%; }
      .col-paid    { width: 7%; }
      .col-due     { width: 8%; }
      .col-issue   { width: 8%; }
      .col-remarks { width: 6%; }

      /* ── TOTAL ROW ── */
      .total-row td {
        border: 1px solid #b9c0cc;
        background: #f7f8fb;
        font-weight: bold;
        padding: 6px;
      }

      .total-row .total-label {
        text-align: right;
      }

      .total-row .total-val {
        text-align: center;
      }

      @media print {
        body { padding: 10mm; }
        * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      }
    </style>
  </head>

    <body>
    <div class="header-container">
      <img src="${logoImage}" class="logo" />
      <div class="header-text">
        <div class="company-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
        <div class="company-sub">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360</div>
      </div>
    </div>

    <div class="report-title">Pending Prize Amount Details</div>

    <div class="filter-row">
      <span class="label">Branch :</span>
      <span class="val">${formatText(formData?.branch)}</span>
      <span class="label">FROM DATE :</span>
      <span class="val">${formatDate(formData?.from_date)}</span>
      <span class="label">To DATE :</span>
      <span class="val">${formatDate(formData?.to_date)}</span>
    </div>

    <table>
      <colgroup>
        <col class="col-sno" />
        <col class="col-branch" />
        <col class="col-name" />
        <col class="col-chitid" />
        <col class="col-chitno" />
        <col class="col-prize" />
        <col class="col-ano" />
        <col class="col-date" />
        <col class="col-total" />
        <col class="col-paid" />
        <col class="col-due" />
        <col class="col-issue" />
        <col class="col-remarks" />
        <col class="col-remarks" />
      </colgroup>
      <thead>
        <tr>
          <th>S.no</th>
          <th>Branch</th>
          <th>Sub.Name</th>
          <th>ChitId</th>
          <th>ChitNo</th>
          <th>Prize Amount</th>
          <th>Auction No</th>
          <th>Auction Date</th>
          <th>Total Auctions</th>
          <th>Sub. Account (cr)</th>
          <th>Amount to be recovered till closure of group/last auction</th>
          <th>Issue</th>
          <th>Branch Remarks</th>
          <th>Payment Ops. Remarks</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
        <tr class="total-row">
          <td colspan="5" class="total-label">Prize Amt Total</td>
          <td class="total-val">${formatAmount(totalPrizeAmount)}</td>
          <td colspan="9"></td>
        </tr>
      </tbody>
    </table>
    </body>
  </html>
  `;
}

export default generatePendingPrizedDetailsTemplate;
