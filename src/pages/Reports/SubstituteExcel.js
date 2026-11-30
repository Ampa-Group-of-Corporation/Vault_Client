import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";

// ── helpers (mirrors PDF template) ─────────────────────────────────────────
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

const getSortableTime = (v) => {
  const t = new Date(v).getTime();
  return isNaN(t) ? Number.MAX_SAFE_INTEGER : t;
};

// ── column definitions (9 — exact match to PDF) ─────────────────────────────
const COLUMNS = [
  { header: "Chit ID", key: "chit_id", width: 30 },
  { header: "Lot No", key: "lot_no", width: 10 },
  { header: "Removed Member", key: "old_member", width: 22 },
  { header: "Branch", key: "old_branch", width: 16 },
  { header: "Introducer Name(Old 1)", key: "old_canvasser_1", width: 22 },
  { header: "Introducer Name(Old 2)", key: "old_canvasser_2", width: 22 },
  { header: "Substituted Member", key: "full_name", width: 22 },
  { header: "Branch", key: "branch", width: 16 },
  { header: "Introducer Name(New 1)", key: "new_canvasser_1", width: 22 },
  { header: "Introducer Name(New 2)", key: "new_canvasser_2", width: 22 },
  { header: "Substituted On", key: "removal_date", width: 14 },
];
const COL_COUNT = COLUMNS.length;

const COMPANY_NAME = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
const COMPANY_ADDR =
  "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360";
const REPORT_TITLE = "Substitute Report";

// ── style constants (ExcelJS style objects — assigned directly to cells) ───
const THIN = {
  top: { style: "thin", color: { argb: "FFB9C0CC" } },
  bottom: { style: "thin", color: { argb: "FFB9C0CC" } },
  left: { style: "thin", color: { argb: "FFB9C0CC" } },
  right: { style: "thin", color: { argb: "FFB9C0CC" } },
};

const FILL_LIGHT = {
  type: "pattern",
  pattern: "solid",
  fgColor: { argb: "FFEEF1F9" },
};

const altFill = (isAlt) => ({
  type: "pattern",
  pattern: "solid",
  fgColor: { argb: isAlt ? "FFF5F7FF" : "FFFFFFFF" },
});

// ── build the flattened, sorted data rows (shared by preview + download) ───
const buildDataRows = (data, formData) => {
  const list = Array.isArray(data) ? data : data?.data || [];
  const sortedList = [...list].sort(
    (a, b) => getSortableTime(a.removal_date) - getSortableTime(b.removal_date),
  );

  return sortedList.map((item) => {
    const groupId = item.chit_id
      ? `${item.chit_id}${
          item.monthly_due && item.chit_duration
            ? `(${formatAmount(item.monthly_due)} X ${item.chit_duration} )`
            : ""
        }`
      : "-";

    return {
      chit_id: groupId,
      lot_no: item.lot_no || "-",
      old_member: item.old_member || "-",
      old_branch: item.old_branch || "-",
      old_canvasser_1: item.old_canvasser_name_1 || "-",
      old_canvasser_2: item.old_canvasser_name_2 || "-",
      full_name: item.full_name || "-",
      branch: item.branch || "-",
      new_canvasser_1: item.new_canvasser_name_1 || "-",
      new_canvasser_2: item.new_canvasser_name_2 || "-",
      removal_date: formatDate(item.removal_date),
    };
  });
};

