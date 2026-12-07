import ExcelJS from "exceljs";
import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";

async function loadLogo(url) {
  if (!url) return null;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    const buffer = await blob.arrayBuffer();

    const type = (blob.type || "").toLowerCase();
    const extension =
      type.includes("jpeg") || type.includes("jpg") ? "jpeg" : "png";

    const dims = await new Promise((resolve) => {
      const objectUrl = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
        URL.revokeObjectURL(objectUrl);
      };
      img.onerror = () => {
        resolve({ width: 100, height: 100 });
        URL.revokeObjectURL(objectUrl);
      };
      img.src = objectUrl;
    });

    return { buffer, extension, ...dims };
  } catch (e) {
    console.error("Logo load failed:", e);
    return null;
  }
}

const toNum = (v) => Number(v || 0);
const hasValue = (v) => v !== undefined && v !== null && v !== "";

function mapSubscriptions(apiData) {
  const saAmount = toNum(apiData?.total_actual_due);

  const rows = (apiData?.data || []).map((e, i) => {
    const subsPaid = toNum(e?.subs_paid);
    const dividendCredited = toNum(e?.total_dividend);
    const total = hasValue(e?.combined_total)
      ? toNum(e.combined_total)
      : subsPaid + dividendCredited;
    const amountYetDue = hasValue(e?.due)
      ? toNum(e.due)
      : saAmount > 0
        ? Math.max(saAmount - total, 0)
        : 0;
    const penalty = toNum(e?.penalty);
    const excess = hasValue(e?.excess)
      ? toNum(e.excess)
      : saAmount > 0
        ? Math.max(total - saAmount, 0)
        : 0;

    return {
      chitNo: e?.lot_no ?? i + 1,
      name: e?.full_name ?? "",
      subsPaid,
      dividendCredited,
      total,
      amountYetDue,
      penalty,
      excess,
    };
  });

  return { saAmount, rows };
}

const fmtIndian = (v) =>
  Number(v || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 });

