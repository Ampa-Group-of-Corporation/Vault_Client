import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";

// ── helpers (identical logic to the PDF template) ───────────────────────────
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

// ── colour constants (match the PDF template's CSS) ─────────────────────────
const GREY = "eef1f9"; // .report-title / thead background
const WHITE = "ffffff";
const BLACK = "000000";

const THIN_BORDER = {
  top: { style: "thin", color: { argb: "FFb9c0cc" } },
  left: { style: "thin", color: { argb: "FFb9c0cc" } },
  bottom: { style: "thin", color: { argb: "FFb9c0cc" } },
  right: { style: "thin", color: { argb: "FFb9c0cc" } },
};

const applyBorder = (cell) => {
  cell.border = THIN_BORDER;
};

// ── same 8 columns/order as the PDF thead ───────────────────────────────────
const COLUMNS = [
  { header: "Chit ID", key: "chit_id", width: 20 },
  { header: "Lot No", key: "lot_no", width: 10 },
  { header: "(Transfered) Old Member Name", key: "old_member", width: 26 },
  { header: "Branch", key: "branch", width: 18 },
  { header: "Introducer Name(Old 1)", key: "old_introducer_1", width: 18 },
  { header: "Introducer Name(Old 2)", key: "old_introducer_2", width: 18 },
  { header: "(Transfered) New Member Name", key: "new_member", width: 26 },
  { header: "Introducer Name(New 1)", key: "new_introducer_1", width: 18 },
  { header: "Introducer Name(New 2)", key: "new_introducer_2", width: 18 },
  { header: "Transfered On", key: "transferred_on", width: 14 },
];
const COL_COUNT = COLUMNS.length;

