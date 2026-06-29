export const generateDayBook = (data = {}) => {
  const { date = "-", rows = [], logoUrl = "" } = data;

  // Currency formatter for Indian numbering system (e.g., Rs. 19,90,000)
  const fmt = (n) => {
    if (!n || Number(n) === 0) return "-";
    return (
      "Rs. " + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 0 })
    );
  };

  // 1. Calculate Summary Metric Totals Dynamically
  const totalSubscription = rows.reduce(
    (s, r) => s + Number(r.subscription_amount || 0),
    0,
  );
  const totalPrizePaid = rows.reduce(
    (s, r) => s + Number(r.prize_amount_paid || 0),
    0,
  );
  const totalDividend = rows.reduce((s, r) => s + Number(r.dividend || 0), 0);
  const totalRowsCount = rows.length;

  // 2. Map through raw records to build dynamic accounting table grid rows
  const tableRows = rows
    .map(
      (row, i) => `
      <tr>
        <td class="center"><span class="serial-badge">${i + 1}</span></td>
        <td class="center">${row.transaction_date || "-"}</td>
        <td>${row.branch || "-"}</td>
        <td>${row.chit_id || "-"}</td>
        <td class="center">${row.tkt_no || "-"}</td>
        <td>
          <div style="font-weight: 600;">${row.member_name || "-"}</div>
          <div style="font-size: 8.5px; color: #5b677a;">Rec/JV: ${row.rec_jv_no || "-"}</div>
        </td>
        <td>
          <div style="font-weight: 600; color: #073b8e;">${row.trans_type || "-"}</div>
          <div style="font-size: 8.5px; color: #5b677a;">${row.account_type || "-"}</div>
        </td>
        <td class="right">${fmt(row.subscription_amount)}</td>
        <td class="right">${fmt(row.prize_amount_paid)}</td>
        <td class="right">${fmt(row.auction_dividend)}</td>
        <td class="right">${fmt(row.foremans_commission)}</td>
        <td class="center">
          <span class="status-badge ${row.status?.toLowerCase() === "realized" ? "status-realized" : "status-pending"}">
            ${row.status || "-"}
          </span>
        </td>
      </tr>`,
    )
    .join("");

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Day Book Report</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    
    body {
      margin: 0;
      background: #edf3f8;
      color: #172033;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 11px;
    }

    .page {
      width: 297mm;
      min-height: 210mm;
      margin: 0 auto;
      background: white;
      padding: 9mm;
    }

    /* ── HEADER (Gradient Theme Match) ── */
    .header {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 14px 18px;
      border-radius: 8px;
      background: linear-gradient(135deg, #0957c3, #00a6a6);
      color: white;
    }

    .logo {
      width: 66px;
      height: 66px;
      border-radius: 8px;
      background: white;
      color: #073b8e;
      font-weight: 800;
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 3px 10px rgba(0,0,0,.14);
    }

    .logo img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 8px;
    }

    .header-text {
      flex: 1;
      text-align: center;
    }

    .corp-name {
      font-size: 17px;
      font-weight: 800;
      letter-spacing: .4px;
      margin-bottom: 6px;
    }

    .corp-detail {
      font-size: 10.5px;
      line-height: 1.55;
      color: #eaf9ff;
    }

    /* ── REPORT TITLE BANNER ── */
    .report-title-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 12px 0;
      padding: 10px 14px;
      border-left: 5px solid #ffb703;
      background: #fff7df;
      border-radius: 6px;
    }

    .report-title {
      font-size: 16px;
      font-weight: 800;
      color: #073b8e;
      text-transform: uppercase;
    }

    .report-date {
      font-weight: 700;
      color: #4b5b70;
      font-size: 12px;
    }

    /* ── STATS DASHBOARD GRID ── */
    .stats-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin-bottom: 14px;
    }

    .stat-card {
      border: 1px solid #d8e4f2;
      border-radius: 8px;
      padding: 9px 10px;
      text-align: center;
      background: white;
      box-shadow: 0 2px 8px rgba(23,32,51,.08);
    }

    .stat-card:nth-child(1) { border-top: 4px solid #4361ee; }
    .stat-card:nth-child(2) { border-top: 4px solid #06a77d; }
    .stat-card:nth-child(3) { border-top: 4px solid #f77f00; }
    .stat-card:nth-child(4) { border-top: 4px solid #d62828; }

    .stat-label {
      font-size: 9.5px;
      font-weight: 800;
      text-transform: uppercase;
      color: #5b677a;
      margin-bottom: 4px;
    }

    .stat-value {
      font-size: 15px;
      font-weight: 800;
      color: #172033;
    }

    /* ── DATA GRID LEDGER TABLE ── */
    table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      font-size: 9.5px;
      border: 1px solid #d9e4f2;
      border-radius: 8px;
      overflow: hidden;
    }

    thead th {
      background: #073b8e;
      color: white;
      padding: 9px 6px;
      font-weight: 800;
      font-size: 9px;
      text-transform: uppercase;
      border-right: 1px solid rgba(255,255,255,.18);
      white-space: nowrap;
      text-align: left;
    }

    thead th.center { text-align: center; }
    thead th.right { text-align: right; }

    tbody tr:nth-child(odd) td { background: #f7fbff; }
    tbody tr:nth-child(even) td { background: #fff; }

    tbody td {
      padding: 8px 6px;
      border-right: 1px solid #e1e9f5;
      border-bottom: 1px solid #e1e9f5;
      white-space: nowrap;
      vertical-align: middle;
    }

    tbody td.center { text-align: center; }
    tbody td.right { text-align: right; font-weight: 700; color: #064e3b; }

    .serial-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 19px;
      height: 19px;
      border-radius: 50%;
      background: #4361ee;
      color: white;
      font-size: 9px;
      font-weight: 800;
    }

    /* Status Pill Badges */
    .status-badge {
      display: inline-block;
      min-width: 65px;
      padding: 3px 7px;
      border-radius: 999px;
      font-size: 8.5px;
      font-weight: 800;
      text-transform: capitalize;
      text-align: center;
    }

    .status-realized {
      background: #dcfff4;
      color: #02735e;
      border: 1px solid #8ce8cf;
    }

    .status-pending {
      background: #fff3cd;
      color: #856404;
      border: 1px solid #ffeeba;
    }

    /* ── SUMMARY ROW FOOTER ── */
    tfoot td {
      background: #092c6c;
      color: white;
      font-weight: 800;
      font-size: 10.5px;
      padding: 9px 6px;
      border-right: 1px solid rgba(255,255,255,.18);
    }
    
    tfoot td.right {
      color: #ffd166;
      text-align: right;
    }

    /* ── BASE PAGE FOOTER ── */
    .footer {
      margin-top: 12px;
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      color: #45546a;
      border-top: 2px solid #e6edf6;
      padding-top: 8px;
    }

    /* ── NATIVE PRINT CONFIGURATIONS ── */
    @page { size: A4 landscape; margin: 8mm; }
    @media print {
      body { background: white; }
      .page { padding: 0; }
      * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>

  <div class="page">
    
    <div class="header">
      <div class="logo">
        ${logoUrl ? `<img src="${logoUrl}" alt="Logo" />` : `MFC`}
      </div>
      <div class="header-text">
        <div class="corp-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
        <div class="corp-detail">
          13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu<br>
          GSTIN T.N : 33AAACT2594F1ZH, PDY : 34AAACT2594F1ZH | Ph. 04364 - 223132, 223360 | CIN : U65991TN1947PLC001646
        </div>
      </div>
    </div>

    <div class="report-title-row">
      <div class="report-title">DAY BOOK ACCOUNTING STATEMENT</div>
      <div class="report-date">Statement Date : ${date}</div>
    </div>

    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-label">Total Transactions</div>
        <div class="stat-value">${totalRowsCount}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Subscription</div>
        <div class="stat-value">${fmt(totalSubscription)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Prize Amt Paid</div>
        <div class="stat-value">${fmt(totalPrizePaid)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Auction Dividend</div>
        <div class="stat-value">${fmt(totalDividend)}</div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th class="center" style="width: 4%;">#</th>
          <th class="center" style="width: 8%;">Date</th>
          <th style="width: 12%;">Branch</th>
          <th style="width: 10%;">Chit ID</th>
          <th class="center" style="width: 5%;">Tkt</th>
          <th style="width: 18%;">Member / Reference Details</th>
          <th style="width: 15%;">Transaction / Account</th>
          <th class="right" style="width: 10%;">Subscription</th>
          <th class="right" style="width: 10%;">Prize Paid</th>
          <th class="right" style="width: 10%;">Auction Div</th>
          <th class="right" style="width: 8%;">Foreman Comm</th>
          <th class="center" style="width: 8%;">Status</th>
        </tr>
      </thead>
      <tbody>
        ${tableRows}
      </tbody>
      <tfoot>
        <tr>
          <td class="center" colspan="7">GRAND TOTALS</td>
          <td class="right">${fmt(totalSubscription)}</td>
          <td class="right">${fmt(totalPrizePaid)}</td>
          <td class="right">${fmt(totalDividend)}</td>
          <td colspan="2"></td>
        </tr>
      </tfoot>
    </table>

    <div class="footer">
      <span>Generated on : ${new Date().toLocaleString("en-IN")}</span>
      <span>Total Vouchers : <b>${totalRowsCount}</b> | Gross Flow : <b>${fmt(totalSubscription + totalPrizePaid)}</b></span>
    </div>

  </div>

</body>
</html>`;
};

export default generateDayBook;
