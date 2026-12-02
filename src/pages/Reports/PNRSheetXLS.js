import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";
import { normalizePNRData } from "../Reports/PNRSheetPDF";

async function getLogoBase64(src) {
  try {
    const response = await fetch(src);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result.split(",")[1];
        resolve({ base64, ext: blob.type.includes("png") ? "png" : "jpeg" });
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (e) {
    console.warn("Logo load failed:", e);
    return null;
  }
}

export async function generatePNRExcel(data, formData, returnBlob = false) {
  try {
    const { months, rows } = normalizePNRData(data, formData?.from_date);

    if (!rows.length) {
      alert("No data to export");
      return { success: false };
    }

    const totalCols = months.length + 2;

    // ── Load logo ─────────────────────────────────────────────────
    const logoData = await getLogoBase64(logoImage);

    // ── Workbook ──────────────────────────────────────────────────
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("PNL Sheet Report", {
      pageSetup: {
        orientation: "landscape",
        paperSize: 9,
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
      },
    });

    // ── Column widths ─────────────────────────────────────────────
    ws.getColumn(1).width = 24; // A  Branch
    for (let c = 2; c <= totalCols; c++) ws.getColumn(c).width = 14;

    // ── Style helpers ─────────────────────────────────────────────
    const thinBorder = {
      top: { style: "thin" },
      bottom: { style: "thin" },
      left: { style: "thin" },
      right: { style: "thin" },
    };

    const solidFill = (argb) => ({
      type: "pattern",
      pattern: "solid",
      fgColor: { argb },
    });

    const AMOUNT_FORMAT = "0";

    const applyStyle = (
      cell,
      {
        bold = false,
        sz = 10,
        halign = "center",
        valign = "middle",
        wrap = false,
        border = false,
        fill = null,
        numFmt = null,
        value = null,
      } = {},
    ) => {
      if (value !== null) cell.value = value;
      cell.font = { name: "Arial", size: sz, bold };
      cell.alignment = { horizontal: halign, vertical: valign, wrapText: wrap };
      if (border) cell.border = thinBorder;
      if (fill) cell.fill = solidFill(fill);
      if (numFmt) cell.numFmt = numFmt;
    };

    const ms = (r1, c1, r2, c2) => ws.mergeCells(r1, c1, r2, c2);

    // ── ROW 1 — Logo (left) + Company name ────────────────────────
    ws.getRow(1).height = 55;

    if (logoData) {
      const logoId = wb.addImage({
        base64: logoData.base64,
        extension: logoData.ext,
      });
      ws.addImage(logoId, {
        tl: { col: 0, row: 0 },
        ext: { width: 80, height: 65 },
        editAs: "oneCell",
      });
    }

    if (totalCols > 1) ms(1, 2, 1, totalCols);
    applyStyle(ws.getCell(1, 2), {
      value: "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED",
      bold: true,
      sz: 14,
      halign: "center",
      valign: "middle",
      wrap: true,
    });
    applyStyle(ws.getCell(1, 1), { halign: "center", valign: "middle" });

    // ── ROW 2 — Address ───────────────────────────────────────────
    ws.getRow(2).height = 20;
    ms(2, 1, 2, totalCols);
    applyStyle(ws.getCell(2, 1), {
      value: "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu",
      sz: 10,
    });

    // ── ROW 3 — Act line ──────────────────────────────────────────
    ws.getRow(3).height = 35;
    ms(3, 1, 3, totalCols);
    applyStyle(ws.getCell(3, 1), {
      value:
        "LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82) AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES 1984 / PUDUCHERRY CHIT FUNDS RULES",
      bold: true,
      sz: 9,
      wrap: true,
    });

    // ── ROW 4 — Title band ────────────────────────────────────────
    ws.getRow(4).height = 28;
    ms(4, 1, 4, totalCols);
    applyStyle(ws.getCell(4, 1), {
      value: "P & L Sheet Report",
      bold: true,
      sz: 16,
      fill: "FFECEFF1",
    });

    // ── ROW 5 — Chit ID ───────────────────────────────────────────
    ws.getRow(5).height = 22;
    ms(5, 1, 5, totalCols);
    applyStyle(ws.getCell(5, 1), {
      value: "Chit ID: " + (formData?.chit_id || "-"),
      bold: true,
      sz: 11,
      halign: "left",
    });

    // ── ROW 6 — Table header ──────────────────────────────────────
    const HEADER_ROW = 6;
    ws.getRow(HEADER_ROW).height = 24;
    ["Branch", ...months, "Total"].forEach((h, i) => {
      applyStyle(ws.getCell(HEADER_ROW, i + 1), {
        value: h,
        bold: true,
        sz: 10,
        border: true,
        fill: "FFD0D7DB",
      });
    });

    const firstMonthLetter = ws.getColumn(2).letter;
    const lastMonthLetter = ws.getColumn(months.length + 1).letter;
    const TOTAL_COL = months.length + 2;
    const totalColLetter = ws.getColumn(TOTAL_COL).letter;
    const rowSum = (row) =>
      row.values.reduce((sum, v) => sum + Number(v || 0), 0);

    // ── Data rows ─────────────────────────────────────────────────
    rows.forEach((row, index) => {
      const rowNum = HEADER_ROW + 1 + index;
      ws.getRow(rowNum).height = 20;

      applyStyle(ws.getCell(rowNum, 1), {
        value: row.branch || "-",
        sz: 10,
        border: true,
      });

      row.values.forEach((v, i) => {
        const isEmpty = v === null || v === undefined || v === "";
        applyStyle(ws.getCell(rowNum, i + 2), {
          value: isEmpty ? "-" : Number(v),
          sz: 10,
          border: true,
          numFmt: isEmpty ? null : AMOUNT_FORMAT,
        });
      });

      // Last column: cumulative total of this branch
      applyStyle(ws.getCell(rowNum, TOTAL_COL), {
        value: {
          formula: `SUM(${firstMonthLetter}${rowNum}:${lastMonthLetter}${rowNum})`,
          result: rowSum(row),
        },
        bold: true,
        sz: 10,
        border: true,
        numFmt: AMOUNT_FORMAT,
      });
    });

    const firstDataRow = HEADER_ROW + 1;
    const lastDataRow = HEADER_ROW + rows.length;
    const totalRow = lastDataRow + 1;
    ws.getRow(totalRow).height = 22;

    applyStyle(ws.getCell(totalRow, 1), {
      value: "Total",
      bold: true,
      sz: 10,
      border: true,
      fill: "FFECEFF1",
    });

    months.forEach((_, i) => {
      const colNo = i + 2;
      const letter = ws.getColumn(colNo).letter;
      const monthTotal = rows.reduce(
        (sum, row) => sum + Number(row.values[i] || 0),
        0,
      );
      applyStyle(ws.getCell(totalRow, colNo), {
        value: {
          formula: `SUM(${letter}${firstDataRow}:${letter}${lastDataRow})`,
          result: monthTotal,
        },
        bold: true,
        sz: 10,
        border: true,
        fill: "FFECEFF1",
        numFmt: AMOUNT_FORMAT,
      });
    });

    applyStyle(ws.getCell(totalRow, TOTAL_COL), {
      value: {
        formula: `SUM(${totalColLetter}${firstDataRow}:${totalColLetter}${lastDataRow})`,
        result: rows.reduce((sum, row) => sum + rowSum(row), 0),
      },
      bold: true,
      sz: 10,
      border: true,
      fill: "FFECEFF1",
      numFmt: AMOUNT_FORMAT,
    });

    // ── Output ────────────────────────────────────────────────────
    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const safeChit = String(formData?.chit_id || "").replace(
      /[\\/:*?"<>|]/g,
      "_",
    );
    const filename = `PNL_Sheet_Report_${safeChit}.xlsx`;

    if (returnBlob) {
      return {
        success: true,
        data: {
          blob,
          type: "xlsx",
          filename,
        },
      };
    }

    return {
      success: true,
      type: "file",
      data: {
        blob,
        filename,
      },
    };
  } catch (error) {
    console.error("PNL Sheet Excel error:", error);
    return { success: false, error: error.message };
  }
}

export default generatePNRExcel;
