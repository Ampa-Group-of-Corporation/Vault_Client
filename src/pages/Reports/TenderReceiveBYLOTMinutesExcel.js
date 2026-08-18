import ExcelJS from "exceljs";

const safeStr = (v) => (v === null || v === undefined ? "-" : String(v));
const FONT = "Arial";

// Exact column widths copied from the reference template, columns A..AV (48 cols)
const COL_WIDTHS = [
  0.14, 8.43, 3.14, 0.57, 4.57, 0.14, 1.71, 1.14, 2.29, 3.43, 0.14, 7.57, 2.57,
  2.14, 0.29, 3.43, 3.71, 9.0, 0.29, 2.14, 0.14, 8.43, 0.71, 1.29, 1.57, 0.71,
  1.0, 2.14, 0.14, 0.86, 0.57, 1.14, 1.71, 4.43, 1.0, 3.43, 5.43, 0.14, 1.86,
  0.71, 1.14, 3.14, 1.71, 5.14, 2.14, 8.43, 0.14, 8.43,
];

const formatDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (isNaN(date.getTime())) return "-";
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
};

const formatAmount = (value) => {
  if (!value && value !== 0) return "-";
  const num = Number(value);
  if (isNaN(num)) return String(value);
  return num.toLocaleString("en-IN");
};

const numberToWords = (num) => {
  const ones = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];
  const tens = [
    "",
    "",
    "Twenty",
    "Thirty",
    "Forty",
    "Fifty",
    "Sixty",
    "Seventy",
    "Eighty",
    "Ninety",
  ];
  if (!num || num === 0) return "Zero";
  const n = Number(num);
  if (isNaN(n)) return "-";
  const convert = (n) => {
    if (n < 20) return ones[n];
    if (n < 100)
      return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
    if (n < 1000)
      return (
        ones[Math.floor(n / 100)] +
        " Hundred" +
        (n % 100 ? " " + convert(n % 100) : "")
      );
    if (n < 100000)
      return (
        convert(Math.floor(n / 1000)) +
        " Thousand" +
        (n % 1000 ? " " + convert(n % 1000) : "")
      );
    if (n < 10000000)
      return (
        convert(Math.floor(n / 100000)) +
        " Lakh" +
        (n % 100000 ? " " + convert(n % 100000) : "")
      );
    return (
      convert(Math.floor(n / 10000000)) +
      " Crore" +
      (n % 10000000 ? " " + convert(n % 10000000) : "")
    );
  };
  return "Rupees " + convert(n) + " Only";
};

