import ExcelJS from "exceljs";
import Helpers from "../../utills/Helpers";

const safeStr = (v) => (v === null || v === undefined ? "-" : String(v));
const FONT = "Arial";

// ── exact column widths copied from the reference template (cols A..AW) ────
const COL_WIDTHS = [
  0.14, 8.43, 2.86, 0.57, 4.86, 0.14, 1.71, 0.86, 2.71, 3.43, 0.14, 7.29, 2.86,
  1.86, 0.71, 3.43, 3.71, 8.71, 0.29, 2.14, 0.14, 8.43, 1.0, 8.43, 1.57, 1.0,
  8.43, 2.14, 0.14, 0.57, 8.43, 1.14, 1.71, 4.43, 1.0, 3.43, 5.57, 0.14, 8.43,
  1.86, 0.29, 1.57, 2.86, 1.71, 5.29, 2.14, 2.57, 0.14, 8.43,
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

const MEDIUM = { style: "medium", color: { argb: "FF000000" } };
const DASHED = { style: "dashed", color: { argb: "FF000000" } };

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export const generateTenderNotReceiveBYLOTMinutesExcel = async (
  data,
  formData,
  returnBlob = false,
) => {
  const winner = data?.winner_details || {};
  const group = data?.group_details || {};
  const groupRoc = data?.group_roc_details || {};
  const nextAuction = data?.next_auction || {};
  const applicant = data?.applicant_details || {};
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
  const currentAuction = data?.current_auction || {};
  const roundOffValue = Number(currentAuction?.dividend_round_off);
  const isDownwards = currentAuction?.round_status === "downwards";
  const validRoundOff = Number.isNaN(roundOffValue) ? 0 : roundOffValue;

  const displayRoundOff = `${isDownwards ? "-" : "+"} ${validRoundOff}`;

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("TENDER NOT RECEIVED BYLOT", {
    views: [{ showGridLines: false }],
    pageSetup: {
      paperSize: 9, // A4
      orientation: "portrait",
      fitToPage: true,
      fitToWidth: 1,
      // fitToHeight: 0 == "fit width to 1 page, but let height flow across
      // as many pages as needed". A fixed fitToHeight (e.g. 2) forces Excel
      // to auto-scale everything to squeeze into exactly that many pages,
      // and Excel SILENTLY IGNORES manual row page breaks when that's on —
      // that's why "The Auction Minutes of Previous Month..." section
      // wasn't reliably starting on its own page. Leaving height
      // unconstrained lets the explicit page break below actually work.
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

  // ── style helper: write + merge a rectangular range ─────────────────────
  const cell = (r1, c1, r2, c2, value, opts = {}) => {
    const {
      bold = false,
      sz = 10.5,
      align = "left",
      valign = "middle",
      wrap = true,
      underline = false,
      box = false,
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

  // ── Header block ─────────────────────────────────────────────────────────
  cell(2, 10, 2, 42, "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD", {
    bold: true,
    align: "center",
  });
  cell(3, 10, 3, 42, "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001", {
    align: "center",
  });
  cell(
    4,
    10,
    4,
    42,
    `Ph. ${safeStr(data?.phone || "04364 - 223132, 223360")}    E-mail : auction@thinkmfc.com`,
    { align: "center" },
  );
  cell(5, 1, 5, 47, "MINUTES OF AUCTION PROCEEDINGS", {
    bold: true,
    align: "center",
  });
  cell(
    6,
    1,
    6,
    47,
    "to be filled u/s 18 of the Central Chit Funds Act. 40/ 1982",
    { align: "center" },
  );
  for (const r of [2, 3, 4, 5, 6]) rowH(r, 20.1);

  // ── P.S.O / Agreement / Instalment box ──────────────────────────────────
  cell(7, 8, 7, 13, "P. S. O Number", {
    bold: true,
    align: "right",
    box: true,
  });
  cell(7, 14, 7, 27, "Agreement Number/Date", {
    bold: true,
    align: "center",
    box: true,
  });
  cell(7, 28, 7, 40, "Instalment No / T.Inst", {
    bold: true,
    align: "center",
    box: true,
  });
  rowH(7, 20.1);

  const instNo = `${auctionNo} / ${group.duration || "-"}`;
  cell(8, 8, 8, 13, groupRoc.pso_no || "-", {
    bold: true,
    align: "right",
    box: true,
  });
  cell(
    8,
    14,
    8,
    27,
    `${safeStr(groupRoc.registration_no)}/${formatDate(groupRoc.registration_date)}`,
    { bold: true, align: "center", box: true },
  );
  cell(8, 28, 8, 40, instNo, { bold: true, align: "center", box: true });
  rowH(8, 20.1);

  // ── Auc label box ────────────────────────────────────────────────────────
  cell(9, 3, 9, 48, `Auc. ________/ ___________ / ${auctionDate}`, {
    align: "center",
    box: true,
  });
  rowH(9, 20.1);

  cell(10, 38, 10, 47, "Sec. 17 (2b)", { bold: true, align: "right" });
  rowH(10, 20.1);

  // ── Monthly / Group / Lot No / Auc No / Chit Value box ────────────────
  cell(11, 2, 11, 10, "Monthly Rs.", { bold: true, align: "right", box: true });
  cell(11, 11, 11, 17, "Group No.", { bold: true, align: "center", box: true });
  cell(11, 18, 11, 23, "Lot No.", { bold: true, align: "center", box: true });
  cell(11, 24, 11, 38, "Auc No / T.Inst", {
    bold: true,
    align: "center",
    box: true,
  });
  cell(11, 39, 11, 48, "Chit Value Rs.", {
    bold: true,
    align: "right",
    box: true,
  });
  rowH(11, 20.1);

  cell(12, 2, 12, 10, `${formatAmount(group.monthly_due)}/-`, {
    bold: true,
    align: "right",
    box: true,
  });
  cell(12, 11, 12, 17, chitId, { bold: true, align: "center", box: true });
  cell(12, 18, 12, 23, winner.lot_no || "-", {
    bold: true,
    align: "center",
    box: true,
  });
  cell(12, 24, 12, 38, `${auctionNo} / ${group.duration || "-"}`, {
    bold: true,
    align: "center",
    box: true,
  });
  cell(12, 39, 12, 48, `${formatAmount(group.amount)}/-`, {
    bold: true,
    align: "right",
    box: true,
  });
  rowH(12, 20.1);

  // ── Winner paragraph ─────────────────────────────────────────────────────
  const prizeAmt = prizeAmount ? `Rs.${formatAmount(prizeAmount)}/-` : "-";

  cell(13, 1, 13, 47, null, {
    align: "justify",
    richText: [
      run(`${applicant.full_name || "-"}`, { bold: true }),
      run(
        `, ${safeStr(applicant.address || "")}${applicant.address ? ", " : ""}${applicant.pincode ? " - " + applicant.pincode : ""} (${applicant.branch} Branch Member) has been declared as prized subscriber for `,
      ),
      run(prizeAmt, { bold: true }),
      run(
        ` (${Helpers.numberToWords(prizeAmount)}). (i.e Chit Value Rs.${formatAmount(group.amount)}/- less foreman's commission of Rs.${formatAmount(commission)}/-) `,
      ),
      run('"BY LOT"', { bold: true }),
      run(" in the "),
      run(`${auctionNo}th`, { bold: true }),
      run(" auction held on "),
      run(auctionDate, { bold: true }),
      run(" between "),
      run("3:30", { bold: true }),
      run(" and "),
      run("3:45 P.M.", { bold: true }),
      run(
        " at No.13-A1, Cutchery Road, Mayiladuturai, Since no tender has been received at the time of auction.",
      ),
    ],
  });
  rowH(13, 58);

  // ── DIVIDEND ASSESSMENT MEMO — this template has no TENDERS RECEIVED
  //    table, so every row below is written with plain sequential numbers
  //    (no gap-causing offsets tied to a participants count). ─────────────
  let tr = 15;

  cell(tr, 38, tr, 47, "Sec. 17 (2a, 2d)", { bold: true, align: "right" });
  rowH(tr, 20);
  tr++;

  // ============================================================
  // DIVIDEND ASSESSMENT MEMO
  // ============================================================

  cell(tr, 2, tr, 48, "DIVIDEND ASSESSMENT MEMO", {
    bold: true,
    underline: true,
    align: "center",
  });

  rowH(tr, 22);
  tr++;

  // ============================================================
  // Prize Amount / Dividend Distributable
  // ============================================================

  cell(tr, 2, tr, 15, "Prize Amount", {
    bold: true,
    align: "left",
  });

  cell(tr, 16, tr, 16, "Rs.", {
    align: "right",
  });

  cell(tr, 17, tr, 23, formatAmount(prizeAmount), {
    align: "right",
  });

  cell(tr, 27, tr, 38, "Dividend Distributable", {
    bold: true,
    align: "left",
  });

  cell(tr, 39, tr, 39, "Rs.", {
    align: "right",
  });

  cell(tr, 43, tr, 47, formatAmount(dividendDistributable), {
    align: "right",
  });

  rowH(tr, 20);
  tr++;

  // ============================================================
  // Commission / Dividend for each Subscriber
  // ============================================================

  cell(tr, 2, tr, 9, "Commission", {
    bold: true,
    align: "left",
  });

  cell(tr, 10, tr, 10, "Rs.", {
    align: "right",
  });

  cell(tr, 11, tr, 15, formatAmount(commission), {
    align: "right",
  });

  // Right side
  cell(tr, 27, tr + 1, 38, "Dividend for each Subscriber", {
    bold: true,
    align: "left",
  });

  cell(tr, 39, tr + 1, 39, "Rs.", {
    align: "right",
  });

  cell(tr, 43, tr + 1, 47, formatAmount(dividendPerSub), {
    align: "right",
  });

  rowH(tr, 20);
  tr++;

  // ============================================================
  // Dividend
  // ============================================================

  cell(tr, 2, tr, 9, "Dividend", {
    bold: true,
    align: "left",
  });

  cell(tr, 10, tr, 10, "Rs.", {
    align: "right",
  });

  cell(tr, 11, tr, 15, formatAmount(dividendTotal), {
    align: "right",
    dashedBottom: true,
  });

  rowH(tr, 20);
  tr++;

  // ============================================================
  // Round Off A/C
  // ============================================================

  cell(tr, 2, tr, 9, "Round Off A/C", {
    bold: true,
    align: "left",
  });

  cell(tr, 10, tr, 10, "Rs.", {
    align: "right",
  });

  cell(tr, 11, tr, 15, formatAmount(displayRoundOff), {
    align: "right",
  });

  rowH(tr, 20);
  tr++;

  // ============================================================
  // Commission Amount - RIGHT SIDE
  // This is the missing 20,000 row from your screenshot
  // ============================================================

  cell(tr, 16, tr, 16, "Rs.", {
    align: "right",
  });

  cell(tr, 17, tr, 23, formatAmount(commission), {
    align: "right",
  });

  rowH(tr, 10.5);
  tr++;

  // ============================================================
  // Discount
  // ============================================================

  cell(tr, 2, tr, 15, "Discount", {
    bold: true,
    align: "left",
  });

  cell(tr, 16, tr, 16, "Rs.", {
    align: "right",
  });

  cell(tr, 17, tr, 23, "Nil", {
    align: "right",
    dashedBottom: true,
  });

  rowH(tr, 20);
  tr++;

  // ============================================================
  // Auction Amount
  // ============================================================

  cell(tr, 2, tr, 15, "Auction Amount", {
    bold: true,
    align: "left",
  });

  cell(tr, 16, tr, 16, "Rs.", {
    align: "right",
  });

  cell(tr, 17, tr, 23, formatAmount(auctionAmount), {
    align: "right",
    dashedTop: true,
    dashedBottom: true,
  });

  rowH(tr, 20);
  tr++;

  // ============================================================
  // Gap before Authorised Officer
  // ============================================================

  rowH(tr, 18);
  tr++;

  // ============================================================
  // Signature line
  // ============================================================

  cell(tr, 2, tr, 48, "", {});

  ws.getRow(tr).height = 0.95;

  for (let c = 2; c <= 48; c++) {
    ws.getCell(tr, c).border = {
      top: MEDIUM,
    };
  }

  tr++;

  // ============================================================
  // Bottom gap
  // ============================================================

  rowH(tr, 6);
  tr++;

  cell(tr, 2, tr, 48, null, {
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
  rowH(tr, 30);
  tr++;

  cell(tr, 2, tr, 48, null, {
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
  rowH(tr, 37.5);
  tr++;

  // NOTE: this used to be wrapped in `previousAuction?.auction_no ? ... : ""`
  // and, for the non-#2 branch, `chequeIssuedDate ? ... : ""`. Either falsy
  // value silently emptied the whole paragraph. The text is now always
  // built — if a field isn't available yet it just prints blank in place,
  // instead of deleting the entire sentence.
  const prevAuctionText =
    Number(previousAuction?.auction_no) === 2
      ? `The prize amount of Rs.${formatAmount(previousAuction.prize_amount)}/- in the auction No.${previousAuction?.auction_no || "-"} held on ${formatDate(previousAuction.auction_date)} was paid to the subscriber ${previousAuction.full_name || "-"} Lot No.${previousAuction.lot_no || "-"} of ${previousAuction.branch || "-"} on ${chequeIssuedDate}.`
      : `The prize amount of Rs.${formatAmount(previousAuction.prize_amount)}/- in the auction No.${previousAuction?.auction_no || "-"} held on ${formatDate(previousAuction.auction_date)} was paid to the subscriber ${previousAuction.full_name || "-"} Lot No.${previousAuction.lot_no || "-"} of ${previousAuction.branch || "-"} on ${chequeIssuedDate}.`;

  cell(tr, 2, tr, 48, prevAuctionText, { align: "justify" });
  rowH(tr, 38.25);
  tr++;

  // Second paragraph — bank-deposit wording — as its own row, right below
  // the paid-to-subscriber line.
  cell(
    tr,
    2,
    tr,
    48,
    `The prize amount of Rs.${formatAmount(previousAuction.prize_amount)}/- in the auction No.${previousAuction.auction_no || "-"} held on ${formatDate(previousAuction.auction_date || "-")} was deposited on _____________ in The Karur Vysya Bank Ltd., at Mayiladuturai for the subscriber${previousAuction.full_name || "-"} Lot No.${previousAuction.lot_no || "-"} of ${previousAuction.branch || "-"}`,
    { align: "justify" },
  );
  rowH(tr, 39.95);
  tr++;

  cell(tr, 39, tr, 48, "Sec. 17 (2e, 2f)", { bold: true, align: "right" });
  rowH(tr, 20.1);
  tr++;

  rowH(tr, 12);
  tr++;
  rowH(tr, 16);
  tr++;

  ws.getRow(tr - 1).addPageBreak();

  cell(tr, 3, tr, 49, "The Auction Minutes of Previous Month was filed on ", {
    bold: true,
    align: "left",
    valign: "center",
  });

  rowH(tr, 20.1);
  tr++;

  // ── Deposit particulars block 1 ───────────────────────────────────────────

  cell(
    tr,
    4,
    tr + 2,
    18,
    "Particulars of deposit, if any of the prize\n" +
      "Amount u/s/22(2) of the Central Chit Funds\n" +
      "Act 40/1982 since the date of the Previous draw",
    {
      valign: "center",
      align: "left",
    },
  );

  cell(tr + 1, 26, tr + 1, 26, "-", {
    align: "center",
    valign: "center",
  });

  cell(
    tr,
    35,
    tr + 2,
    45,
    bankDepositPrize === "-" ? "---" : bankDepositPrize,
    {
      align: "center",
      valign: "center",
    },
  );

  // Enough total height for 3 wrapped lines (was 9.95/20.1/17.1 = 47.15,
  // now generously 20/20/20 = 60 to avoid any clipping/overlap).
  rowH(tr, 20);
  rowH(tr + 1, 20);
  rowH(tr + 2, 20);

  tr += 3;

  // ── Deposit particulars block 2 ───────────────────────────────────────────

  cell(
    tr,
    4,
    tr + 2,
    18,
    "Particulars of deposit, if any, money u/s/22(1)\n" +
      "30(1) & 33(4) of the Central Chit Funds\n" +
      "Act 40/1982 Since the date of the previous draw",
    {
      valign: "center",
      align: "left",
      padding: 2,
    },
  );

  cell(tr + 1, 26, tr + 1, 26, "-", {
    align: "center",
    valign: "center",
    padding: 2,
  });

  cell(
    tr,
    35,
    tr + 2,
    45,
    bankDepositMoney === "-" ? "---" : bankDepositMoney,
    {
      align: "center",
      valign: "center",
      padding: 2,
    },
  );

  // Same fix as block 1: 3 even rows of 20 (was 17.1/20.1/9.95 — too short
  // on the last row, which is what caused the earlier overlap with the
  // "Amount withdrawn..." block below it).
  rowH(tr, 20);
  rowH(tr + 1, 20);
  rowH(tr + 2, 20);

  tr += 3;

  // ── Spacer row so block 2's last line has clear breathing room before
  //    block 3 starts ─────────────────────────────────────────────────────
  rowH(tr, 8);
  tr += 1;

  // ── Amount withdrawn from approved bank ───────────────────────────────────
  // This merged cell holds 7 physical lines of text (title, blank line,
  // "1. name", blank line, and 3 wrapped lines for "2. purpose..."), but
  // was previously spread across 5 rows totaling only 90.45 in height and
  // very unevenly sized (17.25/18.0/17.1/12.0/26.1). That mismatch between
  // "5 uneven rows" and "7 lines of content" is what corrupted the render
  // of the very first line ("Amount withdrawn from the approved bank").
  // Fix: make all 5 rows generous and uniform so the merge comfortably
  // contains all 7 lines with room to spare.
  cell(
    tr,
    4,
    tr + 4,
    18,
    "Amount withdrawn from the approved bank\n\n" +
      "1. The name of the Bank\n\n" +
      "2. The purpose for which the amount was\n" +
      "   withdrawn since the date of the previous\n" +
      "   draw",
    {
      valign: "center",
      align: "left",
      padding: 2,
    },
  );

  cell(tr + 2, 26, tr + 2, 26, "-", {
    align: "center",
    valign: "center",
  });

  cell(
    tr + 1,
    35,
    tr + 3,
    45,
    [bankWithdrawnName, bankWithdrawnPurpose]
      .filter((v) => v && v !== "-")
      .join(" / ") || "---",
    {
      align: "center",
      valign: "center",
    },
  );

  // Row heights: 5 uniform rows of 24 = 120 total, comfortably fitting the
  // 7 physical lines (was 17.25/18.0/17.1/12.0/26.1 = 90.45, too tight and
  // too uneven).
  rowH(tr, 24);
  rowH(tr + 1, 24);
  rowH(tr + 2, 24);
  rowH(tr + 3, 24);
  rowH(tr + 4, 24);

  tr += 5;
  // ── Signature block ──────────────────────────────────────────────────────
  cell(tr, 23, tr, 46, "Signature of the Subscribers present", {
    bold: true,
    align: "left",
  });
  rowH(tr, 20.1);
  tr++;

  cell(tr, 23, tr, 43, "Chit Agreement number", { bold: true, align: "left" });
  rowH(tr, 20.1);
  tr++;

  cell(tr, 22, tr, 32, "S. No", { bold: true, align: "left" });
  cell(tr, 33, tr, 35, "C.NO", { bold: true, align: "left" });
  cell(tr, 37, tr, 43, "Sd . . .", { bold: true, align: "left" });
  rowH(tr, 20.1);
  tr++;

  const sigs =
    Array.isArray(data?.signatures) && data.signatures.length
      ? data.signatures
      : [
          { sno: 1, c_no: "" },
          { sno: 2, c_no: "" },
        ];

  cell(tr, 21, tr, 24, safeStr(sigs[0]?.sno ?? 1), {
    bold: true,
    align: "left",
  });
  rowH(tr, 45);
  tr++;

  cell(tr, 21, tr, 24, safeStr(sigs[1]?.sno ?? 2), {
    bold: true,
    align: "left",
  });
  rowH(tr, 36.75);
  tr++;
  // ───────────────── Footer / Signature Block ─────────────────

  cell(tr, 5, tr, 8, "Place:", {
    bold: true,
    align: "left",
    valign: "middle",
  });

  cell(tr, 9, tr, 12, signaturePlace || "-", {
    align: "left",
    valign: "middle",
  });

  cell(tr, 15, tr, 19, "True Copy", {
    bold: true,
    align: "center",
    valign: "middle",
  });

  cell(tr, 34, tr, 41, "Sd ..", {
    bold: true,
    align: "center",
    valign: "middle",
  });

  rowH(tr, 20);

  // Row 2
  cell(tr + 1, 5, tr + 1, 8, "Date:", {
    bold: true,
    align: "left",
    valign: "middle",
  });

  cell(tr + 1, 9, tr + 1, 12, auctionDate, {
    align: "left",
    valign: "middle",
  });

  cell(tr + 1, 32, tr + 1, 46, "For and behalf of Foreman", {
    bold: true,
    align: "left",
    valign: "middle",
  });

  rowH(tr + 1, 20);

  // Row 3
  cell(tr + 2, 32, tr + 2, 46, "AUTHORISED OFFICER", {
    bold: true,
    align: "left",
    valign: "middle",
  });

  rowH(tr + 2, 20);

  // ── Build workbook ────────────────────────────────────────────────────
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const aucNo = data?.auction_no || formData?.auction_no || "Auc";
  const dateStr = new Date().toLocaleDateString("en-IN").replace(/\//g, "-");
  const filename = `TenderNotReceivedByLot_Minutes_${chitId}_${aucNo}_${dateStr}.xlsx`;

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

export default generateTenderNotReceiveBYLOTMinutesExcel;