// ── logo helper: fetch → ArrayBuffer ───────────────────────────────────────
const fetchLogoBuffer = async (src) => {
  try {
    const res = await fetch(src);
    const blob = await res.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const b64 = reader.result.split(",")[1];
        const bin = atob(b64);
        const buf = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
        resolve(buf.buffer);
      };
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export const generateTransferExcel = async (
  data,
  formData,
  returnBlob = false,
) => {
  try {
    const list = Array.isArray(data) ? data : data?.data || [];

    // ✅ Same ascending sort by removal_date as the PDF template.
    const sortedList = [...list].sort(
      (a, b) =>
        getSortableTime(a.removal_date) - getSortableTime(b.removal_date),
    );

    const dataRows = sortedList.map((item) => {
      // Same "MC3L/2025/0003(10,000 X 30 )" Group ID format as the PDF.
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
        branch: item.branch || "-",
        old_introducer_1: item.old_canvasser_name_1 || "-",
        old_introducer_2: item.old_canvasser_name_2 || "-",
        new_member: item.full_name || "-",
        new_introducer_1: item.new_canvasser_name_1 || "-",
        new_introducer_2: item.new_canvasser_name_2 || "-",
        transferred_on: formatDate(item.transfered_date),
      };
    });

    // ── create workbook ─────────────────────────────────────────────────
    const workbook = new ExcelJS.Workbook();
    workbook.creator = "MFC System";

    const ws = workbook.addWorksheet("Substitute Members", {
      views: [{ showGridLines: true }],
      pageSetup: {
        paperSize: 9, // A4
        orientation: "landscape",
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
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

    ws.columns = COLUMNS.map((c) => ({ key: c.key, width: c.width }));

    // ─────────────────────────────────────────────────────────────────────
    // ROWS 1-3 — Logo + Company name + address (matches .header-container)
    // ─────────────────────────────────────────────────────────────────────
    ws.mergeCells(1, 1, 3, 1); // logo area
    ws.mergeCells(1, 2, 1, COL_COUNT); // company name
    ws.mergeCells(2, 2, 2, COL_COUNT); // address
    ws.mergeCells(3, 2, 3, COL_COUNT); // spacer

    const nameCell = ws.getCell("B1");
    nameCell.value = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
    nameCell.font = {
      name: "Arial",
      size: 14,
      bold: true,
      color: { argb: "FF" + BLACK },
    };
    nameCell.alignment = { horizontal: "center", vertical: "middle" };

    const addrCell = ws.getCell("B2");
    addrCell.value =
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360";
    addrCell.font = { name: "Arial", size: 10, color: { argb: "FF" + BLACK } };
    addrCell.alignment = { horizontal: "center", vertical: "middle" };

    ws.getRow(1).height = 26;
    ws.getRow(2).height = 16;
    ws.getRow(3).height = 6;

    const logoBuf = await fetchLogoBuffer(logoImage);
    if (logoBuf) {
      const imgId = workbook.addImage({ buffer: logoBuf, extension: "png" });
      ws.addImage(imgId, {
        tl: { col: 0.3, row: 0.15 },
        ext: { width: 50, height: 50 },
        editAs: "oneCell",
      });
    }

    // ✅ FIX: rows 1-3 are already used above — everything from here on
    // now uses ONE running counter (`currentRow`) starting at row 4, so
    // nothing ever tries to merge over an already-merged range again.
    let currentRow = 4;

    // ── Branch / From Date / To Date ────────────────────────────────────
    ws.mergeCells(currentRow, 1, currentRow, 3);
    ws.getCell(currentRow, 1).value = `Branch : ${formData?.branch || "All"}`;
    ws.getCell(currentRow, 1).font = { bold: true };
    currentRow++;

    ws.mergeCells(currentRow, 1, currentRow, 3);
    ws.getCell(currentRow, 1).value =
      `From Date : ${formatDate(formData?.from_date)}`;
    ws.getCell(currentRow, 1).font = { bold: true };
    currentRow++;

    ws.mergeCells(currentRow, 1, currentRow, 3);
    ws.getCell(currentRow, 1).value =
      `To Date : ${formatDate(formData?.to_date)}`;
    ws.getCell(currentRow, 1).font = { bold: true };
    currentRow++;

    // Blank spacer row
    currentRow++;

    // ─────────────────────────────────────────────────────────────────────
    // Title band (matches .report-title, grey band) — now uses currentRow
    // instead of a hardcoded row 4, which is what collided before.
    // ─────────────────────────────────────────────────────────────────────
    const titleRowNum = currentRow;
    ws.mergeCells(titleRowNum, 1, titleRowNum, COL_COUNT);
    const titleCell = ws.getCell(titleRowNum, 1);
    titleCell.value = "Transfer Report";
    titleCell.font = {
      name: "Arial",
      size: 13,
      bold: true,
      color: { argb: "FF" + BLACK },
    };
    titleCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + GREY },
    };
    titleCell.alignment = { horizontal: "center", vertical: "middle" };
    ws.getRow(titleRowNum).height = 22;
    currentRow++;

    // ─────────────────────────────────────────────────────────────────────
    // Column headers — also now uses currentRow instead of hardcoded row 5.
    // ─────────────────────────────────────────────────────────────────────
    const headerRowNum = currentRow;
    const headerRow = ws.getRow(headerRowNum);
    headerRow.height = 26;
    COLUMNS.forEach((col, idx) => {
      const cell = headerRow.getCell(idx + 1);
      cell.value = col.header;
      cell.font = {
        name: "Arial",
        size: 10,
        bold: true,
        color: { argb: "FF" + BLACK },
      };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF" + GREY },
      };
      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      applyBorder(cell);
    });
    currentRow++;

    // ─────────────────────────────────────────────────────────────────────
    // DATA ROWS — start right after the header row, wherever that landed.
    // ─────────────────────────────────────────────────────────────────────
    const dataStartRow = currentRow;

    dataRows.forEach((data, rowIdx) => {
      const excelRow = ws.getRow(dataStartRow + rowIdx);
      excelRow.height = 18;

      COLUMNS.forEach((col, colIdx) => {
        const cell = excelRow.getCell(colIdx + 1);
        cell.value = data[col.key] ?? "-";
        cell.alignment = {
          horizontal: "center",
          vertical: "middle",
          wrapText: true,
        };
        cell.font = { name: "Arial", size: 10, color: { argb: "FF" + BLACK } };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FF" + WHITE },
        };
        applyBorder(cell);
      });
    });

    // If there's no data at all, show an empty-state row
    if (dataRows.length === 0) {
      const emptyRow = ws.getRow(dataStartRow);
      emptyRow.height = 20;
      ws.mergeCells(dataStartRow, 1, dataStartRow, COL_COUNT);
      const cell = emptyRow.getCell(1);
      cell.value = "No records found.";
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.font = { name: "Arial", size: 10, italic: true };
      applyBorder(cell);
    }

    // ─────────────────────────────────────────────────────────────────────
    // OUTPUT — write workbook + trigger browser download (or return blob)
    // ─────────────────────────────────────────────────────────────────────
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = "Transfer_Model_Report.xlsx";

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
    console.error("Transfer Excel error:", error);
    return { success: false, error: error.message };
  }
};

export default generateTransferExcel;
