// src/utills/templates/GeneralLedgerXLS.js
import ExcelJS from "exceljs";

// ─────────────────────────────────────────────────────────────
// DUMMY DATA — mirrors the shape of Cash.xlsx exactly
// (Trans Id, Trans Date, From Or To Ledger, Comments, Debit, Credit, Balance)
// ─────────────────────────────────────────────────────────────
export const generateDummyLedgerData = () => {
  const openingBalance = 50593;
  let balance = openingBalance;

  const sampleTxns = [
    {
      ledger: "Lighting Charges",
      comment: "Cost of tube light for office use Vr No.8",
      debit: 0,
      credit: 55,
    },
    {
      ledger: "God Account",
      comment: "Cash received for God Account",
      debit: 37,
      credit: 0,
    },
    {
      ledger: "Staff Food Expenses",
      comment: "Cost of tender coconut v.no:7",
      debit: 0,
      credit: 100,
    },
    {
      ledger: "Repair Expenses",
      comment: "Cost of switch board repair v.no:3",
      debit: 0,
      credit: 150,
    },
    {
      ledger: "Mc Collection",
      comment: "MC2L/2024/0001/7/Subramanian.V",
      debit: 7500,
      credit: 0,
    },
    {
      ledger: "Admission Fees,Gst",
      comment: "MC1L/2025/0002/0/Kannan.N",
      debit: 450,
      credit: 0,
    },
    {
      ledger: "Advance (Imprest)",
      comment: "Advance (Imperest) paid to S.Manikandan Vr. No.1",
      debit: 0,
      credit: 3000,
    },
    {
      ledger: "Chit Payment Processing Fees,Gst",
      comment: "MC3L/2022/0004/10/Thiyagarajan.K",
      debit: 500,
      credit: 0,
    },
    {
      ledger: "Travelling Expenses",
      comment: "V.Kirubakaran PUD staff meeting MYD vr.no:709",
      debit: 0,
      credit: 972,
    },
    {
      ledger: "Printing & Stationery Expenses",
      comment: "cost of stamp paper Vr.no:701",
      debit: 0,
      credit: 660,
    },
  ];

  let transId = 3936100;
  let day = 1;

  const transactions = sampleTxns.map((t) => {
    balance = balance + t.debit - t.credit;
    const date = new Date(2025, 3, day); // April 2025
    day += 1;
    return {
      trans_id: transId++,
      trans_date: date,
      ledger: t.ledger,
      comment: t.comment,
      debit: t.debit,
      credit: t.credit,
      balance,
    };
  });

  const totalDebit =
    transactions.reduce((s, t) => s + t.debit, 0) + openingBalance;
  const totalCredit = transactions.reduce((s, t) => s + t.credit, 0);
  const closingBalance = transactions[transactions.length - 1].balance;

  return {
    company: {
      name: "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED",
      address: "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu",
      phone: "Ph. 04364 - 223132, 223360",
    },
    from_date: new Date(2025, 3, 1),
    to_date: new Date(2026, 2, 31),
    branch: "Mayiladuturai",
    ledger_name: "Cash",
    opening_balance: openingBalance,
    transactions,
    total_debit: totalDebit,
    total_credit: totalCredit,
    closing_balance: closingBalance,
  };
};

// ─────────────────────────────────────────────────────────────
// Colors / constants copied straight from Cash.xlsx
// ─────────────────────────────────────────────────────────────
const BALANCE_FILL = "FFE2EFDA"; // Green, Accent 6, Lighter 60% (theme9 tint 0.6)
const BLACK = "FF000000";
const RED = "FFFF0000";
const THIN_BLACK = { style: "thin", color: { argb: BLACK } };
const BOX_BORDER = {
  top: THIN_BLACK,
  left: THIN_BLACK,
  bottom: THIN_BLACK,
  right: THIN_BLACK,
};
const DATE_FMT = "dd/mm/yyyy";
const NUM_FMT = "0";

// Column layout (A..P) — identical to Cash.xlsx
const COL = {
  TRANS_ID: 1, // A
  DATE_START: 2, // B:D
  DATE_END: 4,
  LEDGER_START: 5, // E:G
  LEDGER_END: 7,
  COMMENT_START: 8, // H:L
  COMMENT_END: 12,
  DEBIT: 13, // M
  CREDIT: 14, // N
  BALANCE: 15, // O
  NOTE: 16, // P
};

