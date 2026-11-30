import logoImage from "../../components/assets/Images/xlsLogo.png";

export function generateSubstituteModel(data, formData = {}) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "-";
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    return `${day}.${month}.${d.getFullYear()}`;
  };

  const formatAmount = (val) => {
    if (val === null || val === undefined || val === "") return "-";
    const num = Number(val);
    if (isNaN(num)) return String(val);
    return num.toLocaleString("en-IN");
  };

  const list = Array.isArray(data) ? data : data?.data || [];

  // ✅ Sort ascending by removal_date (smallest/earliest first). Records
  // with a missing/unparseable removal_date sink to the bottom instead of
  // breaking the sort.
  const getSortableTime = (v) => {
    const t = new Date(v).getTime();
    return isNaN(t) ? Number.MAX_SAFE_INTEGER : t;
  };

  const sortedList = [...list].sort(
    (a, b) => getSortableTime(a.removal_date) - getSortableTime(b.removal_date),
  );

  const rows = sortedList
    .map((item) => {
      // "MC3L/2025/0003(10,000 X 30 )" style Group ID — chit_id + monthly
      // subscription + duration, matching the sample's format exactly.
      const groupId = item.chit_id
        ? `${item.chit_id}${
            item.monthly_due && item.chit_duration
              ? `(${formatAmount(item.monthly_due)} X ${item.chit_duration} )`
              : ""
          }`
        : "-";

      return `
      <tr>
        <td class="col-group">${groupId}</td>
        <td class="col-lot">${item.lot_no || "-"}</td>
        <td class="col-name">${item.old_member || "-"}</td>
        <td class="col-branch">${item.old_branch || "-"}</td>
        <td class="col-introducer">${item.old_canvasser_name_1 || "-"}</td>
        <td class="col-introducer">${item.old_canvasser_name_2 || "-"}</td>
        <td class="col-name">${item.full_name || "-"}</td>
        <td class="col-branch">${item.branch || "-"}</td>
        <td class="col-introducer">${item.new_canvasser_name_1 || "-"}</td>
        <td class="col-introducer">${item.new_canvasser_name_1 || "-"}</td>
        <td class="col-date">${formatDate(item.removal_date)}</td>
      </tr>
    `;
    })
    .join("");

  return `
  <html>
    <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Substitute Members Report</title>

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

      /* ── HEADER — logo + company name ── */
      .header-container {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        margin-bottom: 6px;
      }

      .logo {
        width: 50px;
        height: 50px;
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

      /* ── TITLE BAND ── */
      .report-title {
        text-align: center;
        background: #eef1f9;
        font-size: 15px;
        font-weight: bold;
        padding: 8px 0;
        margin: 8px 0 14px;
      }

      /* ── TABLE — full bordered grid ── */
      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 4px;
        font-size: 11px;
        table-layout: fixed;
      }

      thead {
        display: table-header-group;
      }

      thead tr th {
        text-align: center;
        font-weight: bold;
        font-size: 11px;
        padding: 6px 6px;
        background: #eef1f9;
        border: 1px solid #b9c0cc;
      }

      tbody tr td {
        padding: 6px 6px;
        vertical-align: middle;
        text-align: center;
        word-wrap: break-word;
        border: 1px solid #b9c0cc;
      }

      tr {
        page-break-inside: avoid;
        break-inside: avoid;
      }

      /* Column widths */
      .col-group      { width: 16%; }
      .col-lot        { width: 7%; }
      .col-name       { width: 13%; }
      .col-branch     { width: 11%; }
      .col-introducer { width: 13%; }
      .col-date       { width: 9%; }

      @media print {
        body { padding: 10mm; }
        * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      }
    </style>
  </head>

    <body>
    <!-- ✅ FIX: everything is now wrapped in a .page div. The report
         generator's header-extraction logic does:
         iframeDoc.body.querySelector(".page")?.childNodes
         to grab the logo/company-name block (everything except the
         table) and render it as a separate header image in the PDF.
         Without a .page wrapper, that querySelector returned null, so
         the logo/company name were silently never captured at all. -->
    <div class="page">
      <div class="header-container">
        <img src="${logoImage}" class="logo" />
        <div class="header-text">
          <div class="company-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
          <div class="company-sub">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360</div>
        </div>
      </div>

       <p style="margin-bottom: -10px"><strong>Branch:</strong> ${formData.branch}</p><br>
       <p style="margin-bottom: -10px"><strong>From Date:</strong>${formatDate(formData.from_date)}</p><br>
       <p style="margin-bottom: -10px"><strong>To Date:</strong> ${formatDate(formData.to_date)}</p><br>


      <div class="report-title">Substitute Report</div>

      <table id="collectionTable">
        <colgroup>
          <col class="col-group" />
          <col class="col-lot" />
          <col class="col-name" />
          <col class="col-branch" />
          <col class="col-introducer" />
          <col class="col-name" />
          <col class="col-branch" />
          <col class="col-introducer" />
          <col class="col-date" />
        </colgroup>
        <thead>
          <tr>
            <th class="col-group">Chit ID</th>
            <th class="col-lot">Lot No</th>
            <th class="col-name">Removed Member</th>
            <th class="col-branch">Branch</th>
            <th class="col-introducer">Introducer Name(Old 1)</th>
            <th class="col-introducer">Introducer Name(Old 2)</th>
            <th class="col-name">Substituted Member</th>
            <th class="col-branch">Branch</th>
            <th class="col-introducer">Introducer Name(New 1)</th>
            <th class="col-introducer">Introducer Name(New 2)</th>
            <th class="col-date">Substituted On</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </div>
    </body>
  </html>
  `;
}

export default generateSubstituteModel;