// -------------------------------------------------------------------
// Workbook builder
// -------------------------------------------------------------------
async function buildSubscriptionWorkbook({
  formNo = "82.A",
  companyName = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED",
  companyPlace = "MAYILADUTURAI.",
  chitAgreementNo = "",
  chitAgreementDate = "",
  asOnDate = "",
  monthlyAmount = "",
  months = "",
  groupNo = "",
  saAmount = 0,
  rows = [],
  logo = null,
}) {
  const workbook = new ExcelJS.Workbook();
  const ws = workbook.addWorksheet("Subscriptions Collected", {
    pageSetup: {
      paperSize: 9,
      orientation: "portrait",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      margins: {
        left: 0.4,
        right: 0.4,
        top: 0.5,
        bottom: 0.5,
        header: 0.3,
        footer: 0.3,
      },
    },
  });

  const PADDING = {
    textIndent: 1,
    numberIndent: 1,
    headerRowHeight: 48,
    dataRowHeight: 24,
    totalRowHeight: 28,
  };

  // Columns A..H (wide enough so large totals never show #####)
  const columnWidths = {
    A: 8, // Chit No.
    B: 32, // Name
    C: 17, // Subs. Paid in Cash
    D: 17, // Dividend Credited
    E: 17, // Total
    F: 15, // Amount yet due
    G: 14, // Penalty levied
    H: 15, // Excess Colln.
    I: 17, // Schedule Amount
  };
  Object.entries(columnWidths).forEach(([col, width]) => {
    ws.getColumn(col).width = width;
  });

  const FONT = { name: "Arial", size: 10 };
  const thinBorder = {
    top: { style: "thin" },
    bottom: { style: "thin" },
    left: { style: "thin" },
    right: { style: "thin" },
  };
  const centerWrap = {
    horizontal: "center",
    vertical: "middle",
    wrapText: true,
  };
  const leftPad = {
    horizontal: "left",
    vertical: "middle",
    wrapText: true,
    indent: PADDING.textIndent,
  };
  const rightPad = {
    horizontal: "right",
    vertical: "middle",
    wrapText: true,
    indent: PADDING.numberIndent,
  };

  const fmtPlain = "#,##0";
  const fmtBlankZero = "#,##0;-#,##0;"; // zero shows empty
  const fmtDashZero = '#,##0;-#,##0;"-"'; // zero shows "-"

  const setCell = (
    addr,
    value,
    {
      bold = false,
      align = centerWrap,
      border = null,
      format = null,
      size = null,
    } = {},
  ) => {
    const cell = ws.getCell(addr);
    cell.value = value;
    cell.font = { ...FONT, bold, ...(size ? { size } : {}) };
    cell.alignment = align;
    if (border) cell.border = border;
    if (format) cell.numFmt = format;
    return cell;
  };

  const mergeAndSet = (range, value, opts = {}) => {
    ws.mergeCells(range);
    const anchor = range.split(":")[0];
    const cell = setCell(anchor, value, opts);
    if (opts.border) {
      const [start, end] = range.split(":");
      const startCell = ws.getCell(start);
      const endCell = ws.getCell(end);
      for (let r = startCell.row; r <= endCell.row; r++) {
        for (let c = startCell.col; c <= endCell.col; c++) {
          ws.getCell(r, c).border = opts.border;
        }
      }
    }
    return cell;
  };

  // ---------------------------------------------------------------
  // Header block
  // ---------------------------------------------------------------
  ws.getRow(1).height = 18;
  ws.getRow(2).height = 22;
  ws.getRow(3).height = 18;
  ws.getRow(4).height = 16;
  ws.getRow(5).height = 16;
  ws.getRow(6).height = 24;
  ws.getRow(7).height = 38;
  ws.getRow(8).height = PADDING.headerRowHeight;

  // Row 1: Form No.
  mergeAndSet("A1:B1", `Form No:${formNo}`, {
    bold: true,
    align: { horizontal: "left", vertical: "middle", indent: 0 },
  });

  // Logo (left of company name, rows 2-4)
  if (logo?.buffer) {
    const BOX = { width: 52, height: 52 };
    const ratio = logo.width / logo.height;
    let w = BOX.width;
    let h = w / ratio;
    if (h > BOX.height) {
      h = BOX.height;
      w = h * ratio;
    }
    const imageId = workbook.addImage({
      buffer: logo.buffer,
      extension: logo.extension,
    });
    ws.addImage(imageId, {
      tl: { col: 0.1, row: 1.1 },
      ext: { width: w, height: h },
      editAs: "oneCell",
    });
  }

  const monthlyAmountNum = Number(monthlyAmount || 0) * Number(months || 0);

  // Row 2: company name + S.A. amount
  mergeAndSet("B2:F2", companyName, { bold: true, size: 11 });
  mergeAndSet("G2:H2", `S.A. Rs. ${fmtIndian(monthlyAmountNum)}/-`, {
    bold: true,
    align: {
      horizontal: "right",
      vertical: "middle",
      indent: PADDING.numberIndent,
    },
  });

  // Row 3: place
  mergeAndSet("B3:F3", companyPlace, { bold: true });

  // Rows 4-5: extract lines
  mergeAndSet(
    "B4:H4",
    "Extract from Registers and books of accounts maintained by",
  );
  mergeAndSet(
    "B5:H5",
    "The Foreman for the Payment of prized amounts to the prized subscribers",
  );

  // Row 6: title
  mergeAndSet(
    "A6:H6",
    `STATEMENT OF SUBSCRIPTIONS COLLECTED UPTO ${chitAgreementDate}`,
    { bold: true },
  );

  // Row 7: Chit Agreement No. | Dated | Monthly | Group No.
  mergeAndSet("A7:B7", `Chit Agreement No. ${chitAgreementNo}`, {
    bold: true,
    align: {
      horizontal: "left",
      vertical: "bottom",
      wrapText: true,
      indent: PADDING.textIndent,
    },
  });
  setCell("C7", `Dated:\n${chitAgreementDate}`, { bold: true });
  mergeAndSet("D7:E7", `Monthly Rs.\n${fmtIndian(monthlyAmount)}/-`, {
    bold: true,
  });
  mergeAndSet("F7:H7", `Group No.\n${groupNo}`, {
    bold: true,
  });

  const headerTexts = [
    ["A8", "Chit\nNo."],
    ["B8", "Name"],
    ["C8", "Subs.Paid in\nCash\nRs."],
    ["D8", "Dividend\nCredited\nRs."],
    ["E8", "Total\nRs."],
    ["F8", "Amount\nyet due\nRs."],
    ["G8", "Penalty\nlevied\nRs."],
    ["H8", "Excess\nColln.\nRs."],
    ["I8", "Schedule\nAmount\nRs."],
  ];
  headerTexts.forEach(([addr, text]) => {
    setCell(addr, text, {
      bold: true,
      border: thinBorder,
      align: addr === "B8" ? { ...centerWrap, vertical: "bottom" } : centerWrap,
    });
  });

  const DATA_START_ROW = 9;
  let row = DATA_START_ROW;

  const sums = {
    subsPaid: 0,
    dividendCredited: 0,
    total: 0,
    amountYetDue: 0,
    penalty: 0,
    excess: 0,
    scheduleAmount: 0,
  };

  rows.forEach((r) => {
    ws.getRow(row).height = PADDING.dataRowHeight;

    Object.keys(sums).forEach((k) => {
      sums[k] += r[k];
    });

    setCell(`A${row}`, r.chitNo, { border: thinBorder });
    setCell(`B${row}`, r.name, { align: leftPad, border: thinBorder });
    setCell(`C${row}`, r.subsPaid, {
      align: rightPad,
      border: thinBorder,
      format: fmtPlain,
    });
    setCell(`D${row}`, r.dividendCredited, {
      align: rightPad,
      border: thinBorder,
      format: fmtPlain,
    });
    setCell(`E${row}`, r.total, {
      align: rightPad,
      border: thinBorder,
      format: fmtPlain,
    });
    setCell(`F${row}`, r.amountYetDue, {
      align: rightPad,
      border: thinBorder,
      format: fmtBlankZero,
    });
    setCell(`G${row}`, r.penalty, {
      align: rightPad,
      border: thinBorder,
      format: fmtBlankZero,
    });
    setCell(`H${row}`, r.excess, {
      align: rightPad,
      border: thinBorder,
      format: fmtDashZero,
    });
    setCell(`I${row}`, monthlyAmountNum, {
      align: rightPad,
      border: thinBorder,
      format: fmtPlain,
    });

    row += 1;
  });

  const DATA_END_ROW = row - 1;

  const totalRow = row;
  ws.getRow(totalRow).height = PADDING.totalRowHeight;

  setCell(`A${totalRow}`, "Total", { bold: true, border: thinBorder });
  setCell(`B${totalRow}`, "", { bold: true, border: thinBorder });

  const totalCols = [
    ["C", "subsPaid", fmtPlain],
    ["D", "dividendCredited", fmtPlain],
    ["E", "total", fmtPlain],
    ["F", "amountYetDue", fmtBlankZero],
    ["G", "penalty", fmtBlankZero],
    ["H", "excess", fmtDashZero],
  ];
  totalCols.forEach(([col, key, format]) => {
    setCell(
      `${col}${totalRow}`,
      {
        formula: `SUM(${col}${DATA_START_ROW}:${col}${DATA_END_ROW})`,
        result: sums[key],
      },
      { bold: true, align: rightPad, border: thinBorder, format },
    );
  });

  const certifiedRow = totalRow + 1;
  ws.getRow(certifiedRow).height = 24;
  mergeAndSet(
    `A${certifiedRow}:H${certifiedRow}`,
    "Certified that the above particulars are the true extract of the individual ledger maintained for the group.",
    {
      align: {
        horizontal: "left",
        vertical: "middle",
        wrapText: true,
        indent: 0,
      },
    },
  );

  const verifiedRow = certifiedRow + 1;
  ws.getRow(verifiedRow).height = 22;
  mergeAndSet(`A${verifiedRow}:H${verifiedRow}`, "VERIFIED", {});

  const signRow = verifiedRow + 1;
  ws.getRow(signRow).height = 44;
  mergeAndSet(`A${signRow}:C${signRow}`, "ASSISTANT", {
    align: {
      horizontal: "left",
      vertical: "bottom",
      wrapText: true,
      indent: PADDING.textIndent,
    },
  });
  mergeAndSet(`F${signRow}:H${signRow}`, "AUTHORISED OFFICER", {
    align: {
      horizontal: "right",
      vertical: "bottom",
      wrapText: true,
      indent: PADDING.numberIndent,
    },
  });

  return workbook;
}

