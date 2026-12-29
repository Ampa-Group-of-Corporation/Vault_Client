import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";
import {
  COMPANY_ADDRESS,
  COMPANY_NAME,
  buildMonthlyCollection,
  fetchLogoDataUrl,
  getReportInfo,
} from "./monthlyCollectionHelpers";

const COLUMNS = [
  { header: "S.No", key: "sno", width: 7, align: "center" },
  { header: "Customer Name", key: "name", width: 34, align: "center" },
  { header: "Group No", key: "groupNo", width: 20, align: "center" },
  { header: "Lot No", key: "chitNo", width: 9, align: "center" },
  { header: "First Auction", key: "firstAuction", width: 15, align: "center" },
  { header: "Amount", key: "amount", width: 14, align: "center", money: true },
  {
    header: "Arrears",
    key: "arrears",
    width: 14,
    align: "center",
    money: true,
  },
  { header: "Due on", key: "dueOn", width: 13, align: "center" },
  { header: "Instalment No", key: "insNo", width: 15, align: "center" },
  { header: "Collected on/mode", key: "collected", width: 22, align: "center" },
  { header: "Receipt", key: "receipt", width: 22, align: "center" },
];
const COL_COUNT = COLUMNS.length;
const AMOUNT_COL = COLUMNS.findIndex((c) => c.key === "amount") + 1;
const ARREARS_COL = COLUMNS.findIndex((c) => c.key === "arrears") + 1;

// Indian comma style: 25,00,000
const INR_FORMAT =
  "[>=10000000]##\\,##\\,##\\,##0;[>=100000]##\\,##\\,##0;##,##0";
// The Indian format can lose the minus sign, so negatives use the plain one
const getAmountFormat = (value) => (value < 0 ? "#,##0" : INR_FORMAT);

const solid = (hex) => ({
  type: "pattern",
  pattern: "solid",
  fgColor: { argb: `FF${hex}` },
});
const HEADER_FILL = solid("EEF1F6");
const TITLE_FILL = solid("F0F2F5");
const YELLOW_FILL = solid("FFFF00");

// Canvasser / Branch / From / To line: labels in grey, values in bold black
const LABEL_FONT = { name: "Arial", size: 11, color: { argb: "FF646464" } };
const VALUE_FONT = {
  name: "Arial",
  size: 11,
  bold: true,
  color: { argb: "FF000000" },
};

const line = { style: "thin", color: { argb: "FF000000" } };
const BORDER = { top: line, left: line, bottom: line, right: line };

// The selected canvasser is employee 1 or employee 2 in every row.
// If no single name is common to all rows, the report covers many canvassers.
const getCanvasserName = (rows) => {
  const namesOf = (row) =>
    [row.employee_name_1, row.employee_name_2].filter(Boolean);
  const common = namesOf(rows[0]).find((name) =>
    rows.every((row) => namesOf(row).includes(name)),
  );
  if (common) return common;
  return rows.some((row) => namesOf(row).length > 0) ? "All" : "-";
};

