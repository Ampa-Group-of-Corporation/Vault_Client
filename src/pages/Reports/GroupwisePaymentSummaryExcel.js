import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";

// ── helpers (identical logic to the PDF template) ───────────────────────────
const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  if (isNaN(date)) return dateStr;
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${date.getFullYear()}`;
};

const formatSuretyType = (val) =>
  val ? val.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "";

// ── colour constants (match the PDF template's CSS) ─────────────────────────
const GREY = "eceff1"; // .section-title background
const THEAD = "d0d7db"; // th background
const WHITE = "ffffff";
const BLACK = "000000";

const THIN_BORDER = {
  top: { style: "thin", color: { argb: "FF888888" } },
  left: { style: "thin", color: { argb: "FF888888" } },
  bottom: { style: "thin", color: { argb: "FF888888" } },
  right: { style: "thin", color: { argb: "FF888888" } },
};

const applyBorder = (cell) => {
  cell.border = THIN_BORDER;
};

// ── base columns (same 13 as before) — "Withdrawal Date" is inserted
//    dynamically after "Payment Date" only when isPending is true ──────────
const BASE_COLUMNS = [
  { header: "S.No", key: "sno", width: 6 },
  { header: "Branch", key: "branch", width: 14 },
  { header: "Winner Name", key: "winner_name", width: 18 },
  { header: "Chit ID / Tck.No", key: "chit_id", width: 22 },
  { header: "Auc. No", key: "auc_no", width: 10 },
  { header: "Auc. date", key: "auc_date", width: 14 },
  { header: "Prized Amount", key: "prize_amount", width: 16 },
  { header: "Cheque Amount", key: "cheque_amount", width: 16 },
  { header: "Cheque No/NEFT No.", key: "cheque_no", width: 20 },
  { header: "Cheque Date", key: "cheque_date", width: 14 },
  { header: "Surety Comment", key: "surety", width: 32 },
  { header: "Payment Date", key: "payment_date", width: 14 },
  { header: "Status", key: "status", width: 12 },
];

const WITHDRAWAL_DATE_COLUMN = {
  header: "Withdrawal Date",
  key: "withdrawal_date",
  width: 16,
};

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
export const generateGroupwisePaymentSummaryExcel = async (
  data,
  formData,
  returnBlob = false,
  type
) => {
  const titleHeading =
    type === "pending_payment_summery"
      ? "Groupwise Subscribers Pending Payments Summary Report"
      : "Groupwise Subscribers Payments Summary Report";

  const isPending = type === "pending_payment_summery" ? true : false;

  // Insert "Withdrawal Date" right after "Payment Date" only when pending.
  const paymentDateIdx = BASE_COLUMNS.findIndex(
    (c) => c.key === "payment_date",
  );
  const COLUMNS = isPending
    ? [
        ...BASE_COLUMNS.slice(0, paymentDateIdx + 1),
        WITHDRAWAL_DATE_COLUMN,
        ...BASE_COLUMNS.slice(paymentDateIdx + 1),
      ]
    : BASE_COLUMNS;
  const COL_COUNT = COLUMNS.length;

  try {
    const rows = Array.isArray(data) ? data : [];

    // ✅ SAME flattening logic as the PDF template: one row PER cheque in
    // trans_details (or a single "-" row if there are none at all).
    const dataRows = rows.flatMap((item, index) => {
      const winner = item.winner_details || {};
      const cheques =
        Array.isArray(item.trans_details) && item.trans_details.length > 0
          ? item.trans_details
          : [null];

      const suretyText =
        [formatSuretyType(item.final_surety_comment)]
          .filter(Boolean)
          .join(" — ") || "-";

      const statusText = isPending ? "Pending Withdrawal" : "Paid";

      return cheques.map((cheque) => {
        const row = {
          sno: index + 1,
          branch: item.branch || "-",
          winner_name: winner.winner_name || "-",
          chit_id: `${item.chit_id || "-"} (${item.lot_no || "-"})`,
          auc_no: winner.auction_no ?? "-",
          auc_date: formatDate(winner.auction_date),
          prize_amount:
            winner.prize_amount !== "0" && winner.prize_amount !== null
              ? Number(winner.prize_amount) || 0
              : 0,
          cheque_amount:
            cheque?.cheque_amount !== "0" && cheque?.cheque_amount !== null
              ? Number(cheque.cheque_amount) || 0
              : 0,
          cheque_no: cheque?.cheque_no || "-",
          cheque_date: formatDate(cheque?.cheque_date),
          surety: suretyText,
          payment_date: item?.cheque_issued_date
            ? formatDate(item.cheque_issued_date)
            : "-",
          status: statusText,
        };

        // Only include withdrawal_date when pending — otherwise the
        // column doesn't exist so this key is simply never read.
        if (isPending) {
          row.withdrawal_date = item?.withdrawal_date
            ? formatDate(item.withdrawal_date)
            : "-";
        }

        return row;
      });
    });

    // ── create workbook ─────────────────────────────────────────────────
    const workbook = new ExcelJS.Workbook();
    workbook.creator = "MFC System";

    const ws = workbook.addWorksheet("Groupwise Payments Summary", {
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
    // ROW 1-3 — Logo + Company name + address (matches .header-container)
    // ─────────────────────────────────────────────────────────────────────
    ws.mergeCells(1, 1, 3, 1); // logo area
    ws.mergeCells(1, 2, 1, COL_COUNT); // company name
    ws.mergeCells(2, 2, 2, COL_COUNT); // address
    ws.mergeCells(3, 2, 3, COL_COUNT); // spacer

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
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360";
    addrCell.font = { name: "Arial", size: 10, color: { argb: "FF" + BLACK } };
    addrCell.alignment = { horizontal: "center", vertical: "middle" };

    ws.getRow(1).height = 32;
    ws.getRow(2).height = 18;
    ws.getRow(3).height = 8;

    const logoBuf = await fetchLogoBuffer(logoImage);
    if (logoBuf) {
      const imgId = workbook.addImage({ buffer: logoBuf, extension: "png" });
      ws.addImage(imgId, {
        tl: { col: 0.3, row: 0.15 },
        ext: { width: 70, height: 70 },
        editAs: "oneCell",
      });
    }

    // ─────────────────────────────────────────────────────────────────────
    // ROW 4 — Section title (matches .section-title, grey band)
    // ─────────────────────────────────────────────────────────────────────
    ws.mergeCells(4, 1, 4, COL_COUNT);
    const titleCell = ws.getCell("A4");
    titleCell.value = titleHeading;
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
    // ROW 5-6 — Branch + Date range
    // ─────────────────────────────────────────────────────────────────────
    ws.mergeCells(5, 1, 5, COL_COUNT);
    const branchCell = ws.getCell("A5");
    branchCell.value = `Branch: ${formData.branch}`;
    branchCell.font = { name: "Arial", size: 11, bold: true };
    branchCell.alignment = { horizontal: "center", vertical: "middle" };
    ws.getRow(5).height = 20;

    ws.mergeCells(6, 1, 6, COL_COUNT);
    const dateCell = ws.getCell("A6");
    dateCell.value = `FROM DATE : ${formatDate(formData?.from_date)}     To DATE : ${formatDate(formData?.to_date)}`;
    dateCell.font = { name: "Arial", size: 11, bold: true };
    dateCell.alignment = { horizontal: "center", vertical: "middle" };
    ws.getRow(6).height = 20;

    // ─────────────────────────────────────────────────────────────────────
    // ROW 7 — Column headers (matches thead th)
    // ─────────────────────────────────────────────────────────────────────
    const headerRow = ws.getRow(7);
    headerRow.height = 30;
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
    // DATA ROWS (start at row 8) — matches tbody
    // ─────────────────────────────────────────────────────────────────────
    const dataStartRow = 8;

    dataRows.forEach((data, rowIdx) => {
      const excelRow = ws.getRow(dataStartRow + rowIdx);
      excelRow.height = 18;

      COLUMNS.forEach((col, colIdx) => {
        const cell = excelRow.getCell(colIdx + 1);
        const val = data[col.key];

        if (col.key === "prize_amount" || col.key === "cheque_amount") {
          cell.value = typeof val === "number" ? val : 0;
          cell.numFmt = '""#,##0';
        } else {
          cell.value = val ?? "-";
        }

        cell.alignment = {
          horizontal: col.key === "surety" ? "left" : "center",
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

    // If there's no data at all, mirror the empty-state feel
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

    const filename = "Groupwise_Payments_Summary.xlsx";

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
    console.error("Groupwise Payments Summary Excel error:", error);
    return { success: false, error: error.message };
  }
};

export default generateGroupwisePaymentSummaryExcel;