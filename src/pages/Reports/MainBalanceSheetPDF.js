import moment from "moment";

const THIN = "1px solid #000";
const MED = "2px solid #000";
const S = 0.72;

const COLS = {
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
const LETTERS = Object.keys(COLS);
const TOTAL_W = LETTERS.reduce((s, l) => s + COLS[l], 0);
const colIdx = (l) => LETTERS.indexOf(l);

// columns narrower than this (e.g. the "Ps" columns) get no side padding
// and never wrap, so "Ps" always stays on ONE line
const NARROW_COL = 4.5;

const toNum = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

const inr = (v) => toNum(v).toLocaleString("en-IN");

const money = (v) => {
  const n = Math.round(toNum(v));
  return (n === 0 ? 0 : n).toLocaleString("en-IN");
};

const fmtDate = (d) => (d ? moment(d).format("DD.MM.YYYY") : "");

const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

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

const cell = (from, to, html = "", o = {}) => ({ from, to, html, ...o });

const PT = (h) => `${(h * S).toFixed(2)}pt`;

// Row builder.
//   cell options : a (l/c/r), b, size, v, pre, bt, bb,
//                  rs  = rowspan, cls = extra CSS class
//   row options  : vset, frame, bt, bb, spacer,
//                  skip = columns already covered by a rowspan from a row above
const tr = (h, cells = [], o = {}) => {
  const {
    vset = [],
    frame = false,
    bt = "",
    bb = "",
    spacer = false,
    skip = [],
  } = o;
  const byStart = {};
  cells.forEach((c) => {
    byStart[colIdx(c.from)] = c;
  });

  let html = "";
  let i = 0;
  while (i < LETTERS.length) {
    // this column is covered by a rowspan cell above -> emit nothing
    if (skip.includes(LETTERS[i])) {
      i++;
      continue;
    }

    const c = byStart[i] || { from: LETTERS[i], to: LETTERS[i], html: "" };
    const j = colIdx(c.to);
    const span = j - i + 1;
    const st = [];

    if (c.a)
      st.push(`text-align:${{ l: "left", c: "center", r: "right" }[c.a]}`);
    if (c.b) st.push("font-weight:bold");
    if (c.size) st.push(`font-size:${c.size}pt`);
    if (c.v) st.push(`vertical-align:${c.v}`);
    if (c.pre) st.push("white-space:pre-wrap");

    // FIX: narrow single columns ("Ps", "-", ...) -> no side padding + no wrap
    // so the text stays on one line instead of breaking into "P" / "s"
    if (span === 1 && COLS[LETTERS[i]] < NARROW_COL) {
      st.push("padding:2px 0");
      st.push("white-space:nowrap");
      st.push("overflow-wrap:normal");
      st.push("word-break:keep-all");
    }

    // borders (later declarations win)
    if (vset.includes(LETTERS[j])) st.push(`border-right:${THIN}`);
    if (frame && i === 0) st.push(`border-left:${MED}`);
    if (frame && j === LETTERS.length - 1) st.push(`border-right:${MED}`);
    const top = c.bt ?? bt;
    const bot = c.bb ?? bb;
    if (top) st.push(`border-top:${top}`);
    if (bot) st.push(`border-bottom:${bot}`);

    const rowspan = c.rs ? ` rowspan="${c.rs}"` : "";
    const klass = c.cls ? ` class="${c.cls}"` : "";
    html += `<td colspan="${span}"${rowspan}${klass} style="${st.join(";")}">${c.html}</td>`;
    i = j + 1;
  }
  return `<tr class="${spacer ? "sp" : ""}" style="height:${PT(h)}">${html}</tr>`;
};

// empty row (spacer)
const sp = (h, o = {}) => tr(h, [], { ...o, spacer: true });

const grid = (rows) => `
  <table class="grid">
    <colgroup>${LETTERS.map(
      (l) => `<col style="width:${((COLS[l] / TOTAL_W) * 100).toFixed(3)}%">`,
    ).join("")}</colgroup>
    <tbody>${rows.join("")}</tbody>
  </table>`;

const page = (rows) => `<div class="page">${grid(rows)}</div>`;

// number / dash shortcuts
const num = (col, v, o = {}) => cell(col, col, money(v), { a: "r", ...o });
const dsh = (col, o = {}) => cell(col, col, "-", { a: "c", ...o });

// diagonal "slash" box in the Rs. column (P) spanning `rows` table rows.
// `bb` = optional bottom border for the last row of the box.
const slashCell = (rows, bb) =>
  cell("P", "P", "", { cls: "slash", rs: rows, bb });

// -------------------------------------------------------------------
// Public function
// -------------------------------------------------------------------
export function generateMainBalanceSheetPDF(apiData, formData) {
  const bs = apiData?.balance_sheet || {};
  const monthly = toNum(apiData?.monthly_due);
  const duration = toNum(apiData?.duration);

  const d = {
    // ---- header fields ----
    registrationNo: apiData?.registration_no ?? "",
    registrationDate: fmtDate(apiData?.registration_date),
    registrationYear: apiData?.registration_date
      ? moment(apiData.registration_date).format("YYYY")
      : "",
    balanceSheetDate: fmtDate(apiData?.to_date ?? new Date()),
    foremanName: "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD.,",
    foremanPlace: "MAYILADUTURAI",
    // Chit amount = monthly instalment x number of instalments
    chitAmount: apiData?.chit_value ?? monthly * duration,
    noOfInstallments: apiData?.duration ?? "",
    // "months" from the API = instalments conducted till the balance sheet date
    installmentsConducted:
      apiData?.months !== undefined && apiData?.months !== null
        ? toNum(apiData.months)
        : (apiData?.installments_conducted ?? apiData?.data?.length ?? ""),
    monthlyAmount: monthly,
    groupNo: apiData?.chit_id ?? "",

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

  const recPrevRows123 =
    d.receipts.previous.subscription +
    d.receipts.previous.dividend +
    d.receipts.previous.penalty;
  const expPrevAll =
    d.expenditure.previous.prize +
    d.expenditure.previous.commission +
    d.expenditure.previous.interest +
    d.expenditure.previous.dividendPaid +
    d.expenditure.previous.roundOff;
  const foremanRecPrizeAmt = expPrevAll - recPrevRows123;

  const recCurRows123 =
    d.receipts.current.subscription +
    d.receipts.current.dividend +
    d.receipts.current.penalty;
  const expCurAll =
    d.expenditure.current.prize +
    d.expenditure.current.commission +
    d.expenditure.current.interest +
    d.expenditure.current.dividendPaid +
    d.expenditure.current.roundOff;
  const foremanRecPrizeAmtCur = expCurAll - recCurRows123;

  const receipts = [
    {
      label:
        "Subscription paid by the prized and non-prized subscribers including the Foreman",
      prev: d.receipts.previous.subscription,
      cur: d.receipts.current.subscription,
    },
    {
      label: "Receipt under dividend",
      prev: d.receipts.previous.dividend,
      cur: d.receipts.current.dividend,
    },
    {
      label: "Interest realised from the subscribers",
      prev: d.receipts.previous.penalty,
      cur: d.receipts.current.penalty,
    },
    {
      label: "Amount Contributed by the Foreman for payment of prize amount.",
      prev: foremanRecPrizeAmt,
      cur: foremanRecPrizeAmtCur,
    },
  ];

  const expenditure = [
    {
      label: "Prized amount disbursed to prized subscribers",
      prev: d.expenditure.previous.prize,
      cur: d.expenditure.current.prize,
    },
    {
      label: "Foreman's Commission",
      prev: d.expenditure.previous.commission,
      cur: d.expenditure.current.commission,
    },
    {
      label:
        "Amounts on account of interest realised for delayed payment &amp; forefeited dividend ",
      prev: d.expenditure.previous.interest,
      cur: d.expenditure.current.interest,
    },
    {
      label: "Dividend paid",
      prev: d.expenditure.previous.dividendPaid,
      cur: d.expenditure.current.dividendPaid,
    },
    {
      label: "Round off A/c",
      prev: d.expenditure.previous.roundOff,
      cur: d.expenditure.current.roundOff,
    },
  ];

  const sumOf = (list, key) => list.reduce((s, x) => s + toNum(x[key]), 0);
  const recPrevTotal = sumOf(receipts, "prev");
  const recCurTotal = sumOf(receipts, "cur");
  const expPrevTotal = sumOf(expenditure, "prev");
  const expCurTotal = sumOf(expenditure, "cur");

  const liabTotal =
    foremanRecPrizeAmtCur + d.excessCollection + d.expenditure.current.roundOff;

  const bodyV = ["E", "F", "G", "H", "I", "M", "N", "O", "P"];
  const T = { vset: bodyV, frame: true }; // table body rows

  // one numbered row of the Receipts / Expenditure table
  const dataRow = (h, i, left, right) =>
    tr(
      h,
      [
        ...(left
          ? [
              cell("A", "A", `${i}.`, { a: "c" }),
              cell("B", "E", esc(left.label), { a: "l" }),
              num("F", left.prev),
              dsh("G"),
              num("H", left.cur),
              dsh("I"),
            ]
          : []),
        ...(right
          ? [
              cell("J", "J", `${i}.`, { a: "c" }),
              cell("K", "M", right.label, { a: "l" }),
              num("N", right.prev),
              dsh("O"),
              num("P", right.cur),
              dsh("Q"),
            ]
          : []),
      ],
      T,
    );

  const page1 = [
    tr(20.25, [cell("A", "Q", "1", { a: "c", size: 15, v: "bottom" })]),
    sp(17.25),
    tr(21.75, [
      cell("A", "Q", "Form No.XXI", { a: "c", b: true, size: 15, v: "bottom" }),
    ]),
    sp(14.25),
    tr(21.75, [
      cell(
        "A",
        "Q",
        "Statement of Receipts and Expenditure account and Statements showing the Assets and Liabilities Under Rule 28 (2) of the",
        { a: "c", v: "bottom" },
      ),
    ]),
    tr(21.75, [
      cell(
        "A",
        "Q",
        "Tamil Nadu Chit Funds Rules 1984 framed under Central Chit Funds Act. 40/82.",
        { a: "c", v: "bottom" },
      ),
    ]),
    sp(6),
    tr(21.75, [
      cell(
        "A",
        "J",
        "Office where the Chit is registered : Deputy Register of Chits, Mayiladuturai.",
        { v: "bottom" },
      ),
      cell(
        "K",
        "Q",
        `Registration No, and date of the Chit : ${esc(d.registrationNo)}&nbsp;&nbsp; Dt. ${esc(d.registrationDate)}`,
        { v: "bottom" },
      ),
    ]),
    tr(21.75, [
      cell(
        "A",
        "J",
        `Date on which the Balance Sheet was prepared : ${esc(d.balanceSheetDate)}`,
        { v: "bottom" },
      ),
      cell("K", "K", "Name of", { v: "bottom" }),
      cell("L", "Q", esc(d.foremanName), { v: "bottom" }),
    ]),
    tr(21.75, [
      cell("K", "L", "the Foreman&nbsp;&nbsp;&nbsp;&nbsp; :", { v: "bottom" }),
      cell("M", "Q", esc(d.foremanPlace), { v: "bottom" }),
    ]),
    sp(10.5),
    tr(21.75, [
      cell(
        "A",
        "J",
        `Number of instalments conducted till date of Balance Sheet :&nbsp; ${esc(d.installmentsConducted)}`,
        { v: "bottom" },
      ),
      cell(
        "K",
        "Q",
        `Chit Amount&nbsp;&nbsp;&nbsp;&nbsp; : Rs. ${inr(d.chitAmount)}/-`,
        {
          v: "bottom",
        },
      ),
    ]),
    sp(6),
    tr(21.75, [
      cell("K", "Q", `No. of instalments&nbsp; : ${esc(d.noOfInstallments)}`, {
        v: "bottom",
      }),
    ]),
    sp(14.25),

    // ---- 1. RECEIPTS AND EXPENDITURE (title box) ----
    tr(
      32.25,
      [
        cell(
          "A",
          "Q",
          `<div class="t17"><span>1.RECEIPTS AND EXPENDITURE</span><span>Monthly Rs. ${inr(d.monthlyAmount)}/-</span><span>GROUP NO :&nbsp; ${esc(d.groupNo)}</span></div>`,
          { a: "c", b: true, size: 15 },
        ),
      ],
      { frame: true, bt: MED, bb: MED },
    ),
    tr(
      34.5,
      [
        cell("A", "E", "RECEIPTS", { a: "c" }),
        cell("F", "G", "Total Including Previous year", { a: "c" }),
        cell("H", "I", "Current year", { a: "c" }),
        cell("J", "M", "EXPENDITURE", { a: "c" }),
        cell("N", "O", "Total Including Previous year", { a: "c" }),
        cell("P", "Q", "Current year", { a: "c" }),
      ],
      { vset: ["E", "G", "I", "M", "O"], frame: true },
    ),
    tr(
      18.75,
      [
        cell("F", "F", "Rs", { a: "c" }),
        cell("G", "G", "Ps", { a: "c" }),
        cell("H", "H", "Rs", { a: "c" }),
        cell("I", "I", "Ps", { a: "c" }),
        cell("N", "N", "Rs", { a: "c" }),
        cell("O", "O", "Ps", { a: "c" }),
        cell("P", "P", "Rs", { a: "c" }),
        cell("Q", "Q", "Ps", { a: "c" }),
      ],
      { ...T, bb: THIN },
    ),
    dataRow(34.5, 1, receipts[0], expenditure[0]),
    sp(6, T),
    dataRow(34.5, 2, receipts[1], expenditure[1]),
    sp(4.5, T),
    dataRow(48, 3, receipts[2], expenditure[2]),
    sp(7.5, T),
    dataRow(34.5, 4, receipts[3], expenditure[3]),
    sp(9, T),
    dataRow(21.75, 5, null, expenditure[4]),
    sp(6.75, T),
    tr(21.75, [], T),
    sp(6, { ...T, bb: MED }),
    tr(
      33.75,
      [
        cell("A", "E", "Grand Total", { a: "r", b: true }),
        num("F", recPrevTotal, { b: true }),
        dsh("G", { b: true }),
        num("H", recCurTotal, { b: true }),
        dsh("I", { b: true }),
        cell("K", "M", "Grand Total", { a: "r", b: true }),
        num("N", expPrevTotal, { b: true }),
        dsh("O", { b: true }),
        num("P", expCurTotal, { b: true }),
        dsh("Q", { b: true }),
      ],
      { ...T, bb: MED },
    ),
  ];

  // ===============================================================
  // PAGE 2
  // ===============================================================
  const v2 = ["O", "P", "Q"]; // amount column lines
  const V2 = { vset: v2 };
  // rows whose P cell is covered by a slash box (rowspan) from a row above
  const V2s = { vset: v2, skip: ["P"] };

  const investRow = (h, no, text) =>
    tr(
      h,
      [
        cell("A", "A", no, { a: "c", v: "top" }),
        cell("B", "N", text, { a: "l", v: "top" }),
        cell("P", "P", "Rs.", { a: "c", v: "bottom" }),
        cell("Q", "Q", "Ps.", { a: "c", v: "bottom" }),
      ],
      V2,
    );
  // item row without Rs./Ps. captions; `extra` = additional cells (slash box)
  const investRowPlain = (h, no, text, extra = [], o = V2s) =>
    tr(
      h,
      [
        cell("A", "A", no, { a: "c", v: "top" }),
        cell("B", "N", text, { a: "l", v: "top" }),
        ...extra,
      ],
      o,
    );

  const noteRow = (text, extra = [], o = V2s) =>
    tr(
      15.75,
      [cell("B", "N", text, { a: "l", v: "bottom", pre: true }), ...extra],
      o,
    );

  const page2 = [
    tr(19.5, [cell("A", "Q", "2", { a: "c", size: 15, v: "bottom" })]),
    sp(17.25),
    tr(19.5, [
      cell("A", "Q", "III. DETAILS OF INVESTMENTS", {
        a: "c",
        b: true,
        size: 15,
      }),
    ]),
    tr(
      15.75,
      [
        cell("A", "O", "RECEIPTS", { a: "c", b: true, v: "bottom" }),
        cell("P", "Q", "AMOUNT", { a: "c", b: true, v: "bottom" }),
      ],
      V2,
    ),
    investRow(
      33,
      "1.",
      "Investment made on account of failure on the part of prized subscribers to receive the prize amount due to them",
    ),

    // ---- slash box 1 : items 1 & 2  (3 rows) ----
    // tr(15.75, [slashCell(3)], { ...V2, spacer: true }),
    investRowPlain(
      33,
      "2.",
      "Investment made on account of lump-sum collection made from defaulter prized subscribers",
    ),
    sp(15.75, V2s),

    // ---- slash box 2 : items 3 & 4  (4 rows, thin line at the bottom) ----
    investRowPlain(
      19.5,
      "3.",
      "Amount deposited for payment to non-prized defaulter subscribers",
      [slashCell(4, THIN)],
      V2,
    ),
    sp(15.75, V2s),
    investRowPlain(
      33,
      "4.",
      "Investments on account of other items of the Chit (Details to be annexed) (Deposit of one chit amount for conduction of the chit)",
    ),
    tr(15.75, [cell("Q", "Q", "", { bb: THIN })], V2s),
    sp(16.5, { ...V2, bb: MED }),
    sp(15.75),
    sp(15.75),

    tr(19.5, [
      cell("A", "Q", "IV. ASSESSMENT OF VALUE OF INVESTMENT", {
        a: "c",
        b: true,
        size: 15,
      }),
    ]),
    sp(15.75),
    tr(15.75, [
      cell("A", "A", "1.", { a: "c", v: "top" }),
      cell("B", "N", "Investment in Pass Book Account Number", { v: "bottom" }),
    ]),
    sp(15.75),
    tr(15.75, [
      cell("A", "A", "2.", { a: "c", v: "top" }),
      cell(
        "B",
        "N",
        "Amount due from the future instalments of the chit as per bonds etc., obtained for ………………instalments of chit including the arrears of",
        { v: "bottom" },
      ),
    ]),
    tr(
      15.75,
      [
        cell(
          "B",
          "N",
          "Rs.____________________ due on account of defaulting instalments from defaulters.",
          { v: "bottom" },
        ),
        cell("P", "Q", "AMOUNT", { a: "c", b: true, v: "bottom" }),
      ],
      V2,
    ),
    sp(15.75, V2),
    tr(
      15.75,
      [
        cell("A", "A", "3.", { a: "c", v: "top" }),
        cell(
          "B",
          "N",
          "Balance of contributions due from the Foreman on account of prize amount received by him",
          { v: "bottom" },
        ),
        cell("P", "P", "Rs.", { a: "c", v: "bottom" }),
        cell("Q", "Q", "Ps.", { a: "c", v: "bottom" }),
      ],
      V2,
    ),

    // ---- slash box 3 : notes block  (8 rows, thin line at the bottom) ----
    noteRow(
      "Note:-  To facilitate audit of Balance Sheets, the folowing statements of details should be annexed by the Foreman to the Balance Sheet:",
      [slashCell(8, THIN)],
      V2,
    ),
    noteRow(
      "    (i) Statement of details of receipts under expenditure for each instalment",
    ),
    noteRow("    (ii) Of disbursement"),
    noteRow("   (iii) Of the prize amount in respect of each instalment and  "),
    noteRow(
      "   (iv) Statement of details of arrears due on the date of preparation of the Balance Sheet from the prized and non-prized Subscribers ",
    ),
    noteRow("          Particulars of documents to entered here."),
    tr(
      15.75,
      [
        cell(
          "B",
          "N",
          "          Security offered by the Foreman, hypothecation bonds, executed under section 20 of the Act. And hypothecation bonds etc., obtained from the prized",
          { v: "bottom", pre: true },
        ),
      ],
      V2s,
    ),
    // last note row (row 67) carries the thin line under the amount column
    tr(
      15.75,
      [
        cell("B", "N", "subscribers under section 31 of the Act.,", {
          v: "bottom",
        }),
        cell("Q", "Q", "", { bb: THIN }),
      ],
      V2s,
    ),
    tr(16.5, [cell("N", "N", "Total", { a: "c", v: "bottom" })], {
      ...V2,
      bb: MED,
    }),
  ];

  // ===============================================================
  // PAGE 3
  // ===============================================================
  // "H" added -> center line between Rs. and Ps. on the Assets side
  const v3 = ["G", "H", "I", "J", "O", "P"];
  const V3 = { vset: v3 };

  const page3 = [
    tr(19.5, [cell("A", "Q", "3", { a: "c", size: 15, v: "bottom" })]),
    sp(19.5),
    tr(19.5, [
      cell("A", "Q", "II.STATEMENTS OF ASSETS AND LIABILITIES", {
        a: "c",
        b: true,
        size: 15,
      }),
    ]),
    sp(15.75),
    tr(15.75, [
      cell("A", "G", "ASSETS", { a: "c", b: true, v: "bottom" }),
      cell("H", "I", "AMOUNT", { a: "c", b: true, v: "bottom" }),
      cell("K", "O", "LIABILITIES", { a: "c", b: true, v: "bottom" }),
      cell("P", "Q", "AMOUNT", { a: "c", b: true, v: "bottom" }),
    ]),
    sp(15.75),
    // Rs. / Ps. captions for the ASSETS side (H, I) as well
    tr(15.75, [
      cell("H", "H", "Rs.", { a: "c", v: "bottom" }),
      cell("I", "I", "Ps.", { a: "c", v: "bottom" }),
      cell("P", "P", "Rs.", { a: "c", v: "bottom" }),
      cell("Q", "Q", "Ps.", { a: "c", v: "bottom" }),
    ]),

    // row 1 (assets & liabilities)
    tr(
      48,
      [
        cell("A", "A", "1.", { a: "c", v: "top" }),
        cell(
          "B",
          "G",
          "Amounts due on account of arrears of subscription due from prized subscribers and non-prized subscribers",
          { a: "l", v: "top" },
        ),
        num("H", liabTotal, { v: "middle" }),
        dsh("I"),
        cell("J", "J", "1.", { a: "c", v: "top" }),
        cell(
          "K",
          "O",
          "The amounts due to the foreman towards contributions made by him for payment of prize amount",
          { a: "l", v: "top" },
        ),
        num("P", foremanRecPrizeAmtCur),
        dsh("Q"),
      ],
      V3,
    ),
    sp(15.75, V3),
    tr(
      15.75,
      [
        cell("J", "J", "2.", { a: "c", v: "top" }),
        cell("K", "O", "Other items (Details to be annexed", { v: "bottom" }),
      ],
      V3,
    ),
    tr(
      15.75,
      [cell("K", "O", "(i) investment with interest", { v: "bottom" })],
      V3,
    ),
    tr(
      15.75,
      [
        cell("K", "O", "To be paid :- Excess amount paid by subscribers….", {
          v: "bottom",
        }),
        num("P", d.excessCollection),
        dsh("Q"),
      ],
      V3,
    ),
    tr(
      15.75,
      [
        cell("K", "O", "To be adjusted :- Excess amount paid by subscribers", {
          v: "bottom",
        }),
        dsh("Q"),
      ],
      V3,
    ),
    tr(
      15.75,
      [cell("L", "M", "for future instalments", { a: "c", v: "bottom" })],
      V3,
    ),
    sp(15.75, V3),
    tr(
      15.75,
      [
        cell("J", "J", "3.", { a: "c", v: "top" }),
        cell("K", "O", "Round off A/c", { v: "bottom" }),
        num("P", d.expenditure.current.roundOff),
        dsh("Q"),
      ],
      V3,
    ),
    // row 94 - thin line above the totals (H..J and P..Q)
    tr(
      15.75,
      [
        cell("H", "H", "", { bb: THIN }),
        cell("I", "I", "", { bb: THIN }),
        cell("J", "J", "", { bb: THIN }),
        cell("P", "P", "", { bb: THIN }),
        cell("Q", "Q", "", { bb: THIN }),
      ],
      V3,
    ),
    tr(
      27.75,
      [
        cell("F", "G", "TOTAL", { a: "r", b: true }),
        num("H", liabTotal, { b: true }),
        dsh("I", { b: true }),
        cell("N", "O", "TOTAL", { a: "r", b: true }),
        num("P", liabTotal, { b: true }),
        dsh("Q", { b: true }),
      ],
      { ...V3, bb: MED },
    ),
  ];

  // ===============================================================
  // PAGE 4
  // ===============================================================
  const auditorText =
    `Certified that we have examined the Chit Books and Records maintained in respect of the Chit Rs.${inr(d.chitAmount)}/- agreement of which have been registered in the office of the ` +
    `Deputy Register of Chits, Mayiladuturai as Number ${esc(d.registrationNo)} conducted by Foreman. ${esc(toTitle(d.foremanName))}., Mayiladuturai and have verified the ` +
    `entries in the Balance sheet with Accounts. The Balance Sheet is drawn up in confirmity with the provisions of the Chit Funds Act. 40/1982 and the rules framed thereunder.`;

  const page4 = [
    tr(19.5, [cell("A", "Q", "4", { a: "c", size: 15, v: "bottom" })]),
    sp(19.5),
    tr(33.75, [
      cell("A", "Q", "V.CERTIFICATE BY FOREMAN", {
        a: "c",
        b: true,
        size: 15,
      }),
    ]),
    sp(15.75),
    tr(31.5, [
      cell(
        "C",
        "P",
        "I/We certify that this Balance Sheet has been prepared Correctly and that it contains a true and completed statement of the affairs of the Chit.",
        { a: "l", v: "top" },
      ),
    ]),
    sp(63),
    tr(20.25, [
      cell("B", "H", `Date : ${esc(d.balanceSheetDate)}`, {
        b: true,
        v: "bottom",
      }),
      cell("N", "Q", "Authorised Officer", { b: true, v: "bottom" }),
    ]),
    sp(31.5),
    sp(16.5, { bb: MED }),
    sp(47.25),
    tr(32.25, [
      cell("A", "Q", "VI. CERTIFICATE BY AUDITORS", { a: "c", b: true }),
    ]),
    sp(15.75),
    tr(63, [cell("A", "Q", auditorText, { a: "l", v: "top", cls: "para" })]),
    sp(78.75),
    tr(15.75, [
      cell("A", "H", "Date :", { b: true, v: "bottom" }),
      cell("N", "Q", "Name and Signature of the Auditor", {
        b: true,
        v: "bottom",
      }),
    ]),
  ];

  // diagonal line (bottom-left -> top-right) drawn as a stretched SVG background
  const slashBg =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cline x1='0' y1='100' x2='100' y2='0' stroke='black' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E\")";

  const styles = `
    * { box-sizing: border-box; }
    body { font-family: "Times New Roman", Times, serif; margin:0; padding:20px; background:#f5f5f5; color:#000; }
    .page { width:285mm; margin:0 auto 20px; background:#fff; padding:6mm 4mm; box-shadow:0 0 10px #0002; page-break-after:always; break-after:page; }
    .page:last-child { page-break-after:auto; break-after:auto; margin-bottom:0; }
    table.grid { width:100%; border-collapse:collapse; table-layout:fixed; font-size:9.5pt; }
    table.grid td { padding:2px 6px; vertical-align:middle; text-align:left; overflow-wrap:anywhere; line-height:1.25; }
    table.grid tr.sp td { padding:0; line-height:0; font-size:0; }
    table.grid td.slash { background:${slashBg} center / 100% 100% no-repeat; }
    td.para { text-indent:3em; text-align:justify; line-height:1.6; }
    .t17 { display:flex; justify-content:space-around; align-items:center; gap:10px; }
    @media print {
      body { background:#ffffff; padding:0; }
      .page { width:auto; margin:0; padding:0; box-shadow:none; }
      @page { size: A4 landscape; margin: 6mm; }
      * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  `;

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Main Balance Sheet - Form No.XXI</title>
<style>${styles}</style>
</head>
<body>
${page(page1)}
${page(page2)}
${page(page3)}
${page(page4)}
</body>
</html>`;
}

export default generateMainBalanceSheetPDF;
