// generatePendingPrizedDetailsExcel.js
import ExcelJS from "exceljs";

// Reasons chosen by the payment team. Every other reason is a branch reason.
// Keep this list the same as in generatePendingPrizedDetailsTemplate.js
const PAYMENT_TEAM_REASONS = [
  "Cheque not approved",
  "Cheque dispatched",
  "Cheque not prepared",
  "Pre-Approval pending with MD",
  "Pending with Branch",
];

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  if (isNaN(date)) return dateStr;
  return `${String(date.getDate()).padStart(2, "0")}.${String(
    date.getMonth() + 1,
  ).padStart(2, "0")}.${date.getFullYear()}`;
};

const formatText = (value) =>
  value === null || value === undefined || value === "" ? "-" : value;

// Keeps amounts as real numbers so Excel can total and sort them
const toAmount = (value) => {
  if (value === null || value === undefined || value === "") return "-";
  const num = Number(value);
  return isNaN(num) ? String(value) : num;
};

const isPaymentIssue = (item) => PAYMENT_TEAM_REASONS.includes(item.issue_type);

// ── Columns: header, width and value together, so they always line up ──────
const COLUMNS = [
  { header: "S.no", width: 6, value: (item, index) => index + 1 },
  {
    header: "Branch",
    width: 16,
    value: (item, index, formData) =>
      formatText(item.branch || formData?.branch),
  },
  {
    header: "Sub.Name",
    width: 24,
    value: (item) => formatText(item.full_name),
  },
  { header: "ChitId", width: 18, value: (item) => formatText(item.chit_id) },
  { header: "ChitNo", width: 10, value: (item) => formatText(item.lot_no) },
  {
    header: "Prize Amount",
    width: 15,
    money: true,
    value: (item) => toAmount(item.prize_amount),
  },
  {
    header: "Auction No",
    width: 10,
    value: (item) => formatText(item.auction_no),
  },
  {
    header: "Auction Date",
    width: 13,
    value: (item) => formatDate(item.auction_date),
  },
  {
    header: "Total Auctions",
    width: 10,
    value: (item) => formatText(item.total_auction_no),
  },
  {
    header: "Sub. Account (cr)",
    width: 15,
    money: true,
    value: (item) => toAmount(item.sub_paid_bw),
  },
  {
    header: "Amount to be recovered till closure of group/last auction",
    width: 22,
    money: true,
    value: (item) => toAmount(item.future_due),
  },
  { header: "Issue", width: 24, value: (item) => formatText(item.issue_type) },
  {
    header: "Branch Remarks",
    width: 26,
    value: (item) =>
      isPaymentIssue(item) ? "-" : formatText(item.issue_description),
  },
  {
    header: "Payment Ops. Remarks",
    width: 26,
    value: (item) =>
      isPaymentIssue(item) ? formatText(item.issue_description) : "-",
  },
];
const COL_COUNT = COLUMNS.length;
const PRIZE_COL = COLUMNS.findIndex((c) => c.header === "Prize Amount") + 1;

// Indian comma style: 6,83,72,119
const INR_FORMAT =
  "[>=10000000]##\\,##\\,##\\,##0;[>=100000]##\\,##\\,##0;##,##0";

// Negative amounts need their own format, otherwise the minus sign can be lost
const getAmountFormat = (value) => {
  if (!(value < 0)) return INR_FORMAT;
  if (value <= -10000000) return "0;-##\\,##\\,##\\,##0";
  if (value <= -100000) return "0;-##\\,##\\,##0";
  return "#,##0;-#,##0";
};

const solidFill = (argb) => ({
  type: "pattern",
  pattern: "solid",
  fgColor: { argb },
});
const HEADER_FILL = solidFill("FFEEF1F9");
const TOTAL_FILL = solidFill("FFF7F8FB");

const thinBorder = { style: "thin", color: { argb: "FFB9C0CC" } };
const allBorders = {
  top: thinBorder,
  bottom: thinBorder,
  left: thinBorder,
  right: thinBorder,
};
const CENTER = { horizontal: "center", vertical: "middle", wrapText: true };

