import ExcelJS from "exceljs";
import Helpers from "../../utills/Helpers";

// ── helpers (identical logic to the PDF template) ───────────────────────────
const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return "-";
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${d.getFullYear()}`;
};

const buildAddress = (item) =>
  [item?.address, item?.city, item?.state, item?.pincode, item?.country]
    .filter(Boolean)
    .join(", ") || "-";

const splitGst = (companyCommission, isIgst = false) => {
  const commission = Number(companyCommission) || 0;
  if (isIgst) {
    return { cgst: 0, sgst: 0, igst: +(commission * 0.18).toFixed(2) };
  }
  return {
    cgst: +(commission * 0.09).toFixed(2),
    sgst: +(commission * 0.09).toFixed(2),
    igst: 0,
  };
};

const formatINR = (val) => {
  if (val === "-" || val === null || val === undefined || val === "")
    return "-";
  const num = Number(val);
  if (isNaN(num)) return String(val);
  return num.toLocaleString("en-IN");
};

const securityItems = [
  { label: "Bank Guarantee", key: "bankGuarantee" },
  { label: "Ampa Aishwariya Nidhi Ltd", key: "ampaAishwariyaNidhi" },
  { label: "Gold Surety", key: "goldSurety" },
  { label: "House Property", key: "houseProperty" },
  { label: "Vacant Site", key: "vacantSite" },
  { label: "Employees Surety", key: "employeesSurety" },
  { label: "Govt./Bank", key: "govtBank" },
  { label: "Businessman Surety", key: "businessmanSurety" },
  { label: "LIC Policy", key: "licPolicy" },
  { label: "Chit Undertaking", key: "chitUndertaking" },
  { label: "Model Letter", key: "modelLetter" },
  { label: "Full Settlement", key: "fullSettlement" },
  { label: "Final Payment", key: "finalPayment" },
  { label: "Own Signature", key: "ownSignature" },
  { label: "SIP Guarantee", key: "sipGuarantee" },
];

// ── colour constants (match the PDF template's navy theme) ─────────────────
const NAVY = "1a2e5a";
const LIGHT_BLUE = "eef1f9";
const GREY_BORDER = "dde2f0";
const WHITE = "ffffff";
const BLACK = "000000";

const NAVY_BORDER = {
  top: { style: "thin", color: { argb: "FF" + NAVY } },
  left: { style: "thin", color: { argb: "FF" + NAVY } },
  bottom: { style: "thin", color: { argb: "FF" + NAVY } },
  right: { style: "thin", color: { argb: "FF" + NAVY } },
};

const LIGHT_BORDER = {
  top: { style: "thin", color: { argb: "FF" + GREY_BORDER } },
  left: { style: "thin", color: { argb: "FF" + GREY_BORDER } },
  bottom: { style: "thin", color: { argb: "FF" + GREY_BORDER } },
  right: { style: "thin", color: { argb: "FF" + GREY_BORDER } },
};

const COL_COUNT = 10; // A..J

// ─────────────────────────────────────────────────────────────────────────
// Small building-block helpers for writing one memo onto a worksheet
// ─────────────────────────────────────────────────────────────────────────
const mergeAndSet = (ws, r, c1, c2, value, opts = {}) => {
  ws.mergeCells(r, c1, r, c2);
  const cell = ws.getCell(r, c1);
  cell.value = value;
  cell.font = {
    name: "Arial",
    size: opts.size || 10,
    bold: !!opts.bold,
    color: { argb: "FF" + (opts.color || BLACK) },
  };
  cell.alignment = {
    horizontal: opts.align || "left",
    vertical: "middle",
    wrapText: !!opts.wrap,
  };
  if (opts.fill) {
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + opts.fill },
    };
  }
  if (opts.border) {
    for (let c = c1; c <= c2; c++) {
      ws.getCell(r, c).border = opts.border;
    }
  }
  return cell;
};

// Writes a "Label : Value" row across a given column range, split roughly
// 40/8/52 (label / colon / value), matching the PDF's row() helper.
const writeLabelValueRow = (
  ws,
  r,
  cStart,
  cEnd,
  label,
  value,
  { bold = false } = {},
) => {
  const labelEnd = cStart + 1;
  const colonCol = cStart + 2;
  mergeAndSet(ws, r, cStart, labelEnd, label, {
    size: 9.5,
    color: "555555",
  });
  mergeAndSet(ws, r, colonCol, colonCol, ":", { size: 9.5, color: "888888" });
  mergeAndSet(ws, r, colonCol + 1, cEnd, value, {
    size: 9.5,
    bold,
    color: NAVY,
  });
};

// ─────────────────────────────────────────────────────────────────────────
// Renders ONE applicant's memo onto its own worksheet
// ─────────────────────────────────────────────────────────────────────────
const renderSingleMemoSheet = (workbook, applicant, formData = {}) => {
  const { icCharges, sgst, cgst, total } = Helpers.getIncidentalCharges(
    Number(applicant?.chit_value),
  );

  const latestCheque =
    Array.isArray(applicant.trans_details) && applicant.trans_details.length > 0
      ? applicant.trans_details[applicant.trans_details.length - 1]
      : null;

  const gst = splitGst(applicant.company_commission, applicant.is_igst);

  const auctionNo = Number(applicant.auction_no) || 0;
  const chitDuration = Number(applicant.chit_duration) || 0;
  const remainingInstallments = Math.max(chitDuration - auctionNo, 0);
  const installmentAmount = Number(applicant.ins_actual_due) || 0;
  const futureDues = remainingInstallments * installmentAmount;

  const chitValue = Number(applicant.chit_value) || 0;
  const creditAmount = Number(applicant.total_paid_before_winning) || 0;
  const balance = chitValue - creditAmount;

  const chequeFor =
    applicant.prize_amount !== undefined
      ? Number(applicant.prize_amount) - (gst.cgst + gst.sgst + gst.igst)
      : "-";

  // ── sheet name: unique per applicant, Excel sheet names max 31 chars ──
  const rawName = applicant.full_name || applicant.applicant_id || "Memo";
  const sheetName =
    String(rawName)
      .replace(/[\\/*?:[\]]/g, "")
      .slice(0, 28) || "Memo";

  const ws = workbook.addWorksheet(sheetName, {
    views: [{ showGridLines: false }],
    pageSetup: {
      paperSize: 9, // A4
      orientation: "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 1,
      margins: {
        left: 0.3,
        right: 0.3,
        top: 0.4,
        bottom: 0.4,
        header: 0.2,
        footer: 0.2,
      },
    },
  });

  ws.columns = Array.from({ length: COL_COUNT }, () => ({ width: 13 }));

  // ── ROW 1 — Top bar: company name + branch box ─────────────────────────
  mergeAndSet(
    ws,
    1,
    1,
    6,
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED — MAYILADUTURAI",
    { size: 11, bold: true, color: NAVY, align: "left", border: NAVY_BORDER },
  );
  mergeAndSet(
    ws,
    1,
    7,
    COL_COUNT,
    `BRANCH : ${applicant.branch || formData?.branch || "-"}`,
    { size: 10, bold: true, align: "center", border: NAVY_BORDER },
  );
  ws.getRow(1).height = 22;

  // ── ROW 3 — Sub header: Payment Section + Memo Slip badge ─────────────
  mergeAndSet(ws, 3, 1, 6, "PAYMENT SECTION", {
    size: 10,
    bold: true,
    color: NAVY,
    fill: LIGHT_BLUE,
    align: "left",
  });
  mergeAndSet(ws, 3, 7, COL_COUNT, "MEMO SLIP", {
    size: 10,
    bold: true,
    color: NAVY,
    align: "center",
    border: NAVY_BORDER,
  });
  ws.getRow(3).height = 20;

  // ── ROW 5-6 — Name block ───────────────────────────────────────────────
  mergeAndSet(ws, 5, 1, 1, "NAME", { size: 9.5, bold: true });
  mergeAndSet(ws, 5, 2, 5, applicant.full_name || "-", {
    size: 12,
    bold: true,
    color: NAVY,
  });
  mergeAndSet(ws, 5, 6, COL_COUNT, `s/o ${applicant.father_name || "-"}`, {
    size: 10,
    align: "right",
  });
  mergeAndSet(ws, 6, 2, COL_COUNT, buildAddress(applicant), {
    size: 9,
    wrap: true,
  });

  // ── ROW 8-9 — Chit table (matches the 9-column .chit-table) ────────────
  const chitHeaders = [
    "SUBS",
    "Group No",
    "Chit No",
    "Chit Value",
    "Auc No",
    "Auc Date",
    "Prize Amount",
    "Future Dues",
    "Date of Deposit & Bank",
  ];
  const chitHeaderRow = ws.getRow(8);
  chitHeaderRow.height = 20;
  chitHeaders.forEach((h, idx) => {
    // last header spans 2 columns (9 headers across 10 columns)
    const c1 = idx + 1;
    const c2 = idx === chitHeaders.length - 1 ? COL_COUNT : idx + 1;
    mergeAndSet(ws, 8, c1, c2, h, {
      size: 9,
      bold: true,
      color: NAVY,
      align: "center",
      border: LIGHT_BORDER,
    });
  });

  const dateOfDeposit = latestCheque
    ? `${latestCheque.cheque_bank_name || "-"} (${formatDate(latestCheque.cheque_date)})`
    : "-";
  const chitValues = [
    applicant.ins_actual_due ?? "-",
    applicant.lot_no || "-",
    applicant.chit_id || "-",
    formatINR(applicant.chit_value),
    `${applicant.auction_no ?? "-"}/${applicant.chit_duration ?? "-"}`,
    formatDate(applicant.winning_date),
    formatINR(applicant.prize_amount),
    formatINR(futureDues),
    dateOfDeposit,
  ];
  const chitValueRow = ws.getRow(9);
  chitValueRow.height = 20;
  chitValues.forEach((v, idx) => {
    const c1 = idx + 1;
    const c2 = idx === chitValues.length - 1 ? COL_COUNT : idx + 1;
    mergeAndSet(ws, 9, c1, c2, v, {
      size: 9.5,
      bold: true,
      color: NAVY,
      align: "center",
      fill: LIGHT_BLUE,
      border: LIGHT_BORDER,
    });
  });

  // ── ROW 11 — Section titles: Regular/Defaulter | Nature of Security ────
  mergeAndSet(ws, 11, 1, 5, "REGULAR / DEFAULTER", {
    size: 9.5,
    bold: true,
    color: NAVY,
  });
  mergeAndSet(ws, 11, 6, COL_COUNT, "NATURE OF SECURITY", {
    size: 9.5,
    bold: true,
    color: NAVY,
  });

  // Left column — Regular/Defaulter (rows 12-14)
  writeLabelValueRow(
    ws,
    12,
    1,
    5,
    "Chit Value",
    formatINR(applicant.chit_value),
  );
  writeLabelValueRow(
    ws,
    13,
    1,
    5,
    `Credit as on ${formatDate(applicant.winning_date)}`,
    formatINR(creditAmount),
  );
  writeLabelValueRow(ws, 14, 1, 5, "Balance", formatINR(balance));

  // Left column — I.L.C Signature (rows 16-24)
  mergeAndSet(ws, 16, 1, 5, "I.L.C SIGNATURE", {
    size: 9.5,
    bold: true,
    color: NAVY,
  });
  writeLabelValueRow(
    ws,
    17,
    1,
    5,
    "IC + CGST + SGST",
    `${formatINR(icCharges)} + ${formatINR(sgst)} + ${formatINR(cgst)} = ${formatINR(total)}`,
  );
  writeLabelValueRow(ws, 18, 1, 5, "RT No and Date", "-");
  writeLabelValueRow(ws, 19, 1, 5, "Veri. Fees & Adv.", "-");
  writeLabelValueRow(ws, 20, 1, 5, "RT No and Date", "-");
  writeLabelValueRow(ws, 21, 1, 5, "CGST 9%", formatINR(gst.cgst));
  writeLabelValueRow(ws, 22, 1, 5, "SGST 9%", formatINR(gst.sgst));
  writeLabelValueRow(ws, 23, 1, 5, "IGST 18%", formatINR(gst.igst));
  writeLabelValueRow(
    ws,
    24,
    1,
    5,
    "Canvassed by",
    applicant.employee_name || "-",
  );

  // Right column — Nature of Security checkboxes (2 per row, rows 12-19)
  securityItems.forEach((item, idx) => {
    const pairIndex = Math.floor(idx / 2); // which row (0-based)
    const isSecondCol = idx % 2 === 1;
    const r = 12 + pairIndex;
    const c1 = isSecondCol ? 9 : 6;
    const c2 = isSecondCol ? COL_COUNT : 8;
    // checkbox char in first cell of the pair, label merged across the rest
    ws.getCell(r, c1).value = "☐"; // unchecked box — matches PDF default (none checked)
    ws.getCell(r, c1).font = { size: 10, color: { argb: "FF" + NAVY } };
    ws.getCell(r, c1).alignment = { horizontal: "center", vertical: "middle" };
    mergeAndSet(ws, r, c1 + 1, c2, item.label, { size: 9 });
  });

  // ── ROW 26 — Section titles: Section Report | Registration & Agreement ──
  const bottomTitleRow = 26;
  mergeAndSet(ws, bottomTitleRow, 1, 5, "SECTION REPORT", {
    size: 9.5,
    bold: true,
    color: NAVY,
  });
  mergeAndSet(
    ws,
    bottomTitleRow,
    6,
    COL_COUNT,
    "REGISTRATION & AGREEMENT DETAILS",
    { size: 9.5, bold: true, color: NAVY },
  );

  // Left — Section Report (rows 27-31)
  writeLabelValueRow(
    ws,
    27,
    1,
    5,
    "Prize Amount",
    formatINR(applicant.prize_amount),
    { bold: true },
  );
  mergeAndSet(ws, 28, 1, 5, "Less", { size: 9, color: "888888" });
  writeLabelValueRow(ws, 29, 1, 5, "CGST 9%", formatINR(gst.cgst));
  writeLabelValueRow(ws, 30, 1, 5, "SGST 9%", formatINR(gst.sgst));
  writeLabelValueRow(ws, 31, 1, 5, "IGST 18%", formatINR(gst.igst));

  // Cheque For — highlighted bar (row 32)
  mergeAndSet(ws, 32, 1, 3, "CHEQUE FOR", {
    size: 10,
    bold: true,
    color: NAVY,
    border: NAVY_BORDER,
  });
  mergeAndSet(ws, 32, 4, 5, `₹ ${formatINR(chequeFor)}`, {
    size: 12,
    bold: true,
    color: NAVY,
    align: "right",
    border: NAVY_BORDER,
  });
  ws.getRow(32).height = 22;

  // Right — Registration & Agreement Details (rows 27-31)
  const dateRow = (r, label, no, noVal, dateVal) => {
    mergeAndSet(ws, r, 6, 7, label, { size: 9, color: "555555" });
    mergeAndSet(ws, r, 8, 8, noVal, { size: 9.5, bold: true, color: NAVY });
    mergeAndSet(ws, r, 9, 9, "Date", { size: 9, color: "555555" });
    mergeAndSet(ws, r, 10, 10, dateVal, {
      size: 9.5,
      bold: true,
      color: NAVY,
    });
  };
  dateRow(
    27,
    "P.SO.NO",
    "",
    applicant.pso_no || "-",
    formatDate(applicant.pso_date),
  );
  dateRow(
    28,
    "AG.NO",
    "",
    applicant.registration_no || "-",
    formatDate(applicant.registration_date),
  );
  writeLabelValueRow(
    ws,
    29,
    6,
    COL_COUNT,
    "Commencement Certificate Date",
    formatDate(applicant.commencement_date),
  );
  writeLabelValueRow(
    ws,
    30,
    6,
    COL_COUNT,
    "Dt. Of Commencement of Chit",
    formatDate(applicant.commencement_date),
  );
  writeLabelValueRow(
    ws,
    31,
    6,
    COL_COUNT,
    "Dt. Of Termination of Chit",
    formatDate(applicant.termination_date),
  );

  // ── ROW 34 — Footer ─────────────────────────────────────────────────────
  mergeAndSet(
    ws,
    34,
    1,
    COL_COUNT,
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED",
    {
      size: 8.5,
      bold: true,
      color: NAVY,
      align: "center",
      fill: LIGHT_BLUE,
    },
  );
  ws.getRow(34).height = 16;

  return ws;
};

// ─────────────────────────────────────────────────────────────────────────
// MAIN EXPORT — one worksheet PER unique applicant, matching the PDF's
// "one page per applicant" behaviour.
// ─────────────────────────────────────────────────────────────────────────
export const generateMemoTemplateExcel = async (
  data,
  formData,
  returnBlob = false,
) => {
  try {
    const rawList = Array.isArray(data) ? data : data ? [data] : [];

    // ✅ Same de-duplication by applicant_id as the PDF template.
    const seen = new Set();
    const applicants = rawList.filter((item) => {
      const id = item?.applicant_id;
      if (id && seen.has(id)) return false;
      if (id) seen.add(id);
      return true;
    });

    const workbook = new ExcelJS.Workbook();
    workbook.creator = "MFC System";

    applicants.forEach((applicant) => {
      renderSingleMemoSheet(workbook, applicant, formData);
    });

    if (applicants.length === 0) {
      const ws = workbook.addWorksheet("Memo");
      ws.getCell("A1").value = "No records found.";
    }

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = `Payment_Memo_${Date.now()}.xlsx`;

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
    console.error("Payment Memo Excel error:", error);
    return { success: false, error: error.message };
  }
};

export default generateMemoTemplateExcel;
