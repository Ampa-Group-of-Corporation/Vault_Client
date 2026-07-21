import logoImage from "../../components/assets/Images/xlsLogo.png";

export const generateCollectionDueTemplate = (rows, formData) => {
  const { fromDate = "-", toDate = "-" } = formData;

  const resolvedLogoUrl = logoImage;

  const fmt = (n) =>
    Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 0 });

  const totalUnapproved = rows.reduce(
    (sum, r) => sum + Number(r.unapproved || 0),
    0,
  );

  const formatDate = (date) => {
    if (!date) return "-";

    const d = new Date(date);
    if (isNaN(d.getTime())) return "-";

    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const getRowAmount = (row) => {
    if (Array.isArray(row.partial_payment) && row.partial_payment.length > 0) {
      return row.partial_payment.reduce(
        (sum, p) =>
          sum + Number(p.amount_paid || 0) + Number(p.excess_amount || 0),
        0,
      );
    }

    return Number(row.ins_due || 0) + Number(row.excess_amount || 0);
  };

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

  const formatText = (value) =>
    value
      ? value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
      : "-";

  const groupedRows = Object.values(
    rows.reduce((acc, row) => {
      const key = row.applicant_id;

      const lastIns = Number(row.applicantDetial?.last_ins || 0);
      const currentIns = Number(row.ins_no || 0);

      if (currentIns <= lastIns) return acc;

      if (!acc[key]) {
        acc[key] = {
          ...row,
          ins_no: currentIns,
          ins_due: 0,
          excess_amount: 0,
          dueCount: 0,
        };
      }

      acc[key].dueCount++;
      acc[key].ins_due += getRowAmount(row);
      acc[key].excess_amount += Number(row.excess_amount || 0);

      acc[key].ins_no = Math.max(acc[key].ins_no, currentIns);

      // Keep the latest due date for this applicant
      if (
        !acc[key].ins_due_date ||
        new Date(row.ins_due_date) > new Date(acc[key].ins_due_date)
      ) {
        acc[key].ins_due_date = row.ins_due_date;
      }

      return acc;
    }, {}),
  ).sort((a, b) => {
    const dateA = a.ins_due_date ? new Date(a.ins_due_date) : new Date(0);
    const dateB = b.ins_due_date ? new Date(b.ins_due_date) : new Date(0);

    return dateA - dateB;
  });

  const totalInsDue = groupedRows.reduce(
    (sum, r) => sum + Number(r.ins_due || 0),
    0,
  );

  const totalExcess = groupedRows.reduce(
    (sum, r) => sum + Number(r.excess_amount || 0),
    0,
  );

  const soretedRows = groupedRows?.sort(
    (a, b) => new Date(a.ins_due_date) - new Date(b.ins_due_date),
  );

  const tableRows = soretedRows
    .map(
      (row, i) => `
      <tr>
        <td class="center">${i + 1}</td>
        <td class="left">${row.branch || formData?.branch || "-"}</td>
        <td class="left">${row.chit_id || "-"}</td>
        <td class="center">${row.lot_no || "-"}</td>
        <td class="left">${row.full_name || "-"}</td>
        <td class="center">${row.dueCount || "-"}</td>
        <td class="right">${row.ins_due ? fmt(row.ins_due) : "0"}</td>
        <td class="right">${row.excess_amount ? "" + fmt(row.excess_amount) : "0"}</td>
        <td class="center">${text(formatText(row.ins_approval_status) || "-")}</td>
        <td class="center">${formatDate(row.ins_due_date) || "-"}</td>
        <td class="left">${row.applicantDetial?.employee_name || "-"}</td>
        <td class="center">
          ${
            row.applicantDetial?.is_auction_winner === true
              ? "Prized"
              : row.applicantDetial?.is_auction_winner === false
                ? "Non Prized"
                : "-"
          }
        </td>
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
      width: 210mm;
      margin: 0 auto;
      padding: 10mm 10mm;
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
      width: 45px;
      height: 45px;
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
      .page {
        padding: 10mm;
      }
      @page { size: A5 landscape; margin: 6mm; }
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

  <table id = "collectionTable">
    <thead>
      <tr>
        <th style="width:6%">#</th>
        <th style="width:13%">Branch</th>
        <th style="width:15%">Chit ID</th>
        <th style="width:10%">Lot No</th>
        <th style="width:17%">Full Name</th>
        <th style="width:10%">No of Ins.Due</th>
        <th style="width:12%">Net Due</th>
        <th style="width:8%">Excess</th>
        <th style="width:10%">Approval Status</th>
        <th style="width:10%">Due Date</th>
        <th style="width:15%">Executive</th>
        <th style="width:9%">Winner</th>
      </tr>
    </thead>
   <tbody>
${tableRows}

<tr style="font-weight:bold;background:#f7f8fb;">
  <td colspan="6" class="right" style="color:"#000;">Total</td>
  <td class="right" style="color:"#000;">${fmt(totalInsDue)}</td>
  <td colspan="5"></td>
</tr>

</tbody>
  </table>
</div>
</body>
</html>`;
};

export default generateCollectionDueTemplate;
