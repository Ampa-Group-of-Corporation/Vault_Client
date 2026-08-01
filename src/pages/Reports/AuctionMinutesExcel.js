import ExcelJS from "exceljs";

const safeStr = (v) => (v === null || v === undefined ? "-" : String(v));
const COLS = 8; // A–H
const FONT = "Arial";

const THIN = { style: "thin", color: { argb: "FF888888" } };
const DOTTED = { style: "dotted", color: { argb: "FF000000" } };

// A single rich-text run
const run = (text, { bold = false, sz = 9, italic = false } = {}) => ({
  text: safeStr(text),
  font: { name: FONT, size: sz, bold, italic },
});

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export const generateAuctionMinutesExcel = async (
  data,
  formData,
  returnBlob = false,
) => {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Auction Minutes", {
    views: [{ showGridLines: false }], // clean white background, like the PDF
    pageSetup: {
      paperSize: 9, // A4
      orientation: "portrait",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      margins: {
        left: 0.4,
        right: 0.4,
        top: 0.4,
        bottom: 0.4,
        header: 0.2,
        footer: 0.2,
      },
    },
  });

  ws.columns = [
    { width: 8 }, // A - S.No
    { width: 14 }, // B - C.No / Monthly Rs.
    { width: 26 }, // C - Name / Group No.
    { width: 18 }, // D - Chit No. / Agreement
    { width: 14 }, // E - Auc No.
    { width: 20 }, // F - Branch / text
    { width: 14 }, // G - Chit Value / Discount
    { width: 20 }, // H - right labels
  ];

  let r = 1;

  const writeRange = (row, c1, c2, value, opts = {}) => {
    const {
      bold = false,
      sz = 9,
      align = "center",
      wrap = true,
      border = false,
      dottedBottom = false,
      underline = false,
    } = opts;

    for (let c = c1; c <= c2; c++) {
      const cell = ws.getCell(row, c);
      cell.font = {
        name: FONT,
        size: sz,
        bold,
        underline: underline || undefined,
      };
      cell.alignment = {
        horizontal: align,
        vertical: "middle",
        wrapText: wrap,
      };
      if (border) {
        cell.border = { top: THIN, bottom: THIN, left: THIN, right: THIN };
      } else if (dottedBottom) {
        cell.border = { bottom: DOTTED };
      }
    }

    const topLeft = ws.getCell(row, c1);
    topLeft.value =
      typeof value === "object" && value?.richText ? value : safeStr(value);
    // re-apply alignment on top-left in case richText object overwrote font default
    topLeft.alignment = {
      horizontal: align,
      vertical: "middle",
      wrapText: wrap,
    };

    if (c2 > c1) ws.mergeCells(row, c1, row, c2);
  };

  const setRow = (row, cells) => {
    cells.forEach(({ c1, c2, value, opts }) =>
      writeRange(row, c1, c2, value, opts),
    );
  };

  // ── Row 1: Company Name ────────────────────────────────────────────────
  writeRange(r, 1, COLS, "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD", {
    bold: true,
    sz: 13,
  });
  r++;

  // ── Row 2: Address ────────────────────────────────────────────────────
  writeRange(r, 1, COLS, "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001", {
    sz: 9,
  });
  r++;

  // ── Row 3: Phone/Email ────────────────────────────────────────────────
  writeRange(
    r,
    1,
    COLS,
    `Ph. ${safeStr(data.phone || "04364 - 223132, 223360")}    E-mail : auction@thinkmfc.com`,
    { sz: 9 },
  );
  r++;

  // ── Row 4: Title ──────────────────────────────────────────────────────
  writeRange(r, 1, COLS, "MINUTES OF AUCTION PROCEEDINGS", {
    bold: true,
    sz: 12,
  });
  r++;

  // ── Row 5: Subtitle ───────────────────────────────────────────────────
  writeRange(
    r,
    1,
    COLS,
    "to be filled u/s 18 of the Central Chit Funds Act. 40/ 1982",
    {
      sz: 8,
    },
  );
  r++;

  // ── Row 6: Header row 1 (PSO | Agreement | Instalment) — boxed ────────
  setRow(r, [
    {
      c1: 1,
      c2: 2,
      value: "P. S. O Number",
      opts: { bold: true, border: true },
    },
    {
      c1: 3,
      c2: 5,
      value: "Agreement Number/Date",
      opts: { bold: true, border: true },
    },
    {
      c1: 6,
      c2: 8,
      value: "Instalment No / T.Inst",
      opts: { bold: true, border: true },
    },
  ]);
  r++;

  // ── Row 7: Data row 1 ─────────────────────────────────────────────────
  const instNo = data.installment_range
    ? `${data.installment_range.min} / ${data.installment_range.max}`
    : safeStr(data.installment_no);
  setRow(r, [
    {
      c1: 1,
      c2: 2,
      value: safeStr(data.group_roc_details.pso_no || "-"),
      opts: { border: true },
    },
    {
      c1: 3,
      c2: 5,
      value: safeStr(
        data.group_roc_details.registration_no ||
          data.group_roc_details.registration_date,
      ),
      opts: { border: true },
    },
    { c1: 6, c2: 8, value: instNo, opts: { border: true } },
  ]);
  r++;

  // ── Row 8: Auc label — its own boxed row, bold ─────────────────────────
  const aucLabel = `Auc. ${safeStr(data.auction_no)} / ${safeStr(data.auction_no)} / ${safeStr(data.auction_no)}`;
  writeRange(r, 1, COLS, aucLabel, { bold: true, border: true });
  r++;

  // ── Row 9: Sec 17(2b) — right aligned, no border ──────────────────────
  writeRange(r, 1, COLS, "Sec. 17 (2b)", { bold: true, sz: 8, align: "right" });
  r++;

  // ── Row 10: Header row 2 — boxed ───────────────────────────────────────
  setRow(r, [
    { c1: 1, c2: 1, value: "Monthly Rs.", opts: { bold: true, border: true } },
    { c1: 2, c2: 3, value: "Group No.", opts: { bold: true, border: true } },
    { c1: 4, c2: 4, value: "Chit No.", opts: { bold: true, border: true } },
    {
      c1: 5,
      c2: 6,
      value: "Auc No / T.Inst",
      opts: { bold: true, border: true },
    },
    {
      c1: 7,
      c2: 8,
      value: "Chit Value Rs.",
      opts: { bold: true, border: true },
    },
  ]);
  r++;

  // ── Row 11: Data row 2 ────────────────────────────────────────────────
  const monthlyRs = safeStr(
    data.group_details.monthly_due
      ? Number(data.group_details.monthly_due).toLocaleString("en-IN") + "/-"
      : data.group_details.monthly_due || "-",
  );
  const chitValue = safeStr(
    data.group_details.amount
      ? Number(data.group_details.amount).toLocaleString("en-IN") + "/-"
      : data.group_details.amount || "-",
  );
  const aucNoInst =
    data.current_auction.auction_no && data.group_details.duration
      ? `${data.current_auction.auction_no} / ${data.group_details.duration}`
      : safeStr(data.group_details.duration || "-");

  setRow(r, [
    { c1: 1, c2: 1, value: monthlyRs, opts: { border: true } },
    {
      c1: 2,
      c2: 3,
      value: safeStr(formData?.chit_id || formData?.chit_id || "-"),
      opts: { border: true },
    },
    {
      c1: 4,
      c2: 4,
      value: safeStr(
        data.winner_details.lot_no || data.winner_details.lot_no || "-",
      ),
      opts: { border: true },
    },
    { c1: 5, c2: 6, value: aucNoInst, opts: { border: true } },
    { c1: 7, c2: 8, value: chitValue, opts: { border: true } },
  ]);
  r++;

  // ── Row 12: Winner paragraph — TRUE inline bold via rich text ─────────
  const prizeWords = safeStr(data.prize_amount_words || "");
  const prizeAmt = safeStr(
    data.prize_amount
      ? "Rs." + Number(data.prize_amount).toLocaleString("en-IN") + "/-"
      : data.prize_amount_display || "-",
  );
  const winnerName = safeStr(data.winner_name || data.full_name);
  const auctionOrdinal = safeStr(data.auction_no_text || data.auction_no);
  const auctionDate = safeStr(data.auction_date);

  writeRange(
    r,
    1,
    COLS,
    {
      richText: [
        run("Sri. "),
        run(winnerName, { bold: true }),
        run(`, No.${safeStr(data.winner_no || "-")}, `),
        run(
          `${safeStr(data.winner_address || data.address || "-")} has been declared as prized subscriber for `,
        ),
        run(prizeAmt, { bold: true }),
        run(` (${prizeWords}) in the `),
        run(`${auctionOrdinal}th`, { bold: true }),
        run(" auction held on "),
        run(auctionDate, { bold: true }),
        run(
          ` ${safeStr(data.auction_time || "between 3:30 and 3:45 P.M")} at ${safeStr(
            data.auction_place || "No.13-A1, Cutchery Road, Mayiladuturai",
          )}..whose bid is the highest amount of discount.`,
        ),
      ],
    },
    { sz: 9, align: "left" },
  );
  ws.getRow(r).height = 42;
  r++;

  // ── Row 13: Sec 17(2a, 2d) ───────────────────────────────────────────
  writeRange(r, 1, COLS, "Sec. 17 (2a, 2d)", {
    bold: true,
    sz: 8,
    align: "right",
  });
  r++;

  // ── Row 14: TENDERS RECEIVED ──────────────────────────────────────────
  writeRange(r, 1, COLS, "TENDERS RECEIVED", {
    bold: true,
    sz: 10,
    underline: true,
  });
  r++;

  // ── Row 15: Tenders table header — no grid border, like the PDF ───────
  setRow(r, [
    { c1: 1, c2: 1, value: "S.No.", opts: { bold: true } },
    { c1: 2, c2: 2, value: "C.No.", opts: { bold: true } },
    {
      c1: 3,
      c2: 5,
      value: "Name of the Subscribers",
      opts: { bold: true, align: "left" },
    },
    { c1: 6, c2: 7, value: "", opts: { bold: true } },
    {
      c1: 8,
      c2: 8,
      value: "Discount Rs.",
      opts: { bold: true, align: "right" },
    },
  ]);
  r++;

  // ── Tender data rows (no border) ───────────────────────────────────────
  const tenders = Array.isArray(data.tenders)
    ? data.tenders
    : Array.isArray(data.participants)
      ? data.participants
      : [];

  tenders.forEach((t, idx) => {
    const discount = t.discount || t.bid_amount || t.discount_amount || "-";
    setRow(r, [
      { c1: 1, c2: 1, value: idx + 1, opts: {} },
      {
        c1: 2,
        c2: 2,
        value: safeStr(t.c_no || t.lot_no || t.chit_no || "-"),
        opts: { bold: true },
      },
      {
        c1: 3,
        c2: 5,
        value: safeStr(t.name || t.full_name || "-"),
        opts: { bold: true, align: "left" },
      },
      {
        c1: 6,
        c2: 7,
        value: safeStr(t.branch || t.office || "Head Office"),
        opts: {},
      },
      {
        c1: 8,
        c2: 8,
        value:
          typeof discount === "number"
            ? Number(discount).toLocaleString("en-IN")
            : safeStr(discount),
        opts: { bold: true, align: "right" },
      },
    ]);
    r++;
  });

  // ── Sec 17(2c) × 2 ───────────────────────────────────────────────────
  for (let i = 0; i < 1; i++) {
    writeRange(r, 1, COLS, "Sec. 17 (2c)", {
      bold: true,
      sz: 8,
      align: "right",
    });
    r++;
  }

  // ── DIVIDEND ASSESSMENT MEMO ──────────────────────────────────────────
  writeRange(r, 1, COLS, "DIVIDEND ASSESSMENT MEMO", {
    bold: true,
    sz: 10,
    underline: true,
  });
  r++;

  // Dividend / Discount get a dotted underline (fill-in-blank), exactly as
  // in the PDF; Prize Amount / Commission / Auction Amount do not.
  const fmtNum = (n) => (n ? Number(n).toLocaleString("en-IN") : "-");
  const divRows = [
    {
      label: "Prize Amount",
      value: fmtNum(data.winner_details.prize_amount),
      dotted: false,
      rightLabel: "Dividend Distributable",
      rightVal: fmtNum(data.winner_details.total_dividend),
    },
    {
      label: "Commission",
      value: fmtNum(data.winner_details.company_commission),
      dotted: false,
      rightLabel: "Dividend for each\nSubscriber",
      rightVal: fmtNum(data.winner_details.dividend_per_person),
    },
    {
      label: "Dividend",
      value: fmtNum(data.winner_details.total_dividend),
      dotted: true,
      rightLabel: "",
      rightVal: "",
    },
    {
      label: "Discount",
      value: fmtNum(data.winner_details.bid_amount),
      dotted: true,
      rightLabel: "",
      rightVal: "",
    },
    {
      label: "Auction Amount",
      value: fmtNum(data.group_details.amount),
      dotted: false,
      rightLabel: "",
      rightVal: "",
    },
  ];

  divRows.forEach(({ label, value, dotted, rightLabel, rightVal }) => {
    writeRange(r, 1, 1, label, { bold: true, align: "left" });
    writeRange(r, 2, 2, "Rs.", {});
    writeRange(r, 3, 3, value, { align: "right", dottedBottom: dotted });
    if (rightLabel) {
      writeRange(r, 5, 6, rightLabel, { bold: true, align: "left" });
      writeRange(r, 7, 7, "Rs.", {});
      writeRange(r, 8, 8, rightVal, { align: "right" });
      if (rightLabel.includes("\n")) ws.getRow(r).height = 26;
    }
    r++;
  });

  // ── Next auction paragraph — bold date/time ────────────────────────────
  writeRange(
    r,
    1,
    COLS,
    {
      richText: [
        run("The next auction will be held on "),
        run(safeStr(data.next_auction_date), { bold: true }),
        run(" between "),
        run(safeStr(data.next_auction_time?.split(" and ")[0] || "03:30"), {
          bold: true,
        }),
        run(" and "),
        run(
          safeStr(data.next_auction_time?.split(" and ")[1] || "03:45 P.M."),
          { bold: true },
        ),
        run(
          ` at ${safeStr(data.next_auction_place || "No.13-A1, Cutchery Road, Mayiladuturai")}.`,
        ),
      ],
    },
    { sz: 9, align: "left" },
  );
  ws.getRow(r).height = 20;
  r++;

  // Subscriber reminder — bold amount/date
  writeRange(
    r,
    1,
    COLS,
    {
      richText: [
        run(
          "Therefore Subscribers are requested to remit the next instalment due ",
        ),
        run(safeStr(data.next_installment_amt || "-"), { bold: true }),
        run(" on or before "),
        run(safeStr(data.next_due_date || "-"), { bold: true }),
        run(
          " and maintain the schedule amount. On failure of payment, the dividend will be penalised.",
        ),
      ],
    },
    { sz: 9, align: "left" },
  );
  ws.getRow(r).height = 20;
  r++;

  const prizePara =
    `The prize amount of Rs.${safeStr(data.prev_prize_amount || "-/-")} in the auction No.${safeStr(data.prev_auction_no || "-")} ` +
    `held on ${safeStr(data.prev_auction_date || "-")} was paid to the subscriber - Chit No.- of - on -.`;
  writeRange(r, 1, COLS, prizePara, { sz: 9, align: "left" });
  ws.getRow(r).height = 18;
  r++;

  // ── Sec 17(2e, 2f) ────────────────────────────────────────────────────
  writeRange(r, 1, COLS, "Sec. 17 (2e, 2f)", {
    bold: true,
    sz: 8,
    align: "right",
  });
  r++;

  // ── Previous month ────────────────────────────────────────────────────
  writeRange(
    r,
    1,
    COLS,
    `The Auction Minutes of Previous Month was filed on ${safeStr(data.prev_minutes_date || "-")} -`,
    { bold: true, sz: 9, align: "left" },
  );
  r++;

  const particulars = [
    "Particulars of deposit, if any of the prize\nAmount u/s/22(2) of the Central Chit Funds\nAct 40/1982 since the date of the Previous draw",
    "Particulars of deposit, if any, money u/s/22(1)\n30(1) & 33(4) of the Central Chit Funds\nAct 40/1982 Since the date of the previous draw",
  ];
  particulars.forEach((para) => {
    writeRange(r, 1, 6, para, { sz: 9, align: "left" });
    writeRange(r, 7, 8, "-    ---", { sz: 9, align: "right" });
    ws.getRow(r).height = 40;
    r++;
  });

  writeRange(r, 1, COLS, "Amount withdrawn from the approved bank", {
    bold: true,
    sz: 9,
    align: "left",
  });
  r++;

  const bankItems = [
    "1. The name of the Bank",
    "2. The purpose for which the amount was\n   withdrawn since the date of the previous draw",
  ];
  bankItems.forEach((item) => {
    writeRange(r, 1, 6, item, { sz: 9, align: "left" });
    writeRange(r, 7, 8, "-    ---", { sz: 9, align: "right" });
    ws.getRow(r).height = item.includes("\n") ? 26 : 16;
    r++;
  });

  // ── Signature header ──────────────────────────────────────────────────
  writeRange(
    r,
    6,
    7,
    "Signature of the Subscribers present\nChit Agreement number",
    { bold: true, sz: 9, align: "right" },
  );
  ws.getRow(r).height = 26;
  r++;

  // Signature table header (no border)
  writeRange(r, 1, 1, "S. No", { bold: true });
  writeRange(r, 2, 3, "C.NO", { bold: true });
  writeRange(r, 8, 8, "Sd . . .", { align: "right" });
  r++;

  const sigs = Array.isArray(data.signatures)
    ? data.signatures
    : [
        { sno: 1, c_no: "" },
        { sno: 2, c_no: "" },
      ];
  sigs.forEach((sig, idx) => {
    writeRange(r, 1, 1, sig.sno || idx + 1, {});
    writeRange(r, 2, 3, safeStr(sig.c_no || ""), {});
    writeRange(r, 8, 8, idx > 0 ? "Sd .." : "", { align: "right" });
    r++;
  });

  // ── Footer ────────────────────────────────────────────────────────────
  writeRange(r, 6, COLS, "For and behalf of Foreman", {
    bold: true,
    sz: 9,
    align: "right",
  });
  r++;

  // ── Build workbook ────────────────────────────────────────────────────
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const chitId = data.chit_id || formData?.chit_id || "Chit";
  const aucNo = data.auction_no || formData?.auction_no || "Auc";
  const dateStr = new Date().toLocaleDateString("en-IN").replace(/\//g, "-");
  const filename = `AuctionMinutes_${chitId}_${aucNo}_${dateStr}.xlsx`;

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