// ── shared workbook builder (used by both preview + download paths) ────────
const buildWorkbook = async (data, formData) => {
  const dataRows = buildDataRows(data, formData);

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Substitute Report");

  ws.columns = COLUMNS.map((c) => ({ width: c.width }));

  // Row 1 — Company name
  ws.mergeCells(1, 1, 1, COL_COUNT);
  const nameCell = ws.getCell(1, 1);
  nameCell.value = COMPANY_NAME;
  nameCell.font = {
    name: "Arial",
    size: 14,
    bold: true,
    color: { argb: "FF000000" },
  };
  nameCell.alignment = { horizontal: "center", vertical: "middle" };
  ws.getRow(1).height = 28;

  // Row 2 — Address
  ws.mergeCells(2, 1, 2, COL_COUNT);
  const addrCell = ws.getCell(2, 1);
  addrCell.value = COMPANY_ADDR;
  addrCell.font = { name: "Arial", size: 10, color: { argb: "FF000000" } };
  addrCell.alignment = { horizontal: "center", vertical: "middle" };
  ws.getRow(2).height = 16;

  // Row 3 — Report title
  ws.mergeCells(3, 1, 3, COL_COUNT);
  const titleCell = ws.getCell(3, 1);
  titleCell.value = REPORT_TITLE;
  titleCell.font = {
    name: "Arial",
    size: 13,
    bold: true,
    color: { argb: "FF000000" },
  };
  titleCell.fill = FILL_LIGHT;
  titleCell.alignment = { horizontal: "center", vertical: "middle" };
  ws.getRow(3).height = 24;

  // ── ✅ NEW: Branch / From Date / To Date meta rows ──────────────────────
  let currentRow = 4;

  ws.mergeCells(currentRow, 1, currentRow, 3);
  ws.getCell(currentRow, 1).value = `Branch : ${formData?.branch || "All"}`;
  ws.getCell(currentRow, 1).font = { name: "Arial", size: 10, bold: true };
  ws.getCell(currentRow, 1).alignment = {
    horizontal: "left",
    vertical: "middle",
  };
  ws.getRow(currentRow).height = 16;
  currentRow++;

  ws.mergeCells(currentRow, 1, currentRow, 3);
  ws.getCell(currentRow, 1).value =
    `From Date : ${formatDate(formData?.from_date)}`;
  ws.getCell(currentRow, 1).font = { name: "Arial", size: 10, bold: true };
  ws.getCell(currentRow, 1).alignment = {
    horizontal: "left",
    vertical: "middle",
  };
  ws.getRow(currentRow).height = 16;
  currentRow++;

  ws.mergeCells(currentRow, 1, currentRow, 3);
  ws.getCell(currentRow, 1).value =
    `To Date : ${formatDate(formData?.to_date)}`;
  ws.getCell(currentRow, 1).font = { name: "Arial", size: 10, bold: true };
  ws.getCell(currentRow, 1).alignment = {
    horizontal: "left",
    vertical: "middle",
  };
  ws.getRow(currentRow).height = 16;
  currentRow++;

  // Blank spacer row
  currentRow++;

  // ── Row (currentRow) — Column headers — ✅ now dynamic, not hardcoded 4 ──
  const headerRowIdx = currentRow;
  COLUMNS.forEach((col, ci) => {
    const cell = ws.getCell(headerRowIdx, ci + 1);
    cell.value = col.header;
    cell.font = {
      name: "Arial",
      size: 10,
      bold: true,
      color: { argb: "FF000000" },
    };
    cell.fill = FILL_LIGHT;
    cell.alignment = {
      horizontal: "center",
      vertical: "middle",
      wrapText: true,
    };
    cell.border = THIN;
  });
  ws.getRow(headerRowIdx).height = 30;
  currentRow++;

  // ── Data rows — ✅ now start right after the header, wherever that is ────
  dataRows.forEach((row, ri) => {
    const rIdx = currentRow + ri;
    const isAlt = ri % 2 === 1;
    COLUMNS.forEach((col, ci) => {
      const cell = ws.getCell(rIdx, ci + 1);
      cell.value = row[col.key] ?? "-";
      cell.font = { name: "Arial", size: 10 };
      cell.fill = altFill(isAlt);
      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      cell.border = THIN;
    });
    ws.getRow(rIdx).height = 18;
  });

  // ── embed logo (was imported but never used before) ──────────────────────
  try {
    const res = await fetch(logoImage);
    const buffer = await res.arrayBuffer();
    const imageId = wb.addImage({ buffer, extension: "png" });
    ws.addImage(imageId, {
      tl: { col: 0, row: 0 },
      ext: { width: 70, height: 55 },
    });
  } catch (err) {
    // Non-fatal — report still generates without the logo
    console.warn("Could not embed logo image:", err);
  }

  return { workbook: wb, worksheet: ws, dataRows };
};

// ── PREVIEW ──────────────────────────────────────────────────────────────
export const previewSubstituteExcel = async (data, formData) => {
  const { dataRows } = await buildWorkbook(data, formData);

  return {
    success: true,
    preview: {
      company: COMPANY_NAME,
      address: COMPANY_ADDR,
      title: REPORT_TITLE,
      columns: COLUMNS.map((c) => c.header),
      rows: dataRows.map((row) => COLUMNS.map((col) => row[col.key] ?? "-")),
    },
  };
};

// ── DOWNLOAD / BLOB ──────────────────────────────────────────────────────
export const generateSubstituteExcel = async (
  data,
  formData,
  returnBlob = false,
) => {
  const { workbook } = await buildWorkbook(data, formData);

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  if (returnBlob) {
    return { success: true, data: { blob, type: "xlsx" } };
  }

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `SubstituteReport_${new Date()
    .toLocaleDateString("en-IN")
    .replace(/\//g, "-")}.xlsx`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);

  return { success: true };
};

export default generateSubstituteExcel;
