// DayBookExcel.js
import ExcelJS from "exceljs";

// ── Maps a raw record's amount_type to the day-book column it belongs in ───
// Same routing logic as the PDF template — keep these in sync.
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

const LIGHT_GREY = "FFEEF1F6";
const TOTAL_BG = "FFF7F8FB";
const BORDER_GREY = "FFB9C0CC";

const thinBorder = { style: "thin", color: { argb: BORDER_GREY } };
const allBorders = {
  top: thinBorder,
  bottom: thinBorder,
  left: thinBorder,
  right: thinBorder,
};

export const generateDayBookExcel = async (data, formData = {}) => {
  const rawRows = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
      ? data.data
      : Array.isArray(data?.rows)
        ? data.rows
        : [];

  // ── IST date formatting — same fix as the PDF template ───────────────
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

  // ── Row mapping — identical logic to the PDF template ─────────────────
  const rows = rawRows.map((r) => {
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
      dividend: r.ins_dividend,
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

  // ── Totals ─────────────────────────────────────────────────────────────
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
    (s, r) =>
      s +
      (typeof r.others_dividend_from_auction === "number"
        ? r.others_dividend_from_auction
        : 0),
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
  const totalOthers = rows.reduce((s, r) => s + Number(r.others || 0), 0);
  const grandTotal = rows.reduce((s, r) => s + Number(r.total || 0), 0);

  // ── Build workbook ─────────────────────────────────────────────────────
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Day Book", {
    pageSetup: {
      paperSize: 8, // A3
      orientation: "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
    },
  });

  const headers = [
    "S No",
    "Transaction Date",
    "Branch",
    "Chit Id",
    "Lot No",
    "Member Name",
    "Receipt No",
    "Account Type",
    "Trans Type",
    "Dividend",
    "Subscription Amount",
    "Charges",
    "Auction Dividend",
    "Amount paid to Subscriber Prize Amount",
    "Foreman's Commision",
    "Others - Dividend from Auction",
    "Cheque Bounce",
    "Dividend Withheld",
    "Others",
    "Total",
  ];

  const colWidths = [
    6, 14, 14, 16, 8, 22, 16, 12, 14, 12, 16, 12, 14, 22, 16, 20, 12, 14, 10,
    14,
  ];

  sheet.columns = colWidths.map((w) => ({ width: w }));

  const totalCols = headers.length;
  let r = 1;

  // ── HEADER — company name + address, centered ───────────────────────
  sheet.mergeCells(`A${r}:${sheet.getColumn(totalCols).letter}${r}`);
  sheet.getCell(`A${r}`).value =
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
  sheet.getCell(`A${r}`).font = { bold: true, size: 15 };
  sheet.getCell(`A${r}`).alignment = { horizontal: "center" };
  sheet.getRow(r).height = 22;
  r++;

  sheet.mergeCells(`A${r}:${sheet.getColumn(totalCols).letter}${r}`);
  sheet.getCell(`A${r}`).value =
    "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu";
  sheet.getCell(`A${r}`).font = { size: 10 };
  sheet.getCell(`A${r}`).alignment = { horizontal: "center" };
  r++;

  sheet.mergeCells(`A${r}:${sheet.getColumn(totalCols).letter}${r}`);
  sheet.getCell(`A${r}`).value = "Ph. 04364 - 223132, 223360";
  sheet.getCell(`A${r}`).font = { size: 10 };
  sheet.getCell(`A${r}`).alignment = { horizontal: "center" };
  r += 2;

  // ── REPORT TITLE — grey band ─────────────────────────────────────────
  sheet.mergeCells(`A${r}:${sheet.getColumn(totalCols).letter}${r}`);
  const titleCell = sheet.getCell(`A${r}`);
  titleCell.value = "DAY BOOK";
  titleCell.font = { bold: true, size: 14 };
  titleCell.alignment = { horizontal: "center", vertical: "middle" };
  for (let c = 1; c <= totalCols; c++) {
    sheet.getRow(r).getCell(c).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: LIGHT_GREY },
    };
  }
  sheet.getRow(r).height = 22;
  r += 2;

  // ── TABLE HEADER ─────────────────────────────────────────────────────
  const headerRow = sheet.getRow(r);
  headers.forEach((h, i) => {
    const cell = headerRow.getCell(i + 1);
    cell.value = h;
    cell.font = { bold: true, size: 9.5 };
    cell.alignment = {
      horizontal: "center",
      vertical: "middle",
      wrapText: true,
    };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: LIGHT_GREY },
    };
    cell.border = allBorders;
  });
  headerRow.height = 30;
  r++;

  // ── TABLE ROWS ───────────────────────────────────────────────────────
  rows.forEach((row, i) => {
    const isRealizedText =
      typeof row.others_dividend_from_auction === "string" &&
      row.others_dividend_from_auction.toLowerCase() === "realized";

    const dataRow = sheet.getRow(r);
    const values = [
      i + 1,
      formatDate(row.transaction_date),
      row.branch || "-",
      row.chit_id || "-",
      row.tkt_no || "-",
      row.member_name || "-",
      row.rec_jv_no || "-",
      row.account_type || "-",
      row.trans_type || "-",
      row.dividend || 0,
      row.subscription_amount || 0,
      row.charges || 0,
      row.net_dividend || 0,
      row.prize_amount || 0,
      row.company_commission || 0,
      isRealizedText ? "Realized" : row.others_dividend_from_auction || 0,
      row.cheque_bounce || 0,
      row.dividend_withheld || 0,
      row.others || 0,
      row.total || 0,
    ];

    // numeric columns (0-indexed within `values`): 9,10,11,12,13,14,16,17,18,19
    const numericCols = [9, 10, 11, 12, 13, 14, 16, 17, 18, 19];

    values.forEach((v, idx) => {
      const cell = dataRow.getCell(idx + 1);
      cell.value = v;
      cell.font = { size: 9.5 };
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.border = allBorders;

      if (numericCols.includes(idx) && typeof v === "number") {
        cell.numFmt = "#,##0";
      }
      if (idx === 19) {
        cell.font = { size: 9.5, bold: true };
      }
    });
    r++;
  });

  // ── GRAND TOTAL ROW ──────────────────────────────────────────────────
  const totalRow = sheet.getRow(r);

  sheet.mergeCells(`A${r}:I${r}`);
  sheet.getCell(`A${r}`).value = "";
  ["A", "B", "C", "D", "E", "F", "G", "H", "I"].forEach((col) => {
    const c = sheet.getCell(`${col}${r}`);
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: TOTAL_BG } };
    c.border = allBorders;
  });

  const totalValues = [
    totalDividend,
    totalSubscription,
    totalCharges,
    totalAuctionDividend,
    totalPrizeAmountPaid,
    totalForemansCommission,
    totalOthersDividendFromAuction,
    totalChequeBounce,
    totalDividendWithheld,
    totalOthers,
    grandTotal,
  ];

  // columns J..T map to indices 10..20 (1-based) → J=10 (dividend) ... T=20 (total)
  totalValues.forEach((v, idx) => {
    const colIdx = 10 + idx; // J=10
    const cell = totalRow.getCell(colIdx);
    cell.value = v;
    cell.numFmt = "#,##0";
    cell.font = { bold: true, size: 9.5 };
    cell.alignment = { horizontal: "center", vertical: "middle" };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: TOTAL_BG },
    };
    cell.border = allBorders;
  });

  totalRow.height = 20;

  // ── FREEZE HEADER ROW FOR EASIER SCROLLING ──────────────────────────
  sheet.views = [{ state: "frozen", ySplit: r - rows.length - 1 }];

  // ── OUTPUT ───────────────────────────────────────────────────────────
  const buffer = await workbook.xlsx.writeBuffer();

  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const filename = `DayBook_${new Date()
    .toLocaleDateString("en-IN")
    .replace(/\//g, "-")}.xlsx`;

  return {
    success: true,
    type: "file",
    data: {
      blob,
      filename,
      type: "xlsx",
    },
  };
};

export default generateDayBookExcel;