// ─────────────────────────────────────────────────────────────
// XLSX — same layout, fonts, alignments, fills & borders as Cash.xlsx
// ─────────────────────────────────────────────────────────────
export const generateGeneralLedgerXLS = async (data, returnBlob = false) => {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Cash Ledger", {
    views: [{ showGridLines: false, zoomScale: 106 }],
  });

  // Exact column widths copied from Cash.xlsx (cols A..P)
  ws.columns = [
    { width: 17.33 },
    { width: 4.66 },
    { width: 5.83 },
    { width: 11.5 },
    { width: 9.33 },
    { width: 29.16 },
    { width: 4.66 },
    { width: 11.83 },
    { width: 27.66 },
    { width: 22 },
    { width: 25.5 },
    { width: 17.66 },
    { width: 27.16 },
    { width: 23.33 },
    { width: 22.66 },
    { width: 36.83 },
  ];

  /**
   * Writes a value into row r, spanning columns c1..c2 (merged if c2 > c1),
   * and applies font / alignment / fill / border to match Cash.xlsx.
   */
  const setCell = (r, c1, c2, value, opts = {}) => {
    const {
      bold = false,
      align = "left",
      valign = "top",
      wrap = true,
      indent = 0,
      fontName = "Arial MT",
      fontColor = BLACK,
      fontSize = 10,
      numFmt = null,
      fill = null,
      border = true,
      shrink = false,
    } = opts;

    if (c2 > c1) ws.mergeCells(r, c1, r, c2);

    for (let c = c1; c <= c2; c++) {
      const cell = ws.getCell(r, c);
      if (c === c1) cell.value = value;

      cell.font = {
        name: fontName,
        size: fontSize,
        bold,
        color: { argb: fontColor },
      };
      cell.alignment = {
        horizontal: align,
        vertical: valign,
        wrapText: wrap && !shrink,
        shrinkToFit: shrink,
        indent,
      };
      if (numFmt) cell.numFmt = numFmt;
      if (fill) {
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: fill },
        };
      }
      if (border) cell.border = BOX_BORDER;
    }
  };

  // ── Header block (company name / address / phone) ───────
  ws.getRow(1).height = 26.1;
  ws.getRow(2).height = 26.1;
  ws.getRow(3).height = 26.1;
  ws.getRow(4).height = 47.1;
  ws.getRow(5).height = 26.1;
  ws.getRow(6).height = 27.95;

  setCell(1, 1, 1, null); // left edge border, matches source (col A bordered, blank)
  setCell(1, 4, 14, data.company.name, {
    bold: true,
    fontName: "Arial",
    align: "center",
  });

  setCell(2, 1, 1, null);
  setCell(2, 4, 14, data.company.address, { align: "center" });

  setCell(3, 1, 1, null);
  setCell(3, 4, 14, data.company.phone, { align: "center" });

  // ── From/To Date + Branch + Ledger row ──────────────────
  setCell(4, 1, 2, "FROM DATE :", {
    bold: true,
    fontName: "Arial",
    indent: 3,
  });
  setCell(4, 3, 5, data.from_date, { numFmt: DATE_FMT, shrink: true });
  setCell(4, 6, 6, "TO DATE :", { bold: true, fontName: "Arial" });
  setCell(4, 7, 8, data.to_date, { numFmt: DATE_FMT, shrink: true });
  setCell(4, 9, 9, "Branch Name:", { bold: true, fontName: "Arial" });
  setCell(4, 10, 10, data.branch);
  setCell(4, 11, 11, "Ledger :", { bold: true, fontName: "Arial" });
  setCell(4, 12, 14, data.ledger_name);

  // ── Opening balance ──────────────────────────────────────
  setCell(5, 1, 12, "Opening Balance:", {
    bold: true,
    fontName: "Arial",
    align: "right",
  });
  setCell(5, 13, 13, data.opening_balance, {
    align: "center",
    numFmt: NUM_FMT,
    shrink: true,
  });
  setCell(5, 14, 15, 0, { align: "right", numFmt: NUM_FMT, shrink: true });

  // ── Table header ─────────────────────────────────────────
  setCell(6, COL.TRANS_ID, COL.TRANS_ID, "Trans Id", {
    bold: true,
    fontName: "Arial",
  });
  setCell(6, COL.DATE_START, COL.DATE_END, "Trans Date", {
    bold: true,
    fontName: "Arial",
  });
  setCell(6, COL.LEDGER_START, COL.LEDGER_END, "From Or To Ledger", {
    bold: true,
    fontName: "Arial",
  });
  setCell(6, COL.COMMENT_START, COL.COMMENT_END, "Comments", {
    bold: true,
    fontName: "Arial",
    align: "center",
  });
  setCell(6, COL.DEBIT, COL.DEBIT, "Debit", {
    bold: true,
    fontName: "Arial",
    align: "right",
  });
  setCell(6, COL.CREDIT, COL.CREDIT, "Credit", {
    bold: true,
    fontName: "Arial",
    align: "right",
  });
  setCell(6, COL.BALANCE, COL.BALANCE, "Balance", {
    bold: true,
    fontName: "Arial",
    align: "right",
    fill: BALANCE_FILL,
  });

  // ── Data rows ────────────────────────────────────────────
  let r = 7;
  data.transactions.forEach((t, idx) => {
    ws.getRow(r).height = 27;

    setCell(r, COL.TRANS_ID, COL.TRANS_ID, t.trans_id, {
      numFmt: NUM_FMT,
      shrink: true,
    });
    setCell(r, COL.DATE_START, COL.DATE_END, t.trans_date, {
      numFmt: DATE_FMT,
      shrink: true,
    });
    setCell(r, COL.LEDGER_START, COL.LEDGER_END, t.ledger);
    setCell(r, COL.COMMENT_START, COL.COMMENT_END, t.comment, {
      align: "center",
    });
    setCell(r, COL.DEBIT, COL.DEBIT, t.debit, {
      align: "right",
      numFmt: NUM_FMT,
      shrink: true,
    });
    setCell(r, COL.CREDIT, COL.CREDIT, t.credit, {
      align: "right",
      numFmt: NUM_FMT,
      shrink: true,
    });

    // Balance column: live Excel formula (chained from previous row),
    // green fill, Times New Roman font — exactly like Cash.xlsx
    const balanceFormula =
      idx === 0 ? `M5+M${r}-N${r}` : `+O${r - 1}+M${r}-N${r}`;
    setCell(
      r,
      COL.BALANCE,
      COL.BALANCE,
      { formula: balanceFormula },
      {
        align: "right",
        numFmt: NUM_FMT,
        fontName: "Times New Roman",
        fill: BALANCE_FILL,
      },
    );
    r++;
  });

  // ── Total row ────────────────────────────────────────────
  setCell(r, 1, 12, "Total :", {
    bold: true,
    fontName: "Arial",
    align: "right",
  });
  setCell(r, COL.DEBIT, COL.DEBIT, data.total_debit, {
    align: "right",
    numFmt: NUM_FMT,
  });
  setCell(r, COL.CREDIT, COL.CREDIT, data.total_credit, {
    align: "right",
    numFmt: NUM_FMT,
  });
  setCell(r, COL.BALANCE, COL.BALANCE, null, { fill: BALANCE_FILL });
  r++;

  // ── Closing balance row ──────────────────────────────────
  setCell(r, 1, 12, "Closing Balance:", {
    bold: true,
    fontName: "Arial",
    align: "right",
  });
  setCell(r, COL.DEBIT, COL.DEBIT, data.closing_balance, {
    align: "right",
    numFmt: NUM_FMT,
  });
  setCell(r, COL.CREDIT, COL.CREDIT, 0, {
    align: "right",
    numFmt: NUM_FMT,
  });
  setCell(r, COL.BALANCE, COL.BALANCE, null, { fill: BALANCE_FILL });

  // ── Build workbook ───────────────────────────────────────
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const filename = `${data.branch}_${data.ledger_name}_Ledger.xlsx`;

  if (returnBlob) return { success: true, data: { blob, filename } };

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);

  return { success: true };
};

export default generateGeneralLedgerXLS;
