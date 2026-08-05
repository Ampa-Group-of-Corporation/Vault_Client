import ExcelJS from "exceljs";
import moment from "moment";

const COLUMNS = [
  { header: "Ticket No.", key: "lot_no", width: 12 },
  { header: "Branch", key: "branch", width: 16 },
  { header: "Chit ID", key: "chit_id", width: 18 },
  { header: "Member Name", key: "full_name", width: 20 },
  { header: "Auc.No", key: "auction_no", width: 10 },
  { header: "Chit Value", key: "chit_value", width: 14 },
  { header: "Amount Payable", key: "amount_payable", width: 16 },
  { header: "Closing Balance", key: "closing_balance", width: 16 },
  { header: "Total No of Ins.", key: "total_installments", width: 14 },
  { header: "Prized Amount", key: "prize_amount", width: 15 },
  { header: "Winner Status", key: "winner_status", width: 14 },
  { header: "MC Collection", key: "mc_collection", width: 14 },
  { header: "Future Due", key: "future_due", width: 13 },
];

const RIGHT_ALIGN_KEYS = [
  "chit_value",
  "amount_payable",
  "closing_balance",
  "prize_amount",
];
const CENTER_ALIGN_KEYS = [
  "lot_no",
  "auction_no",
  "total_installments",
  "winner_status",
  "mc_collection",
  "future_due",
];

const formatNumber = (num) => {
  if (num === null || num === undefined || num === "") return 0;
  const n = Number(num);
  return isNaN(n) ? 0 : n;
};

const formatDisplay = (num) => formatNumber(num).toLocaleString("en-IN");

function thinBorder() {
  return {
    top: { style: "thin", color: { argb: "FF888888" } },
    left: { style: "thin", color: { argb: "FF888888" } },
    bottom: { style: "thin", color: { argb: "FF888888" } },
    right: { style: "thin", color: { argb: "FF888888" } },
  };
}

/** Derives the three computed columns shared by both the workbook and the HTML preview. */
function deriveRow(item) {
  const winnerStatus =
    item.is_winner === true
      ? "Prized"
      : item.is_winner === false
        ? "Non Prized"
        : "-";
  const mcCollection =
    item.is_winner === false ? formatNumber(item.closing_balance) : "-";
  const futureDue =
    item.is_winner === true ? formatNumber(item.closing_balance) : "-";

  return {
    lot_no: item.lot_no ?? "-",
    branch: item.branch ?? "-",
    chit_id: item.chit_id ?? "-",
    full_name: item.full_name ?? "-",
    auction_no: item.auction_no ?? "-",
    chit_value: formatNumber(item.chit_value),
    amount_payable: formatNumber(item.amount_payable),
    closing_balance: formatNumber(item.closing_balance),
    total_installments: item.total_installments ?? item.total_no_of_ins ?? 0,
    prize_amount: formatNumber(item.prize_amount ?? item.prized_amount),
    winner_status: winnerStatus,
    mc_collection: mcCollection,
    future_due: futureDue,
  };
}

/**
 * Builds the ExcelJS workbook (styling, formulas, merges) — pure data-in, workbook-out.
 * Does NOT write a buffer or touch the DOM, so it's safe to call from Node or the browser.
 */
