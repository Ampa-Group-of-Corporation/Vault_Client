import ExcelJS from "exceljs";
import Helpers from "../../utills/Helpers";
import logoImage from "../../components/assets/Images/xlsLogo.png";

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
  [
    item?.address,
    item?.city,
    item?.state,
    item?.pincode,
    item?.country,
    item?.occupation,
  ]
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

const COL_COUNT = 18; // A..R

const ROW_HEIGHT_SCALE = 2.3;
const H = (points) => Math.round(points * ROW_HEIGHT_SCALE);

// ─────────────────────────────────────────────────────────────────────────
// Small building-block helpers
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

const writeLabelValueRow = (
  ws,
  r,
  cStart,
  cEnd,
  label,
  value,
  { bold = true, align = "left" } = {},
) => {
  const labelEnd = cStart + 1;
  const colonCol = cStart + 2;
  mergeAndSet(ws, r, cStart, labelEnd, label, {
    size: 11,
    color: BLACK,
  });
  mergeAndSet(ws, r, colonCol, colonCol, ":", { size: 11, color: "888888" });
  mergeAndSet(ws, r, colonCol + 1, cEnd, value, {
    size: 11,
    bold,
    color: NAVY,
    align,
  });
  ws.getRow(r).height = H(13);
};

// ─────────────────────────────────────────────────────────────────────────
// Logo loading — fetched ONCE per export, reused for every worksheet.
// Returns a base64 data URL (or null on failure), which ExcelJS accepts
// directly via `workbook.addImage({ base64, extension })`. This avoids the
// blob → FileReader → manual byte-array decode round trip, which was both
// unnecessary and swallowed FileReader errors.
// ─────────────────────────────────────────────────────────────────────────
const fetchLogoBase64 = async (src) => {
  try {
    const res = await fetch(src);
    if (!res.ok) {
      console.error(`Logo fetch failed with status ${res.status}`);
      return null;
    }
    const blob = await res.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result); // full "data:image/png;base64,...." string
      reader.onerror = () => reject(new Error("Failed to read logo blob"));
      reader.readAsDataURL(blob);
    });
  } catch (err) {
    console.error("Logo fetch/convert error:", err);
    return null;
  }
};

// Best-effort extension detection so the logo still renders correctly even
// if the imported asset isn't a .png (jpeg/gif also supported by ExcelJS).
const getImageExtension = (base64DataUrl, fallback = "png") => {
  const match = /^data:image\/(png|jpeg|jpg|gif);base64,/i.exec(
    base64DataUrl || "",
  );
  if (!match) return fallback;
  const ext = match[1].toLowerCase();
  return ext === "jpg" ? "jpeg" : ext;
};