const MEDIUM = { style: "medium", color: { argb: "FF000000" } };
const DASHED = { style: "dashed", color: { argb: "FF000000" } };

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export const generateTenderReceiveBYLOTMinutesExcel = async (
  data,
  formData,
  returnBlob = false,
) => {
  const winner = data?.winner_details || {};
  const group = data?.group_details || {};
  const groupRoc = data?.group_roc_details || {};
  const nextAuction = data?.next_auction || {};
  const applicant = data?.applicant_details || {};
  const participants = Array.isArray(data?.tenders)
    ? data.tenders
    : Array.isArray(data?.participants)
      ? data.participants
      : [];
  const nextInstalment = data?.next_installment_amount || 0;
  const previousAuction = data?.previousWinner || {};
  const chitId = formData?.chit_id || "-";
  const auctionNo = formData?.auction_no || "-";
  const bankDepositPrize = data?.bank_deposit_prize_amount || "-";
  const bankDepositMoney = data?.bank_deposit_money || "-";
  const bankWithdrawnName = data?.bank_withdrawn_name || "-";
  const bankWithdrawnPurpose = data?.bank_withdrawn_purpose || "-";
  const signaturePlace = data?.signature_place || "Mayiladuturai";
  const signatureDate = data?.signature_date || new Date();
  const currentAuction = data?.current_auction || {};
  const roundOff = formatAmount(currentAuction.dividend_round_off);
  const auctionDate = formatDate(winner.auction_date);
  const nextAuctionDate = formatDate(nextAuction.auction_date);
  const chequeIssuedDate = formatDate(data?.cheque_issued_date);
  const commission = formatAmount(winner.company_commission);
  const dividendTotal = formatAmount(winner.total_dividend);
  const dividendDistributable = formatAmount(winner.total_dividend);
  const dividendPerSub = formatAmount(winner.dividend_per_person);
  const discountVal = formatAmount(winner.bid_amount);
  const auctionAmount = formatAmount(group.amount);
  const prizeAmount = winner?.prize_amount ?? 0;
  const rejectedParticipants = data?.rejected_participants || [];
  const hasRejected = rejectedParticipants.length > 0;

  // winner's row is shown first & bold, same as the reference
  const sorted = [...participants].sort((a, b) => {
    const aIsWinner = a.lot_no === winner.lot_no;
    const bIsWinner = b.lot_no === winner.lot_no;
    if (aIsWinner) return -1;
    if (bIsWinner) return 1;
    return (Number(b.bid_amount) || 0) - (Number(a.bid_amount) || 0);
  });
  const rows = sorted.length > 0 ? sorted : [{}];

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("RELATED MINUE", {
    views: [{ showGridLines: false }],
    pageSetup: {
      paperSize: 9, // A4
      orientation: "portrait",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      margins: {
        left: 0.3,
        right: 0.3,
        top: 0.25,
        bottom: 0.2,
        header: 0.1,
        footer: 0.1,
      },
    },
  });

  ws.columns = COL_WIDTHS.map((w) => ({ width: w }));

  // ── style helper: write + merge a rectangular range exactly like the template ──
  const cell = (r1, c1, r2, c2, value, opts = {}) => {
    const {
      bold = false,
      sz = 11,
      align = "left",
      valign = "middle",
      wrap = true,
      underline = false,
      box = false,
      topBorder = false, // full-width thick top rule
      dashedTop = false,
      dashedBottom = false,
      richText = null,
    } = opts;

    for (let r = r1; r <= r2; r++) {
      for (let c = c1; c <= c2; c++) {
        const cc = ws.getCell(r, c);
        cc.font = {
          name: FONT,
          size: sz,
          bold,
          underline: underline || undefined,
        };
        cc.alignment = { horizontal: align, vertical: valign, wrapText: wrap };
        if (box) {
          cc.border = {
            top: MEDIUM,
            bottom: MEDIUM,
            left: MEDIUM,
            right: MEDIUM,
          };
        }
        if (topBorder) cc.border = { ...(cc.border || {}), top: MEDIUM };
        if (r === r1 && dashedTop)
          cc.border = { ...(cc.border || {}), top: DASHED };
        if (r === r2 && dashedBottom)
          cc.border = { ...(cc.border || {}), bottom: DASHED };
      }
    }

    const topLeft = ws.getCell(r1, c1);
    topLeft.value = richText ? { richText } : safeStr(value);
    topLeft.alignment = { horizontal: align, vertical: valign, wrapText: wrap };

    if (r2 > r1 || c2 > c1) ws.mergeCells(r1, c1, r2, c2);
  };

  const run = (text, { bold = false, sz = 10, italic = false } = {}) => ({
    text: safeStr(text),
    font: { name: FONT, size: sz, bold, italic },
  });

  const rowH = (r, h) => {
    ws.getRow(r).height = h;
  };

  // ── Header block (rows 1-5) ─────────────────────────────────────────────
  cell(1, 10, 1, 41, "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD", {
    bold: true,
    align: "center",
  });
  rowH(1, 15.75);
  cell(2, 10, 2, 41, "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001", {
    align: "center",
  });
  rowH(2, 20.1);
  cell(
    3,
    10,
    3,
    41,
    `Ph. ${safeStr(data?.phone || "04364 - 223132, 223360")}    E-mail : auction@thinkmfc.com`,
    { align: "center" },
  );
  rowH(3, 20.1);
  cell(4, 2, 4, 47, "MINUTES OF AUCTION PROCEEDINGS", {
    bold: true,
    align: "center",
  });
  rowH(4, 15.0);
  cell(
    5,
    3,
    5,
    48,
    "to be filled u/s 18 of the Central Chit Funds Act. 40/ 1982",
    { align: "center" },
  );
  rowH(5, 20.1);

  // ── P.S.O / Agreement / Instalment box (rows 6-7) ───────────────────────
  cell(6, 8, 6, 13, "P. S. O Number", {
    bold: true,
    align: "right",
    box: true,
  });
  cell(6, 14, 6, 27, "Agreement Number/Date", {
    bold: true,
    align: "center",
    box: true,
  });
  cell(6, 28, 6, 39, "Instalment No / T.Inst", {
    bold: true,
    align: "center",
    box: true,
  });
  rowH(6, 20.1);

  const instNo = `${auctionNo} / ${group.duration || "-"}`;
  cell(7, 8, 7, 13, groupRoc.pso_no || "-", {
    bold: true,
    align: "center",
    box: true,
  });
  cell(
    7,
    14,
    7,
    27,
    `${safeStr(groupRoc.registration_no)}/${formatDate(groupRoc.registration_date)}`,
    { bold: true, align: "center", box: true },
  );
  cell(7, 28, 7, 39, instNo, { bold: true, align: "center", box: true });
  rowH(7, 20.1);

  // ── Auc label box (row 8) ────────────────────────────────────────────────
  cell(8, 3, 8, 47, `Auc. ____ / _____ / ${auctionDate}`, {
    align: "center",
    box: true,
  });
  rowH(8, 14.25);

  cell(9, 38, 9, 46, "Sec. 17 (2b)", { bold: true, align: "right" });
  rowH(9, 17.1);

  // ── Monthly / Group / Lot No / Auc No / Chit Value box (rows 10-11) ──
  cell(10, 2, 10, 10, "Monthly Rs.", {
    bold: true,
    align: "center",
    box: true,
  });
  cell(10, 11, 10, 17, "Group No.", { bold: true, align: "center", box: true });
  cell(10, 18, 10, 23, "Lot No.", { bold: true, align: "center", box: true });
  cell(10, 24, 10, 37, "Auc No / T.Inst", {
    bold: true,
    align: "center",
    box: true,
  });
  cell(10, 38, 10, 47, "Chit Value Rs.", {
    bold: true,
    align: "center",
    box: true,
  });
  rowH(10, 20.1);

  cell(11, 2, 11, 10, `${formatAmount(group.monthly_due)}/-`, {
    bold: true,
    align: "center",
    box: true,
  });
  cell(11, 11, 11, 17, chitId, { bold: true, align: "center", box: true });
  cell(11, 18, 11, 23, winner.lot_no || "-", {
    bold: true,
    align: "center",
    box: true,
  });
  cell(11, 24, 11, 37, `${auctionNo} / ${group.duration || "-"}`, {
    bold: true,
    align: "center",
    box: true,
  });
  cell(11, 38, 11, 46, `${formatAmount(group.amount)}/-`, {
    bold: true,
    align: "center",
    box: true,
  });
  rowH(11, 20.1);

  // ── Winner paragraph (row 12) ────────────────────────────────────────────
  const prizeAmt = prizeAmount ? `Rs.${formatAmount(prizeAmount)}/-` : "-";
  cell(12, 1, 12, 46, null, {
    align: "justify",
    richText: [
      run("Sri " + (applicant.full_name || "-"), { bold: true }),

      run(
        `, ${safeStr(applicant.address || "")}${
          applicant.address ? ", " : ""
        }${safeStr(applicant.city || "")}${
          applicant.pincode ? " - " + applicant.pincode : ""
        } has been declared as prized subscriber for Rs. `,
      ),

      run(prizeAmt, { bold: true }),

      run("/- ("),
      run(numberToWords(prizeAmount), { bold: true }),
      run(") in the "),

      run(`${auctionNo}th`, { bold: true }),

      run(" auction held on "),

      run(auctionDate, { bold: true }),

      run(" between "),

      run("03:30", { bold: true }),

      run(" and "),

      run("03:45 P.M", { bold: true }),

      run(" at No.13-A1, Cutchery Road, "),

      run("Mayiladuturai", { bold: true }),

      run(". whose bid is the highest amount of discount."),
    ],
  });
  rowH(12, 57.0);

  cell(13, 38, 13, 46, "Sec. 17 (2a, 2d)", { bold: true, align: "right" });
  rowH(13, 15.0);

  // ── TENDERS RECEIVED ────────────────────────────────────────────────

  cell(14, 1, 14, 47, "TENDERS RECEIVED", {
    bold: true,
    underline: true,
    align: "center",
    valign: "middle",
    size: 14,
  });

  rowH(14, 20);

  // ── Tender table headers ────────────────────────────────────────────

  cell(15, 2, 15, 5, "S.No.", {
    bold: true,
    align: "center",
    valign: "middle",
    size: 13,
  });

  cell(15, 6, 15, 10, "C.No.", {
    bold: true,
    align: "center",
    valign: "middle",
    size: 13,
  });

  cell(15, 11, 15, 28, "Name of the Subscribers", {
    bold: true,
    align: "center",
    valign: "middle",
    size: 13,
  });

  cell(15, 29, 15, 37, "Branch", {
    bold: true,
    align: "center",
    valign: "middle",
    size: 13,
  });

  cell(15, 38, 15, 47, "Discount Rs.", {
    bold: true,
    align: "center",
    valign: "middle",
    size: 13,
  });

  rowH(15, 22);

  // ── Tender rows ────────────────────────────────────────────────────
  // IMPORTANT:
  // Every row uses exactly the same column ranges.
  // This prevents the rows from shifting horizontally.

  let tr = 16;

  const allTenderRows = [
    ...rows.map((p, idx) => ({
      ...p,
      __isWinner: idx === 0,
      __sno: idx + 1,
    })),

    ...rejectedParticipants.map((p, idx) => ({
      ...p,
      __isWinner: false,
      __sno: rows.length + idx + 1,
    })),
  ];

  allTenderRows.forEach((p) => {
    const isWinner = p.__isWinner;

    const sno = p.__sno;
    const cNo = p.lot_no ||"-";
    const name = p.full_name || "-";
    const branch = p.branch || "-";
    const discount = formatAmount(p.bid_amount || p.discount);

    // S.No.
    cell(tr, 2, tr, 5, sno, {
      bold: isWinner,
      align: "center",
      valign: "middle",
      size: 13,
    });

    // C.No.
    cell(tr, 6, tr, 10, cNo, {
      bold: isWinner,
      align: "center",
      valign: "middle",
      size: 13,
    });

    // Name
    cell(tr, 11, tr, 28, name, {
      bold: isWinner,
      align: "center",
      valign: "middle",
      size: 13,
    });

    // Branch
    cell(tr, 29, tr, 37, branch, {
      bold: isWinner,
      align: "center",
      valign: "middle",
      size: 13,
    });

    // Discount
    cell(tr, 38, tr, 47, discount, {
      bold: isWinner,
      align: "center",
      valign: "middle",
      size: 13,
    });

    // Give every row enough height for the text.
    rowH(tr, 22);

    tr++;
  });

  // ── Small spacer after table ───────────────────────────────────────

  rowH(tr, 8);
  tr++;
  // ── "BY LOT" / invalidated note ────────────────────────────────
  let noteText = "";

  if (rows.length > 1) {
    noteText += `SI.Nos. 1 to ${rows.length} are the same highest amount of discount, the successful bidder was decided "BYLOT".`;
  }

  if (hasRejected) {
    const rejectedStart = rows.length + 1;
    const rejectedEnd = rows.length + rejectedParticipants.length;

    if (noteText) noteText += "\n";

    noteText += `SI.Nos. ${rejectedStart} to ${rejectedEnd} has been invalidated, as ______________`;
  }

  cell(tr, 3, tr, 46, noteText, {
    bold: true,
    align: "center",
    valign: "middle",
    wrap: true,
  });

  rowH(tr, 32);
  tr++;

  // ── Everything below the tender block keeps the exact relative spacing of
  //    the reference template (rows 32-70 there), starting at `tr` here. ──
  const base = tr; // reference row

  // ─────────────────────────────────────────────────────────────
  // SEC. 17 (2c)
  // ─────────────────────────────────────────────────────────────

  cell(base, 38, base, 46, "Sec. 17 (2c)", {
    bold: true,
    align: "right",
  });

  rowH(base, 17.1);

  // ─────────────────────────────────────────────────────────────
  // DIVIDEND ASSESSMENT MEMO
  // ─────────────────────────────────────────────────────────────

  cell(base + 1, 2, base + 1, 47, "DIVIDEND ASSESSMENT MEMO", {
    bold: true,
    underline: true,
    align: "center",
  });

  rowH(base + 1, 18.0);

  // ─────────────────────────────────────────────────────────────
  // Prize Amount / Dividend Distributable
  // ─────────────────────────────────────────────────────────────

  cell(base + 2, 2, base + 2, 15, "Prize Amount", {
    bold: true,
    align: "left",
  });

  cell(base + 2, 16, base + 2, 16, "Rs.", {
    align: "right",
  });

  cell(base + 2, 17, base + 2, 23, formatAmount(prizeAmount), {
    align: "right",
  });

  cell(base + 2, 27, base + 2, 37, "Dividend Distributable", {
    bold: true,
    align: "left",
  });

  cell(base + 2, 38, base + 2, 38, "Rs.", {
    align: "right",
  });

  cell(base + 2, 42, base + 2, 46, dividendDistributable, {
    align: "right",
  });

  rowH(base + 2, 20.1);

  // ─────────────────────────────────────────────────────────────
  // Commission / Dividend for each Subscriber
  // IMPORTANT:
  // Do NOT merge base+3 → base+4 here.
  // base+4 is used by Dividend.
  // ─────────────────────────────────────────────────────────────

  cell(base + 3, 2, base + 3, 9, "Commission", {
    bold: true,
    align: "left",
  });

  cell(base + 3, 10, base + 3, 10, "Rs.", {
    align: "right",
  });

  cell(base + 3, 11, base + 3, 15, commission, {
    align: "right",
  });

  cell(base + 3, 27, base + 3, 37, "Dividend for each Subscriber", {
    bold: true,
    align: "left",
  });

  cell(base + 3, 38, base + 3, 38, "Rs.", {
    align: "right",
  });

  cell(base + 3, 42, base + 3, 46, dividendPerSub, {
    align: "right",
  });

  rowH(base + 3, 20.1);

  // ─────────────────────────────────────────────────────────────
  // Dividend
  // ─────────────────────────────────────────────────────────────

  cell(base + 4, 2, base + 4, 9, "Dividend", {
    bold: true,
    align: "left",
  });

  cell(base + 4, 10, base + 4, 10, "Rs.", {
    align: "right",
  });

  cell(base + 4, 11, base + 4, 15, dividendTotal, {
    align: "right",
  });

  rowH(base + 4, 20.1);

  // ─────────────────────────────────────────────────────────────
  // Round Off A/C
  // ─────────────────────────────────────────────────────────────

  cell(base + 5, 2, base + 5, 9, "Round Off A/C", {
    bold: true,
    align: "left",
  });

  cell(base + 5, 10, base + 5, 10, "Rs.", {
    align: "right",
  });

  cell(base + 5, 11, base + 5, 15, roundOff, {
    align: "right",
  });

  rowH(base + 5, 20.1);

  // ─────────────────────────────────────────────────────────────
  // Dashed divider before Discount
  // ─────────────────────────────────────────────────────────────

  cell(base + 6, 2, base + 6, 9, "", {});

  cell(base + 6, 11, base + 6, 15, "", {
    dashedTop: true,
  });

  rowH(base + 6, 10.5);

  // ─────────────────────────────────────────────────────────────
  // Discount
  // ─────────────────────────────────────────────────────────────

  cell(base + 7, 2, base + 7, 15, "Discount", {
    bold: true,
    align: "left",
  });

  cell(base + 7, 16, base + 7, 16, "Rs.", {
    align: "right",
  });

  cell(base + 7, 17, base + 7, 23, discountVal, {
    align: "right",
  });

  rowH(base + 7, 20.1);

  // ─────────────────────────────────────────────────────────────
  // Auction Amount
  // ─────────────────────────────────────────────────────────────

  cell(base + 8, 2, base + 8, 15, "Auction Amount", {
    bold: true,
    align: "left",
  });

  cell(base + 8, 16, base + 8, 16, "Rs.", {
    align: "right",
  });

  cell(base + 8, 17, base + 8, 23, auctionAmount, {
    align: "right",
    dashedTop: true,
    dashedBottom: true,
  });

  rowH(base + 8, 20.1);

  // full-width thick divider rule
  cell(base + 9, 2, base + 9, 47, "", {});
  for (let c = 2; c <= 47; c++)
    ws.getCell(base + 9, c).border = { top: MEDIUM };
  rowH(base + 9, 0.95);

  // spacer
  cell(base + 10, 2, base + 10, 47, "", {
    bold: true,
    underline: false,
    align: "center",
  });
  rowH(base + 10, 9.95);

  // Next auction paragraph
  cell(base + 11, 2, base + 11, 47, null, {
    align: "justify",
    richText: [
      run("The next auction will be held on "),
      run(nextAuctionDate, { bold: true }),
      run(" between "),
      run("03:30", { bold: true }),
      run(" and "),
      run("03:45 P.M.", { bold: true }),
      run(" at No.13-A1, Cutchery Road, Mayiladuturai."),
    ],
  });
  rowH(base + 11, 30.0);

  // Next instalment paragraph
  cell(base + 12, 2, base + 12, 47, null, {
    align: "justify",
    richText: [
      run(
        "Therefore Subscribers are requested to remit the next instalment due ",
      ),
      run(`Rs.${formatAmount(nextInstalment)}/-`, { bold: true }),
      run(" on or before "),
      run(nextAuctionDate, { bold: true }),
      run(
        " and maintain the schedule amount. On failure of payment, the dividend will be penalised.",
      ),
    ],
  });
  rowH(base + 12, 39.95);

  // Previous auction — paid-to-subscriber paragraph
  cell(base + 13, 2, base + 13, 47, null, {
    align: "justify",
    richText: [
      run("The prize amount of Rs."),
      run(`${formatAmount(previousAuction.prize_amount)}/-`, { bold: true }),

      run(" in the auction No."),
      run(`${previousAuction.auction_no || "-"}`, { bold: true }),

      run(" held on "),
      run(formatDate(previousAuction.auction_date || "-"), { bold: true }),

      run(" was paid to the subscriber Sri "),
      run(previousAuction.full_name || "-", { bold: true }),

      run(" Lot No."),
      run(`${previousAuction.lot_no || "-"}`, { bold: true }),

      run(" of "),
      run(`${previousAuction.branch || "-"}`, { bold: true }),

      run(" on "),
      run(chequeIssuedDate || "-", { bold: true }),

      run("."),
    ],
  });

  rowH(base + 13, 39.95);

  cell(base + 14, 2, base + 14, 47, null, {
    align: "justify",
    richText: [
      run("The prize amount of Rs."),
      run(`${formatAmount(previousAuction.prize_amount)}/-`, { bold: true }),

      run(" in the auction No."),
      run(`${previousAuction.auction_no || "-"}`, { bold: true }),

      run(" held on "),
      run(formatDate(previousAuction.auction_date || "-"), { bold: true }),

      run(" was deposited on _____________ in "),

      run("The Karur Vysya Bank Ltd.", { bold: true }),

      run(", at "),

      run("Mayiladuturai", { bold: true }),

      run(" for the subscriber Sri "),

      run(previousAuction.full_name || "-"),

      run(" Lot No."),

      run(`${previousAuction.lot_no || "-"}`, { bold: true }),

      run(" of "),

      run(`${previousAuction.branch || "-"}`, { bold: true }),

      run("."),
    ],
  });

  rowH(base + 14, 39.95);

  cell(base + 15, 38, base + 15, 46, "Sec. 17 (2e, 2f)", {
    bold: true,
    align: "right",
  });
  rowH(base + 15, 17.1);
  ws.getRow(base + 15).addPageBreak();
  cell(
    base + 16,
    1,
    base + 16,
    46,
    `The Auction Minutes of Previous Month was filed on : ${formatDate(data?.previous_minutes_filed_date)}`,
    {
      bold: true,
      align: "left",
    },
  );
  rowH(base + 16, 20.1);

  // ── Deposit particulars block ───────────────────────────────────────────
  cell(
    base + 17,
    4,
    base + 19,
    18,
    "Particulars of deposit, if any of the prize\nAmount u/s/22(2) of the Central Chit Funds\nAct 40/1982 since the date of the Previous draw",
    { valign: "middle" },
  );
  cell(base + 18, 26, base + 18, 30, "-", { align: "center" });
  cell(
    base + 17,
    35,
    base + 19,
    44,
    bankDepositPrize === "-" ? "---" : bankDepositPrize,
    { align: "center" },
  );
  rowH(base + 17, 9.95);
  rowH(base + 18, 20.1);
  rowH(base + 19, 17.1);

  cell(
    base + 20,
    4,
    base + 22,
    18,
    "Particulars of deposit, if any, money u/s/22(1)\n30(1) & 33(4) of the Central Chit Funds\nAct 40/1982 Since the date of the previous draw",
    { valign: "middle" },
  );
  cell(base + 21, 26, base + 21, 30, "-", { align: "center" });
  cell(
    base + 20,
    35,
    base + 22,
    44,
    bankDepositMoney === "-" ? "---" : bankDepositMoney,
    { align: "center" },
  );
  rowH(base + 20, 17.1);
  rowH(base + 21, 20.1);
  rowH(base + 22, 9.95);

  cell(
    base + 23,
    4,
    base + 27,
    18,
    "Amount withdrawn from the approved bank\n\n1. The name of the Bank\n\n2. The purpose for which the amount was\n    withdrawn since the date of the previous\n    draw",
    { valign: "middle" },
  );
  cell(base + 25, 26, base + 25, 30, "-", { align: "center" });
  cell(
    base + 24,
    35,
    base + 26,
    44,
    [bankWithdrawnName, bankWithdrawnPurpose]
      .filter((v) => v && v !== "-")
      .join(" / ") || "---",
    { align: "center" },
  );
  rowH(base + 23, 17.25);
  rowH(base + 24, 18.0);
  rowH(base + 25, 17.1);
  rowH(base + 26, 12.0);
  rowH(base + 27, 26.1);

  // ── Signature block ──────────────────────────────────────────────────────
  cell(base + 28, 23, base + 28, 45, "Signature of the Subscribers present", {
    bold: true,
    align: "left",
  });
  rowH(base + 28, 20.1);

  cell(base + 29, 23, base + 29, 42, "Chit Agreement number", {
    bold: true,
    align: "left",
  });
  rowH(base + 29, 20.1);

  cell(base + 30, 22, base + 30, 32, "S. No", { bold: true, align: "left" });
  cell(base + 30, 33, base + 30, 35, "C.NO", { bold: true, align: "left" });
  cell(base + 30, 37, base + 30, 42, "Sd . . .", { bold: true, align: "left" });
  rowH(base + 30, 20.1);

  const sigs =
    Array.isArray(data?.signatures) && data.signatures.length
      ? data.signatures
      : [
          { sno: 1, c_no: "" },
          { sno: 2, c_no: "" },
        ];

  cell(base + 31, 21, base + 31, 24, safeStr(sigs[0]?.sno ?? 1), {
    bold: true,
    align: "left",
  });
  rowH(base + 31, 31.5);
  cell(base + 32, 21, base + 32, 24, safeStr(sigs[1]?.sno ?? 2), {
    bold: true,
    align: "left",
  });
  rowH(base + 32, 20.1);

  cell(base + 33, 34, base + 33, 40, "Sd ..", { bold: true, align: "center" });
  rowH(base + 33, 15);

  cell(base + 34, 5, base + 34, 8, "Place:", { bold: true, align: "left" });
  cell(base + 34, 9, base + 34, 12, signaturePlace, { align: "left" });
  cell(base + 34, 15, base + 34, 19, "True Copy", {
    bold: true,
    align: "center",
  });
  cell(base + 34, 32, base + 34, 45, "For and behalf of Foreman", {
    bold: true,
    align: "left",
  });
  rowH(base + 34, 20.1);

  cell(base + 35, 5, base + 35, 8, "Date:", { bold: true, align: "left" });
  cell(base + 35, 9, base + 35, 12, formatDate(signatureDate), {
    align: "left",
  });
  cell(base + 35, 32, base + 35, 43, "AUTHORISED OFFICER", {
    bold: true,
    align: "left",
  });
  rowH(base + 35, 20.1);

  // ── Build workbook ────────────────────────────────────────────────────
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const aucNo = data?.auction_no || formData?.auction_no || "Auc";
  const dateStr = new Date().toLocaleDateString("en-IN").replace(/\//g, "-");
  const filename = `TenderReceiveBYLOT_Minutes_${chitId}_${aucNo}_${dateStr}.xlsx`;

  if (returnBlob) {
    return { success: true, data: { blob, type: "xlsx", filename } };
  }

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

export default generateTenderReceiveBYLOTMinutesExcel;
