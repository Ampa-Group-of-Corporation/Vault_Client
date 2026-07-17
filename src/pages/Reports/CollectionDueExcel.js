import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";

// ── helpers ────────────────────────────────────────────────────────────────
const fmt = (n) =>
  Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 0 });

const formatDate = (date) => {
  if (!date) return "-";
  const d = new Date(date);
  if (isNaN(d.getTime())) return "-";
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${d.getFullYear()}`;
};

// ── colour constants (match the PDF template's CSS) ─────────────────────────
const GREY = "f0f2f5"; // .report-title-row background
const THEAD = "eef1f6"; // thead th background
const TOTAL = "f7f8fb"; // tfoot td background
const WHITE = "ffffff";
const BLACK = "000000";

// ── border shorthand (matches `border: 1px solid #b9c0cc;` in the PDF) ─────
const THIN_BORDER = {
  top: { style: "thin", color: { argb: "FFb9c0cc" } },
  left: { style: "thin", color: { argb: "FFb9c0cc" } },
  bottom: { style: "thin", color: { argb: "FFb9c0cc" } },
  right: { style: "thin", color: { argb: "FFb9c0cc" } },
};

const applyBorder = (cell) => {
  cell.border = THIN_BORDER;
};

// ── column definitions — SAME 12 columns/order as the PDF thead ────────────
const COLUMNS = [
  { header: "#", key: "sno", width: 5 },
  { header: "Branch", key: "branch", width: 16 },
  { header: "Chit ID", key: "chit_id", width: 18 },
  { header: "Lot No", key: "lot_no", width: 12 },
  { header: "Full Name", key: "full_name", width: 22 },
  { header: "No of Ins.Due", key: "due_count", width: 14 },
  { header: "Net Due", key: "ins_due", width: 14 },
  { header: "Excess", key: "excess_amount", width: 12 },
  { header: "Approval Status", key: "ins_approval_status", width: 16 },
  { header: "Due Date", key: "ins_due_date", width: 12 },
  { header: "Executive", key: "executive", width: 18 },
  { header: "Winner", key: "winner_status", width: 12 },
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

// ── SAME row-amount logic as the PDF template ───────────────────────────────
const getRowAmount = (row) => {
  if (Array.isArray(row.partial_payment) && row.partial_payment.length > 0) {
    return row.partial_payment.reduce(
      (sum, p) =>
        sum + Number(p.amount_paid || 0) + Number(p.excess_amount || 0),
      0,
    );
  }
  return Number(row.ins_due || 0) + Number(row.excess_amount || 0);
};

// ── SAME grouping logic as the PDF template ─────────────────────────────────
const buildGroupedRows = (rows) => {
  const grouped = rows.reduce((acc, row) => {
    const key = row.applicant_id;

    // Use the current row's last_ins (don't use rows[0])
    const lastIns = Number(row.applicantDetial?.last_ins || 0);
    const currentIns = Number(row.ins_no || 0);

    if (currentIns <= lastIns) return acc;

    if (!acc[key]) {
      acc[key] = {
        ...row,
        ins_no: currentIns,
        ins_due: 0,
        excess_amount: 0,
        dueCount: 0,
      };
    }

    acc[key].dueCount++;
    acc[key].ins_due += getRowAmount(row);
    acc[key].excess_amount += Number(row.excess_amount || 0);
    acc[key].ins_no = Math.max(acc[key].ins_no, currentIns);

    // Keep the latest due date for the applicant
    if (
      !acc[key].ins_due_date ||
      new Date(row.ins_due_date) > new Date(acc[key].ins_due_date)
    ) {
      acc[key].ins_due_date = row.ins_due_date;
    }

    return acc;
  }, {});

  // Sort by Due Date (Ascending)
  return Object.values(grouped).sort((a, b) => {
    const dateA = a.ins_due_date ? new Date(a.ins_due_date) : new Date(8640000000000000);
    const dateB = b.ins_due_date ? new Date(b.ins_due_date) : new Date(8640000000000000);

    return dateA - dateB;
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export const generateCollectionDueExcel = async (rows, formData) => {
  if (!Array.isArray(rows)) {
    return { success: false, error: "No data returned to export" };
  }

  try {
    // ── build grouped rows — identical to the PDF template ────────────────
    const groupedRows = buildGroupedRows(rows);

    const dataRows = groupedRows.map((row, i) => ({
      sno: i + 1,
      branch: formData?.branch || row.branch || "-",
      chit_id: row.chit_id || "-",
      lot_no: row.lot_no || "-",
      full_name: row.full_name || "-",
      due_count: row.dueCount || 0,
      ins_due: Number(row.ins_due || 0),
      excess_amount: Number(row.excess_amount || 0),
      ins_approval_status: row.ins_approval_status || "-",
      ins_due_date: formatDate(row.ins_due_date),
      executive: row.applicantDetial?.employee_name || "-",
      winner_status:
        row.applicantDetial?.is_auction_winner === true
          ? "Prized"
          : row.applicantDetial?.is_auction_winner === false
            ? "Non Prized"
            : "-",
    }));

    const totalInsDue = dataRows.reduce((sum, r) => sum + (r.ins_due || 0), 0);

    // ── create workbook ─────────────────────────────────────────────────
    const workbook = new ExcelJS.Workbook();
    workbook.creator = "MFC System";

    const ws = workbook.addWorksheet("Collection Dues", {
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
    // ROW 1-3 — Logo + Company name + address (matches .header in the PDF)
    // ─────────────────────────────────────────────────────────────────────
    ws.mergeCells(1, 1, 3, 1); // A1:A3 — logo area
    ws.mergeCells(1, 2, 1, COL_COUNT); // B1:L1 — company name
    ws.mergeCells(2, 2, 2, COL_COUNT); // B2:L2 — address
    ws.mergeCells(3, 2, 3, COL_COUNT); // B3:L3 — spacer

    const nameCell = ws.getCell("B1");
    nameCell.value = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
    nameCell.font = {
      name: "Arial",
      size: 16,
      bold: true,
      color: { argb: "FF" + BLACK },
    };
    nameCell.alignment = { horizontal: "center", vertical: "middle" };

    const addrCell = ws.getCell("B2");
    addrCell.value =
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu  Ph. 04364 - 223132, 223360";
    addrCell.font = { name: "Arial", size: 10, color: { argb: "FF" + BLACK } };
    addrCell.alignment = { horizontal: "center", vertical: "middle" };

    ws.getRow(1).height = 32;
    ws.getRow(2).height = 18;
    ws.getRow(3).height = 8;

    // ── try to embed logo ────────────────────────────────────────────────
    const logoBuf = await fetchLogoBuffer(logoImage);
    if (logoBuf) {
      const imgId = workbook.addImage({ buffer: logoBuf, extension: "png" });
      ws.addImage(imgId, {
        tl: { col: 2.3, row: 0.15 },
        ext: { width: 70, height: 70 },
        editAs: "oneCell",
      });
    }

    // ─────────────────────────────────────────────────────────────────────
    // ROW 4 — Report title (matches .report-title-row, grey band)
    // ─────────────────────────────────────────────────────────────────────
    ws.mergeCells(4, 1, 4, COL_COUNT);
    const titleCell = ws.getCell("A4");
    titleCell.value = "Collection Dues List";
    titleCell.font = {
      name: "Arial",
      size: 14,
      bold: true,
      color: { argb: "FF" + BLACK },
    };
    titleCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + GREY },
    };
    titleCell.alignment = { horizontal: "center", vertical: "middle" };
    ws.getRow(4).height = 26;

    // ─────────────────────────────────────────────────────────────────────
    // ROW 5 — Column headers (matches thead th)
    // ─────────────────────────────────────────────────────────────────────
    const headerRow = ws.getRow(5);
    headerRow.height = 32;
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
        fgColor: { argb: "FF" + THEAD },
      };
      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      applyBorder(cell);
    });

    // ─────────────────────────────────────────────────────────────────────
    // DATA ROWS (start at row 6) — plain white, centered, matches tbody
    // (the PDF template has no alternating-row colour, so we don't add one)
    // ─────────────────────────────────────────────────────────────────────
    const netDueColIdx = COLUMNS.findIndex((c) => c.key === "ins_due") + 1;
    const excessColIdx =
      COLUMNS.findIndex((c) => c.key === "excess_amount") + 1;

    dataRows.forEach((data, rowIdx) => {
      const excelRow = ws.getRow(6 + rowIdx);
      excelRow.height = 18;

      COLUMNS.forEach((col, colIdx) => {
        const cell = excelRow.getCell(colIdx + 1);
        const val = data[col.key];

        if (col.key === "ins_due" || col.key === "excess_amount") {
          cell.value = typeof val === "number" ? val : 0;
          cell.numFmt = "#,##0";
        } else {
          cell.value = val ?? "-";
        }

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

    // ─────────────────────────────────────────────────────────────────────
    // TOTAL ROW (matches tfoot — "Total" spans cols 1-6, Net Due in col 7)
    // ─────────────────────────────────────────────────────────────────────
    const totalRowNum = 6 + dataRows.length;
    const totalRow = ws.getRow(totalRowNum);
    totalRow.height = 22;

    // Merge "Total" label across cols 1–6 (matches colspan="6" in tfoot)
    ws.mergeCells(totalRowNum, 1, totalRowNum, 6);
    const labelCell = totalRow.getCell(1);
    labelCell.value = "Total";
    labelCell.font = { name: "Arial", size: 11, bold: true };
    labelCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + TOTAL },
    };
    labelCell.alignment = { horizontal: "right", vertical: "middle" };
    applyBorder(labelCell);

    // Net Due total (col 7) — SUM formula
    const dataStart = 6;
    const dataEnd = totalRowNum - 1;
    const netDueColLetter = ws.getColumn(netDueColIdx).letter;
    const totalCell = totalRow.getCell(netDueColIdx);
    totalCell.value = {
      formula: `SUM(${netDueColLetter}${dataStart}:${netDueColLetter}${dataEnd})`,
    };
    totalCell.numFmt = "#,##0";
    totalCell.font = { name: "Arial", size: 11, bold: true };
    totalCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + TOTAL },
    };
    totalCell.alignment = { horizontal: "right", vertical: "middle" };
    applyBorder(totalCell);

    // Fill the remaining total-row cells (cols 8-12), matching tfoot's empty cells
    for (let c = 8; c <= COL_COUNT; c++) {
      if (c === netDueColIdx) continue;
      const cell = totalRow.getCell(c);
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF" + TOTAL },
      };
      applyBorder(cell);
    }

    // ─────────────────────────────────────────────────────────────────────
    // OUTPUT — write workbook + trigger browser download
    // ─────────────────────────────────────────────────────────────────────
    const buffer = await workbook.xlsx.writeBuffer();

    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = `CollectionDueList_${new Date()
      .toLocaleDateString("en-IN")
      .replace(/\//g, "-")}.xlsx`;

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    return {
      success: true,
      type: "file",
      data: {
        blob,
        filename,
        type: "xlsx",
      },
    };
  } catch (error) {
    console.error("[generateCollectionDueExcel] failed:", error);
    return {
      success: false,
      error: error.message || "Failed to generate Excel file",
    };
  }
};

export default generateCollectionDueExcel;