export function buildGroupwiseReceiptSummaryWorkbook(data, formData = {}) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "MFC Chit Corporation";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet("Groupwise Receipt Summary", {
    pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1 },
  });

  sheet.columns = COLUMNS;
  const numCols = COLUMNS.length;
  const lastColLetter = sheet.getColumn(numCols).letter;

  // ── Title rows ──
  sheet.mergeCells(`A1:${lastColLetter}1`);
  const companyRow = sheet.getCell("A1");
  companyRow.value = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
  companyRow.font = { name: "Arial", size: 14, bold: true };
  companyRow.alignment = { horizontal: "center", vertical: "middle" };
  sheet.getRow(1).height = 22;

  sheet.mergeCells(`A2:${lastColLetter}2`);
  const addressRow = sheet.getCell("A2");
  addressRow.value =
    "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360";
  addressRow.font = { name: "Arial", size: 10 };
  addressRow.alignment = { horizontal: "center", vertical: "middle" };

  sheet.addRow([]); // spacer (row 3)

  sheet.mergeCells(`A4:${lastColLetter}4`);
  const sectionTitle = sheet.getCell("A4");
  sectionTitle.value = "Groupwise Subcribers Receipt Summary";
  sectionTitle.font = { name: "Arial", size: 12, bold: true };
  sectionTitle.alignment = { horizontal: "center", vertical: "middle" };
  sectionTitle.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FFECEFF1" },
  };
  sheet.getRow(4).height = 20;

  sheet.mergeCells(`A5:${lastColLetter}5`);
  const branchTitle = sheet.getCell("A5");
  branchTitle.value = `Branch: ${formData.branch}`;
  branchTitle.font = { name: "Arial", size: 12, bold: true };
  branchTitle.alignment = { horizontal: "center", vertical: "middle" };
  sheet.getRow(5).height = 20;

   sheet.mergeCells(`A6:${lastColLetter}6`);
  const dateTitle = sheet.getCell("A6");
  dateTitle.value = `From Date: ${moment(formData.from_date).format("DD-MM-YYYY")} & To Date: ${moment(formData.to_date).format("DD-MM-YYYY")} `;
  dateTitle.font = { name: "Arial", size: 12, bold: true };
  dateTitle.alignment = { horizontal: "center", vertical: "middle" };
  sheet.getRow(6).height = 20;

  sheet.addRow([]); // spacer (row 5)

  // ── Header row ──
  const headerRow = sheet.addRow(COLUMNS.map((c) => c.header));
  headerRow.eachCell((cell) => {
    cell.font = { name: "Arial", size: 10, bold: true };
    cell.alignment = {
      horizontal: "center",
      vertical: "middle",
      wrapText: true,
    };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFD0D7DB" },
    };
    cell.border = thinBorder();
  });
  headerRow.height = 24;

  // ── Data rows ──
  const firstDataRowNum = headerRow.number + 1;

  const totals = {
    chit_value: 0,
    amount_payable: 0,
    closing_balance: 0,
    prize_amount: 0,
    mc_collection: 0,
    future_due: 0,
  };

  data.forEach((item, idx) => {
    const rowData = deriveRow(item);
    const row = sheet.addRow(rowData);

    totals.chit_value += rowData.chit_value;
    totals.amount_payable += rowData.amount_payable;
    totals.closing_balance += rowData.closing_balance;
    totals.prize_amount += rowData.prize_amount;
    // mc_collection / future_due are "-" for rows that don't apply, so
    // only add when they're actually numeric
    if (typeof rowData.mc_collection === "number") {
      totals.mc_collection += rowData.mc_collection;
    }
    if (typeof rowData.future_due === "number") {
      totals.future_due += rowData.future_due;
    }

    RIGHT_ALIGN_KEYS.forEach((key) => {
      const col = COLUMNS.findIndex((c) => c.key === key) + 1;
      row.getCell(col).numFmt = "#,##,##0";
    });

    row.eachCell((cell, colNumber) => {
      cell.font = { name: "Arial", size: 9 };
      cell.border = thinBorder();
      const colKey = COLUMNS[colNumber - 1].key;
      if (RIGHT_ALIGN_KEYS.includes(colKey)) {
        cell.alignment = { horizontal: "right", vertical: "middle" };
      } else if (CENTER_ALIGN_KEYS.includes(colKey)) {
        cell.alignment = { horizontal: "center", vertical: "middle" };
      } else {
        cell.alignment = { horizontal: "left", vertical: "middle" };
      }
    });

    if (idx % 2 === 1) {
      row.eachCell((cell) => {
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFF5F7FF" },
        };
      });
    }
  });

  const lastDataRowNum = firstDataRowNum + data.length - 1;

  // ── Column lookups ──
  const getColInfo = (key) => {
    const colNum = COLUMNS.findIndex((c) => c.key === key) + 1;
    if (colNum === 0) return null;
    return { colNum, colLetter: sheet.getColumn(colNum).letter };
  };

  const chitValueCol = getColInfo("chit_value");
  const totalPayableCol = getColInfo("amount_payable");
  const closingBalCol = getColInfo("closing_balance");
  const prizedMoneyCol = getColInfo("prize_amount");
  const mcCollectionCol = getColInfo("mc_collection");
  const futureDueCol = getColInfo("future_due");

  // ── Total row ──
  const totalRow = sheet.addRow([]);

  // Label merged across A:E
  sheet.mergeCells(`A${totalRow.number}:E${totalRow.number}`);
  const totalLabelCell = totalRow.getCell(1);
  totalLabelCell.value = "Total :";
  totalLabelCell.alignment = { horizontal: "right", vertical: "middle" };
  totalLabelCell.font = { name: "Arial", size: 9, bold: true };

  // Writes a SUM() formula into the given column of the total row, WITH
  // a cached `result` so the number is visible immediately in any
  // viewer, not just after Excel recalculates it.
  const writeTotalFormula = (colInfo, sumValue) => {
    if (!colInfo) return;
    const cell = totalRow.getCell(colInfo.colNum);
    cell.value = {
      formula: `SUM(${colInfo.colLetter}${firstDataRowNum}:${colInfo.colLetter}${lastDataRowNum})`,
      result: sumValue,
    };
    cell.numFmt = "#,##,##0";
    cell.alignment = { horizontal: "right", vertical: "middle" };
    cell.font = { name: "Arial", size: 9, bold: true };
  };

  writeTotalFormula(chitValueCol, totals.chit_value); // F — Chit Value
  writeTotalFormula(totalPayableCol, totals.amount_payable); // G — Amount Payable
  writeTotalFormula(closingBalCol, totals.closing_balance); // H — Closing Balance
  writeTotalFormula(prizedMoneyCol, totals.prize_amount); // J — Prized Amount
  writeTotalFormula(mcCollectionCol, totals.mc_collection); // L — MC Collection
  writeTotalFormula(futureDueCol, totals.future_due); // M — Future Due

  totalRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
    if (colNumber <= numCols) {
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFECEFF1" },
      };
      cell.border = thinBorder();
    }
  });

  sheet.views = [{ state: "frozen", ySplit: headerRow.number }];

  return workbook;
}

