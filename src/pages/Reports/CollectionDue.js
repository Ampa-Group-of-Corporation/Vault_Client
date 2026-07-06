import logoImage from "../../components/assets/Images/xlsLogo.png";

export const generateCollectionDueTemplate = (data = {}, formData = {}) => {
  const { date = "-", branchName = "-", rows = [], logoUrl } = data;
  const { fromDate = "-", toDate = "-" } = formData;

  const resolvedLogoUrl = logoUrl || logoImage;

  const fmt = (n) =>
    Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 0 });

  const totalDue = rows.reduce((s, r) => s + Number(r.due || 0), 0);
  const totalNetDue = rows.reduce((s, r) => s + Number(r.net_due || 0), 0);
  const totalExcess = rows.reduce((s, r) => s + Number(r.excess || 0), 0);
  const totalUnapproved = rows.reduce(
    (s, r) => s + Number(r.unapproved || 0),
    0,
  );

  const tableRows = rows
    .map(
      (row, i) => `
      <tr>
        <td class="center">${i + 1}</td>
        <td class="left">${row.branch || "-"}</td>
        <td class="left">${row.chit_id || "-"}</td>
        <td class="center">${row.tkt_no || "-"}</td>
        <td class="left">${row.member_name || "-"}</td>
        <td class="center">${row.no_of_ins || "-"}</td>
        <td class="right">${row.due ? "" + fmt(row.due) : "-"}</td>
        <td class="right">${row.net_due ? "" + fmt(row.net_due) : "-"}</td>
        <td class="right">${row.excess ? "" + fmt(row.excess) : "-"}</td>
        <td class="right">${row.unapproved ? "" + fmt(row.unapproved) : "-"}</td>
        <td class="center">${row.due_date || "-"}</td>
        <td class="left">${row.executive || "-"}</td>
        <td class="center">${row.winner || "-"}</td>
        <td class="center">${row.status || "-"}</td>
      </tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: Arial, Helvetica, sans-serif;
      background: #ffffff;
      color: #000000;
      font-size: 12px;
      line-height: 1.4;
    }

    .page {
      width: 297mm;
      min-height: 210mm;
      margin: 0 auto;
      padding: 14mm 16mm;
      background: #ffffff;
    }

    /* ── HEADER — centered logo + company block, like the sample image ── */
    .header {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 18px;
      padding-bottom: 14px;
    }

    .logo-wrap img {
      width: 64px;
      height: 64px;
      border: 1px solid #c9c9c9;
      object-fit: contain;
    }

    .header-text { text-align: center; }

    .corp-name {
      font-size: 20px;
      font-weight: 800;
      color: #000000;
      margin-bottom: 4px;
    }

    .corp-detail {
      font-size: 12px;
      color: #000000;
    }

    /* ── TITLE BAND — grey banner like the sample image ── */
    .report-title-row {
      text-align: center;
      background: #f0f2f5;
      padding: 12px 0;
      margin-bottom: 14px;
    }

    .report-title {
      font-size: 18px;
      font-weight: 800;
      color: #000000;
    }

    /* ── FROM DATE / TO DATE ROW ── */
    .date-row {
      text-align: center;
      font-weight: 700;
      font-size: 12.5px;
      margin-bottom: 14px;
    }

    .date-row span { margin: 0 20px; }

    /* ── TABLE — bordered cells + light grey header ── */
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 11px;
      table-layout: fixed;
    }

    th, td {
      border: 1px solid #b9c0cc;
      padding: 8px 6px;
      vertical-align: middle;
      word-wrap: break-word;
      word-break: break-word;
      overflow-wrap: anywhere;
      white-space: normal;
    }

    thead th {
      background: #eef1f6;
      color: #000000;
      font-weight: 800;
      font-size: 10.5px;
      text-align: center;
    }

    tbody td {
      color: #000000;
    }

    .left { text-align: center; }
    .center { text-align: center; }
    .right { text-align: center; }

    tfoot td {
      background: #f7f8fb;
      font-weight: 800;
      font-size: 12px;
      color: #000000;
    }

    @media print {
      body { background: #ffffff; }
      .page { padding: 10mm; }
      @page { size: A4 landscape; margin: 8mm; }
      * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
<div class="page">
  <div class="header">
    <div class="logo-wrap">
      <img src="${resolvedLogoUrl}" alt="MFC Logo" />
    </div>
    <div class="header-text">
      <div class="corp-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
      <div class="corp-detail">
        13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360
      </div>
    </div>
  </div>

  <div class="report-title-row">
    <div class="report-title">Collection Dues List</div>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width:3%">#</th>
        <th style="width:10%">Branch</th>
        <th style="width:9%">Chit ID</th>
        <th style="width:4%">Tkt</th>
        <th style="width:12%">Member</th>
        <th style="width:4%">Ins</th>
        <th style="width:7%">Due</th>
        <th style="width:7%">Net Due</th>
        <th style="width:7%">Excess</th>
        <th style="width:7%">Unappr</th>
        <th style="width:7%">Due Date</th>
        <th style="width:8%">Executive</th>
        <th style="width:8%">Winner</th>
        <th style="width:7%">Status</th>
      </tr>
    </thead>
    <tbody>${tableRows}</tbody>
    <tfoot>
      <tr>
        <td colspan="6" class="right">Total</td>
        <td class="right">${fmt(totalDue)}</td>
        <td class="right">${fmt(totalNetDue)}</td>
        <td class="right">${fmt(totalExcess)}</td>
        <td class="right">${fmt(totalUnapproved)}</td>
        <td colspan="4"></td>
      </tr>
    </tfoot>
  </table>
</div>
</body>
</html>`;
};

export default generateCollectionDueTemplate;