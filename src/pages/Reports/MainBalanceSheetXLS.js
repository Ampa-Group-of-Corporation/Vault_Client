import ExcelJS from "exceljs";
import moment from "moment";

const FONT_NAME = "Times New Roman";
const THIN = { style: "thin" };
const MEDIUM = { style: "medium" };
const NUM_FMT = "#,##0";

// ---- PADDING SETTINGS ----
const PAD_X = 1; // left / right padding (indent level)
const CENTER_PAD = "\u00A0\u00A0"; // padding for centered text
const LINE_H = 1.4; // line height = font size * LINE_H
const PAD_V = 10; // extra top + bottom padding (points) for wrapped text

const toNum = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

// 1,00,00,000 style (Indian grouping)
const inr = (v) => toNum(v).toLocaleString("en-IN");

const fmtDate = (d) => (d ? moment(d).format("DD.MM.YYYY") : "");

async function buildMainBalanceSheetWorkbook(d) {
  const workbook = new ExcelJS.Workbook();
  const ws = workbook.addWorksheet("MAIN BAL", {
    properties: { defaultColWidth: 9.14, defaultRowHeight: 15.75 },
    pageSetup: {
      paperSize: 9, // A4
      orientation: "landscape",
      scale: 70, // keeps each of the 4 sections on its own page
      fitToPage: false,
      horizontalCentered: true,
      margins: {
        left: 0.24,
        right: 0.21,
        top: 0.51,
        bottom: 0.53,
        header: 0.3,
        footer: 0.3,
      },
      printArea: "A$2:Q$142",
    },
  });

  const columnWidths = {
    A: 3.57,
    B: 9.14,
    C: 9.14,
    D: 11.29,
    E: 13.71,
    F: 15.86,
    G: 2.86,
    H: 15.57,
    I: 3.57,
    J: 3.57,
    K: 10.86,
    L: 9.57,
    M: 19.43,
    N: 17.43,
    O: 2.86,
    P: 14.71,
    Q: 3.43,
  };
  Object.entries(columnWidths).forEach(([col, w]) => {
    ws.getColumn(col).width = w;
  });

  // ---------------------------------------------------------------
  // ROW HEIGHTS (with vertical padding so nothing overlaps)
  // wrapped cells are auto-checked again at the end (see fitWrappedRows)
  // ---------------------------------------------------------------
  const rowHeights = {
    // ---- page 1 ----
    1: 27,
    2: 24,
    3: 17.25,
    4: 24,
    5: 14.25,
    6: 24,
    7: 24,
    8: 6,
    9: 24,
    10: 24,
    11: 24,
    12: 10.5,
    13: 24,
    14: 6,
    15: 24,
    16: 14.25,
    17: 32.25,
    18: 44,
    19: 21,
    20: 44,
    21: 6,
    22: 34.5,
    23: 4.5,
    24: 60,
    25: 7.5,
    26: 44,
    27: 9,
    28: 24,
    29: 6.75,
    30: 21.75,
    31: 6,
    32: 33.75,
    33: 8,
    34: 8,
    35: 8,
    36: 8,
    // ---- page 2 ----
    37: 24,
    38: 17.25,
    39: 26,
    40: 24,
    41: 33,
    42: 8,
    43: 33,
    44: 8,
    45: 33,
    46: 8,
    47: 33,
    48: 8,
    49: 16.5,
    50: 10,
    51: 10,
    52: 26,
    53: 8,
    54: 24,
    55: 8,
    56: 24,
    57: 24,
    58: 8,
    59: 24,
    60: 21,
    61: 21,
    62: 21,
    63: 21,
    64: 21,
    65: 21,
    66: 21,
    67: 21,
    68: 21,
    69: 9,
    70: 9,
    71: 9,
    72: 9,
    73: 9,
    74: 9,
    75: 9,
    76: 9,
    77: 9,
    // ---- page 3 ----
    78: 24,
    79: 15.75,
    80: 26,
    82: 24,
    84: 20,
    85: 48,
    86: 10,
    87: 22,
    88: 22,
    89: 22,
    90: 22,
    91: 22,
    92: 22,
    93: 22,
    95: 27.75,
    // ---- page 4 ----
    111: 24,
    112: 15.75,
    113: 33.75,
    115: 22,
    116: 22,
    121: 24,
    124: 16.5,
    128: 32.25,
    130: 22,
    131: 22,
    132: 22,
    133: 22,
    139: 24,
    142: 16.5,
  };
  for (let r = 1; r <= 142; r++) {
    ws.getRow(r).height = rowHeights[r] ?? 15.75;
  }

  // wrapped cells are collected here, then row heights are auto-fitted
  const wrapCells = [];

  const put = (
    addr,
    value,
    {
      size = 12,
      bold = false,
      h,
      v = "center",
      wrap = false,
      shrink = false,
      indent,
      fmt,
    } = {},
  ) => {
    const cell = ws.getCell(addr);
    const horizontal = h ?? "left";

    // padding for centered text (Excel ignores indent when centered)
    let val = value;
    if (
      horizontal === "center" &&
      typeof val === "string" &&
      val.trim().length > 3
    ) {
      val = `${CENTER_PAD}${val.trim()}${CENTER_PAD}`;
    }
    cell.value = val;

    cell.font = { name: FONT_NAME, size, bold };
    const alignment = { vertical: v, horizontal };
    // left / right aligned cells get indent padding
    const pad = indent ?? (horizontal === "center" ? 0 : PAD_X);
    if (pad) alignment.indent = pad;
    if (wrap) alignment.wrapText = true;
    if (shrink && !wrap) alignment.shrinkToFit = true;
    cell.alignment = alignment;
    if (fmt) cell.numFmt = fmt;

    if (wrap && typeof val === "string") {
      wrapCells.push({ addr, text: val, size, indent: pad });
    }
    return cell;
  };

  const merge = (range) => ws.mergeCells(range);

  const colNo = (letter) => ws.getColumn(letter).number;

  const addBorder = (cell, side, style) => {
    cell.border = { ...(cell.border || {}), [side]: style };
  };

  // vertical line on the right edge of column `letter` for rows r1..r2
  const vline = (letter, r1, r2, style = THIN) => {
    const c = colNo(letter);
    for (let r = r1; r <= r2; r++) {
      addBorder(ws.getCell(r, c), "right", style);
      addBorder(ws.getCell(r, c + 1), "left", style);
    }
  };

  // horizontal line on the bottom edge of `row` for columns c1..c2 (letters)
  const hline = (row, c1, c2, style = THIN) => {
    for (let c = colNo(c1); c <= colNo(c2); c++) {
      addBorder(ws.getCell(row, c), "bottom", style);
      addBorder(ws.getCell(row + 1, c), "top", style);
    }
  };

  // outer box of a rectangular range
  const outline = (c1, r1, c2, r2, style = MEDIUM, sides = "ltrb") => {
    const a = colNo(c1);
    const b = colNo(c2);
    for (let r = r1; r <= r2; r++) {
      if (sides.includes("l")) addBorder(ws.getCell(r, a), "left", style);
      if (sides.includes("r")) addBorder(ws.getCell(r, b), "right", style);
    }
    for (let c = a; c <= b; c++) {
      if (sides.includes("t")) addBorder(ws.getCell(r1, c), "top", style);
      if (sides.includes("b")) addBorder(ws.getCell(r2, c), "bottom", style);
    }
  };

  // diagonal slash (bottom-left -> top-right) across a cell / merged block.
  // For a merged block, set it on the top-left (master) cell only.
  const slash = (addr, style = THIN) => {
    addBorder(ws.getCell(addr), "diagonal", { up: true, ...style });
  };

  // number cell: value or {formula,result}
  const money = (addr, value, opts = {}) =>
    put(addr, value, { h: "right", fmt: NUM_FMT, ...opts });

  const dash = (addr, opts = {}) =>
    put(addr, "-", { h: "center", fmt: NUM_FMT, ...opts });

  const MERGES = [
    "A1:P1",
    "A2:P2",
    "A4:Q4",
    "A6:Q6",
    "A7:Q7",
    // header block - merged so long text stays inside its own area
    "A9:J9",
    "K9:Q9",
    "A10:J10",
    "L10:Q10",
    "K11:L11",
    "M11:Q11",
    "A13:J13",
    "K13:Q13",
    "K15:Q15",
    // table 1
    "A17:Q17",
    "A18:E18",
    "F18:G18",
    "H18:I18",
    "J18:M18",
    "N18:O18",
    "P18:Q18",
    "B20:E20",
    "B22:E22",
    "B24:E24",
    "B26:E26",
    "K20:M20",
    "K22:M22",
    "K24:M24",
    "K26:M26", // NEW - "Dividend paid" no longer wraps in a narrow cell
    "K28:M28", // NEW - "Round off A/c"
    "A32:E32",
    "K32:M32",
    // page 2
    "A37:Q37",
    "A39:Q39",
    "A40:O40",
    "P40:Q40",
    "B41:N41",
    "B43:N43",
    "B45:N45",
    "B47:N47",
    "P42:Q48", // NEW - slash box (amount field) for items 3 & 4
    "A52:Q52",
    "B54:N54",
    "B56:N56",
    "B57:N57",
    "P57:Q57",
    "B59:N59",
    "B60:N60",
    "B61:N61",
    "B62:N62",
    "B63:N63",
    "B64:N64",
    "B65:N65",
    "B66:N66",
    "B67:N67",
    // page 3
    "A78:Q78",
    "A80:Q80",
    "A82:G82",
    "H82:I82",
    "K82:O82",
    "P82:Q82",
    "B85:G85",
    "K85:O85",
    "P60:Q67",
    "K87:O87",
    "K88:O88",
    "K89:O89",
    "K90:O90",
    "L91:M91",
    "K93:O93",
    "F95:G95",
    "N95:O95",
    // page 4
    "A111:Q111",
    "A113:Q113",
    "C115:P116",
    "A128:Q128",
    "A130:Q133",
    "N139:Q139",
  ];
  // top-left address -> bottom-right address (used by the row height fitter)
  const mergeMap = {};
  MERGES.forEach((range) => {
    const [a, b] = range.split(":");
    mergeMap[a] = b;
    merge(range);
  });

  // ===============================================================
  // PAGE 1
  // ===============================================================
  put(
    "A1",
    "THIS IS NOT PRINT : NOTE : GENERAL FORM - TOTALY FOUR PAGES TO BE FILLED UP FOR THIS FORM",
    { size: 16, bold: true, h: "center", v: "bottom", shrink: true },
  );
  put("A2", 1, { size: 15, h: "center", v: "bottom" });
  put("A4", "Form No.XXI", { size: 15, bold: true, h: "center", v: "bottom" });
  put(
    "A6",
    "Statement of Receipts and Expenditure account and Statements showing the Assets and Liabilities Under Rule 28 (2) of the",
    { h: "center", v: "bottom", shrink: true },
  );
  put(
    "A7",
    "                                                                                      Tamil Nadu Chit Funds Rules 1984 framed under Central Chit Funds Act. 40/82.",
    { h: "left", v: "bottom", shrink: true },
  );

  put(
    "A9",
    "Office where the Chit is registered : Deputy Register of Chits, Mayiladuturai.",
    { v: "bottom", shrink: true },
  );
  put(
    "K9",
    `Registration No, and date of the Chit : ${d.registrationNo}   Dt. ${d.registrationDate}`,
    { v: "bottom", shrink: true },
  );
  put(
    "A10",
    `Date on which the Balance Sheet was prepared : ${d.balanceSheetDate}`,
    { v: "bottom", shrink: true },
  );
  put("K10", "Name of ", { v: "bottom" });
  put("L10", d.foremanName, { v: "bottom", shrink: true });
  put("K11", "the Foreman     :", { v: "bottom", shrink: true });
  put("M11", d.foremanPlace, { v: "bottom", shrink: true });
  put(
    "A13",
    `Number of instalments conducted till date of Balance Sheet :  ${d.installmentsConducted}`,
    { v: "bottom", shrink: true },
  );
  put("K13", `Chit Amount     : Rs. ${inr(d.chitAmount)}/-`, {
    v: "bottom",
    shrink: true,
  });
  put("K15", `No. of instalments  : ${d.noOfInstallments}`, {
    v: "bottom",
    shrink: true,
  });

  // ---- 1. RECEIPTS AND EXPENDITURE ----
  put(
    "A17",
    `1.RECEIPTS AND EXPENDITURE                   Monthly Rs. ${inr(d.monthlyAmount)}/-                         GROUP NO :  ${d.groupNo}`,
    { size: 15, bold: true, h: "center", shrink: true },
  );

  put("A18", "RECEIPTS", { h: "center" });
  put("F18", "Total Including Previous year", { h: "center", wrap: true });
  put("H18", "Current year", { h: "center", wrap: true });
  put("J18", "EXPENDITURE", { h: "center" });
  put("N18", "Total Including Previous year", { h: "center", wrap: true });
  put("P18", "Current year", { h: "center", wrap: true });
  ["F19", "H19", "N19", "P19"].forEach((a) => put(a, "Rs", { h: "center" }));
  ["G19", "I19", "O19", "Q19"].forEach((a) => put(a, "Ps", { h: "center" }));

  const recPrevRows123 =
    toNum(d.receipts.previous.subscription) +
    toNum(d.receipts.previous.dividend) +
    toNum(d.receipts.previous.penalty);
  const expPrevAll =
    toNum(d.expenditure.previous.prize) +
    toNum(d.expenditure.previous.commission) +
    toNum(d.expenditure.previous.interest) +
    toNum(d.expenditure.previous.dividendPaid) +
    toNum(d.expenditure.previous.roundOff);
  const foremanRecPrizeAmt = expPrevAll - recPrevRows123;

  // Same calculation for the "Current year" column
  const recCurRows123 =
    toNum(d.receipts.current.subscription) +
    toNum(d.receipts.current.dividend) +
    toNum(d.receipts.current.penalty);
  const expCurAll =
    toNum(d.expenditure.current.prize) +
    toNum(d.expenditure.current.commission) +
    toNum(d.expenditure.current.interest) +
    toNum(d.expenditure.current.dividendPaid) +
    toNum(d.expenditure.current.roundOff);
  const foremanRecPrizeAmtCur = expCurAll - recCurRows123;

  const receipts = [
    {
      row: 20,
      label:
        "Subscription paid by the prized and non-prized subscribers including the Foreman",
      prev: d.receipts.previous.subscription,
      cur: d.receipts.current.subscription,
    },
    {
      row: 22,
      label: "Receipt under dividend",
      prev: d.receipts.previous.dividend,
      cur: d.receipts.current.dividend,
    },
    {
      row: 24,
      label: "Interest realised from the subscribers",
      prev: d.receipts.previous.penalty,
      cur: d.receipts.current.penalty,
    },
    {
      row: 26,
      label: "Amount Contributed by the Foreman for payment of prize amount.",
      prev: foremanRecPrizeAmt,
      cur: foremanRecPrizeAmtCur,
    },
  ];
  receipts.forEach(({ row, label, prev, cur }, i) => {
    put(`A${row}`, `${i + 1}.`, { h: "center", v: "center", fmt: "@" });
    put(`B${row}`, label, { h: "left", v: "center", wrap: true });
    money(`F${row}`, prev);
    dash(`G${row}`);
    money(`H${row}`, cur);
    dash(`I${row}`);
  });

  // ---------------------------------------------------------------
  // RIGHT SIDE - EXPENDITURE
  //   N = previous_year (Total Including Previous year)
  //   P = current_year
  // ---------------------------------------------------------------
  const expenditure = [
    {
      row: 20,
      label: "Prized amount disbursed to prized subscribers",
      prev: d.expenditure.previous.prize,
      cur: d.expenditure.current.prize,
    },
    {
      row: 22,
      label: "Foreman's Commission",
      prev: d.expenditure.previous.commission,
      cur: d.expenditure.current.commission,
    },
    {
      row: 24,
      label:
        "Amounts on account of interest realised for delayed payment & forefeited dividend ",
      prev: d.expenditure.previous.interest,
      cur: d.expenditure.current.interest,
    },
    {
      row: 26,
      label: "Dividend paid",
      prev: d.expenditure.previous.dividendPaid,
      cur: d.expenditure.current.dividendPaid,
    },
    {
      row: 28,
      label: "Round off A/c",
      prev: d.expenditure.previous.roundOff,
      cur: d.expenditure.current.roundOff,
    },
  ];
  expenditure.forEach(({ row, label, prev, cur }, i) => {
    put(`J${row}`, `${i + 1}.`, { h: "center", v: "center", fmt: "@" });
    put(`K${row}`, label, { h: "left", v: "center", wrap: true });
    money(`N${row}`, prev);
    dash(`O${row}`);
    money(`P${row}`, cur);
    dash(`Q${row}`);
  });

  // ---------------------------------------------------------------
  // Grand totals - each side is summed on its own
  // ---------------------------------------------------------------
  const sumOf = (list, key) => list.reduce((s, x) => s + toNum(x[key]), 0);
  const recPrevTotal = sumOf(receipts, "prev");
  const recCurTotal = sumOf(receipts, "cur");
  const expPrevTotal = sumOf(expenditure, "prev");
  const expCurTotal = sumOf(expenditure, "cur");

  put("A32", "Grand Total", { bold: true, h: "right" });
  money(
    "F32",
    { formula: "SUM(F20:F31)", result: recPrevTotal },
    { bold: true },
  );
  dash("G32", { bold: true });
  money(
    "H32",
    { formula: "SUM(H20:H31)", result: recCurTotal },
    { bold: true },
  );
  dash("I32", { bold: true });
  put("K32", "Grand Total", { bold: true, h: "right" });
  money(
    "N32",
    { formula: "SUM(N20:N31)", result: expPrevTotal },
    { bold: true },
  );
  dash("O32", { bold: true });
  money(
    "P32",
    { formula: "SUM(P20:P31)", result: expCurTotal },
    { bold: true },
  );
  dash("Q32", { bold: true });

  // ===============================================================
  // PAGE 2
  // ===============================================================
  put("A37", 2, { size: 15, h: "center", v: "bottom" });
  put("A39", "III. DETAILS OF INVESTMENTS ", {
    size: 15,
    bold: true,
    h: "center",
  });
  put("A40", "RECEIPTS", {
    bold: true,
    h: "center",
    v: "center",
  });
  put("P40", "AMOUNT", { bold: true, h: "center", v: "center" });
  put("P41", "Rs.", { v: "center", h: "center" });
  put("Q41", "Ps.", { v: "center", h: "center" });

  const investments = [
    [
      41,
      "1.",
      "Investment made on account of failure on the part of prized subscribers to receive the prize amount due to them ",
    ],
    [
      43,
      "2.",
      "Investment made on account of lump-sum collection made from defaulter prized subscribers",
    ],
    [
      45,
      "3.",
      "Amount deposited for payment to non-prized defaulter subscribers",
    ],
    [
      47,
      "4.",
      "Investments on account of other items of the Chit (Details to be annexed) (Deposit of one chit amount for conduction of the chit)",
    ],
  ];
  investments.forEach(([row, no, text]) => {
    put(`A${row}`, no, { h: "center", v: "center", fmt: "@" });
    put(`B${row}`, text, { v: "center", wrap: true });
  });

  put("A52", "IV. ASSESSMENT OF VALUE OF INVESTMENT", {
    size: 15,
    bold: true,
    h: "center",
  });
  put("A54", "1.", { h: "center", v: "center", fmt: "@" });
  put("B54", "Investment in Pass Book Account Number", {
    v: "center",
    shrink: true,
  });
  put("A56", "2.", { h: "center", v: "center", fmt: "@" });
  put(
    "B56",
    "Amount due from the future instalments of the chit as per bonds etc., obtained for ………………instalments of chit including the arrears of",
    { v: "center", shrink: true },
  );
  put(
    "B57",
    "Rs.____________________ due on account of defaulting instalments from defaulters.",
    { v: "center", shrink: true },
  );
  put("P57", "AMOUNT", { bold: true, h: "center", v: "center" });
  put("A59", "3.", { h: "center", v: "center", fmt: "@" });
  put(
    "B59",
    "Balance of contributions due from the Foreman on account of prize amount received by him",
    { v: "center", shrink: true },
  );
  put("P59", "Rs.", { v: "center", h: "center" });
  put("Q59", "Ps.", { v: "center", h: "center" });

  const notes = [
    [
      60,
      "Note:-  To facilitate audit of Balance Sheets, the folowing statements of details should be annexed by the Foreman to the Balance Sheet:",
    ],
    [
      61,
      "    (i) Statement of details of receipts under expenditure for each instalment",
    ],
    [62, "    (ii) Of disbursement"],
    [63, "   (iii) Of the prize amount in respect of each instalment and  "],
    [
      64,
      "   (iv) Statement of details of arrears due on the date of preparation of the Balance Sheet from the prized and non-prized Subscribers ",
    ],
    [65, "          Particulars of documents to entered here."],
    [
      66,
      "          Security offered by the Foreman, hypothecation bonds, executed under section 20 of the Act. And hypothecation bonds etc., obtained from the prized",
    ],
    [67, "subscribers under section 31 of the Act.,"],
  ];
  notes.forEach(([row, text]) =>
    put(`B${row}`, text, { v: "center", shrink: true }),
  );
  put("N68", "Total", { h: "center", v: "center" });

  // ===============================================================
  // PAGE 3
  // ===============================================================
  put("A78", 3, { size: 15, h: "center", v: "bottom" });
  put("A80", "II.STATEMENTS OF ASSETS AND LIABILITIES", {
    size: 15,
    bold: true,
    h: "center",
  });
  put("A82", "ASSETS", { bold: true, h: "center", v: "center" });
  put("H82", "AMOUNT", { bold: true, h: "center", v: "center" });
  put("K82", "LIABILITIES", { bold: true, h: "center", v: "center" });
  put("P82", "AMOUNT", { bold: true, h: "center", v: "center" });
  put("P84", "Rs.", { v: "center", h: "center" });
  put("Q84", "Ps.", { v: "center", h: "center" });

  const liabTotal =
    toNum(foremanRecPrizeAmtCur) +
    toNum(d.excessCollection) +
    toNum(d.expenditure.current.roundOff);

  // assets
  put("A85", "1.", { h: "center", v: "top", fmt: "@" });
  put(
    "B85",
    "Amounts due on account of arrears of subscription due from prized subscribers and non-prized subscribers",
    { h: "left", v: "top", wrap: true },
  );
  money("H85", { formula: "P95", result: liabTotal }, { v: "top" });
  dash("I85", { v: "top" });

  // liabilities
  put("J85", "1.", { h: "center", v: "top", fmt: "@" });
  put(
    "K85",
    "The amounts due to the foreman towards contributions made by him for payment of prize amount",
    { h: "left", v: "top", wrap: true },
  );
  money("P85", foremanRecPrizeAmtCur, { v: "top" });
  dash("Q85", { v: "top" });

  put("J87", "2.", { h: "center", v: "center", fmt: "@" });
  put("K87", "Other items (Details to be annexed", {
    v: "center",
    shrink: true,
  });
  put("K88", "(i) investment with interest", { v: "center", shrink: true });
  put("K89", "To be paid :- Excess amount paid by subscribers….", {
    v: "center",
    shrink: true,
  });
  money("P89", d.excessCollection);
  dash("Q89");
  put("K90", "To be adjusted :- Excess amount paid by subscribers", {
    v: "center",
    shrink: true,
  });
  dash("Q90");
  put("L91", "for future instalments", {
    h: "center",
    v: "center",
    shrink: true,
  });

  put("J93", "3.", { h: "center", v: "center", fmt: "@" });
  put("K93", "Round off A/c ", { v: "center", shrink: true });
  money("P93", d.expenditure.current.roundOff);
  dash("Q93");

  put("F95", "TOTAL", { bold: true, h: "right" });
  money("H95", { formula: "H85", result: liabTotal }, { bold: true });
  dash("I95", { bold: true });
  put("N95", "TOTAL", { bold: true, h: "right" });
  money("P95", { formula: "SUM(P85:P94)", result: liabTotal }, { bold: true });
  dash("Q95", { bold: true });

  // ===============================================================
  // PAGE 4
  // ===============================================================
  put("A111", 4, { size: 15, h: "center", v: "bottom" });
  put("A113", "V.CERTIFICATE BY FOREMAN", {
    size: 15,
    bold: true,
    h: "center",
  });
  put(
    "C115",
    "I/We certify that this Balance Sheet has been prepared Correctly and that it contains a true and completed statement of the affairs of the Chit.",
    { v: "top", wrap: true },
  );
  put("B121", `Date : ${d.balanceSheetDate}`, { bold: true, v: "center" });
  put("N121", "Authorised Officer", { bold: true, v: "center" });

  put("A128", "VI. CERTIFICATE BY AUDITORS", { bold: true, h: "center" });

  // FIX: registrationDate is already "DD.MM.YYYY" text, so parse it with that
  // format (before it printed "Invalid date")
  const regYear = moment(d.registrationDate, "DD.MM.YYYY").isValid()
    ? moment(d.registrationDate, "DD.MM.YYYY").format("YYYY")
    : "";

  // The three auditor lines are ONE wrapped paragraph (A130:Q133)
  put(
    "A130",
    `Certified that we have examined the Chit Books and Records maintained in respect of the Chit Rs.${inr(d.chitAmount)}/- agreement of which have been registered in the office of the Deputy Register of Chits, Mayiladuturai as Number ${String(d.registrationNo)}/${regYear} conducted by Foreman. ${toTitle(d.foremanName)}., Mayiladuturai and have verified the entries in the Balance sheet with Accounts. The Balance Sheet is drawn up in confirmity with the provisions of the Chit Funds Act. 40/1982 and the rules framed thereunder.`,
    { v: "top", wrap: true, indent: 2 },
  );
  put("A139", "Date :", { bold: true, v: "center", indent: 2 });
  put("N139", "Name and Signature of the Auditor", {
    bold: true,
    v: "center",
    shrink: true,
  });

  // ===============================================================
  // AUTO-FIT ROW HEIGHTS FOR WRAPPED TEXT (prevents overlapping text)
  // ===============================================================
  const parseAddr = (a) => {
    const m = /^([A-Z]+)(\d+)$/.exec(a);
    return { col: m[1], row: Number(m[2]) };
  };

  // total width (in Excel width units) of a cell or its merged range
  const spanWidth = (addr) => {
    const end = mergeMap[addr] ?? addr;
    const s = parseAddr(addr);
    const e = parseAddr(end);
    if (s.row !== e.row) return null; // multi-row merges have fixed heights
    let w = 0;
    for (let c = colNo(s.col); c <= colNo(e.col); c++) {
      w += ws.getColumn(c).width || 9.14;
    }
    return w;
  };

  wrapCells.forEach(({ addr, text, size, indent }) => {
    const w = spanWidth(addr);
    if (!w) return;
    const charsPerLine = Math.max(1, (w - indent * 1.5 - 1) * 1.1 * 0.92);
    const lines = Math.max(1, Math.ceil(text.trim().length / charsPerLine));
    const needed = lines * size * LINE_H + PAD_V;
    const row = ws.getRow(parseAddr(addr).row);
    if (!row.height || row.height < needed) row.height = needed;
  });

  // ===============================================================
  // BORDERS (applied last so merged cells keep them)
  // ===============================================================

  // ---- page 1 table: A17:Q32 ----
  // inner vertical lines
  ["E", "G", "I", "M", "O"].forEach((c) => vline(c, 18, 18));
  ["E", "F", "G", "H", "I", "M", "N", "O", "P"].forEach((c) =>
    vline(c, 19, 32),
  );
  hline(19, "A", "Q"); // under Rs / Ps row
  hline(31, "A", "Q", MEDIUM); // above grand total
  outline("A", 17, "Q", 17, MEDIUM); // title box
  outline("A", 18, "Q", 32, MEDIUM, "lrb"); // table frame

  // ---- page 2: III. DETAILS OF INVESTMENTS ----
  vline("O", 40, 49);
  vline("P", 40, 49);
  vline("Q", 40, 49);
  hline(48, "P", "Q");
  hline(49, "A", "Q", MEDIUM);

  // diagonal slash across the amount field of items 3 & 4 (P45:Q48 merged)
  slash("P45");

  // ---- page 2: IV. ASSESSMENT ----
  vline("O", 57, 68);
  vline("P", 57, 68);
  vline("Q", 57, 68);
  hline(67, "P", "Q");
  hline(68, "A", "Q", MEDIUM);

  slash("P60");

  // ---- page 3: assets & liabilities ----
  ["G", "I", "J", "O", "P"].forEach((c) => vline(c, 85, 95));
  hline(94, "H", "J");
  hline(94, "P", "Q");
  hline(95, "A", "Q", MEDIUM);

  // ---- page 4: line under foreman certificate ----
  hline(124, "A", "Q", MEDIUM);

  // ---------------------------------------------------------------
  // Manual page breaks - 4 pages (rows 2-36, 37-77, 78-110, 111-142)
  // ---------------------------------------------------------------
  [36, 77, 110].forEach((r) => ws.getRow(r).addPageBreak());

  return workbook;
}

