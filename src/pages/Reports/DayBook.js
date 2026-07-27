import logoImage from "../../components/assets/Images/xlsLogo.png";

// ── Maps a raw record's amount_type to the day-book column it belongs in ───
// Each transaction record carries ONE generic "amount" field plus an
// "amount_type" that tells you which column that amount actually represents.
// Add more mappings here as new amount_type values show up in your data.
const AMOUNT_TYPE_COLUMN_MAP = {
  monthly_subscription: "subscription_amount",
  subscription: "subscription_amount",
  dividend: "dividend",
  charges: "charges",
  net_dividend: "net_dividend",
  prize_amount: "prize_amount",
  prize_amount: "prize_amount",
  company_commission: "company_commission",
  others_dividend_from_auction: "others_dividend_from_auction",
  cheque_bounce: "cheque_bounce",
  dividend_withheld: "dividend_withheld",
  others: "others",
};

export const generateDayBookTemplate = (data, formData = {}) => {
  // ─────────────────────────────────────────────────────────────────────────
  // STEP 1 — Resolve the raw rows.
  // `data` is a flat array of transaction records (as returned by the API),
  // possibly wrapped in { data: [...] } — NOT an object with a `.rows`
  // property like the old code assumed.
  // ─────────────────────────────────────────────────────────────────────────
  const rawRows = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
      ? data.data
      : Array.isArray(data?.rows)
        ? data.rows
        : [];

  const logoUrl = data?.logoUrl || logoImage;

  // Currency formatter for Indian numbering system (e.g., Rs. 1,99,996)
  const fmt = (n) => {
    if (n === null || n === undefined || n === "") return "0";
    const num = Number(n);
    if (isNaN(num) || num === 0) return "0";
    return "Rs. " + num.toLocaleString("en-IN", { minimumFractionDigits: 0 });
  };

  // ─────────────────────────────────────────────────────────────────────────
  // STEP 2 — Map each raw transaction record into the columnar shape the
  // table needs, routing the single "amount" field into the correct column
  // based on "amount_type".
  // ─────────────────────────────────────────────────────────────────────────
  const rows = rawRows.map((r) => {
    const columnKey = AMOUNT_TYPE_COLUMN_MAP[r.amount_type] || "others";
    const amountValue = Number(r.amount) || 0;

    const row = {
      transaction_date: r.transaction_date || "-",
      branch: r.branch || formData?.branch || "-",
      chit_id: r.chit_id || "-",
      tkt_no: r.lot_no || "-",
      member_name: r.full_name || "-",
      rec_jv_no: r.receipt_no || "-",
      account_type: r.account_type || "-",
      trans_type: r.transaction_type || "-",
      dividend: 0,
      subscription_amount: 0,
      charges: 0,
      net_dividend: r.net_dividend,
      prize_amount: r.prize_amount,
      company_commission: r.company_commission,
      others_dividend_from_auction: 0,
      cheque_bounce: 0,
      dividend_withheld: 0,
      others: 0,
      // "total" is a genuine real field on the raw record — use it
      // directly rather than re-deriving it.
      total: r.total ?? amountValue,
    };

    // Route the single "amount" into whichever column this record's
    // amount_type actually represents.
    row[columnKey] = amountValue;

    return row;
  });

  // ── Totals (Grand Total row) ────────────────────────────────────
  const totalDividend = rows.reduce((s, r) => s + Number(r.dividend || 0), 0);
  const totalSubscription = rows.reduce(
    (s, r) => s + Number(r.subscription_amount || 0),
    0,
  );
  const totalCharges = rows.reduce((s, r) => s + Number(r.charges || 0), 0);
  const totalAuctionDividend = rows.reduce(
    (s, r) => s + Number(r.net_dividend || 0),
    0,
  );
  const totalPrizeAmountPaid = rows.reduce(
    (s, r) => s + Number(r.prize_amount || 0),
    0,
  );
  const totalForemansCommission = rows.reduce(
    (s, r) => s + Number(r.company_commission || 0),
    0,
  );
  const totalOthersDividendFromAuction = rows.reduce(
    (s, r) => s + Number(r.others_dividend_from_auction || 0),
    0,
  );
  const totalChequeBounce = rows.reduce(
    (s, r) => s + Number(r.cheque_bounce || 0),
    0,
  );
  const totalDividendWithheld = rows.reduce(
    (s, r) => s + Number(r.dividend_withheld || 0),
    0,
  );
  // const totalOthers = rows.reduce((s, r) => s + Number(r.others || 0), 0);
  const grandTotal = rows.reduce((s, r) => s + Number(r.total || 0), 0);

  // ── Table rows ───────────────────────────────────────────────────
  const tableRows = rows
    .map((row, i) => {
      const isRealizedText =
        typeof row.others_dividend_from_auction === "string" &&
        row.others_dividend_from_auction.toLowerCase() === "realized";

      return `
      <tr>
        <td class="center">${i + 1}</td>
        <td class="center">${row.transaction_date || "-"}</td>
        <td class="center">${row.branch || "-"}</td>
        <td class="center">${row.chit_id || "-"}</td>
        <td class="center">${row.tkt_no || "-"}</td>
        <td class="center">${row.member_name || "-"}</td>
        <td class="center">${row.rec_jv_no || "-"}</td>
        <td class="center">${row.account_type || "-"}</td>
        <td class="center">${row.trans_type || "-"}</td>
        <td class="right">${fmt(row.dividend)}</td>
        <td class="right">${fmt(row.subscription_amount)}</td>
        <td class="right">${fmt(row.charges)}</td>
        <td class="right">${fmt(row.net_dividend)}</td>
        <td class="right">${fmt(row.prize_amount)}</td>
        <td class="right">${fmt(row.company_commission)}</td>
        <td class="center">
          ${
            isRealizedText
              ? `<span class="realized-text">Realized</span>`
              : fmt(row.others_dividend_from_auction)
          }
        </td>
        <td class="right">${fmt(row.cheque_bounce)}</td>
        <td class="right">${fmt(row.dividend_withheld)}</td>
        <td class="right">${fmt(row.others)}</td>
        <td class="right total-cell">${fmt(row.total)}</td>
      </tr>`;
    })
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
      background: #ffffff;
      color: #000000;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 11px;
      line-height: 1.4;
    }

    .page {
      width: 100%;
      min-height: 210mm;
      margin: 0 auto;
      background: #ffffff;
      padding: 10mm;
    }

    /* ── HEADER — centered logo + company block ── */
    .header {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 18px;
      padding-bottom: 14px;
    }

    .logo {
      width: 64px;
      height: 64px;
      border: 1px solid #c9c9c9;
      color: #000000;
      font-weight: 800;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .logo img {
      width: 100%;
      height: 100%;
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

    /* ── REPORT TITLE — grey band ── */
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

    /* ── TABLE — bordered cells + light grey header ── */
    table {
      width: 100%;
      table-layout: fixed;
      border-collapse: collapse;
      font-size: 7.3px;
    }

    th, td {
      border: 1px solid #b9c0cc;
      padding: 5px 3px;
      vertical-align: center;
      word-wrap: break-word;
    }

    thead th {
      background: #eef1f6;
      color: #000000;
      font-weight: 800;
      font-size: 10px;
      text-align: center;
      line-height: 1.2;
    }

    thead th.center { text-align: center; }
    thead th.right { text-align: center; }

    tbody td {
      color: #000000;
      line-height: 1.25;
      font-size: 12px;
    }

    tbody td.center { text-align: center; }
    tbody td.right { text-align: center; font-weight: 600; }

    tbody td.total-cell {
      font-weight: 800;
    }

    .realized-text {
      font-weight: 700;
      color: #000;
    }

    /* ── GRAND TOTAL ROW ── */
    tfoot td {
      background: #f7f8fb;
      color: #000000;
      font-weight: 800;
      font-size: 9.5px;
      padding: 8px 5px;
    }

    tfoot td.right { text-align: center; }
    tfoot td.center { text-align: center; }

    /* ── BASE PAGE FOOTER ── */
    .footer {
      margin-top: 12px;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #000000;
      border-top: 1px solid #b9c0cc;
      padding-top: 8px;
    }

    /* ── NATIVE PRINT CONFIGURATIONS ── */
    @page { size: A3 landscape; margin: 6mm; }
    @media print {
      body { background: #ffffff; }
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
          Ph. 04364 - 223132, 223360
        </div>
      </div>
    </div>

    <div class="report-title-row">
      <div class="report-title">DAY BOOK</div>
    </div>

    <!-- ✅ FIX: added id="collectionTable" — the report generator's
         iframeDoc.getElementById("collectionTable") was always failing
         since this table had no id at all. -->
    <table id="collectionTable">
      <thead>
        <tr>
          <th class="center" style="width:2.5%;">#</th>
          <th class="center" style="width:6%;">Transaction Date</th>
          <th style="width:7%;">Branch</th>
          <th style="width:8%;">Chit Id</th>
          <th class="center" style="width:3.5%;">Lot No</th>
          <th style="width:10%;">Member Name</th>
          <th class="center" style="width:6%;">Receipt No</th>
          <th style="width:6%;">Account Type</th>
          <th style="width:6%;">Trans Type</th>
          <th class="right" style="width:5%;">Dividend</th>
          <th class="right" style="width:8%;">Subscription Amount</th>
          <th class="right" style="width:5%;">Charges</th>
          <th class="right" style="width:6%;">Auction Dividend</th>
          <th class="right" style="width:9%;">Amount paid to Subscriber Prize Amount</th>
          <th class="right" style="width:7%;">Foreman's Commision</th>
          <th class="center" style="width:8%;">Others - Dividend from Auction</th>
          <th class="right" style="width:5%;">Cheque Bounce</th>
          <th class="right" style="width:6%;">Dividend Withheld</th>
          <th class="right" style="width:5%;">Others</th>
          <th class="right" style="width:6%;">Total</th>
        </tr>
      </thead>
      <tbody>
        ${tableRows}
      </tbody>
      <tfoot>
        <tr>
          <td colspan="8" class="center"></td>
          <td class="right">${fmt(totalDividend)}</td>
          <td class="right">${fmt(totalSubscription)}</td>
          <td class="right">${fmt(totalCharges)}</td>
          <td class="right">${fmt(totalAuctionDividend)}</td>
          <td class="right">${fmt(totalPrizeAmountPaid)}</td>
          <td class="right">${fmt(totalForemansCommission)}</td>
          <td class="center">${fmt(totalOthersDividendFromAuction)}</td>
          <td class="right">${fmt(totalChequeBounce)}</td>
          <td class="right">${fmt(totalDividendWithheld)}</td>
          <td class="right">${fmt(grandTotal)}</td>
        </tr>
      </tfoot>
    </table>
  </div>

</body>
</html>`;
};

export default generateDayBookTemplate;
