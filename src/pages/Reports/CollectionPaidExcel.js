import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";

// ── helpers ────────────────────────────────────────────────────────────────
const fmt = (n) =>
  Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 0 });

const money = (n) => (Number(n || 0) ? Number(n) : null);

const formatDate = (date) => {
  if (!date) return "-";
  const d = new Date(date);
  if (isNaN(d.getTime())) return "-";
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${d.getFullYear()}`;
};

const formatText = (value) =>
  value
    ? value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "-";

// ── colour constants (match PDF) ────────────────────────────────────────────
const NAVY = "1a2e5a"; // header bg
const GREY = "f0f2f5"; // title row bg
const THEAD = "eef1f6"; // column header bg
const ALT = "f0f4ff"; // alternate data row bg
const TOTAL = "f7f8fb"; // footer bg
const WHITE = "ffffff";

// ── border shorthand ────────────────────────────────────────────────────────
const THIN_BORDER = {
  top: { style: "thin", color: { argb: "FFb9c0cc" } },
  left: { style: "thin", color: { argb: "FFb9c0cc" } },
  bottom: { style: "thin", color: { argb: "FFb9c0cc" } },
  right: { style: "thin", color: { argb: "FFb9c0cc" } },
};

const applyBorder = (cell) => {
  cell.border = THIN_BORDER;
};

// ── helper: normalize receipt_no whether it's a string, array, or JSON-stringified array ──
const normalizeReceiptNo = (val) => {
  if (val == null) return "-";

  // Already a plain array → join or take first
  if (Array.isArray(val)) {
    return val.length ? String(val[0]) : "-";
  }

  // A string that LOOKS like a JSON array, e.g. '["MFC-RCPT-005961"]'
  if (typeof val === "string" && val.trim().startsWith("[")) {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) {
        return parsed.length ? String(parsed[0]) : "-";
      }
    } catch {
      // fall through — not valid JSON, just return as-is below
    }
  }

  return String(val);
};

// ── column definitions (width in Excel char units) ─────────────────────────
const COLUMNS = [
  { header: "#", key: "sno", width: 5 },
  { header: "Receipt No", key: "receipt_no", width: 22 },
  { header: "Branch", key: "branch", width: 18 },
  { header: "Transaction Date", key: "txn_date", width: 16 },
  { header: "Performed Date", key: "performed_date", width: 16 },
  { header: "Chit ID", key: "chit_id", width: 18 },
  { header: "Lot No", key: "lot_no", width: 10 },
  { header: "Full Name", key: "full_name", width: 20 },
  { header: "Mode of Pay", key: "mode", width: 12 },
  { header: "Amount Paid For", key: "amount_type", width: 20 },
  { header: "Amount", key: "amount", width: 14 },
  { header: "Ins. Paid Status", key: "ins_status", width: 18 },
  { header: "Cheque No", key: "cheque_no", width: 14 },
  { header: "Cheque Date", key: "cheque_date", width: 14 },
  { header: "Cheque Status", key: "cheque_status", width: 14 },
  { header: "Cheque Bank", key: "cheque_bank", width: 22 },
  { header: "Winner Status", key: "winner_status", width: 14 },
  { header: "Created By", key: "created_by", width: 18 },
  { header: "Comments", key: "comments", width: 28 },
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
        // result is "data:image/png;base64,..."  — strip the prefix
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
export const generateCollectionPaidExcel = async (rows, formData) => {
  if (!Array.isArray(rows)) {
    console.error(
      "[generateCollectionPaidExcel] 'rows' is not an array:",
      rows,
    );
    return { success: false, error: "No data returned to export" };
  }

  if (rows.length === 0) {
    console.warn(
      "[generateCollectionPaidExcel] 'rows' array is empty — an Excel file with only headers will be generated.",
    );
  }

  // ── sort rows the same way as the PDF template ────────────────────────────
  const sortedRows = [...rows].sort(
    (a, b) => new Date(a.ins_paid_date) - new Date(b.ins_paid_date),
  );

  // ── build flat data rows (same flatMap logic as PDF template) ─────────────
  const dataRows = [];
  sortedRows.forEach((row, i) => {
    const paymentRows =
      Array.isArray(row.partial_payment) && row.partial_payment.length > 0
        ? [...row.partial_payment].sort(
            (a, b) => new Date(a.ins_paid_date) - new Date(b.ins_paid_date),
          )
        : [null];

    paymentRows.forEach((payment) => {
      const isPartial = !!payment;
      const amount = isPartial
        ? Number(payment.amount_paid || 0) + Number(payment.excess_amount || 0)
        : Number(row.ins_due || 0) + Number(row.excess_amount || 0);

      dataRows.push({
        sno: i + 1,
        receipt_no: normalizeReceiptNo(
          isPartial ? payment.receipt_no : row.receipt_no,
        ),
        branch: row.branch,
        txn_date: formatDate(
          isPartial ? payment.ins_paid_date : row.ins_paid_date,
        ),
        performed_date: row.performed_date || "-",
        chit_id: row.chit_id,
        lot_no: row.lot_no,
        full_name: row.full_name,
        mode: isPartial ? payment.mode_of_payment : row.mode_of_payment,
        amount_type: formatText(
          isPartial ? payment.amount_type : row.amount_type,
        ),
        amount: amount,
        ins_status: formatText(row.ins_approval_status),
        cheque_no: isPartial
          ? payment.mode_of_payment === "Cheque" ||
            payment.mode_of_payment === "NEFT"
            ? payment.payment_type?.["cheque-trans_no"] || "-"
            : "-"
          : row.mode_of_payment === "Cheque" || row.mode_of_payment === "NEFT"
            ? row.payment_type?.["cheque-trans_no"] || "-"
            : "-",

        cheque_date: isPartial
          ? payment.mode_of_payment === "Cheque" ||
            payment.mode_of_payment === "NEFT"
            ? formatDate(payment.payment_type?.["cheque-trans_date"])
            : "-"
          : row.mode_of_payment === "Cheque" || row.mode_of_payment === "NEFT"
            ? formatDate(row.payment_type?.["cheque-trans_date"])
            : "-",

        cheque_status: isPartial
          ? payment.mode_of_payment === "Cheque" ||
            payment.mode_of_payment === "NEFT"
            ? payment.payment_type?.cheque_status || "-"
            : "-"
          : row.mode_of_payment === "Cheque" || row.mode_of_payment === "NEFT"
            ? row.payment_type?.cheque_status || "-"
            : "-",

        cheque_bank: isPartial
          ? payment.mode_of_payment === "Cheque"
            ? payment.payment_type?.source_bank || "-"
            : payment.mode_of_payment === "NEFT"
              ? payment.payment_type?.deposit_bank || "-"
              : "-"
          : row.mode_of_payment === "Cheque"
            ? row.payment_type?.source_bank || "-"
            : row.mode_of_payment === "NEFT"
              ? row.payment_type?.deposit_bank || "-"
              : "-",
        winner_status:
          row.applicantDetial?.is_auction_winner === true
            ? "Prized"
            : row.applicantDetial?.is_auction_winner === false
              ? "Non Prized"
              : "-",
        created_by: row.applicantDetial?.employee_name || "-",
        comments: isPartial
          ? payment.cashier_comment || "-"
          : row.cashier_comment || "-",
      });
    });
  });

  // ── total ─────────────────────────────────────────────────────────────────
  const totalAmount = dataRows.reduce((s, r) => s + (r.amount || 0), 0);

  // ── create workbook ───────────────────────────────────────────────────────
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "MFC System";

  const ws = workbook.addWorksheet("Collection Paid List", {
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

  // ── set column widths ─────────────────────────────────────────────────────
  ws.columns = COLUMNS.map((c) => ({ key: c.key, width: c.width }));

  // ─────────────────────────────────────────────────────────────────────────
  // ROW 1 — Logo placeholder + Company name (merged across all columns)
  // ─────────────────────────────────────────────────────────────────────────
  // Logo lives in col A rows 1-3; company text merges B1:S1
  ws.mergeCells(1, 1, 3, 1); // A1:A3  — logo area
  ws.mergeCells(1, 2, 1, COL_COUNT); // B1:S1 — company name
  ws.mergeCells(2, 2, 2, COL_COUNT); // B2:S2 — address
  ws.mergeCells(3, 2, 3, COL_COUNT); // B3:S3 — empty spacer

  const nameCell = ws.getCell("B1");
  nameCell.value = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
  nameCell.font = {
    name: "Arial",
    size: 16,
    bold: true,
    color: { argb: "FF" + NAVY },
  };
  nameCell.alignment = { horizontal: "center", vertical: "middle" };

  const addrCell = ws.getCell("B2");
  addrCell.value =
    "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu  Ph. 04364 - 223132, 223360";
  addrCell.font = { name: "Arial", size: 10, color: { argb: "FF000000" } };
  addrCell.alignment = { horizontal: "center", vertical: "middle" };

  ws.getRow(1).height = 32;
  ws.getRow(2).height = 18;
  ws.getRow(3).height = 8;

  // ── try to embed logo ──────────────────────────────────────────────────────
  const logoBuf = await fetchLogoBuffer(logoImage);
  console.log("[generateCollectionPaidExcel] logo buffer loaded:", !!logoBuf);
  if (logoBuf) {
    const imgId = workbook.addImage({ buffer: logoBuf, extension: "png" });
    ws.addImage(imgId, {
      tl: { col: 2.3, row: 0.15 },
      ext: { width: 70, height: 70 },
      editAs: "oneCell",
    });
  }

  // ─────────────────────────────────────────────────────────────────────────
  // ROW 4 — Report title
  // ─────────────────────────────────────────────────────────────────────────
  ws.mergeCells(4, 1, 4, COL_COUNT);
  const titleCell = ws.getCell("A4");
  titleCell.value = "Collection Paid List";
  titleCell.font = {
    name: "Arial",
    size: 14,
    bold: true,
    color: { argb: "FF000000" },
  };
  titleCell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF" + GREY },
  };
  titleCell.alignment = { horizontal: "center", vertical: "middle" };
  ws.getRow(4).height = 26;

  // ─────────────────────────────────────────────────────────────────────────
  // ROW 5 — Column headers
  // ─────────────────────────────────────────────────────────────────────────
  const headerRow = ws.getRow(5);
  headerRow.height = 32;
  COLUMNS.forEach((col, idx) => {
    const cell = headerRow.getCell(idx + 1);
    cell.value = col.header;
    cell.font = {
      name: "Arial",
      size: 10,
      bold: true,
      color: { argb: "FF" + NAVY },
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

  // ─────────────────────────────────────────────────────────────────────────
  // DATA ROWS (start at row 6)
  // ─────────────────────────────────────────────────────────────────────────
  const amountColIdx = COLUMNS.findIndex((c) => c.key === "amount") + 1; // 1-based

  dataRows.forEach((data, rowIdx) => {
    const excelRow = ws.getRow(6 + rowIdx);
    excelRow.height = 18;

    const isAlt = rowIdx % 2 === 1;
    const bgColor = isAlt ? "FF" + ALT : "FF" + WHITE;

    COLUMNS.forEach((col, colIdx) => {
      const cell = excelRow.getCell(colIdx + 1);
      const val = data[col.key];

      // Amount column — store as number for SUM formula
      if (col.key === "amount") {
        cell.value = typeof val === "number" ? val : null;
        cell.numFmt = "#,##0";
        cell.alignment = { horizontal: "right", vertical: "middle" };
      } else if (col.key === "sno") {
        cell.value = val;
        cell.alignment = { horizontal: "center", vertical: "middle" };
      } else {
        cell.value = val ?? "-";
        cell.alignment = {
          horizontal: "center",
          vertical: "middle",
          wrapText: true,
        };
      }

      cell.font = { name: "Arial", size: 10 };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: bgColor },
      };
      applyBorder(cell);
    });
  });

  // ─────────────────────────────────────────────────────────────────────────
  // TOTAL ROW
  // ─────────────────────────────────────────────────────────────────────────
  const totalRowNum = 6 + dataRows.length;
  const totalRow = ws.getRow(totalRowNum);
  totalRow.height = 22;

  // Merge "Total" label across cols 1–10
  ws.mergeCells(totalRowNum, 1, totalRowNum, 10);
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

  // Amount total — SUM formula
  const dataStart = 6;
  const dataEnd = totalRowNum - 1;
  const amtColLetter = ws.getColumn(amountColIdx).letter;
  const amtCell = totalRow.getCell(amountColIdx);
  amtCell.value = {
    formula: `SUM(${amtColLetter}${dataStart}:${amtColLetter}${dataEnd})`,
  };
  amtCell.numFmt = "#,##0";
  amtCell.font = { name: "Arial", size: 11, bold: true };
  amtCell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF" + TOTAL },
  };
  amtCell.alignment = { horizontal: "right", vertical: "middle" };
  applyBorder(amtCell);

  // Fill remaining total-row cells
  for (let c = 11; c <= COL_COUNT; c++) {
    if (c === amountColIdx) continue;
    const cell = totalRow.getCell(c);
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + TOTAL },
    };
    applyBorder(cell);
  }

  // ─────────────────────────────────────────────────────────────────────────
  // OUTPUT — trigger browser download
  // ─────────────────────────────────────────────────────────────────────────
  try {
    console.log("[generateCollectionPaidExcel] writing workbook buffer...");
    const buffer = await workbook.xlsx.writeBuffer();
    console.log(
      "[generateCollectionPaidExcel] buffer written, size:",
      buffer.byteLength,
    );

    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    // Build the filename ONCE and reuse it for both the download anchor
    // and the returned metadata (this variable was previously missing,
    // which threw a ReferenceError right after the file was created).
    const filename = `CollectionPaidList_${new Date()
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

    console.log("[generateCollectionPaidExcel] download triggered:", filename);

    return {
      success: true,
      type: "file",
      data: {
        blob,
        filename,
      },
    };
  } catch (err) {
    console.error(
      "[generateCollectionPaidExcel] failed to write/download workbook:",
      err,
    );
    return {
      success: false,
      error: err.message || "Failed to generate Excel file",
    };
  }
};

export default generateCollectionPaidExcel;