function toTitle(name) {
  // "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD." -> "The Mayavaram Financial Chit Corporation Ltd"
  return String(name || "")
    .replace(/[.,\s]+$/, "")
    .toLowerCase()
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

const mapReceiptYear = (y) => ({
  subscription: toNum(y?.subscription_receipts),
  dividend: toNum(y?.dividend_receipts),
  // API spelling is "panalty_amount"; "penalty_amount" is accepted too
  penalty: toNum(y?.panalty_amount ?? y?.penalty_amount),
  foreman: toNum(y?.foreman_contribution),
});

const mapExpenditureYear = (y) => ({
  prize: toNum(y?.prize_disbursed),
  commission: toNum(y?.foreman_commission),
  interest: toNum(y?.interest_and_forfeited_dividend),
  dividendPaid: toNum(y?.dividend_paid),
  roundOff: toNum(y?.round_off),
});

export async function generateMainBalanceSheet(
  apiData,
  formData,
  returnBlob = false,
) {
  const bs = apiData?.balance_sheet || {};
  const monthly = toNum(apiData?.monthly_due);
  const duration = toNum(apiData?.duration);

  const d = {
    // ---- header fields ----
    registrationNo: apiData?.registration_no ?? "",
    registrationDate: fmtDate(apiData?.registration_date),
    balanceSheetDate: fmtDate(
      formData?.balance_sheet_date ??
        apiData?.balance_sheet_date ??
        apiData?.to_date ??
        new Date(),
    ),
    foremanName: "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD.,",
    foremanPlace: "MAYILADUTURAI",
    chitAmount: apiData?.chit_value ?? monthly * duration,
    noOfInstallments: apiData?.duration ?? "",
    installmentsConducted:
      apiData?.months !== undefined && apiData?.months !== null
        ? toNum(apiData.months)
        : (apiData?.installments_conducted ?? apiData?.data?.length ?? ""),
    monthlyAmount: monthly,
    groupNo: apiData?.chit_id ?? "",

    // ---- Receipts & Expenditure (previous year / current year) ----
    receipts: {
      previous: mapReceiptYear(apiData?.receipts?.previous_year),
      current: mapReceiptYear(apiData?.receipts?.current_year),
    },
    expenditure: {
      previous: mapExpenditureYear(apiData?.expenditure?.previous_year),
      current: mapExpenditureYear(apiData?.expenditure?.current_year),
    },

    foremanBalance: toNum(bs.foreman_balance),
    excessCollection: toNum(apiData?.total_excess),
  };

  const workbook = await buildMainBalanceSheetWorkbook(d);

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  if (returnBlob) {
    return { success: true, data: { blob, type: "xlsx" } };
  }

  const filename = `MainBalanceSheet_${formData?.chit_id || apiData?.chit_id || ""}_${new Date()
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

export default generateMainBalanceSheet;