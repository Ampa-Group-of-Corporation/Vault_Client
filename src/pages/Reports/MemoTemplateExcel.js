import ExcelJS from "exceljs";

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

const splitGst = (baseAmount, isIgst) => {
  const base = Number(baseAmount) || 0;
  if (isIgst) {
    return { cgst: 0, sgst: 0, igst: Math.round(base * 0.18) };
  }
  return {
    cgst: Math.round(base * 0.09),
    sgst: Math.round(base * 0.09),
    igst: 0,
  };
};

// ── Colors (matching the PDF/HTML template) ──────────────────────────────
const NAVY = "FF1A2E5A";
const LIGHT_BLUE = "FFEEF1F9";
const ROW_TINT = "FFF7F9FF";
const BORDER_GRAY = "FFC8CDD8";
const WHITE = "FFFFFFFF";

const thinBorder = { style: "thin", color: { argb: BORDER_GRAY } };

export const generateMemoTemplateExcel = async (data, formData = {}) => {
  const applicant = Array.isArray(data) ? data[0] : data;

  const latestCheque =
    Array.isArray(applicant.trans_details) && applicant.trans_details.length > 0
      ? applicant.trans_details[applicant.trans_details.length - 1]
      : null;

  const gst = splitGst(applicant.company_commission, applicant.is_igst);
  const totalIlc =
    (Number(applicant.company_commission) || 0) +
    gst.cgst +
    gst.sgst +
    gst.igst;

  // ── Same field mapping as generateMemoTemplate ─────────────────────────
  const rows = {
    branch: applicant.branch || "-",
    name: applicant.full_name || "-",
    sio: applicant.father_name || "-",
    address: buildAddress(applicant),
    subs: applicant.ins_actual_due ?? "-",
    group_no: applicant.lot_no || "-",
    chit_no: applicant.chit_id || "-",
    chit_value: applicant.chit_value ?? "-",
    auc_no: applicant.auction_no ?? "-",
    auc_date: formatDate(applicant.winning_date),
    prize_amount: applicant.prize_amount ?? "-",
    future_dues: applicant.future_due ?? "0",
    date_of_deposit_bank: latestCheque
      ? `${latestCheque.cheque_bank_name || "-"} (${formatDate(latestCheque.cheque_date)})`
      : "-",
    isEmployeeChit: !!applicant.is_employee_chit,
    credit_as_on_date:
      formatDate(applicant.trans_date) !== "-"
        ? formatDate(applicant.trans_date)
        : formatDate(new Date()),
    credit_amount: applicant.total_paid ?? "-",
    balance: applicant.future_due ?? "0",
    ic: applicant.company_commission ?? "-",
    cgst_ilc: gst.cgst || "-",
    sgst_ilc: gst.sgst || "-",
    total_ilc: totalIlc || "-",
    rt_no_date_1: "-",
    veri_fees_adv: "-",
    rt_no_date_2: "-",
    cgst_9: gst.cgst || "-",
    sgst_9: gst.sgst || "-",
    igst_18: gst.igst || "-",
    canvassed_by: applicant.employee_name || "-",
    prize_amount_report: applicant.prize_amount ?? "-",
    less_cgst_9: gst.cgst || "-",
    less_sgst_9: gst.sgst || "-",
    less_igst_18: gst.igst || "-",
    cheque_for:
      applicant.prize_amount !== undefined
        ? Number(applicant.prize_amount) - (gst.cgst + gst.sgst + gst.igst)
        : "-",
    pso_no: applicant.pso_no || "-",
    pso_date: formatDate(applicant.pso_date),
    ag_no: applicant.registration_no || "-",
    ag_date: formatDate(applicant.registration_date),
    commencement_cert_date: formatDate(applicant.commencement_date),
    dt_of_commencement: formatDate(applicant.commencement_date),
    dt_of_termination: formatDate(applicant.termination_date),
    security: {
      bankGuarantee: false,
      ampaAishwariyaNidhi: false,
      goldSurety: false,
      houseProperty: false,
      vacantSite: false,
      employeesSurety: false,
      govtBank: false,
      businessmanSurety: false,
      licPolicy: false,
      chitUndertaking: false,
      modelLetter: false,
      fullSettlement: false,
      finalPayment: false,
      ownSignature: false,
      sipGuarantee: false,
    },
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

  // ── Build workbook ───────────────────────────────────────────────────────
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Payment Memo", {
    pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true },
  });

  // Column widths — 9 columns to match the chit table
  sheet.columns = [
    { width: 12 }, // A
    { width: 14 }, // B
    { width: 16 }, // C
    { width: 14 }, // D
    { width: 10 }, // E
    { width: 14 }, // F
    { width: 14 }, // G
    { width: 12 }, // H
    { width: 26 }, // I
  ];

  let r = 1;

  // ── TOP BAR ──────────────────────────────────────────────────────────────
  sheet.mergeCells(`A${r}:F${r}`);
  sheet.getCell(`A${r}`).value =
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED — MAYILADUTURAI";
  sheet.getCell(`A${r}`).font = {
    bold: true,
    color: { argb: WHITE },
    size: 12,
  };
  sheet.getCell(`A${r}`).alignment = { vertical: "middle" };

  sheet.mergeCells(`G${r}:I${r}`);
  sheet.getCell(`G${r}`).value = `Branch : ${rows.branch}`;
  sheet.getCell(`G${r}`).font = {
    bold: true,
    color: { argb: WHITE },
    size: 11,
  };
  sheet.getCell(`G${r}`).alignment = {
    horizontal: "right",
    vertical: "middle",
  };

  for (let c = 1; c <= 9; c++) {
    sheet.getRow(r).getCell(c).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: NAVY },
    };
  }
  sheet.getRow(r).height = 22;
  r++;

  // ── SUB HEADER ───────────────────────────────────────────────────────────
  sheet.mergeCells(`A${r}:C${r}`);
  sheet.getCell(`A${r}`).value = "PAYMENT SECTION";
  sheet.getCell(`A${r}`).font = { bold: true, color: { argb: NAVY }, size: 10 };

  sheet.mergeCells(`D${r}:F${r}`);
  sheet.getCell(`D${r}`).value = "MEMO SLIP";
  sheet.getCell(`D${r}`).font = {
    bold: true,
    color: { argb: WHITE },
    size: 10,
  };
  sheet.getCell(`D${r}`).alignment = { horizontal: "center" };
  sheet.getCell(`D${r}`).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: NAVY },
  };

  sheet.mergeCells(`G${r}:I${r}`);
  sheet.getCell(`G${r}`).value = rows.isEmployeeChit ? "Employee" : "✔ Regular";
  sheet.getCell(`G${r}`).alignment = { horizontal: "right" };
  sheet.getCell(`G${r}`).font = { size: 10 };

  for (let c = 1; c <= 9; c++) {
    if (c < 4 || c > 6) {
      sheet.getRow(r).getCell(c).fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: LIGHT_BLUE },
      };
    }
  }
  r++;

  // ── NAME BLOCK ───────────────────────────────────────────────────────────
  sheet.mergeCells(`A${r}:I${r}`);
  sheet.getCell(`A${r}`).value = {
    richText: [
      { text: "Name: ", font: { bold: true, size: 10 } },
      {
        text: `${rows.name}   `,
        font: { bold: true, size: 12, color: { argb: NAVY } },
      },
      { text: `s/o ${rows.sio}`, font: { size: 10 } },
    ],
  };
  r++;
  sheet.mergeCells(`A${r}:I${r}`);
  sheet.getCell(`A${r}`).value = rows.address;
  sheet.getCell(`A${r}`).font = { size: 10 };
  r += 2;

  // ── CHIT TABLE ───────────────────────────────────────────────────────────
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
  const headerRow = sheet.getRow(r);
  chitHeaders.forEach((h, i) => {
    const cell = headerRow.getCell(i + 1);
    cell.value = h;
    cell.font = { bold: true, color: { argb: WHITE }, size: 10 };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: NAVY } };
    cell.alignment = { horizontal: "center" };
    cell.border = {
      top: thinBorder,
      bottom: thinBorder,
      left: thinBorder,
      right: thinBorder,
    };
  });
  r++;

  const chitValues = [
    rows.subs,
    rows.group_no,
    rows.chit_no,
    rows.chit_value,
    rows.auc_no,
    rows.auc_date,
    rows.prize_amount,
    rows.future_dues,
    rows.date_of_deposit_bank,
  ];
  const dataRow = sheet.getRow(r);
  chitValues.forEach((v, i) => {
    const cell = dataRow.getCell(i + 1);
    cell.value = v;
    cell.font = { bold: true, color: { argb: NAVY }, size: 10 };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: ROW_TINT },
    };
    cell.alignment = { horizontal: "center" };
    cell.border = {
      top: thinBorder,
      bottom: thinBorder,
      left: thinBorder,
      right: thinBorder,
    };
  });
  r += 2;

  // ── helper for "Label : Value" rows ───────────────────────────────────
  const addLabelValueRow = (label, value, startCol, endCol) => {
    sheet.mergeCells(`${startCol}${r}:${endCol}${r}`);
    sheet.getCell(`${startCol}${r}`).value = {
      richText: [
        { text: `${label}  `, font: { size: 10, color: { argb: "FF555555" } } },
        {
          text: `: ${value}`,
          font: { bold: true, size: 10, color: { argb: NAVY } },
        },
      ],
    };
    r++;
  };

  const sectionStartRow = r;

  // ── LEFT COLUMN — Regular / Defaulter + I.L.C ──────────────────────────
  sheet.getCell(`A${r}`).value = "REGULAR / DEFAULTER";
  sheet.getCell(`A${r}`).font = { bold: true, color: { argb: NAVY }, size: 10 };
  r++;
  addLabelValueRow("Chit Value", rows.chit_value, "A", "D");
  addLabelValueRow(
    `Credit as on ${rows.credit_as_on_date}`,
    rows.credit_amount,
    "A",
    "D",
  );
  addLabelValueRow("Balance", rows.balance, "A", "D");
  r++;

  sheet.getCell(`A${r}`).value = "I.L.C SIGNATURE";
  sheet.getCell(`A${r}`).font = { bold: true, color: { argb: NAVY }, size: 10 };
  r++;
  addLabelValueRow(
    "IC + CGST + SGST",
    `${rows.ic} + ${rows.cgst_ilc} + ${rows.sgst_ilc} = ${rows.total_ilc}`,
    "A",
    "D",
  );
  addLabelValueRow("RT No and Date", rows.rt_no_date_1, "A", "D");
  addLabelValueRow("Veri. Fees & Adv.", rows.veri_fees_adv, "A", "D");
  addLabelValueRow("RT No and Date", rows.rt_no_date_2, "A", "D");
  addLabelValueRow("CGST 9%", rows.cgst_9, "A", "D");
  addLabelValueRow("SGST 9%", rows.sgst_9, "A", "D");
  addLabelValueRow("IGST 18%", rows.igst_18, "A", "D");
  addLabelValueRow("Canvassed by", rows.canvassed_by, "A", "D");

  const leftColEndRow = r;

  // ── RIGHT COLUMN — Nature of Security (checkboxes as ✓ / blank) ────────
  let r2 = sectionStartRow;
  sheet.getCell(`F${r2}`).value = "NATURE OF SECURITY";
  sheet.getCell(`F${r2}`).font = {
    bold: true,
    color: { argb: NAVY },
    size: 10,
  };
  r2++;

  securityItems.forEach((item) => {
    sheet.getCell(`F${r2}`).value = rows.security[item.key] ? "☑" : "☐";
    sheet.getCell(`F${r2}`).font = { size: 11 };
    sheet.mergeCells(`G${r2}:I${r2}`);
    sheet.getCell(`G${r2}`).value = item.label;
    sheet.getCell(`G${r2}`).font = { size: 10 };
    r2++;
  });

  r = Math.max(leftColEndRow, r2) + 1;

  // ── BOTTOM LEFT — Section Report ────────────────────────────────────────
  const bottomSectionStart = r;
  sheet.getCell(`A${r}`).value = "SECTION REPORT";
  sheet.getCell(`A${r}`).font = { bold: true, color: { argb: NAVY }, size: 10 };
  r++;
  addLabelValueRow("Prize Amount", rows.prize_amount_report, "A", "D");
  sheet.getCell(`A${r}`).value = "Less";
  sheet.getCell(`A${r}`).font = {
    italic: true,
    size: 9,
    color: { argb: "FF888888" },
  };
  r++;
  addLabelValueRow("CGST 9%", rows.less_cgst_9, "A", "D");
  addLabelValueRow("SGST 9%", rows.less_sgst_9, "A", "D");
  addLabelValueRow("IGST 18%", rows.less_igst_18, "A", "D");

  // Cheque For — highlighted bar
  sheet.mergeCells(`A${r}:B${r}`);
  sheet.getCell(`A${r}`).value = "CHEQUE FOR";
  sheet.getCell(`A${r}`).font = {
    bold: true,
    color: { argb: WHITE },
    size: 10,
  };
  sheet.mergeCells(`C${r}:D${r}`);
  sheet.getCell(`C${r}`).value = `₹ ${rows.cheque_for}`;
  sheet.getCell(`C${r}`).font = {
    bold: true,
    color: { argb: WHITE },
    size: 12,
  };
  sheet.getCell(`C${r}`).alignment = { horizontal: "right" };
  ["A", "B", "C", "D"].forEach((col) => {
    sheet.getCell(`${col}${r}`).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: NAVY },
    };
  });
  const bottomLeftEndRow = r + 1;
  r = bottomSectionStart;

  // ── BOTTOM RIGHT — Registration & Agreement Details ─────────────────────
  sheet.getCell(`F${r}`).value = "REGISTRATION & AGREEMENT DETAILS";
  sheet.getCell(`F${r}`).font = { bold: true, color: { argb: NAVY }, size: 10 };
  r++;
  const addDateRow = (label, no, date) => {
    sheet.getCell(`F${r}`).value = label;
    sheet.getCell(`F${r}`).font = { size: 9, color: { argb: "FF555555" } };
    sheet.getCell(`G${r}`).value = no;
    sheet.getCell(`G${r}`).font = {
      bold: true,
      size: 10,
      color: { argb: NAVY },
    };
    sheet.getCell(`H${r}`).value = "Date";
    sheet.getCell(`H${r}`).font = { size: 9, color: { argb: "FF555555" } };
    sheet.getCell(`I${r}`).value = date;
    sheet.getCell(`I${r}`).font = {
      bold: true,
      size: 10,
      color: { argb: NAVY },
    };
    r++;
  };
  addDateRow("P.SO.NO", rows.pso_no, rows.pso_date);
  addDateRow("AG.NO", rows.ag_no, rows.ag_date);

  sheet.getCell(`F${r}`).value = "Commencement Certificate Date";
  sheet.getCell(`F${r}`).font = { size: 9 };
  sheet.mergeCells(`G${r}:I${r}`);
  sheet.getCell(`G${r}`).value = rows.commencement_cert_date;
  sheet.getCell(`G${r}`).font = { bold: true, size: 10, color: { argb: NAVY } };
  r++;

  sheet.getCell(`F${r}`).value = "Dt. Of Commencement of Chit";
  sheet.getCell(`F${r}`).font = { size: 9 };
  sheet.mergeCells(`G${r}:I${r}`);
  sheet.getCell(`G${r}`).value = rows.dt_of_commencement;
  sheet.getCell(`G${r}`).font = { bold: true, size: 10, color: { argb: NAVY } };
  r++;

  sheet.getCell(`F${r}`).value = "Dt. Of Termination of Chit";
  sheet.getCell(`F${r}`).font = { size: 9 };
  sheet.mergeCells(`G${r}:I${r}`);
  sheet.getCell(`G${r}`).value = rows.dt_of_termination;
  sheet.getCell(`G${r}`).font = { bold: true, size: 10, color: { argb: NAVY } };

  r = Math.max(bottomLeftEndRow, r + 2);

  // ── FOOTER ───────────────────────────────────────────────────────────────
  sheet.mergeCells(`A${r}:I${r}`);
  sheet.getCell(`A${r}`).value =
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
  sheet.getCell(`A${r}`).font = { bold: true, size: 9, color: { argb: NAVY } };
  sheet.getCell(`A${r}`).alignment = { horizontal: "center" };
  sheet.getCell(`A${r}`).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: LIGHT_BLUE },
  };

  const buffer = await workbook.xlsx.writeBuffer();

  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const filename = `Payment_Memo${new Date()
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

export default generateMemoTemplateExcel;