const renderSingleMemoSheet = async (
  workbook,
  applicant,
  formData = {},
  logoBase64 = null,
) => {
  const { icCharges, sgst, cgst, total } = Helpers.getIncidentalCharges(
    Number(applicant?.chit_value),
  );

  const relationLabel =
    applicant.salutation === "mrs"
      ? "W/o"
      : applicant.salutation === "mr"
        ? "S/o"
        : applicant.salutation === "miss"
          ? "D/o"
          : "";

  const latestCheque =
    Array.isArray(applicant.trans_details) && applicant.trans_details.length > 0
      ? applicant.trans_details[applicant.trans_details.length - 1]
      : null;

  const gst = splitGst(applicant.company_commission, applicant.is_igst);
  const igst = Number(sgst) + Number(cgst);

  const auctionNo = Number(applicant.auction_no) || 0;
  const chitDuration = Number(applicant.chit_duration) || 0;

  // Remaining installments
  const remainingInstallments = Math.max(chitDuration - auctionNo, 0);

  // Future dues
  const installmentAmount = Number(applicant.ins_actual_due) || 0;
  const futureDues = remainingInstallments * installmentAmount;
  const chitValue = Number(applicant.chit_value) || 0;
  const creditAmount = Number(applicant.total_paid_before_winning) || 0;
  const balance = chitValue - creditAmount;

  const chequeFor =
    applicant.prize_amount !== undefined
      ? Number(applicant.prize_amount) - (gst.cgst + gst.sgst + gst.igst)
      : "-";

  const ws = workbook.addWorksheet("Memo", {
    views: [{ showGridLines: false }],
    properties: { defaultRowHeight: H(15) }, // 15pt = Excel's own default
    pageSetup: {
      paperSize: 9, // A4
      orientation: "portrait",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 1,
      horizontalCentered: true,
      verticalCentered: true,
      margins: {
        left: 0.15,
        right: 0.15,
        top: 0.2,
        bottom: 0.2,
        header: 0,
        footer: 0,
      },
    },
  });

  ws.columns = Array.from({ length: COL_COUNT }, () => ({ width: 8.2 }));

  // ── Logo ─────────────────────────────────────────────────────────────────
  // Each workbook needs its own addImage() call even though we only fetched
  // the logo once — images are registered per-workbook in ExcelJS.
  if (logoBase64) {
    const imgId = workbook.addImage({
      base64: logoBase64,
      extension: getImageExtension(logoBase64),
    });
    ws.addImage(imgId, {
      tl: { col: 0.15, row: 0.50 },
      ext: { width: 60, height: 55 },
      editAs: "oneCell",
    });
  }

  // ── ROW 1 — Top bar ─────────────────────────────────────────────────────
  // indent pushes the title text clear of the logo now sitting at the very
  // left edge (col 0.15), instead of the two overlapping like before.
  const titleCell = mergeAndSet(
    ws,
    1,
    1,
    9,
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED — MAYILADUTURAI",
    { size: 12, bold: true, color: NAVY, align: "left", border: NAVY_BORDER },
  );
  titleCell.alignment = {
    ...titleCell.alignment,
    indent: 6,
  };
  mergeAndSet(
    ws,
    1,
    10,
    COL_COUNT,
    `BRANCH : ${applicant.branch || formData?.branch || "-"}`,
    { size: 11, bold: true, align: "center", border: NAVY_BORDER },
  );
  ws.getRow(1).height = H(22);

  // ── ROW 3 — Sub header ───────────────────────────────────────────────────
  mergeAndSet(ws, 3, 1, 9, "PAYMENT SECTION", {
    size: 10.5,
    bold: true,
    color: NAVY,
    fill: LIGHT_BLUE,
  });
  mergeAndSet(ws, 3, 10, COL_COUNT, "MEMO SLIP", {
    size: 10.5,
    bold: true,
    color: NAVY,
    align: "center",
    border: NAVY_BORDER,
  });
  ws.getCell("J3").alignment = {
    horizontal: "center",
    vertical: "middle",
    indent: 0,
    wrapText: false,
  };
  ws.getRow(3).height = H(20);

  // ── ROW 5-6 — Name block ─────────────────────────────────────────────────
  mergeAndSet(ws, 5, 1, 2, "NAME:", { size: 11, bold: true });
  mergeAndSet(ws, 5, 3, 9, applicant.full_name || "-", {
    size: 14,
    bold: true,
    color: NAVY,
  });
  mergeAndSet(
    ws,
    5,
    10,
    COL_COUNT,
    `${relationLabel} ${applicant.father_name || "-"}`,
    {
      size: 11,
      bold: true,
      indent: 1,
    },
  );
  mergeAndSet(ws, 6, 3, COL_COUNT, buildAddress(applicant), {
    size: 10.5,
    bold: true,
    wrap: true,
  });
  ws.getRow(6).height = H(18);

  // ── ROW 8-9 — Chit table ─────────────────────────────────────────────────
  const chitHeaders = [
    "SUBS",
    "Group No",
    "Lot No",
    "Chit Value",
    "Auc No",
    "Auc Date",
    "Prize Amount",
    "Future Dues",
    "Date of Deposit & Bank",
  ];
  const chitHeaderRow = ws.getRow(8);
  chitHeaderRow.height = H(20);
  chitHeaders.forEach((h, idx) => {
    const c1 = idx * 2 + 1;
    const c2 = idx === chitHeaders.length - 1 ? COL_COUNT : c1 + 1;
    mergeAndSet(ws, 8, c1, c2, h, {
      size: 10.5,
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
    applicant.chit_id || "-",
    applicant.lot_no || "-",
    formatINR(applicant.chit_value),
    `${applicant.auction_no ?? "-"}/${applicant.chit_duration ?? "-"}`,
    formatDate(applicant.winning_date),
    formatINR(applicant.prize_amount),
    formatINR(futureDues),
    "-",
  ];
  const chitValueRow = ws.getRow(9);
  chitValueRow.height = H(22);
  chitValues.forEach((v, idx) => {
    const c1 = idx * 2 + 1;
    const c2 = idx === chitValues.length - 1 ? COL_COUNT : c1 + 1;
    mergeAndSet(ws, 9, c1, c2, v, {
      size: 13,
      bold: true,
      color: NAVY,
      align: "center",
      fill: LIGHT_BLUE,
      border: LIGHT_BORDER,
    });
  });

  // ── ROW 11 — Section titles ──────────────────────────────────────────────
  mergeAndSet(ws, 11, 1, 9, "REGULAR / DEFAULTER", {
    size: 10.5,
    bold: true,
    color: NAVY,
  });
  ws.getCell(11, 1).alignment = {
    horizontal: "left",
    vertical: "middle",
    indent: 3,
  };
  mergeAndSet(ws, 11, 10, COL_COUNT, "NATURE OF SECURITY", {
    size: 10.5,
    bold: true,
    color: NAVY,
  });

  writeLabelValueRow(
    ws,
    12,
    1,
    9,
    "Chit Value",
    formatINR(applicant.chit_value),
  );
  writeLabelValueRow(
    ws,
    13,
    1,
    9,
    `Credit as on ${formatDate(applicant.winning_date)}`,
    formatINR(creditAmount),
  );
  writeLabelValueRow(ws, 14, 1, 9, "Balance", formatINR(balance));

  mergeAndSet(ws, 16, 1, 9, "I.L.C SIGNATURE", {
    size: 10.5,
    bold: true,
    color: NAVY,
  });
  ws.getCell("A16").alignment = {
    horizontal: "left",
    vertical: "middle",
    indent: 3,
  };
  writeLabelValueRow(
    ws,
    17,
    1,
    9,
    `${applicant.is_igst ? "IC + IGST" : "IC + CGST + SGST"}`,
    `${applicant.is_igst ? `${formatINR(icCharges)} + ${formatINR(igst)} = ${formatINR(total)}` : `${formatINR(icCharges)} + ${formatINR(sgst)} + ${formatINR(cgst)} = ${formatINR(total)}`}`,
  );
  writeLabelValueRow(ws, 18, 1, 9, "RT No and Date", "-");
  writeLabelValueRow(ws, 19, 1, 9, "Veri. Fees & Adv.", "-");
  writeLabelValueRow(ws, 20, 1, 9, "RT No and Date", "-");
  writeLabelValueRow(ws, 21, 1, 9, "CGST 9%", formatINR(gst.cgst));
  writeLabelValueRow(ws, 22, 1, 9, "SGST 9%", formatINR(gst.sgst));
  writeLabelValueRow(ws, 23, 1, 9, "IGST 18%", formatINR(gst.igst));
  writeLabelValueRow(
    ws,
    24,
    1,
    9,
    "Canvassed by",
    applicant.employee_name || "-",
  );

  // Left margin for all label rows
  [12, 13, 14, 17, 18, 19, 20, 21, 22, 23, 24].forEach((row) => {
    ws.getCell(row, 1).alignment = {
      horizontal: "left",
      vertical: "middle",
      indent: 3,
    };
  });

  securityItems.forEach((item, idx) => {
    const r = 12 + idx;

    mergeAndSet(ws, r, 10, COL_COUNT, `☐ ${item.label}`, {
      size: 11,
      bold: true,
    });

    ws.getCell(r, 10).font = {
      name: "Segoe UI Symbol",
      size: 11,
      bold: true,
      color: { argb: "FF" + BLACK },
    };

    ws.getCell(r, 10).alignment = {
      horizontal: "left",
      vertical: "middle",
      indent: 0,
    };

    ws.getRow(r).height = H(11);
  });

  // ── ROW 28 — Bottom section titles ───────────────────────────────────────
  const bottomTitleRow = 28;
  mergeAndSet(ws, bottomTitleRow, 1, 9, "SECTION REPORT", {
    size: 10.5,
    bold: true,
    color: NAVY,
  });
  mergeAndSet(
    ws,
    bottomTitleRow,
    10,
    COL_COUNT,
    "REGISTRATION & AGREEMENT DETAILS",
    { size: 10.5, bold: true, color: NAVY },
  );

  ws.getRow(29).height = H(8);
  ws.getRow(30).height = H(13);
  ws.getRow(31).height = H(13);
  ws.getRow(32).height = H(13);
  ws.getRow(33).height = H(13);
  ws.getRow(34).height = H(13);

  const reportRow = (r, label, value) => {
    mergeAndSet(ws, r, 1, 3, label, {
      size: 11,
      color: BLACK,
    });

    mergeAndSet(ws, r, 4, 4, ":", {
      size: 11,
      color: "888888",
      align: "center",
    });

    // Value starts from column 5 instead of stretching till column 9
    mergeAndSet(ws, r, 5, 7, value, {
      size: 11,
      bold: true,
      color: NAVY,
      align: "left",
    });
  };

  reportRow(30, "Prize Amount", formatINR(applicant.prize_amount));
  reportRow(32, "CGST 9%", formatINR(gst.cgst));
  reportRow(33, "SGST 9%", formatINR(gst.sgst));
  reportRow(34, "IGST 18%", formatINR(gst.igst));

  mergeAndSet(ws, 35, 1, 5, "CHEQUE FOR", {
    size: 11,
    bold: true,
    color: NAVY,
    border: NAVY_BORDER,
  });
  mergeAndSet(ws, 35, 6, 9, `₹ ${formatINR(chequeFor)}`, {
    size: 14,
    bold: true,
    color: NAVY,
    align: "right",
    border: NAVY_BORDER,
  });
  ws.getRow(35).height = H(24);

  const dateRow = (r, label, noVal, dateVal) => {
    mergeAndSet(ws, r, 10, 12, label, { size: 10.5, bold: true, color: BLACK });
    mergeAndSet(ws, r, 13, 14, noVal, { size: 11, bold: true, color: NAVY });
    mergeAndSet(ws, r, 15, 15, "Date", {
      size: 10.5,
      bold: true,
      color: BLACK,
    });
    mergeAndSet(ws, r, 16, COL_COUNT, dateVal, {
      size: 11,
      bold: true,
      color: NAVY,
    });
    ws.getRow(r).height = H(13);
  };
  dateRow(
    30,
    "P.SO.NO",
    applicant.pso_no || "-",
    formatDate(applicant.pso_date),
  );
  dateRow(
    31,
    "AG.NO",
    applicant.registration_no || "-",
    formatDate(applicant.registration_date),
  );
  writeLabelValueRow(
    ws,
    32,
    10,
    COL_COUNT,
    "Commencement Certificate Date",
    formatDate(applicant.registration_date),
  );
  writeLabelValueRow(
    ws,
    33,
    10,
    COL_COUNT,
    "Dt. Of Commencement of Chit",
    formatDate(applicant.commencement_date),
  );
  writeLabelValueRow(
    ws,
    34,
    10,
    COL_COUNT,
    "Dt. Of Termination of Chit",
    formatDate(applicant.termination_date),
  );

  // ── ROW 38 — Footer ───────────────────────────────────────────────────────
  mergeAndSet(
    ws,
    38,
    1,
    COL_COUNT,
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED",
    {
      size: 9.5,
      bold: true,
      color: NAVY,
      align: "center",
      fill: LIGHT_BLUE,
    },
  );
  ws.getRow(38).height = H(16);
  ws.pageSetup.printArea = `A1:${ws.getColumn(COL_COUNT).letter}38`;

  return ws;
};

export const generateMemoTemplateExcel = async (
  data,
  formData,
  returnBlob = false,
) => {
  try {
    const rawList = Array.isArray(data) ? data : data ? [data] : [];

    const seen = new Set();
    const applicants = rawList.filter((item) => {
      const key = `${item?.applicant_id || ""}__${item?.winning_date || ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    if (applicants.length === 0) {
      const workbook = new ExcelJS.Workbook();
      const ws = workbook.addWorksheet("Memo");
      ws.getCell("A1").value = "No records found.";
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      return {
        success: true,
        type: "file",
        data: [
          { blob, filename: `Payment_Memo_${Date.now()}.xlsx`, type: "xlsx" },
        ],
      };
    }

    // Fetch the logo ONCE for the whole export, reuse across every workbook.
    const logoBase64 = await fetchLogoBase64(logoImage);

    const files = [];
    for (const applicant of applicants) {
      const workbook = new ExcelJS.Workbook();
      workbook.creator = "MFC System";

      await renderSingleMemoSheet(workbook, applicant, formData, logoBase64);

      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const safeName = String(
        applicant.full_name || applicant.applicant_id || "Memo",
      )
        .replace(/[^\w\- ]+/g, "")
        .trim()
        .replace(/\s+/g, "_");
      const safeDate = applicant.winning_date
        ? formatDate(applicant.winning_date).replace(/-/g, "")
        : "NA";

      files.push({
        blob,
        filename: `Payment_Memo_${safeName}_${safeDate}_${applicant.applicant_id || ""}.xlsx`,
        type: "xlsx",
      });
    }

    return {
      success: true,
      type: "file",
      data: files,
    };
  } catch (error) {
    console.error("Payment Memo Excel error:", error);
    return { success: false, error: error.message };
  }
};

export default generateMemoTemplateExcel;
