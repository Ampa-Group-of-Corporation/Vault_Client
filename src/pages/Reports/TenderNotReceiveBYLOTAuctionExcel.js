import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import logoImage from "../../components/assets/Images/xlsLogo.png";
import Helpers from "../../utills/Helpers";

async function getLogoBase64(src) {
  try {
    const response = await fetch(src);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result.split(",")[1];
        resolve({ base64, ext: blob.type.includes("png") ? "png" : "jpeg" });
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (e) {
    console.warn("Logo load failed:", e);
    return null;
  }
}

export async function generateTenderNotReceiveBYLOTAuctionExcel(
  data,
  formData,
  returnBlob = false,
) {
  try {
    // ── API field mapping ─────────────────────────────────────────
    const participants = data?.participants || [];
    const winnerDetails = data?.winner_details || {};
    const groupDetails = data?.group_details || {};
    const currentAuction = data?.current_auction || {};
    const nextAuction = data?.next_auction || {};
    const applicant = data?.applicant_details || {};
    const nextInstalment = data?.next_installment_amount ?? 0;
    const previousWinner = data?.previousWinner || {};

    const chitId = formData?.chit_id || currentAuction?.chit_id || "";
    const auctionNo = formData?.auction_no ?? currentAuction?.auction_no ?? "";

    // ── Helpers ───────────────────────────────────────────────────
    const fmt = (v) => (v == null ? "" : String(v));
    const fmtAmount = (v) => {
      const num = parseFloat(v);
      return isNaN(num) ? "" : num.toLocaleString("en-IN");
    };

    const fmtDate = (d) => {
      if (!d) return "";
      const dt = new Date(d);
      if (isNaN(dt.getTime())) return "";
      const day = String(dt.getDate()).padStart(2, "0");
      const month = String(dt.getMonth() + 1).padStart(2, "0");
      const year = dt.getFullYear();
      return `${day}.${month}.${year}`;
    };

    // ── Sort — winner first, then by bid_amount descending ────────
    const sorted = [...participants].sort((a, b) => {
      const aIsWinner = a.lot_no === winnerDetails.lot_no;
      const bIsWinner = b.lot_no === winnerDetails.lot_no;
      if (aIsWinner) return -1;
      if (bIsWinner) return 1;
      return (Number(b.bid_amount) || 0) - (Number(a.bid_amount) || 0);
    });

    // ── Derived values ────────────────────────────────────────────
    const winner =
      participants.find((p) => p.lot_no === winnerDetails.lot_no) || {};
    const aucTimeParts = groupDetails.auction_time
      ? groupDetails.auction_time.split(" - ")
      : [];

    // Participants who were rejected / invalidated (below the ceiling
    // amount of discount with minimum slab). Comes from the API — replace
    // this hardcoded sample with `data?.rejected_participants || []` once
    // the backend field is wired up.
    const rejectedParticipants = data?.rejected_participants || [];
    const hasRejected = rejectedParticipants.length > 0;

    const startTime = aucTimeParts[0] || "03:30";
    const endTime = aucTimeParts[1] || "03:45 P.M.";

    const monthlyDue = fmtAmount(groupDetails.monthly_due);
    const chitValue = fmtAmount(groupDetails.amount);
    const duration = fmt(groupDetails.duration);
    const prizeAmount = fmtAmount(winnerDetails.prize_amount);
    const prizeAmountInWords = Helpers.numberToWords(
      Number(winnerDetails.prize_amount) ?? 0,
    );
    const discount = fmtAmount(winnerDetails.bid_amount);
    const commission = fmtAmount(winnerDetails.company_commission);
    const dividend = fmtAmount(winnerDetails.total_dividend);
    const roundOff = fmtAmount(currentAuction.dividend_round_off);
    const divPerPerson = fmtAmount(winnerDetails.dividend_per_person);
    const nextInst = fmtAmount(nextInstalment);
    const chequeIssuedDate = fmtDate(data?.cheque_issued_date);
    const prevPrizeAmount = fmtAmount(previousWinner.prize_amount);
    const prevAuctionNo = fmt(previousWinner.auction_no);

    // ── auction_no == 2 → first_auction_date, else → auction_date ──
    const prevAucDate =
      Number(auctionNo) === 2
        ? fmtDate(previousWinner.first_auction_date)
        : fmtDate(previousWinner.auction_date);

    const prevWinnerName = previousWinner.full_name || "";
    const prevLotNo = previousWinner.lot_no || "";
    // auction_no == 2 → branch first word only
    const prevBranch =
      Number(auctionNo) === 2
        ? previousWinner.branch
          ? previousWinner.branch.split(" ")[0]
          : ""
        : previousWinner.branch || "";

    const winnerName = winner.full_name || applicant.full_name || "";
    const winnerAddr = applicant.address || winner.address || "";
    const pinCode = applicant.pincode || winner.pincode || "";
    const aucDate = fmtDate(currentAuction.auction_date);
    const nextAucDate = fmtDate(nextAuction.auction_date);

    // ── Load logo ─────────────────────────────────────────────────
    const logoData = await getLogoBase64(logoImage);

    // ── Workbook ──────────────────────────────────────────────────
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("Auction Report", {
      pageSetup: {
        orientation: "portrait",
        paperSize: 9,
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
      },
    });

    // ── Column widths ─────────────────────────────────────────────
    ws.columns = [
      { width: 9 }, // A
      { width: 6 }, // B
      { width: 4 }, // C
      { width: 14 }, // D
      { width: 4 }, // E
      { width: 4 }, // F
      { width: 13 }, // G
      { width: 4 }, // H
      { width: 4 }, // I
      { width: 20 }, // J
      { width: 4 }, // K
      { width: 16 }, // L
      { width: 1 }, // M
    ];

    // ── Style helpers ─────────────────────────────────────────────
    const applyStyle = (
      cell,
      {
        bold = false,
        sz = 18,
        halign = "left",
        valign = "middle",
        wrap = false,
        value = null,
        border = false,
        underline = false,
      } = {},
    ) => {
      if (value !== null) cell.value = value;
      cell.font = { name: "Arial", size: sz, bold, underline };
      cell.alignment = { horizontal: halign, vertical: valign, wrapText: wrap };
      if (border) {
        const thin = { style: "thin" };
        cell.border = { top: thin, bottom: thin, left: thin, right: thin };
      }
    };

    const ms = (r1, c1, r2, c2) => ws.mergeCells(r1, c1, r2, c2);
    const setH = (r, h) => {
      ws.getRow(r).height = h;
    };

    // ── ROWS 1-3: Logo + Company header ───────────────────────────
    setH(1, 20);
    setH(2, 20);
    setH(3, 20);

    if (logoData) {
      const logoId = wb.addImage({
        base64: logoData.base64,
        extension: logoData.ext,
      });
      ws.addImage(logoId, {
        tl: { col: 0, row: 0 },
        ext: { width: 70, height: 60 },
        editAs: "oneCell",
      });
    }

    ms(1, 1, 3, 2);
    ms(1, 3, 1, 11);
    applyStyle(ws.getCell(1, 3), {
      value: "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD",
      bold: true,
      sz: 11,
      halign: "center",
      valign: "middle",
    });
    ms(2, 3, 2, 11);
    applyStyle(ws.getCell(2, 3), {
      value: "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001",
      sz: 10,
      halign: "center",
      valign: "middle",
    });
    ms(3, 3, 3, 11);
    applyStyle(ws.getCell(3, 3), {
      value: "Ph. 04364 - 223132, 223360    E-mail : auction@thinkmfc.com",
      sz: 10,
      halign: "center",
      valign: "middle",
    });

    // ── ROW 4: Title ──────────────────────────────────────────────
    setH(4, 20);
    ms(4, 1, 4, 13);
    applyStyle(ws.getCell(4, 1), {
      value: "AUCTION PROCEEDINGS MEMO",
      bold: true,
      sz: 11,
      halign: "center",
      valign: "middle",
    });

    // ── ROW 5: Auc line ───────────────────────────────────────────
    setH(5, 20);
    ms(5, 1, 5, 13);
    applyStyle(ws.getCell(5, 1), {
      value: `   Auc.______/________/ ${aucDate}`,
      sz: 10,
      halign: "center",
    });

    // ── ROW 6: Labels ─────────────────────────────────────────────
    setH(6, 20);
    ms(6, 1, 6, 3);
    applyStyle(ws.getCell(6, 1), {
      value: "Monthly Rs.",
      bold: true,
      sz: 10,
      halign: "right",
    });
    ms(6, 4, 6, 6);
    applyStyle(ws.getCell(6, 4), {
      value: "Group No.",
      bold: true,
      sz: 10,
      halign: "center",
    });
    applyStyle(ws.getCell(6, 7), {
      value: "Lot No.",
      bold: true,
      sz: 10,
      halign: "center",
    });
    ms(6, 8, 6, 10);
    applyStyle(ws.getCell(6, 8), {
      value: "Auc No / T.Inst",
      bold: true,
      sz: 10,
      halign: "center",
    });
    ms(6, 11, 6, 13);
    applyStyle(ws.getCell(6, 11), {
      value: "Chit Value Rs.",
      bold: true,
      sz: 10,
      halign: "right",
    });

    // ── ROW 7: Values ─────────────────────────────────────────────
    setH(7, 20);
    ms(7, 1, 7, 3);
    applyStyle(ws.getCell(7, 1), {
      value: monthlyDue ? `${monthlyDue}/-` : "",
      bold: true,
      sz: 10,
      halign: "right",
    });
    ms(7, 4, 7, 6);
    applyStyle(ws.getCell(7, 4), {
      value: chitId,
      bold: true,
      sz: 10,
      halign: "center",
    });
    applyStyle(ws.getCell(7, 7), {
      value: fmt(winnerDetails.lot_no),
      bold: true,
      sz: 10,
      halign: "center",
    });
    ms(7, 8, 7, 10);
    applyStyle(ws.getCell(7, 8), {
      value: `${auctionNo} / ${duration}`,
      bold: true,
      sz: 10,
      halign: "center",
    });
    ms(7, 11, 7, 12);
    applyStyle(ws.getCell(7, 11), {
      value: chitValue ? `${chitValue}/-` : "",
      bold: true,
      sz: 10,
      halign: "right",
    });

    // ── ROW 8: Winner declaration ─────────────────────────────────
    setH(8, 101);
    ms(8, 1, 8, 13);

    ws.getCell(8, 1).value = {
      richText: [
        {
          text: `Sri ${winnerName}`,
          font: { name: "Arial", size: 10, bold: true },
        },
        {
          text: `, ${winnerAddr} - ${pinCode} has been declared as prized subscriber for `,
          font: { name: "Arial", size: 10 },
        },
        {
          text: `Rs.${prizeAmount}/-`,
          font: { name: "Arial", size: 10, bold: true },
        },
        {
          text: ` (${prizeAmountInWords}). (i.e Chit Value Rs.`,
          font: { name: "Arial", size: 10 },
        },
        {
          text: `${chitValue}`,
          font: { name: "Arial", size: 10, bold: true },
        },
        {
          text: `/- less foreman's commission of Rs.`,
          font: { name: "Arial", size: 10 },
        },
        {
          text: `${commission}`,
          font: { name: "Arial", size: 10, bold: true },
        },
        {
          text: `/-) `,
          font: { name: "Arial", size: 10 },
        },
        {
          text: `"BY LOT"`,
          font: { name: "Arial", size: 10, bold: true },
        },
        {
          text: ` in the `,
          font: { name: "Arial", size: 10 },
        },
        {
          text: `${auctionNo}th`,
          font: { name: "Arial", size: 10, bold: true },
        },
        {
          text: ` auction held on `,
          font: { name: "Arial", size: 10 },
        },
        {
          text: `${aucDate}`,
          font: { name: "Arial", size: 10, bold: true },
        },
        {
          text: ` between `,
          font: { name: "Arial", size: 10 },
        },
        {
          text: `3:30`,
          font: { name: "Arial", size: 10, bold: true },
        },
        {
          text: ` and `,
          font: { name: "Arial", size: 10 },
        },
        {
          text: `3:45 P.M.`,
          font: { name: "Arial", size: 10, bold: true },
        },
        {
          text: ` at No.13-A1, Cutchery Road, `,
          font: { name: "Arial", size: 10 },
        },
        {
          text: `Mayiladuturai`,
          font: { name: "Arial", size: 10, bold: true },
        },
        {
          text: `, Since no tender has been received at the time of auction.`,
          font: { name: "Arial", size: 10 },
        },
      ],
    };

    ws.getCell(8, 1).alignment = {
      horizontal: "justify",
      vertical: "middle",
      wrapText: true,
    };

    ws.getCell(8, 1).font = {
      name: "Arial",
      size: 10,
    };

    // ── ROW 9: Note ───────────────────────────────────────────────
    setH(9, 21);
    ms(9, 1, 9, 13);
    applyStyle(ws.getCell(9, 1), {
      value:
        "Note : The Prized Subscriber is liable to pay CGST & SGST as per Central Govt. Notification.",
      bold: true,
      sz: 10,
      halign: "left",
      valign: "top",
    });

    const divHead = 10; // DIVIDEND ASSESSMENT MEMO
    const d0 = divHead + 1;
    // FIX: was `d0 + 8`. An extra row is now used below (d0+7, "AUTHORISED
    // OFFICER") that didn't have its own row before — see the note further
    // down — so everything from the footer onward shifts down by 1 to make
    // room for it.
    const f0 = d0 + 9;

    setH(divHead, 20);
    ms(divHead, 1, divHead, 13);
    applyStyle(ws.getCell(divHead, 1), {
      value: "DIVIDEND ASSESSMENT MEMO",
      bold: true,
      sz: 10,
      halign: "center",
      underline: true,
    });

    // ── Dividend rows ─────────────────────────────────────────────
    ms(d0, 1, d0, 4);
    ms(d0 + 1, 1, d0 + 1, 2);
    ms(d0 + 2, 1, d0 + 2, 2);
    ms(d0 + 3, 1, d0 + 3, 2);
    ms(d0, 6, d0, 7);
    ms(d0 + 4, 1, d0 + 4, 4);
    ms(d0 + 4, 6, d0 + 4, 7);
    ms(d0 + 5, 1, d0 + 5, 4);
    ms(d0 + 5, 6, d0 + 5, 7);
    ms(d0 + 6, 6, d0 + 6, 7);
    ms(d0 + 1, 9, d0 + 1, 10);

    const dash = { style: "dashDot" };
    const dashBorder = { bottom: dash };

    // Prize Amount
    setH(d0, 20);
    applyStyle(ws.getCell(d0, 1), {
      value: "Prize Amount",
      bold: true,
      sz: 10,
    });
    applyStyle(ws.getCell(d0, 5), { value: "Rs.", sz: 10, halign: "right" });
    applyStyle(ws.getCell(d0, 6), {
      value: prizeAmount,
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0, 9), {
      value: "Dividend Distributable",
      bold: true,
      sz: 10,
    });
    applyStyle(ws.getCell(d0, 11), { value: "Rs.", sz: 10, halign: "right" });
    applyStyle(ws.getCell(d0, 12), {
      value: dividend,
      sz: 10,
      halign: "right",
    });

    // Commission
    setH(d0 + 1, 35);
    applyStyle(ws.getCell(d0 + 1, 1), {
      value: "Commission",
      bold: true,
      sz: 10,
      valign: "middle",
    });
    applyStyle(ws.getCell(d0 + 1, 3), {
      value: "Rs.",
      sz: 10,
      halign: "right",
      valign: "middle",
    });
    applyStyle(ws.getCell(d0 + 1, 4), {
      value: commission,
      sz: 10,
      halign: "right",
      valign: "middle",
    });
    ws.getCell(d0 + 1, 4).border = dashBorder;
    applyStyle(ws.getCell(d0 + 1, 9), {
      value: "Dividend for each\nSubscriber",
      bold: true,
      sz: 10,
      valign: "middle",
      wrap: true,
    });
    applyStyle(ws.getCell(d0 + 1, 11), {
      value: "Rs.",
      sz: 10,
      halign: "right",
      valign: "middle",
    });
    applyStyle(ws.getCell(d0 + 1, 12), {
      value: divPerPerson,
      sz: 10,
      halign: "right",
      valign: "middle",
    });

    // Dividend
    setH(d0 + 2, 20);
    applyStyle(ws.getCell(d0 + 2, 1), {
      value: "Dividend",
      bold: true,
      sz: 10,
    });
    applyStyle(ws.getCell(d0 + 2, 3), {
      value: "Rs.",
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 2, 4), {
      value: dividend,
      sz: 10,
      halign: "right",
    });
    ws.getCell(d0 + 2, 4).border = dashBorder;

    // Round Off A/C
    setH(d0 + 3, 20);
    applyStyle(ws.getCell(d0 + 3, 1), {
      value: "Round Off A/C",
      bold: true,
      sz: 10,
    });
    applyStyle(ws.getCell(d0 + 3, 3), {
      value: "Rs.",
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 3, 4), {
      value: roundOff,
      sz: 10,
      halign: "right",
    });

    // Unlabeled row showing the real bid/discount amount, directly above
    // the "Discount" row below — matches the reference design exactly
    // (this row intentionally has no label; the "Discount" row underneath
    // is what officially reads "Nil" since no tender was received).
    setH(d0 + 4, 20);
    applyStyle(ws.getCell(d0 + 4, 1), {
      value: "",
      bold: true,
      sz: 10,
    });
    applyStyle(ws.getCell(d0 + 4, 5), {
      value: "Rs.",
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 4, 6), {
      value: discount,
      sz: 10,
      halign: "right",
    });
    ws.getCell(d0 + 4, 6).border = dashBorder;

    // Discount
    // "Nil" is intentional here — this is the Tender NOT Received report
    // (no tenders were submitted; the winner was picked "BY LOT"), so the
    // official Discount line reads "Nil" even though the row above shows
    // the raw bid amount.
    setH(d0 + 5, 20);
    applyStyle(ws.getCell(d0 + 5, 1), {
      value: "Discount",
      bold: true,
      sz: 10,
    });
    applyStyle(ws.getCell(d0 + 5, 5), {
      value: "Rs.",
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 5, 6), {
      value: "Nil",
      sz: 10,
      halign: "right",
    });
    ws.getCell(d0 + 5, 6).border = dashBorder;

    // Auction Amount
    setH(d0 + 6, 20);
    applyStyle(ws.getCell(d0 + 6, 1), {
      value: "Auction Amount",
      bold: true,
      sz: 10,
    });
    applyStyle(ws.getCell(d0 + 6, 5), {
      value: "Rs.",
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 6, 6), {
      value: chitValue,
      sz: 10,
      halign: "right",
    });
    ws.getCell(d0 + 6, 6).border = dashBorder;

    setH(d0 + 7, 65);
    ms(d0 + 7, 1, d0 + 7, 13);
    applyStyle(ws.getCell(d0 + 7, 1), {
      value: "AUTHORISED OFFICER",
      bold: true,
      sz: 10,
      halign: "right",
      valign: "bottom",
    });

    // Bottom line
    setH(d0 + 8, 3);
    ms(d0 + 8, 1, d0 + 8, 13);
    const solidLine = { style: "medium" };
    for (let c = 1; c <= 13; c++) {
      ws.getCell(d0 + 8, c).border = { bottom: solidLine };
    }

    // ── Footer ────────────────────────────────────────────────────
    setH(f0, 30);
    ms(f0, 1, f0, 13);
    applyStyle(ws.getCell(f0, 1), {
      value: {
        richText: [
          {
            text: "The next auction will be held on ",
            font: { name: "Arial", size: 11 },
          },
          {
            text: nextAucDate,
            font: { bold: true, name: "Arial", size: 11 },
          },
          { text: " between ", font: { name: "Arial", size: 11 } },
          {
            text: startTime,
            font: { bold: true, name: "Arial", size: 11 },
          },
          { text: " and " },
          {
            text: endTime,
            font: { bold: true, name: "Arial", size: 11 },
          },
          {
            text: " at No.13-A1, Cutchery Road, ",
            font: { name: "Arial", size: 11 },
          },
          {
            text: "Mayiladuturai",
            font: { bold: true, name: "Arial", size: 11 },
          },
          { text: "." },
        ],
      },
      sz: 11.5,
      halign: "justify",
      wrap: true,
    });

    setH(f0 + 1, 40);
    ms(f0 + 1, 1, f0 + 1, 13);
    applyStyle(ws.getCell(f0 + 1, 1), {
      value: {
        richText: [
          {
            text: "Therefore Subscribers are requested to remit the next instalment due Rs.",
            font: { name: "Arial", size: 11 },
          },
          {
            text: `${nextInst}/-`,
            font: { bold: true, name: "Arial", size: 11 },
          },
          {
            text: " on or before ",
            font: { name: "Arial", size: 11 },
          },
          {
            text: nextAucDate,
            font: { bold: true, name: "Arial", size: 11 },
          },
          {
            text: " and maintain the schedule amount. On failure of payment, the dividend will be penalised.",
            font: { name: "Arial", size: 11 },
          },
        ],
      },
      sz: 11.5,
      halign: "justify",
      wrap: true,
    });

    // ── Page 2 text — auction_no == 2 → first_auction_date ────────
    setH(f0 + 2, 40);
    ms(f0 + 2, 1, f0 + 2, 13);

    applyStyle(ws.getCell(f0 + 2, 1), {
      value: {
        richText:
          Number(auctionNo) === 2
            ? [
                {
                  text: "The prize amount of Rs.",
                  font: { name: "Arial", size: 11 },
                },
                {
                  text: `${prevPrizeAmount}/-`,
                  font: { bold: true, name: "Arial", size: 11 },
                },

                {
                  text: " in the auction No.",
                  font: { name: "Arial", size: 11 },
                },
                {
                  text: prevAuctionNo,
                  font: { bold: true, name: "Arial", size: 11 },
                },

                { text: " held on ", font: { name: "Arial", size: 11 } },
                {
                  text: fmtDate(previousWinner.auction_date),
                  font: { bold: true, name: "Arial" },
                },

                {
                  text: " was paid to the subscriber Sri. ",
                  font: { name: "Arial", size: 11 },
                },
                { text: prevWinnerName, font: { bold: true } },

                { text: " Lot No.", font: { name: "Arial", size: 11 } },
                { text: prevLotNo, font: { bold: true, size: 11 } },

                { text: " of ", font: { name: "Arial", size: 11 } },
                { text: prevBranch, font: { bold: true, size: 11 } },

                { text: " on ", font: { name: "Arial", size: 11 } },
                { text: chequeIssuedDate, font: { bold: true, size: 11 } },

                { text: "." },
              ]
            : [
                {
                  text: "The prize amount of Rs.",
                  font: { name: "Arial", size: 11 },
                },
                {
                  text: `${prevPrizeAmount}/-`,
                  font: { bold: true, size: 11 },
                },

                {
                  text: " in the auction No.",
                  font: { name: "Arial", size: 11 },
                },
                { text: `${prevAuctionNo}`, font: { bold: true, size: 11 } },

                { text: " held on ", font: { name: "Arial", size: 11 } },
                { text: prevAucDate, font: { bold: true, size: 11 } },

                {
                  text: " was paid to the subscriber Sri. ",
                  font: { name: "Arial", size: 11 },
                },
                { text: prevWinnerName, font: { bold: true, size: 11 } },

                { text: " Lot No.", font: { name: "Arial", size: 11 } },
                { text: prevLotNo, font: { bold: true, size: 11 } },

                { text: " of ", font: { name: "Arial", size: 11 } },
                { text: prevBranch, font: { bold: true, size: 11 } },

                { text: " on ", font: { name: "Arial", size: 11 } },
                { text: chequeIssuedDate, font: { bold: true, size: 11 } },

                { text: ".", font: { name: "Arial", size: 11 } },
              ],
      },
      sz: 11.5,
      halign: "justify",
      wrap: true,
    });

    setH(f0 + 3, 65);
    ms(f0 + 3, 1, f0 + 3, 13);

    applyStyle(ws.getCell(f0 + 3, 1), {
      value: {
        richText: [
          {
            text: "The prize amount of Rs.",
            font: { name: "Arial", size: 11 },
          },
          {
            text: `${prevPrizeAmount || "-"} /-`,
            font: { bold: true, size: 11 },
          },

          { text: " in the auction No.", font: { name: "Arial", size: 11 } },
          { text: `${prevAuctionNo || "-"}`, font: { bold: true, size: 11 } },

          { text: " held on ", font: { name: "Arial", size: 11 } },
          { text: prevAucDate, font: { bold: true, size: 11 } },

          {
            text: " was deposited on _____________ in ",
            font: { name: "Arial", size: 11 },
          },

          { text: "The Karur Vysya Bank Ltd.", font: { bold: true, size: 11 } },

          { text: ", at ", font: { name: "Arial", size: 11 } },

          { text: "Mayiladuturai", font: { bold: true, size: 11 } },

          {
            text: " for the subscriber Sri ",
            font: { name: "Arial", size: 11 },
          },

          { text: prevWinnerName || "-", font: { name: "Arial", size: 11 } },

          { text: " Lot No.", font: { name: "Arial", size: 11 } },

          { text: `${prevLotNo || "-"}`, font: { bold: true, size: 11 } },

          { text: " of ", font: { name: "Arial", size: 11 } },

          { text: `${prevBranch || "-"}`, font: { bold: true, size: 11 } },

          { text: ".", font: { name: "Arial", size: 11 } },
        ],
      },
      sz: 11.5,
      halign: "justify",
      wrap: true,
    });

    // ── Export ────────────────────────────────────────────────────
    const buffer = await wb.xlsx.writeBuffer();

    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = `TenderNotReceivedBYLOTAuctionReport_${chitId}_${auctionNo}_${new Date()
      .toLocaleDateString("en-IN")
      .replace(/\//g, "-")}.xlsx`;

    if (returnBlob) {
      return {
        success: true,
        data: {
          blob,
          filename,
          type: "xlsx",
        },
      };
    }

    saveAs(blob, filename);

    return {
      success: true,
      data: {
        blob,
        filename,
        type: "xlsx",
      },
    };
  } catch (error) {
    console.error("Excel generation error:", error);
    return { success: false, error: error.message };
  }
}