export async function generateSTATEMENTOFSUBSCRIPTIONSCOLLECTEDExcel(
  apiData,
  formData,
  returnBlob = false,
) {
  const { saAmount, rows } = mapSubscriptions(apiData);

  const asOnRaw = apiData?.to_date ?? new Date();
  const asOnDate = moment(asOnRaw).format("DD.MM.YYYY");

  const chitAgreementDate = moment(apiData?.registration_date).format("DD.MM.YYYY") ?? "";

  const logo = await loadLogo(logoImage);

  const workbook = await buildSubscriptionWorkbook({
    formNo: "82.A",
    companyName: "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED",
    companyPlace: "MAYILADUTURAI.",
    chitAgreementNo: apiData?.registration_no ?? "",
    chitAgreementDate,
    asOnDate,
    monthlyAmount: apiData?.monthly_due ?? "",
    months: apiData?.months ?? "",
    groupNo: apiData?.chit_id ?? "",
    saAmount,
    rows,
    logo,
  });

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  if (returnBlob) {
    return { success: true, data: { blob, type: "xlsx" } };
  }

  const filename = `StatementOfSubscriptions_${formData?.chit_id || ""}_${new Date()
    .toLocaleDateString("en-IN")
    .replace(/\//g, "-")}.xlsx`;

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return { success: true };
}
