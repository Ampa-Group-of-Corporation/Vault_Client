import logoImage from "../../components/assets/Images/xlsLogo.png";

export const generateCollectionDue = (data = {}) => {
  const { date = "-", branchName = "-", rows = [], logoUrl = logoImage } = data;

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
        <td class="center"><span class="serial-badge">${i + 1}</span></td>
        <td class="left">${row.branch || "-"}</td>
        <td class="left">${row.chit_id || "-"}</td>
        <td class="center">${row.tkt_no || "-"}</td>
        <td class="left">${row.member_name || "-"}</td>
        <td class="center">${row.no_of_ins || "-"}</td>
        <td class="right">${row.due ? "&#8377; " + fmt(row.due) : "-"}</td>
        <td class="right">${row.net_due ? "&#8377; " + fmt(row.net_due) : "-"}</td>
        <td class="right">${row.excess ? "&#8377; " + fmt(row.excess) : "-"}</td>
        <td class="right">${row.unapproved ? "&#8377; " + fmt(row.unapproved) : "-"}</td>
        <td class="center">${row.due_date || "-"}</td>
        <td class="left">${row.executive || "-"}</td>
        <td class="center">
          <span class="winner-badge ${row.winner === "non prized" ? "non-prized" : "prized"}">
            ${row.winner || "-"}
          </span>
        </td>
        <td class="center">${row.status || "-"}</td>
        <td class="center">${row.not_adjusted || "-"}</td>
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
      background: #f3f7fb;
      color: #172033;
      font-size: 12px;
      line-height: 1.5;
    }

    .page {
      width: 297mm;
      min-height: 210mm;
      margin: 0 auto;
      padding: 10mm;
      background: #ffffff;
    }

    .header {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 14px 18px;
      border-radius: 8px;
      background: linear-gradient(135deg, #0957c3, #00a6a6);
      color: #ffffff;
      margin-bottom: 12px;
    }

    .logo-wrap img,
    .logo-placeholder {
      width: 64px;
      height: 64px;
      background: #ffffff;
      border-radius: 8px;
      padding: 6px;
      object-fit: contain;
    }

    .logo-placeholder {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 800;
      color: #073b8e;
      text-align: center;
    }

    .header-text { flex: 1; text-align: center; }

    .corp-name {
      font-size: 17px;
      font-weight: 800;
      letter-spacing: 0.4px;
      margin-bottom: 5px;
    }

    .corp-detail {
      font-size: 10.5px;
      color: #eefcff;
      line-height: 1.6;
    }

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
      font-size: 12px;
      font-weight: 700;
      color: #4b5b70;
    }

    .branch-name {
      margin: -4px 0 10px;
      font-size: 11px;
      font-weight: 700;
      color: #4b5b70;
    }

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
      background: #ffffff;
      box-shadow: 0 2px 8px rgba(23, 32, 51, 0.08);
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
      color: #ffffff;
      padding: 8px 5px;
      font-weight: 800;
      font-size: 8.7px;
      text-transform: uppercase;
      border-right: 1px solid rgba(255, 255, 255, 0.18);
      white-space: nowrap;
    }

    tbody tr:nth-child(odd) td { background: #f7fbff; }
    tbody tr:nth-child(even) td { background: #ffffff; }

    tbody td {
      padding: 7px 5px;
      border-right: 1px solid #e1e9f5;
      border-bottom: 1px solid #e1e9f5;
      white-space: nowrap;
      color: #172033;
    }

    .left { text-align: left; }
    .center { text-align: center; }
    .right { text-align: right; }

    tbody td.right {
      font-weight: 700;
      color: #064e3b;
    }

    .serial-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 19px;
      height: 19px;
      border-radius: 50%;
      background: #4361ee;
      color: #ffffff;
      font-size: 9px;
      font-weight: 800;
    }

    .winner-badge {
      display: inline-block;
      min-width: 62px;
      padding: 3px 7px;
      border-radius: 999px;
      font-size: 8.5px;
      font-weight: 800;
      text-transform: capitalize;
    }

    .winner-badge.non-prized {
      background: #ffe5e9;
      color: #b00020;
      border: 1px solid #ffb3bf;
    }

    .winner-badge.prized {
      background: #dcfff4;
      color: #02735e;
      border: 1px solid #8ce8cf;
    }

    tfoot td {
      background: #092c6c;
      color: #ffffff;
      font-weight: 800;
      font-size: 10.5px;
      padding: 8px 6px;
      border-right: 1px solid rgba(255, 255, 255, 0.18);
    }

    tfoot td.right { color: #ffd166; }

    .footer {
      margin-top: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 10.5px;
      color: #45546a;
      border-top: 2px solid #e6edf6;
      padding-top: 8px;
    }

    @media print {
      body { background: #ffffff; }
      .page { padding: 8mm; }
      @page { size: A4 landscape; margin: 8mm; }
      * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
<div class="page">
  <div class="header">
    <div class="logo-wrap">
      ${
        logoUrl
          ? `<img src="${logoUrl}" alt="MFC Logo" />`
          : `<div class="logo-placeholder">MFC<br/>Logo</div>`
      }
    </div>
    <div class="header-text">
      <div class="corp-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
      <div class="corp-detail">
        13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu<br/>
        GSTIN T.N : 33AAACT2594F1ZH, PDY : 34AAACT2594F1ZH<br/>
        Ph. 04364 - 223132, 223360 &nbsp;&nbsp; CIN : U65991TN1947PLC001646
      </div>
    </div>
  </div>

  <div class="report-title-row">
    <div class="report-title">Collection Dues List</div>
    <div class="report-date">Date : ${date}</div>
  </div>

  <div class="branch-name">Branch : ${branchName}</div>

  <div class="stats-row">
    <div class="stat-card">
      <div class="stat-label">Total Records</div>
      <div class="stat-value">${rows.length}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Total Due</div>
      <div class="stat-value">&#8377; ${fmt(totalDue)}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Total Net Due</div>
      <div class="stat-value">&#8377; ${fmt(totalNetDue)}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Unapproved</div>
      <div class="stat-value">&#8377; ${fmt(totalUnapproved)}</div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th class="center">#</th>
        <th class="left">Branch</th>
        <th class="left">Chit ID</th>
        <th class="center">Tkt No</th>
        <th class="left">Member Name</th>
        <th class="center">No of Ins</th>
        <th class="right">Due</th>
        <th class="right">Net Due</th>
        <th class="right">Excess</th>
        <th class="right">UnApproved</th>
        <th class="center">Due Date</th>
        <th class="left">Executive</th>
        <th class="center">Winner</th>
        <th class="center">Status</th>
        <th class="center">Not Adjusted</th>
      </tr>
    </thead>
    <tbody>${tableRows}</tbody>
    <tfoot>
      <tr>
        <td class="center" colspan="6">TOTAL</td>
        <td class="right">&#8377; ${fmt(totalDue)}</td>
        <td class="right">&#8377; ${fmt(totalNetDue)}</td>
        <td class="right">&#8377; ${fmt(totalExcess)}</td>
        <td class="right">&#8377; ${fmt(totalUnapproved)}</td>
        <td colspan="5"></td>
      </tr>
    </tfoot>
  </table>

  <div class="footer">
    <span>Generated on : ${new Date().toLocaleString("en-IN")}</span>
    <span>Total Records : <strong>${rows.length}</strong> &nbsp;|&nbsp; Net Due : <strong>&#8377; ${fmt(totalNetDue)}</strong></span>
  </div>
</div>
</body>
</html>`;
};

export default generateCollectionDue;
