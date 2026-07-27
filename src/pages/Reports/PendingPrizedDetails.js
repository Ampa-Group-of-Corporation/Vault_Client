import logoImage from "../../components/assets/Images/xlsLogo.png";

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

  // ✅ Total of Prize Amount across all rows (footer summary) — unchanged
  const totalPrizeAmount = list.reduce(
    (sum, item) => sum + (Number(item.prize_amount) || 0),
    0,
  );

  // ✅ Rows — unchanged, same columns, same field mapping
  const rows = list
    .map(
      (item, index) => `
      <tr>
        <td class="col-sno">${index + 1}</td>
        <td class="col-branch">${item.branch || formData?.branch || "-"}</td>
        <td class="col-name">${item.sub_name || item.full_name || "-"}</td>
        <td class="col-chitid">${item.chit_id || item.chitId || "-"}</td>
        <td class="col-chitno">${item.chit_no || item.chitNo || item.lot_no || "-"}</td>
        <td class="col-prize">${formatAmount(item.prize_amount)}</td>
        <td class="col-ano">${item.auction_no}</td>
        <td class="col-date">${formatDate(item.auction_date)}</td>
        <td class="col-remarks">${item.remarks || "-"}</td>
      </tr>
    `,
    )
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
        padding: 5px 6px;
        vertical-align: middle;
        text-align: center;
        word-wrap: break-word;
        border: 1px solid #b9c0cc;
      }

      tr {
        page-break-inside: avoid;
        break-inside: avoid;
      }

      /* Column widths — unchanged */
      .col-sno     { width: 4%; }
      .col-branch  { width: 12%; }
      .col-name    { width: 18%; }
      .col-chitid  { width: 16%; }
      .col-chitno  { width: 8%; }
      .col-prize   { width: 12%; }
      .col-ano     { width: 10%; }
      .col-date    { width: 10%; }
      .col-remarks { width: 20%; }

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
      <span class="val">${formData?.branch || "-"}</span>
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
        <col class="col-remarks" />
      </colgroup>
      <thead>
        <tr>
          <th class="col-sno">S.no</th>
          <th class="col-branch">Branch</th>
          <th class="col-name">Sub.Name</th>
          <th class="col-chitid">ChitId</th>
          <th class="col-chitno">ChitNo</th>
          <th class="col-prize">Prize Amount</th>
          <th class="col-ano">Auction No</th>
          <th class="col-date">Auction Date</th>
          <th class="col-remarks">Remarks</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
        <tr class="total-row">
          <td colspan="5" class="total-label">Prize Amt Total</td>
          <td class="total-val">${formatAmount(totalPrizeAmount)}</td>
          <td></td>
          <td></td>
        </tr>
      </tbody>
    </table>
    </body>
  </html>
  `;
}

export default generatePendingPrizedDetailsTemplate;