/**
 * Builds the workbook AND writes it to a real .xlsx Blob, ready for download.
 */
export async function generateGroupwiseReceiptSummaryExcel(
  data,
  formData = {},
) {
  const workbook = buildGroupwiseReceiptSummaryWorkbook(data, formData);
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
    data: { blob, filename, type: "xlsx" },
  };
}

/**
 * Downloads the .xlsx immediately (browser-only — uses document/URL).
 */
export async function downloadGroupwiseReceiptSummaryExcel(
  data,
  formData = {},
) {
  const { data: fileData } = await generateGroupwiseReceiptSummaryExcel(
    data,
    formData,
  );
  const url = URL.createObjectURL(fileData.blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileData.filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

/**
 * Returns an HTML string that visually previews the sheet in-app (e.g. inside a modal),
 * before the user commits to downloading the real .xlsx. Browsers can't render .xlsx
 * inline, so this renders the same rows/columns/formatting as HTML instead.
 */
export function previewGroupwiseReceiptSummaryHTML(data, formData = {}) {
  const grandTotal = data.reduce(
    (sum, item) => sum + formatNumber(item.closing_balance),
    0,
  );

  const headerCells = COLUMNS.map((c) => `<th>${c.header}</th>`).join("");

  const bodyRows = data
    .map((item, idx) => {
      const r = deriveRow(item);
      const zebra = idx % 2 === 1 ? ' style="background:#f5f7ff"' : "";
      const cell = (key, value) => {
        const align = RIGHT_ALIGN_KEYS.includes(key)
          ? "right"
          : CENTER_ALIGN_KEYS.includes(key)
            ? "center"
            : "left";
        const display = RIGHT_ALIGN_KEYS.includes(key)
          ? formatDisplay(value)
          : value;
        return `<td style="text-align:${align}">${display}</td>`;
      };

      return `<tr${zebra}>${COLUMNS.map((c) => cell(c.key, r[c.key])).join("")}</tr>`;
    })
    .join("");

  return `
<div style="font-family:Arial, sans-serif;">
<div style="text-align:center;font-weight:bold;font-size:16px;">
        THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED
</div>
<div style="text-align:center;font-size:12px;margin-bottom:8px;">
        13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360
</div>
<div style="text-align:center;font-weight:bold;background:#eceff1;padding:6px;margin-bottom:8px;">
        Groupwise Subcribers Receipt Summary
</div>
<table style="width:100%;border-collapse:collapse;font-size:12px;">
<thead>
<tr style="background:#d0d7db;">HEADER_CELLS_PLACEHOLDER</tr>
</thead>
<tbody>BODY_ROWS_PLACEHOLDER</tbody>
<tfoot>
<tr style="background:#eceff1;font-weight:bold;">
<td colspan="7" style="text-align:right;">Total :</td>
<td style="text-align:right;">GRAND_TOTAL_PLACEHOLDER</td>
<td colspan="4"></td>
</tr>
</tfoot>
</table>
</div>
  `
    .replace("HEADER_CELLS_PLACEHOLDER", headerCells)
    .replace("BODY_ROWS_PLACEHOLDER", bodyRows)
    .replace("GRAND_TOTAL_PLACEHOLDER", formatDisplay(grandTotal));
}