export const generatePendingPrizedDetailsExcel = async (
  data,
  formData = {},
) => {
  const list = Array.isArray(data) ? data : data?.data || [];

  if (list.length === 0) {
    return { success: false, error: "No data returned to export" };
  }

  try {
    const totalPrizeAmount = list.reduce(
      (sum, item) => sum + (Number(item.prize_amount) || 0),
      0,
    );

    const HEADER_ROW = 7;
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Pending Prized Details", {
      views: [{ state: "frozen", ySplit: HEADER_ROW }],
      pageSetup: {
        paperSize: 9, // A4
        orientation: "landscape",
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0, // as many pages as needed
        printTitlesRow: `${HEADER_ROW}:${HEADER_ROW}`,
      },
    });
    sheet.columns = COLUMNS.map(({ width }) => ({ width }));

    // ── Company name, address, title and filters ───────────────────────────
    const banner = (rowNo, value, font, height, fill) => {
      sheet.mergeCells(rowNo, 1, rowNo, COL_COUNT);
      const cell = sheet.getCell(rowNo, 1);
      cell.value = value;
      cell.font = font;
      cell.alignment = { horizontal: "center", vertical: "middle" };
      if (fill) cell.fill = fill;
      sheet.getRow(rowNo).height = height;
    };

    banner(
      1,
      "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED",
      { bold: true, size: 13 },
      20,
    );
    banner(
      2,
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360",
      { size: 10 },
      16,
    );
    banner(
      4,
      "Pending Prize Amount Details",
      { bold: true, size: 14 },
      22,
      HEADER_FILL,
    );
    banner(
      5,
      `Branch : ${formData?.branch || "-"}     FROM DATE : ${formatDate(
        formData?.from_date,
      )}     To DATE : ${formatDate(formData?.to_date)}`,
      { bold: true, size: 10 },
      18,
    );

    // ── Table header ───────────────────────────────────────────────────────
    const headerRow = sheet.getRow(HEADER_ROW);
    headerRow.height = 45;
    COLUMNS.forEach((col, i) => {
      const cell = headerRow.getCell(i + 1);
      cell.value = col.header;
      cell.font = { bold: true, size: 10.5 };
      cell.alignment = CENTER;
      cell.fill = HEADER_FILL;
      cell.border = allBorders;
    });

    // ── Table rows ─────────────────────────────────────────────────────────
    const firstDataRow = HEADER_ROW + 1;
    list.forEach((item, index) => {
      const row = sheet.getRow(firstDataRow + index);
      COLUMNS.forEach((col, i) => {
        const cell = row.getCell(i + 1);
        cell.value = col.value(item, index, formData);
        cell.font = { size: 10 };
        cell.alignment = CENTER;
        cell.border = allBorders;
        if (col.money) cell.numFmt = getAmountFormat(cell.value);
      });
    });

    // ── Total row ──────────────────────────────────────────────────────────
    const totalRowNo = firstDataRow + list.length;
    const totalRow = sheet.getRow(totalRowNo);
    totalRow.height = 20;
    COLUMNS.forEach((_, i) => {
      const cell = totalRow.getCell(i + 1);
      cell.font = { bold: true, size: 10.5 };
      cell.fill = TOTAL_FILL;
      cell.border = allBorders;
    });

    sheet.mergeCells(totalRowNo, 1, totalRowNo, PRIZE_COL - 1);
    const labelCell = totalRow.getCell(1);
    labelCell.value = "Prize Amt Total";
    labelCell.alignment = { horizontal: "right", vertical: "middle" };

    const prizeLetter = sheet.getColumn(PRIZE_COL).letter;
    const totalCell = totalRow.getCell(PRIZE_COL);
    totalCell.value = {
      formula: `SUM(${prizeLetter}${firstDataRow}:${prizeLetter}${totalRowNo - 1})`,
      result: totalPrizeAmount,
    };
    totalCell.numFmt = INR_FORMAT;
    totalCell.alignment = CENTER;

    // ── Output ─────────────────────────────────────────────────────────────
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = `Pending_Prized_Details_${new Date()
      .toLocaleDateString("en-IN")
      .replace(/\//g, "-")}.xlsx`;

    return {
      success: true,
      type: "file",
      data: { blob, filename, type: "xlsx" },
    };
  } catch (error) {
    console.error("[generatePendingPrizedDetailsExcel] failed:", error);
    return {
      success: false,
      error: error.message || "Failed to generate Excel file",
    };
  }
};

export default generatePendingPrizedDetailsExcel;
