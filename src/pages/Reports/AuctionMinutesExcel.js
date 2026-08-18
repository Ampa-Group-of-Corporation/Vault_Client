import ExcelJS from "exceljs";

const safeStr = (v) => (v === null || v === undefined ? "-" : String(v));
const FONT = "Arial";

// ── exact column widths copied from the reference template (cols A..AW) ────
const COL_WIDTHS = [
  0.14, 8.43, 2.86, 0.57, 4.86, 0.14, 1.71, 0.86, 2.71, 3.43, 0.14, 7.29, 2.86,
  1.86, 0.71, 3.43, 3.71, 8.71, 0.29, 2.14, 0.14, 8.43, 1.0, 8.43, 1.57, 1.0,
  8.43, 2.14, 0.14, 0.57, 8.43, 1.14, 1.71, 4.43, 1.0, 3.43, 5.57, 0.14, 8.43,
  1.86, 0.29, 1.57, 2.86, 1.71, 5.29, 2.14, 2.57, 0.14, 8.43,
];
const COLS = COL_WIDTHS.length; // 49 -> A..AW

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
export const generateAuctionMinutesExcel = async (
  data,
  formData,
  returnBlob = false,
) => {
  const winner = data?.winner_details || {};
  const currentAuction = data?.current_auction || {};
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

  const auctionDate = formatDate(winner.auction_date);
  const nextAuctionDate = formatDate(nextAuction.auction_date);
  const chequeIssuedDate = formatDate(data?.cheque_issued_date);
  const commission = formatAmount(winner.company_commission);
  const dividendTotal = formatAmount(winner.total_dividend);
  const roundOff = formatAmount(currentAuction.dividend_round_off);
  const dividendDistributable = formatAmount(winner.total_dividend);
  const dividendPerSub = formatAmount(winner.dividend_per_person);
  const discountVal = formatAmount(winner.bid_amount);
  const auctionAmount = formatAmount(group.amount);
  const prizeAmount = winner?.prize_amount ?? 0;

  // winner's row is shown first & bold, same as the reference (Elango's row is bold)
  const sorted = [...participants].sort((a, b) => {
    const aIsWinner = a.lot_no === winner.lot_no;
    const bIsWinner = b.lot_no === winner.lot_no;
    if (aIsWinner) return -1;
    if (bIsWinner) return 1;
    return (Number(b.bid_amount) || 0) - (Number(a.bid_amount) || 0);
  });

  const rejectedParticipants = data?.rejected_participants || [];
  const hasRejected = rejectedParticipants.length > 0;

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("ordinnay auc minuts", {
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

  const cell = (r1, c1, r2, c2, value, opts = {}) => {
    const {
      bold = false,
      sz = 11,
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

  cell(2, 10, 2, 42, "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD", {
    bold: true,
    align: "center",
    sz: 12,
  });

  cell(3, 10, 3, 42, "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001", {
    align: "center",
    sz: 12,
  });

  cell(
    4,
    10,
    4,
    42,
    `Ph. ${safeStr(
      data?.phone || "04364 - 223132, 223360",
    )}    E-mail : auction@thinkmfc.com`,
    {
      align: "center",
      sz: 12,
    },
  );

  cell(5, 1, 5, 47, "MINUTES OF AUCTION PROCEEDINGS", {
    bold: true,
    align: "center",
    sz: 12,
  });

  cell(
    6,
    1,
    6,
    47,
    "to be filled u/s 18 of the Central Chit Funds Act. 40/ 1982",
    {
      align: "center",
      sz: 12,
    },
  );

  for (const r of [2, 3, 4, 5, 6]) {
    rowH(r, 22);
  }

  cell(7, 8, 7, 13, "P. S. O Number", {
    bold: true,
    align: "center",
    box: true,
    sz: 11,
  });

  cell(7, 14, 7, 27, "Agreement Number/Date", {
    bold: true,
    align: "center",
    box: true,
    sz: 11.5,
  });

  cell(7, 28, 7, 40, "Instalment No / T.Inst", {
    bold: true,
    align: "center",
    box: true,
    sz: 11.5,
  });

  rowH(7, 24);

  const instNo = `${auctionNo} / ${group.duration || "-"}`;

  cell(8, 8, 8, 13, groupRoc.pso_no || "-", {
    bold: true,
    align: "center",
    box: true,
    sz: 12,
  });

  cell(
    8,
    14,
    8,
    27,
    `${safeStr(groupRoc.registration_no)}/${formatDate(
      groupRoc.registration_date,
    )}`,
    {
      bold: true,
      align: "center",
      box: true,
      sz: 12,
    },
  );

  cell(8, 28, 8, 40, instNo, {
    bold: true,
    align: "center",
    box: true,
    sz: 12,
  });

  rowH(8, 24);
  cell(9, 3, 9, 48, `Auc. ____ / _____ / ${auctionDate}`, {
    align: "center",
    box: true,
    sz: 13,
  });

  rowH(9, 24);

  cell(10, 38, 10, 47, "Sec. 17 (2b)", {
    bold: true,
    align: "right",
    sz: 13,
  });

  rowH(10, 24);

  cell(11, 2, 11, 10, "Monthly Rs.", {
    bold: true,
    align: "center",
    box: true,
    sz: 12,
  });

  cell(11, 11, 11, 17, "Group No.", {
    bold: true,
    align: "center",
    box: true,
    sz: 12,
  });

  cell(11, 18, 11, 23, "Lot No.", {
    bold: true,
    align: "center",
    box: true,
    sz: 12,
  });

  cell(11, 24, 11, 38, "Auc No / T.Inst", {
    bold: true,
    align: "center",
    box: true,
    sz: 12,
  });

  cell(11, 39, 11, 48, "Chit Value Rs.", {
    bold: true,
    align: "center",
    box: true,
    sz: 12,
  });

  rowH(11, 24);

  cell(12, 2, 12, 10, `${formatAmount(group.monthly_due)}/-`, {
    bold: true,
    align: "center",
    box: true,
    sz: 11.5,
  });

  cell(12, 11, 12, 17, chitId, {
    bold: true,
    align: "center",
    box: true,
    sz: 11.5,
  });

  cell(12, 18, 12, 23, winner.lot_no || "-", {
    bold: true,
    align: "center",
    box: true,
    sz: 11.5,
  });

  cell(12, 24, 12, 38, `${auctionNo} / ${group.duration || "-"}`, {
    bold: true,
    align: "center",
    box: true,
    sz: 11.5,
  });

  cell(12, 39, 12, 48, `${formatAmount(group.amount)}/-`, {
    bold: true,
    align: "center",
    box: true,
    sz: 11.5,
  });

  rowH(12, 24);

  const prizeAmt = prizeAmount ? `Rs.${formatAmount(prizeAmount)}/-` : "-";

  cell(13, 1, 13, 47, null, {
    align: "left",
    valign: "middle",
    wrap: true,
    sz: 20,

    richText: [
      run("Sri. ", {
        bold: true,
        size: 20,
      }),

      run(applicant.full_name || "-", {
        bold: true,
        size: 20,
      }),

      run(
        `, ${safeStr(applicant.address || "")}${
          applicant.address ? ", " : ""
        }${safeStr(applicant.city || "")}${
          applicant.pincode ? " - " + applicant.pincode : ""
        } has been declared as prized subscriber for Rs.`,
        {
          size: 25,
        },
      ),

      run(prizeAmt, {
        bold: true,
        size: 15,
      }),

      run("/- (", {
        size: 15,
      }),

      run(numberToWords(prizeAmount), {
        bold: true,
        size: 15,
      }),

      run(") in the ", {
        size: 15,
      }),

      run(`${auctionNo}th`, {
        bold: true,
        size: 15,
      }),

      run(" auction held on ", {
        size: 15,
      }),

      run(auctionDate, {
        bold: true,
        size: 15,
      }),

      run(" between ", {
        size: 15,
      }),

      run("3:30", {
        bold: true,
        size: 15,
      }),

      run(" and ", {
        size: 15,
      }),

      run("3:45 P.M", {
        bold: true,
        size: 15,
      }),

      run(" at No.13-A1, Cutchery Road, ", {
        size: 15,
      }),

      run("Mayiladuturai", {
        bold: true,
        size: 15,
      }),

      run(". whose bid is the highest amount of discount.", {
        size: 15,
      }),
    ],
  });

  rowH(13, 42);

  cell(14, 40, 14, 49, "Sec. 17 (2a, 2d)", {
    bold: true,
    align: "left",
    sz: 12,
  });

  rowH(14, 24);
  cell(15, 1, 15, 47, "TENDERS RECEIVED", {
    bold: true,
    underline: true,
    align: "center",
    sz: 13,
  });
  rowH(15, 22);

  cell(16, 2, 16, 5, "S.No.", {
    bold: true,
    align: "center",
    sz: 12,
  });

  cell(16, 6, 16, 10, "C.No.", {
    bold: true,
    align: "center",
    sz: 12,
  });

  cell(16, 11, 16, 28, "Name of the Subscribers", {
    bold: true,
    align: "center",
    sz: 12,
  });

  cell(16, 39, 16, 48, "Discount Rs.", {
    bold: true,
    align: "right",
    sz: 12,
  });

  rowH(16, 24);
  let tr = 17;

  const rows = sorted.length > 0 ? sorted : [{}];

  rows.forEach((p, i) => {
    const isWinner = i === 0;

    cell(tr, 2, tr, 4, i + 1, {
      bold: isWinner,
      align: "center",
      sz: 11.5,
    });

    cell(tr, 7, tr, 11, p.lot_no || "-", {
      bold: isWinner,
      align: "center",
      sz: 11.5,
    });

    cell(tr, 12, tr, 29, p.full_name || "-", {
      bold: isWinner,
      align: "center",
      sz: 11.5,
    });

    cell(tr, 30, tr, 39, p.branch || "-", {
      bold: isWinner,
      align: "left",
      sz: 11.5,
    });

    cell(tr, 40, tr, 49, formatAmount(p.bid_amount ), {
      bold: isWinner,
      align: "center",
      sz: 11.5,
    });

    rowH(tr, 24);

    tr++;
  });

  rejectedParticipants.forEach((p, idx) => {
    const sNo = sorted.length + idx + 1;

    cell(tr, 2, tr, 4, sNo, {
      align: "center",
      sz: 11.5,
    });

    cell(tr, 7, tr, 11, p.lot_no || "-", {
      align: "center",
      sz: 11.5,
    });

    cell(tr, 12, tr, 29, p.full_name || "-", {
      align: "center",
      sz: 11.5,
    });

    cell(tr, 30, tr, 39, p.branch || "-", {
      align: "left",
      sz: 11.5,
    });

    cell(tr, 40, tr, 49, formatAmount(p.bid_amount), {
      align: "center",
      sz: 11.5,
    });

    rowH(tr, 24);

    tr++;
  });

  cell(tr, 1, tr, 13, "", {});
  rowH(tr, 20);
  tr++;

  let noteText = "";
  if (hasRejected) {
    const startNo = sorted.length + 1;
    const endNo = sorted.length + rejectedParticipants.length;
    const slNoText = startNo === endNo ? `${startNo}` : `${startNo} - ${endNo}`;
    noteText = `SI.No.${slNoText} has been invalidated, as below the ceiling amount of discount with minimum slab.`;
  }
  cell(tr, 1, tr, 47, noteText, { bold: true, align: "left", wrap: false });
  rowH(tr, 20);
  tr++;

  cell(tr, 1, tr, 13, "", {});
  rowH(tr, 20);
  tr++;

  rowH(tr, 15);
  tr++;
  rowH(tr, 15);
  tr++;
  cell(tr, 3, tr, 49, "", {});
  rowH(tr, 0.75);
  tr++;

  const delta = tr - 22;
  const R = (origRow) => origRow + delta;

  cell(R(22), 38, R(22), 47, "Sec. 17 (2c)", {
    bold: true,
    align: "right",
    sz: 12,
  });

  rowH(R(22), 24);

  cell(R(23), 2, R(23), 48, "DIVIDEND ASSESSMENT MEMO", {
    bold: true,
    underline: true,
    align: "center",
    sz: 13,
  });

  rowH(R(23), 26);
  cell(R(24), 2, R(24), 15, "Prize Amount", {
    bold: true,
    align: "left",
    sz: 12,
  });

  cell(R(24), 16, R(24), 16, "Rs.", {
    align: "right",
    sz: 10,
  });

  cell(R(24), 17, R(24), 23, formatAmount(prizeAmount), {
    align: "right",
    sz: 11.5,
  });

  cell(R(24), 27, R(24), 38, "Dividend Distributable", {
    bold: true,
    align: "left",
    sz: 12,
  });

  cell(R(24), 39, R(24), 39, "Rs.", {
    align: "right",
    sz: 10,
  });

  cell(R(24), 43, R(24), 47, dividendDistributable, {
    align: "right",
    sz: 11.5,
  });

  rowH(R(24), 20.1);

  cell(R(25), 2, R(25), 9, "Commission", {
    bold: true,
    align: "left",
    sz: 12,
  });

  cell(R(25), 10, R(25), 10, "Rs.", {
    align: "right",
    sz: 10,
  });

  cell(R(25), 11, R(25), 15, commission, {
    align: "right",
    sz: 11.5,
  });

  cell(R(25), 27, R(26), 38, "Dividend for each Subscriber", {
    bold: true,
    align: "left",
    sz: 12,
  });

  cell(R(25), 39, R(26), 42, "Rs.", {
    align: "right",
    sz: 10,
  });

  cell(R(25), 43, R(26), 47, dividendPerSub, {
    align: "right",
    sz: 11.5,
  });

  rowH(R(25), 20.1);

  cell(R(26), 2, R(26), 9, "Dividend", {
    bold: true,
    align: "left",
    sz: 12,
  });

  cell(R(26), 10, R(26), 10, "Rs.", {
    align: "right",
    sz: 10,
  });

  cell(R(26), 11, R(26), 15, dividendTotal, {
    align: "right",
    sz: 11.5,
  });

  rowH(R(26), 20.1);

  cell(R(27), 2, R(27), 9, "Round Off A/C", {
    bold: true,
    align: "left",
    sz: 12,
  });

  cell(R(27), 10, R(27), 10, "Rs.", {
    align: "right",
    sz: 10,
  });

  cell(R(27), 11, R(27), 15, roundOff, {
    align: "right",
    dashedTop: true,
    sz: 11.5,
  });

  rowH(R(27), 20.1);

  cell(R(28), 2, R(28), 15, "Discount", {
    bold: true,
    align: "left",
    sz: 12,
  });

  cell(R(28), 16, R(28), 16, "Rs.", {
    align: "right",
    sz: 10,
  });

  cell(R(28), 17, R(28), 23, discountVal, {
    align: "right",
    sz: 11.5,
  });

  rowH(R(28), 20.1);

  cell(R(29), 2, R(29), 15, "Auction Amount", {
    bold: true,
    align: "left",
    sz: 12,
  });

  cell(R(29), 16, R(29), 16, "Rs.", {
    align: "right",
    sz: 10,
  });

  cell(R(29), 17, R(29), 23, auctionAmount, {
    align: "right",
    dashedTop: true,
    dashedBottom: true,
    sz: 11.5,
  });

  rowH(R(29), 20.1);

  rowH(R(30), 18);

  cell(R(31), 2, R(31), 48, "", {});

  ws.getRow(R(31)).height = 0.95;

  for (let c = 2; c <= 48; c++) {
    ws.getCell(R(31), c).border = {
      top: MEDIUM,
    };
  }

  rowH(R(32), 6.0);
  cell(R(33), 2, R(33), 48, null, {
    align: "justify",
    richText: [
      run("The next auction will be held on ", { size: 18 }),
      run(nextAuctionDate, { bold: true, size: 18 }),
      run(" between ", { size: 18 }),
      run("03:30", { bold: true, size: 18 }),
      run(" and ", { size: 18 }),
      run("03:45 P.M.", { bold: true, size: 18 }),
      run(" at No.13-A1, Cutchery Road, Mayiladuturai.", { size: 18 }),
    ],
  });
  rowH(R(33), 30);

  cell(R(34), 2, R(34), 48, null, {
    align: "justify",
    richText: [
      run(
        "Therefore Subscribers are requested to remit the next instalment due ",
        { size: 18 },
      ),

      run(`Rs.${formatAmount(nextInstalment)}/-`, {
        bold: true,
        size: 18,
      }),

      run(" on or before ", {
        size: 18,
      }),

      run(nextAuctionDate, {
        bold: true,
        size: 18,
      }),

      run(
        " and maintain the schedule amount. On failure of payment, the dividend will be penalised.",
        { size: 18 },
      ),
    ],
  });

  rowH(R(34), 32);

  cell(R(35), 2, R(35), 48, null, {
    align: "justify",
    fontSize: 18,
    richText: [
      run("The prize amount of Rs.", { fontSize: 18 }),

      run(`${formatAmount(previousAuction?.prize_amount || 0)}/-`, {
        bold: true,
        fontSize: 18,
      }),

      run(" in the auction No.", { fontSize: 18 }),

      run(`${previousAuction?.auction_no || "-"}`, {
        bold: true,
        fontSize: 18,
      }),

      run(" held on ", { fontSize: 18 }),

      run(formatDate(previousAuction?.auction_date), {
        bold: true,
        fontSize: 18,
      }),

      run(" was paid to the subscriber Sri ", { fontSize: 18 }),

      run(previousAuction?.full_name || "-", { bold: true, fontSize: 18 }),

      run(" Lot No.", { fontSize: 18 }),

      run(`${previousAuction?.lot_no || "-"}`, { bold: true, fontSize: 18 }),

      run(" of ", { fontSize: 18 }),

      run(`${previousAuction?.branch || "-"}`, { bold: true, fontSize: 18 }),

      run(" on ", { fontSize: 18 }),

      run(chequeIssuedDate || "-", { bold: true, fontSize: 18 }),

      run(".", { fontSize: 18 }),
    ],
  });

  rowH(R(35), 40);

  cell(R(36), 2, R(36), 48, null, {
    align: "justify",
    sz: 18,
    richText: [
      run("The prize amount of Rs.", { size: 18 }),

      run(`${formatAmount(previousAuction?.prize_amount || 0)}/-`, {
        bold: true,
        size: 18,
      }),

      run(" in the auction No.", { size: 18 }),

      run(`${previousAuction?.auction_no || "-"}`, {
        bold: true,
        size: 18,
      }),

      run(" held on ", { size: 18 }),

      run(formatDate(previousAuction?.auction_date), {
        bold: true,
        size: 18,
      }),

      run(" was deposited on _____________ in ", { size: 18 }),

      run("The Karur Vysya Bank Ltd.", {
        bold: true,
        size: 18,
      }),

      run(", at ", { size: 18 }),

      run("Mayiladuturai", {
        bold: true,
        size: 18,
      }),

      run(" for the subscriber Sri ", { size: 18 }),

      run(previousAuction?.full_name || "-", {
        size: 18,
      }),

      run(" Lot No.", { size: 18 }),

      run(`${previousAuction?.lot_no || "-"}`, {
        bold: true,
        size: 18,
      }),

      run(" of ", { size: 18 }),

      run(`${previousAuction?.branch || "-"}`, {
        bold: true,
        size: 18,
      }),

      run(".", { size: 18 }),
    ],
  });

  rowH(R(36), 38);

  cell(R(37), 39, R(37), 48, "Sec. 17 (2e, 2f)", {
    bold: true,
    align: "right",
    size: 18,
  });
  rowH(R(37), 20);

  ws.getRow(R(37)).addPageBreak();

  rowH(R(38), 12);
  rowH(R(39), 16);
  cell(
    R(39),
    3,
    R(39),
    49,
    `The Auction Minutes of Previous Month was filed on `,
    { bold: true, align: "left", size: 18 },
  );
  rowH(R(39), 20.1);

  cell(
    R(40),
    4,
    R(42),
    18,
    "Particulars of deposit, if any of the prize\nAmount u/s/22(2) of the Central Chit Funds\nAct 40/1982 since the date of the Previous draw",
    { valign: "center", size: 12 },
  );
  cell(R(41), 26, R(41), 26, "-", { align: "center" });
  cell(
    R(40),
    35,
    R(42),
    45,
    bankDepositPrize === "-" ? "---" : bankDepositPrize,
    { align: "center", size: 12 },
  );
  rowH(R(40), 9.95);
  rowH(R(41), 20.1);
  rowH(R(42), 17.1);

  cell(
    R(43),
    4,
    R(45),
    18,
    "Particulars of deposit, if any, money u/s/22(1)\n30(1) & 33(4) of the Central Chit Funds\nAct 40/1982 Since the date of the previous draw",
    { valign: "center", size: 12 },
  );
  cell(R(44), 26, R(44), 26, "-", { align: "center" });
  cell(
    R(43),
    35,
    R(45),
    45,
    bankDepositMoney === "-" ? "---" : bankDepositMoney,
    { align: "center" },
  );
  rowH(R(43), 17.1);
  rowH(R(44), 20.1);
  rowH(R(45), 9.95);

  cell(
    R(46),
    4,
    R(50),
    18,
    "Amount withdrawn from the approved bank\n\n1. The name of the Bank\n\n2. The purpose for which the amount was\n    withdrawn since the date of the previous\n    draw",
    { valign: "center", size: 12 },
  );
  cell(R(48), 26, R(48), 26, "-", { align: "center" });
  cell(
    R(47),
    35,
    R(49),
    45,
    [bankWithdrawnName, bankWithdrawnPurpose]
      .filter((v) => v && v !== "-")
      .join(" / ") || "---",
    { align: "center", size: 12 },
  );
  rowH(R(46), 17.25);
  rowH(R(47), 18.0);
  rowH(R(48), 17.1);
  rowH(R(49), 12.0);
  rowH(R(50), 26.1);

  cell(R(51), 23, R(51), 46, "Signature of the Subscribers present", {
    bold: true,
    align: "left",
    size: 12,
  });
  rowH(R(51), 20.1);
  cell(R(52), 23, R(52), 43, "Chit Agreement number", {
    bold: true,
    align: "left",
    size: 12,
  });
  rowH(R(52), 20.1);

  cell(R(53), 22, R(53), 32, "S. No", { bold: true, align: "left", size: 12 });
  cell(R(53), 33, R(53), 35, "C.NO", { bold: true, align: "left", size: 12 });
  cell(R(53), 37, R(53), 43, "Sd . . .", {
    bold: true,
    align: "left",
    size: 12,
  });
  rowH(R(53), 20.1);

  const sigs =
    Array.isArray(data?.signatures) && data.signatures.length
      ? data.signatures
      : [
          { sno: 1, c_no: "" },
          { sno: 2, c_no: "" },
        ];

  cell(R(54), 21, R(54), 24, safeStr(sigs[0]?.sno ?? 1), {
    bold: true,
    align: "left",
    size: 12,
  });
  rowH(R(54), 34.5);
  cell(R(55), 21, R(55), 24, safeStr(sigs[1]?.sno ?? 2), {
    bold: true,
    align: "left",
    size: 12,
  });
  rowH(R(56), 12);
 // ─────────────────────────────────────────────────────────────
// Signature / Footer Block
// ─────────────────────────────────────────────────────────────

// Row 57 — small top spacing
rowH(R(57), 4);

// ─────────────────────────────────────────────────────────────
// ROW 58 — Place | True Copy | Sd . . .
// ─────────────────────────────────────────────────────────────

rowH(R(58), 18);

// Place
cell(R(58), 5, R(58), 8, "Place:", {
  bold: true,
  align: "left",
  valign: "middle",
  size: 12,
});

// Place value
cell(R(58), 9, R(58), 13, signaturePlace || "-", {
  align: "left",
  valign: "middle",
  size: 12,
});

// True Copy
cell(R(58), 17, R(58), 24, "True Copy", {
  bold: true,
  align: "center",
  valign: "middle",
  size: 12,
});

// Sd . . .
cell(R(58), 40, R(58), 48, "Sd . . .", {
  bold: true,
  align: "right",
  valign: "middle",
  size: 12,
});

// ─────────────────────────────────────────────────────────────
// ROW 59 — 3px gap
// ─────────────────────────────────────────────────────────────

rowH(R(59), 3);

// ─────────────────────────────────────────────────────────────
// ROW 60 — Date | For and behalf of Foreman
// ─────────────────────────────────────────────────────────────

rowH(R(60), 18);

// Date
cell(R(60), 5, R(60), 8, "Date:", {
  bold: true,
  align: "left",
  valign: "middle",
  size: 12,
});

// Date value
cell(R(60), 9, R(60), 13, formatDate(signatureDate), {
  align: "left",
  valign: "middle",
  size: 12,
});

// For and behalf of Foreman
cell(R(60), 34, R(60), 48, "For and behalf of Foreman", {
  bold: true,
  align: "right",
  valign: "middle",
  size: 12,
});

// ─────────────────────────────────────────────────────────────
// ROW 61 — Authorised Officer
// ─────────────────────────────────────────────────────────────

rowH(R(61), 18);

cell(R(61), 34, R(61), 48, "AUTHORISED OFFICER", {
  bold: true,
  align: "right",
  valign: "middle",
  size: 12,
});

// ─────────────────────────────────────────────────────────────
// Row 62 — small bottom spacing
// ─────────────────────────────────────────────────────────────

rowH(R(62), 4);
  // Bottom spacing
  rowH(R(63), 8);
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const aucNo = data?.auction_no || formData?.auction_no || "Auc";
  const dateStr = new Date().toLocaleDateString("en-IN").replace(/\//g, "-");
  const filename = `Ordinary_Tender_AuctionMinutes_${chitId}_${aucNo}_${dateStr}.xlsx`;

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

export default generateAuctionMinutesExcel;
