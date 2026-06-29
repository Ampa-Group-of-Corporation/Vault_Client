import logoImage from "../../components/assets/Images/xlsLogo.png";

export const generateCollectionPaid = (data = {}) => {
  const { date = "-", branchName = "-", rows = [], logoUrl = logoImage } = data;

  const text = (value) =>
    String(value ?? "-").replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );

  const amountValue = (row) =>
    Number(
      row.paid_amount ??
        row.amount ??
        row.collection_amount ??
        row.received_amount ??
        0,
    );

  const fmt = (n) =>
    Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 0 });

  const money = (n) => (Number(n || 0) ? "&#8377; " + fmt(n) : "-");

  const totalPaid = rows.reduce((sum, row) => sum + amountValue(row), 0);
  const cashTotal = rows.reduce(
    (sum, row) =>
      String(row.pay_mode || row.payment_mode || "").toLowerCase() === "cash"
        ? sum + amountValue(row)
        : sum,
    0,
  );
  const digitalTotal = totalPaid - cashTotal;

  const tableRows = rows
    .map((row, i) => {
      const payMode = row.pay_mode || row.payment_mode || row.mode || "-";
      const status = row.status || row.payment_status || "Paid";
      const statusClass =
        String(status).toLowerCase() === "paid" ? "paid" : "pending";

      return [
        "<tr>",
        '<td class="center"><span class="serial-badge">' +
          (i + 1) +
          "</span></td>",
        '<td class="left">' + text(row.branch) + "</td>",
        '<td class="left">' +
          text(row.receipt_no || row.receiptNo || row.voucher_no) +
          "</td>",
        '<td class="left">' + text(row.chit_id || row.chitId) + "</td>",
        '<td class="center">' +
          text(row.tkt_no || row.ticket_no || row.tktNo) +
          "</td>",
        '<td class="left">' +
          text(row.member_name || row.memberName || row.name) +
          "</td>",
        '<td class="right">' + money(amountValue(row)) + "</td>",
        '<td class="center">' +
          text(row.paid_date || row.receipt_date || row.date) +
          "</td>",
        '<td class="center"><span class="mode-badge">' +
          text(payMode) +
          "</span></td>",
        '<td class="left">' +
          text(row.executive || row.collected_by || row.agent) +
          "</td>",
        '<td class="center"><span class="status-badge ' +
          statusClass +
          '">' +
          text(status) +
          "</span></td>",
        '<td class="left">' +
          text(row.remarks || row.remark || row.narration) +
          "</td>",
        "</tr>",
      ].join("");
    })
    .join("");

  return [
    "<!DOCTYPE html>",
    "<html>",
    "<head>",
    '<meta charset="UTF-8"/>',
    "<style>",
    "* { margin: 0; padding: 0; box-sizing: border-box; }",
    "body { font-family: Arial, Helvetica, sans-serif; background: #f3f7fb; color: #172033; font-size: 12px; line-height: 1.5; }",
    ".page { width: 297mm; min-height: 210mm; margin: 0 auto; padding: 10mm; background: #ffffff; }",
    ".header { display: flex; align-items: center; gap: 16px; padding: 14px 18px; border-radius: 8px; background: linear-gradient(135deg, #0b5cad, #0ea47a); color: #ffffff; margin-bottom: 12px; }",
    ".logo-wrap img, .logo-placeholder { width: 64px; height: 64px; background: #ffffff; border-radius: 8px; padding: 6px; object-fit: contain; }",
    ".logo-placeholder { display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; color: #0b5cad; text-align: center; }",
    ".header-text { flex: 1; text-align: center; }",
    ".corp-name { font-size: 17px; font-weight: 800; letter-spacing: 0.4px; margin-bottom: 5px; }",
    ".corp-detail { font-size: 10.5px; color: #eefcff; line-height: 1.6; }",
    ".report-title-row { display: flex; justify-content: space-between; align-items: center; margin: 12px 0; padding: 10px 14px; border-left: 5px solid #f7b801; background: #fff8df; border-radius: 6px; }",
    ".report-title { font-size: 16px; font-weight: 800; color: #07548f; text-transform: uppercase; }",
    ".report-date { font-size: 12px; font-weight: 700; color: #4b5b70; }",
    ".branch-name { margin: -4px 0 10px; font-size: 11px; font-weight: 700; color: #4b5b70; }",
    ".stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; }",
    ".stat-card { border: 1px solid #d8e4f2; border-radius: 8px; padding: 9px 10px; text-align: center; background: #ffffff; box-shadow: 0 2px 8px rgba(23, 32, 51, 0.08); }",
    ".stat-card:nth-child(1) { border-top: 4px solid #2f6fed; }",
    ".stat-card:nth-child(2) { border-top: 4px solid #06a77d; }",
    ".stat-card:nth-child(3) { border-top: 4px solid #f77f00; }",
    ".stat-card:nth-child(4) { border-top: 4px solid #9b5de5; }",
    ".stat-label { font-size: 9.5px; font-weight: 800; text-transform: uppercase; color: #5b677a; margin-bottom: 4px; }",
    ".stat-value { font-size: 15px; font-weight: 800; color: #172033; }",
    "table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 9.5px; border: 1px solid #d9e4f2; border-radius: 8px; overflow: hidden; }",
    "thead th { background: #07548f; color: #ffffff; padding: 8px 5px; font-weight: 800; font-size: 8.7px; text-transform: uppercase; border-right: 1px solid rgba(255, 255, 255, 0.18); white-space: nowrap; }",
    "tbody tr:nth-child(odd) td { background: #f7fbff; }",
    "tbody tr:nth-child(even) td { background: #ffffff; }",
    "tbody td { padding: 7px 5px; border-right: 1px solid #e1e9f5; border-bottom: 1px solid #e1e9f5; white-space: nowrap; color: #172033; }",
    ".left { text-align: left; } .center { text-align: center; } .right { text-align: right; }",
    "tbody td.right { font-weight: 700; color: #065f46; }",
    ".serial-badge { display: inline-flex; align-items: center; justify-content: center; width: 19px; height: 19px; border-radius: 50%; background: #2f6fed; color: #ffffff; font-size: 9px; font-weight: 800; }",
    ".mode-badge { display: inline-block; min-width: 48px; padding: 3px 7px; border-radius: 999px; background: #eef6ff; color: #07548f; border: 1px solid #b8d8ff; font-size: 8.5px; font-weight: 800; }",
    ".status-badge { display: inline-block; min-width: 48px; padding: 3px 7px; border-radius: 999px; font-size: 8.5px; font-weight: 800; text-transform: capitalize; }",
    ".status-badge.paid { background: #dcfff4; color: #02735e; border: 1px solid #8ce8cf; }",
    ".status-badge.pending { background: #fff1d6; color: #a24e00; border: 1px solid #ffd08a; }",
    "tfoot td { background: #063b69; color: #ffffff; font-weight: 800; font-size: 10.5px; padding: 8px 6px; border-right: 1px solid rgba(255, 255, 255, 0.18); }",
    "tfoot td.right { color: #ffd166; }",
    ".footer { margin-top: 12px; display: flex; justify-content: space-between; align-items: center; font-size: 10.5px; color: #45546a; border-top: 2px solid #e6edf6; padding-top: 8px; }",
    "@media print { body { background: #ffffff; } .page { padding: 8mm; } @page { size: A4 landscape; margin: 8mm; } * { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }",
    "</style>",
    "</head>",
    "<body>",
    '<div class="page">',
    '<div class="header">',
    '<div class="logo-wrap">',
    logoUrl
      ? '<img src="' + logoUrl + '" alt="MFC Logo" />'
      : '<div class="logo-placeholder">MFC<br/>Logo</div>',
    "</div>",
    '<div class="header-text">',
    '<div class="corp-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>',
    '<div class="corp-detail">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu<br/>GSTIN T.N : 33AAACT2594F1ZH, PDY : 34AAACT2594F1ZH<br/>Ph. 04364 - 223132, 223360 &nbsp;&nbsp; CIN : U65991TN1947PLC001646</div>',
    "</div>",
    "</div>",
    '<div class="report-title-row"><div class="report-title">Collection Paid List</div><div class="report-date">Date : ' +
      text(date) +
      "</div></div>",
    '<div class="branch-name">Branch : ' + text(branchName) + "</div>",
    '<div class="stats-row">',
    '<div class="stat-card"><div class="stat-label">Total Records</div><div class="stat-value">' +
      rows.length +
      "</div></div>",
    '<div class="stat-card"><div class="stat-label">Total Paid</div><div class="stat-value">&#8377; ' +
      fmt(totalPaid) +
      "</div></div>",
    '<div class="stat-card"><div class="stat-label">Cash Total</div><div class="stat-value">&#8377; ' +
      fmt(cashTotal) +
      "</div></div>",
    '<div class="stat-card"><div class="stat-label">Digital Total</div><div class="stat-value">&#8377; ' +
      fmt(digitalTotal) +
      "</div></div>",
    "</div>",
    "<table>",
    '<thead><tr><th class="center">#</th><th class="left">Branch</th><th class="left">Receipt No</th><th class="left">Chit ID</th><th class="center">Tkt No</th><th class="left">Member Name</th><th class="right">Paid Amount</th><th class="center">Paid Date</th><th class="center">Pay Mode</th><th class="left">Executive</th><th class="center">Status</th><th class="left">Remarks</th></tr></thead>',
    "<tbody>" + tableRows + "</tbody>",
    '<tfoot><tr><td class="center" colspan="6">TOTAL</td><td class="right">&#8377; ' +
      fmt(totalPaid) +
      '</td><td colspan="5"></td></tr></tfoot>',
    "</table>",
    '<div class="footer"><span>Generated on : ' +
      new Date().toLocaleString("en-IN") +
      "</span><span>Total Records : <strong>" +
      rows.length +
      "</strong> &nbsp;|&nbsp; Total Paid : <strong>&#8377; " +
      fmt(totalPaid) +
      "</strong></span></div>",
    "</div>",
    "</body>",
    "</html>",
  ].join("");
};

export default generateCollectionPaid;