export const generateMonthlyCollectionExcel = async (rows, formData) => {
  if (!Array.isArray(rows) || rows.length === 0) {
    return { success: false, error: "No data returned to export" };
  }

  try {
    const { groups, total, totalArrears } = buildMonthlyCollection(rows);
    const info = {
      ...getReportInfo(formData),
      canvasserName: getCanvasserName(rows),
    };

    const workbook = new ExcelJS.Workbook();
    workbook.creator = "MFC System";
    const ws = workbook.addWorksheet("Monthly Collection", {
      views: [{ state: "frozen", ySplit: 6 }],
      pageSetup: {
        paperSize: 9, // A4
        orientation: "landscape",
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
        printTitlesRow: "6:6",
        margins: {
          left: 0.25,
          right: 0.25,
          top: 0.5,
          bottom: 0.5,
          header: 0.3,
          footer: 0.3,
        },
      },
    });
    ws.columns = COLUMNS.map(({ key, width }) => ({ key, width }));

    // ── Rows 1-5: company name, address, title, canvasser, branch, dates ────────────
    const banner = (rowNo, value, height, font, fill) => {
      ws.mergeCells(rowNo, 1, rowNo, COL_COUNT);
      const cell = ws.getCell(rowNo, 1);
      cell.value = value;
      cell.font = { name: "Arial", ...font };
      cell.alignment = { horizontal: "center", vertical: "middle" };
      if (fill) cell.fill = fill;
      ws.getRow(rowNo).height = height;
    };
    banner(1, COMPANY_NAME, 32, { size: 16, bold: true });
    banner(2, COMPANY_ADDRESS, 18, { size: 10 });
    banner(3, "", 8, { size: 10 });
    banner(4, info.title, 26, { size: 14, bold: true }, TITLE_FILL);
    banner(
      5,
      {
        richText: [
          { text: "Canvasser Name: ", font: LABEL_FONT },
          { text: info.canvasserName, font: VALUE_FONT },
          { text: "     Branch: ", font: LABEL_FONT },
          { text: `${info.branch}`, font: VALUE_FONT },
          { text: "     From: ", font: LABEL_FONT },
          { text: info.from, font: VALUE_FONT },
          { text: "     To: ", font: LABEL_FONT },
          { text: info.to, font: VALUE_FONT },
        ],
      },
      22,
      { size: 11 },
    );

    const logo = await fetchLogoDataUrl(logoImage);
    if (logo) {
      const imageId = workbook.addImage({ base64: logo, extension: "png" });
      ws.addImage(imageId, {
        tl: { col: 0.3, row: 0.1 },
        ext: { width: 70, height: 70 },
        editAs: "oneCell",
      });
    }

    // ── Row 6: column headers ───────────────────────────────────────────────
    const headerRow = ws.getRow(6);
    headerRow.height = 24;
    COLUMNS.forEach((col, i) => {
      const cell = headerRow.getCell(i + 1);
      cell.value = col.header;
      cell.font = { name: "Arial", size: 10, bold: true };
      cell.fill = HEADER_FILL;
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.border = BORDER;
    });

    // ── Data rows, with one blank row between months ────────────────────────
    const firstDataRow = 7;
    let rowNo = firstDataRow;

    groups.forEach((group, groupIndex) => {
      if (groupIndex > 0) {
        const blank = ws.getRow(rowNo++);
        COLUMNS.forEach((_, i) => {
          blank.getCell(i + 1).border = BORDER;
        });
      }

      group.forEach((data) => {
        const row = ws.getRow(rowNo++);
        row.height = 18;
        COLUMNS.forEach((col, i) => {
          const cell = row.getCell(i + 1);
          cell.value = data[col.key];
          cell.font = { name: "Arial", size: 10 };
          cell.alignment = {
            horizontal: col.align,
            vertical: "middle",
            shrinkToFit: col.key === "name", // long names stay on one line
            indent: col.align === "center" || col.key === "name" ? 0 : 1,
          };
          cell.border = BORDER;
          if (col.money) cell.numFmt = getAmountFormat(data[col.key]);
          if (col.key === "amount" && data.isCollected) cell.fill = YELLOW_FILL;
        });
      });
    });

    // ── Total row ───────────────────────────────────────────────────────────
    const totalRow = ws.getRow(rowNo);
    totalRow.height = 22;
    COLUMNS.forEach((_, i) => {
      const cell = totalRow.getCell(i + 1);
      cell.font = { name: "Arial", size: 11, bold: true };
      cell.fill = HEADER_FILL;
      cell.border = BORDER;
      cell.alignment = { horizontal: "center", vertical: "middle" };
    });
    totalRow.getCell(AMOUNT_COL - 1).value = "Total";
    const setTotal = (colNo, result) => {
      const letter = ws.getColumn(colNo).letter;
      const cell = totalRow.getCell(colNo);
      cell.value = {
        formula: `SUM(${letter}${firstDataRow}:${letter}${rowNo - 1})`,
        result,
      };
      cell.numFmt = getAmountFormat(result);
    };
    setTotal(AMOUNT_COL, total);
    setTotal(ARREARS_COL, totalArrears);

    // ── Output ──────────────────────────────────────────────────────────────
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    return {
      success: true,
      type: "file",
      data: { blob, filename: `${info.fileName}.xlsx`, type: "xlsx" },
    };
  } catch (error) {
    console.error("[generateMonthlyCollectionExcel] failed:", error);
    return {
      success: false,
      error: error.message || "Failed to generate Excel file",
    };
  }
};

export default generateMonthlyCollectionExcel;
