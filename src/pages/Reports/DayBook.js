import logoImage from "../../components/assets/Images/xlsLogo.png";

const AMOUNT_TYPE_COLUMN_MAP = {
  monthly_subscription: "subscription_amount",
  subscription: "subscription_amount",
  dividend: "dividend",
  charges: "charges",
  others_dividend_from_auction: "others_dividend_from_auction",
  cheque_bounce: "cheque_bounce",
  dividend_withheld: "dividend_withheld",
  others: "others",
};

export const generateDayBookTemplate = (data, formData = {}) => {
  console.log("data", data);
  const rawRows = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
      ? data.data
      : Array.isArray(data?.rows)
        ? data.rows
        : [];

  const logoUrl = data?.logoUrl || logoImage;

  const fmt = (n) => {
    if (n === null || n === undefined || n === "") return "0";
    const num = Number(n);
    if (isNaN(num) || num === 0) return "0";
    return "" + num.toLocaleString("en-IN", { minimumFractionDigits: 0 });
  };

  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "-";
    const ist = new Date(d.getTime() + IST_OFFSET_MS);
    const day = String(ist.getUTCDate()).padStart(2, "0");
    const month = String(ist.getUTCMonth() + 1).padStart(2, "0");
    const year = ist.getUTCFullYear();
    return `${day}-${month}-${year}`;
  };

  const getSortableTime = (v) => {
    const t = new Date(v).getTime();
    return isNaN(t) ? Number.MAX_SAFE_INTEGER : t;
  };

  const rows = rawRows.map((r, idx) => {
    const hasAmountType =
      r.amount_type !== null &&
      r.amount_type !== undefined &&
      r.amount_type !== "" &&
      r.amount_type !== "-";
    const columnKey = hasAmountType
      ? AMOUNT_TYPE_COLUMN_MAP[r.amount_type] || "others"
      : "charges";
    const amountValue = Number(r.amount) || 0;

    const row = {
      transaction_date: r.transaction_date || "-",
      branch: r.branch || "-",
      chit_id: r.chit_id || "-",
      tkt_no: r.lot_no || "-",
      member_name: r.full_name || "-",
      rec_jv_no: r.receipt_no || "-",
      account_type: r.account_type || "-",
      trans_type: r.transaction_type || "-",
      dividend: Number(r.ins_dividend) || 0,
      subscription_amount: Number(r.subscription_amount) || 0,
      charges: Number(r.charges) || 0,
      net_dividend: Number(r.net_dividend) || 0,
      prize_amount: Number(r.prize_amount) || 0,
      company_commission: Number(r.company_commission) || 0,
      others_dividend_from_auction: Number(r.others_dividend_from_auction) || 0,
      cheque_bounce: Number(r.cheque_bounce) || 0,
      dividend_withheld: Number(r.dividend_withheld) || 0,
      others: Number(r.others) || 0,
      total: r.total ?? amountValue,
    };

    if (r.amount !== undefined && r.amount !== null) {
      row[columnKey] = amountValue;
    }

    return row;
  });

  rows.sort(
    (a, b) =>
      getSortableTime(a.transaction_date) - getSortableTime(b.transaction_date),
  );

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

  const tableRows = rows
    .map((row, i) => {
      const isRealizedText =
        typeof row.others_dividend_from_auction === "string" &&
        row.others_dividend_from_auction.toLowerCase() === "realized";
      console.log(row, "isRealizedText");
      return `
      <tr>
        <td class="center">${i + 1}</td>
        <td class="center">${formatDate(row.transaction_date)}</td>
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
        <td class="right">-</td>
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

    tfoot td {
      background: #f7f8fb;
      color: #000000;
      font-weight: 800;
      font-size: 9.5px;
      padding: 8px 5px;
    }

    tfoot td.right { text-align: center; }
    tfoot td.center { text-align: center; }

    .footer {
      margin-top: 12px;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #000000;
      border-top: 1px solid #b9c0cc;
      padding-top: 8px;
    }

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

    <table id="collectionTable">
      <thead>
        <tr>
          <th class="center" style="width:2.5%;">S No</th>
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
          <td colspan="9" class="center"></td>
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
