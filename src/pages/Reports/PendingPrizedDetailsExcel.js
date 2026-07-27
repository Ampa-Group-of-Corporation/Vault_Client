// generatePendingPrizedDetailsExcel.js
import ExcelJS from "exceljs";

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  if (isNaN(date)) return dateStr;
  return `${String(date.getDate()).padStart(2, "0")}.${String(
    date.getMonth() + 1,
  ).padStart(2, "0")}.${date.getFullYear()}`;
};

const LIGHT_BLUE = "FFEEF1F9";
const BORDER_GRAY = "FFB9C0CC";
const TOTAL_BG = "FFF7F8FB";

const thinBorder = { style: "thin", color: { argb: BORDER_GRAY } };
const allBorders = {
  top: thinBorder,
  bottom: thinBorder,
  left: thinBorder,
  right: thinBorder,
};

export const generatePendingPrizedDetailsExcel = async (
  data,
  formData = {},
) => {
  const list = Array.isArray(data) ? data : data?.data || [];

  const totalPrizeAmount = list.reduce(
    (sum, item) => sum + (Number(item.prize_amount) || 0),
    0,
  );

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Pending Prized Details", {
    pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true },
  });

  // ── Column widths — matches col-* widths in the HTML template ──────────
  sheet.columns = [
    { width: 6 }, // S.no
    { width: 16 }, // Branch
    { width: 22 }, // Sub.Name
    { width: 20 }, // ChitId
    { width: 12 }, // ChitNo
    { width: 16 }, // Prize Amount
    { width: 12 }, // Auction No
    { width: 14 }, // Auction Date
    { width: 24 }, // Remarks
  ];

  const totalCols = 9;
  let r = 1;

  // ── HEADER — company name + address (merged, centered) ─────────────────
  sheet.mergeCells(`A${r}:I${r}`);
  sheet.getCell(`A${r}`).value =
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
  sheet.getCell(`A${r}`).font = { bold: true, size: 13 };
  sheet.getCell(`A${r}`).alignment = { horizontal: "center" };
  sheet.getRow(r).height = 20;
  r++;

  sheet.mergeCells(`A${r}:I${r}`);
  sheet.getCell(`A${r}`).value =
    "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360";
  sheet.getCell(`A${r}`).font = { size: 10 };
  sheet.getCell(`A${r}`).alignment = { horizontal: "center" };
  r += 2;

  // ── TITLE BAND — grey banner, bold, centered ────────────────────────────
  sheet.mergeCells(`A${r}:I${r}`);
  const titleCell = sheet.getCell(`A${r}`);
  titleCell.value = "Pending Prize Amount Details";
  titleCell.font = { bold: true, size: 14 };
  titleCell.alignment = { horizontal: "center", vertical: "middle" };
  for (let c = 1; c <= totalCols; c++) {
    sheet.getRow(r).getCell(c).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: LIGHT_BLUE },
    };
  }
  sheet.getRow(r).height = 22;
  r++;

  // ── FILTER ROW — Branch / From Date / To Date, centered bold line ──────
  sheet.mergeCells(`A${r}:I${r}`);
  sheet.getCell(`A${r}`).value = {
    richText: [
      { text: "Branch : ", font: { bold: true, size: 10 } },
      {
        text: `${formData?.branch || "-"}    `,
        font: { bold: true, size: 10 },
      },
      { text: "FROM DATE : ", font: { bold: true, size: 10 } },
      {
        text: `${formatDate(formData?.from_date)}    `,
        font: { bold: true, size: 10 },
      },
      { text: "To DATE : ", font: { bold: true, size: 10 } },
      {
        text: `${formatDate(formData?.to_date)}`,
        font: { bold: true, size: 10 },
      },
    ],
  };
  sheet.getCell(`A${r}`).alignment = { horizontal: "center" };
  r += 2;

  // ── TABLE HEADER ─────────────────────────────────────────────────────────
  const headers = [
    "S.no",
    "Branch",
    "Sub.Name",
    "ChitId",
    "ChitNo",
    "Prize Amount",
    "Auction No",
    "Auction Date",
    "Remarks",
  ];
  const headerRow = sheet.getRow(r);
  headers.forEach((h, i) => {
    const cell = headerRow.getCell(i + 1);
    cell.value = h;
    cell.font = { bold: true, size: 10.5 };
    cell.alignment = { horizontal: "center", vertical: "middle" };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: LIGHT_BLUE },
    };
    cell.border = allBorders;
  });
  headerRow.height = 20;
  r++;

  // ── TABLE ROWS ───────────────────────────────────────────────────────────
  list.forEach((item, index) => {
    const row = sheet.getRow(r);
    const values = [
      index + 1,
      item.branch || formData?.branch || "-",
      item.sub_name || item.full_name || "-",
      item.chit_id || item.chitId || "-",
      item.chit_no || item.chitNo || item.lot_no || "-",
      Number(item.prize_amount) || 0,
      item.auction_no ?? "-",
      formatDate(item.auction_date),
      item.remarks || "-",
    ];

    values.forEach((v, i) => {
      const cell = row.getCell(i + 1);
      cell.value = v;
      cell.font = { size: 10 };
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.border = allBorders;

      // Prize Amount column — number format with thousand separators
      if (i === 5) {
        cell.numFmt = "#,##0";
      }
    });
    r++;
  });

  // ── TOTAL ROW ────────────────────────────────────────────────────────────
  const totalRow = sheet.getRow(r);

  sheet.mergeCells(`A${r}:E${r}`);
  const totalLabelCell = totalRow.getCell(1);
  totalLabelCell.value = "Prize Amt Total";
  totalLabelCell.font = { bold: true, size: 10.5 };
  totalLabelCell.alignment = { horizontal: "right", vertical: "middle" };
  totalLabelCell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: TOTAL_BG },
  };
  totalLabelCell.border = allBorders;

  // apply fill+border to merged cells B..E too
  ["B", "C", "D", "E"].forEach((col) => {
    const c = sheet.getCell(`${col}${r}`);
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: TOTAL_BG } };
    c.border = allBorders;
  });

  const totalValCell = totalRow.getCell(6);
  totalValCell.value = totalPrizeAmount;
  totalValCell.numFmt = "#,##0";
  totalValCell.font = { bold: true, size: 10.5 };
  totalValCell.alignment = { horizontal: "center", vertical: "middle" };
  totalValCell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: TOTAL_BG },
  };
  totalValCell.border = allBorders;

  // remaining cells (Auction No, Auction Date, Remarks) blank but bordered
  [7, 8, 9].forEach((colIdx) => {
    const c = totalRow.getCell(colIdx);
    c.border = allBorders;
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: TOTAL_BG } };
  });

  // ── OUTPUT ───────────────────────────────────────────────────────────────
  const buffer = await workbook.xlsx.writeBuffer();

  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const filename = `Pending_Prized_Details${new Date()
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

export default generatePendingPrizedDetailsExcel;
