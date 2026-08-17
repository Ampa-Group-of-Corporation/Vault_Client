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

export async function generateOrdinaryTenderAuctionExcel(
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

    const highestBid = Math.max(
      ...participants.map((item) => Number(item.bid_amount) || 0),
    );

    const highestBidCount = participants.filter(
      (item) => (Number(item.bid_amount) || 0) === highestBid,
    ).length;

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
    const netDividend = fmtAmount(winnerDetails.net_dividend);
    const dividend = fmtAmount(winnerDetails.total_dividend);
    const roundOff = fmtAmount(currentAuction.dividend_round_off);
    const roundStatus = currentAuction.round_status;
    const divPerPerson = fmtAmount(winnerDetails.dividend_per_person);
    const nextInst = fmtAmount(nextInstalment);
    const chequeIssuedDate = fmtDate(data?.cheque_issued_date);
    const prevPrizeAmount = fmtAmount(previousWinner.prize_amount);
    const prevAuctionNo = fmt(previousWinner.auction_no);

    const netDividendValue = Number(netDividend?.net_dividend || 0);
    const roundOffValue = Number(roundOff?.dividend_round_off || 0);

    const isDownwards = currentAuction?.round_status === "downwards";

    const netDividends = isDownwards
      ? Number(winnerDetails?.net_dividend) -
        Number(currentAuction?.dividend_round_off)
      : Number(winnerDetails?.net_dividend) +
        Number(currentAuction?.dividend_round_off);

    // Display value for Round Off A/C
    const displayRoundOff = `${isDownwards ? "-" : "+"} ${currentAuction?.dividend_round_off}`;
    console.log("displayRoundOff..", displayRoundOff);

    // ── auction_no == 2 → auction_date, else → auction_date ──
    const prevAucDate =
      Number(auctionNo) === 2
        ? fmtDate(previousWinner.auction_date)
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
        paperSize: 12,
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
        sz = 12,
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
      sz: 12,
      halign: "center",
      valign: "middle",
    });
    ms(2, 3, 2, 11);
    applyStyle(ws.getCell(2, 3), {
      value: "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001",
      sz: 12,
      halign: "center",
      valign: "middle",
    });
    ms(3, 3, 3, 11);
    applyStyle(ws.getCell(3, 3), {
      value: "Ph. 04364 - 223132, 223360    E-mail : auction@thinkmfc.com",
      sz: 12,
      halign: "center",
      valign: "middle",
    });

    // ── ROW 4: Title ──────────────────────────────────────────────
    setH(4, 20);
    ms(4, 1, 4, 13);
    applyStyle(ws.getCell(4, 1), {
      value: "AUCTION PROCEEDINGS MEMO",
      bold: true,
      sz: 12,
      halign: "center",
      valign: "middle",
    });

    // ── ROW 5: Auc line ───────────────────────────────────────────
    setH(5, 20);
    ms(5, 1, 5, 13);
    applyStyle(ws.getCell(5, 1), {
      value: ` Auc. ___ / ____ / ${aucDate}`,
      sz: 12,
      halign: "center",
    });

    // ── ROW 6: Labels ─────────────────────────────────────────────
    setH(6, 20);
    ms(6, 1, 6, 3);
    applyStyle(ws.getCell(6, 1), {
      value: "Monthly Rs.",
      bold: true,
      sz: 12,
      halign: "right",
    });
    ms(6, 4, 6, 6);
    applyStyle(ws.getCell(6, 4), {
      value: "Group No.",
      bold: true,
      sz: 12,
      halign: "center",
    });
    applyStyle(ws.getCell(6, 7), {
      value: "Lot No.",
      bold: true,
      sz: 12,
      halign: "center",
    });
    ms(6, 8, 6, 10);
    applyStyle(ws.getCell(6, 8), {
      value: "Auc No / T.Inst",
      bold: true,
      sz: 12,
      halign: "center",
    });
    ms(6, 11, 6, 13);
    applyStyle(ws.getCell(6, 11), {
      value: "Chit Value Rs.",
      bold: true,
      sz: 12,
      halign: "right",
    });

    // ── ROW 7: Values ─────────────────────────────────────────────
    setH(7, 20);
    ms(7, 1, 7, 3);
    applyStyle(ws.getCell(7, 1), {
      value: monthlyDue ? `${monthlyDue}/-` : "",
      bold: true,
      sz: 12,
      halign: "right",
    });
    ms(7, 4, 7, 6);
    applyStyle(ws.getCell(7, 4), {
      value: chitId,
      bold: true,
      sz: 12,
      halign: "center",
    });
    applyStyle(ws.getCell(7, 7), {
      value: fmt(winnerDetails.lot_no),
      bold: true,
      sz: 12,
      halign: "center",
    });
    ms(7, 8, 7, 10);
    applyStyle(ws.getCell(7, 8), {
      value: `${auctionNo} / ${duration}`,
      bold: true,
      sz: 12,
      halign: "center",
    });
    ms(7, 11, 7, 12);
    applyStyle(ws.getCell(7, 11), {
      value: chitValue ? `${chitValue}/-` : "",
      bold: true,
      sz: 12,
      halign: "right",
    });

    // ── ROW 8: Winner declaration ─────────────────────────────────
    setH(8, 101);
    ms(8, 1, 8, 13);
    applyStyle(ws.getCell(8, 1), {
      value: {
        richText: [
          {
            text: `Sri: ${winnerName}, `,
            font: { bold: true, size: 12 },
          },
          {
            text: `${winnerAddr} - ${pinCode}`,
            font: { size: 12 },
          },

          {
            text: " has been declared as prized subscriber for Rs.",
            font: { size: 12 },
          },
          {
            text: `${prizeAmount}/-`,
            font: { bold: true, size: 12 },
          },
          {
            text: ` (${prizeAmountInWords})`,
            font: { bold: true, size: 12 },
          },
          {
            text: " in the ",
            font: { size: 12 },
          },
          {
            text: `${auctionNo}th`,
            font: { bold: true, size: 12 },
          },
          {
            text: " auction held on ",
            font: { size: 12 },
          },
          {
            text: `${aucDate}`,
            font: { bold: true, size: 12 },
          },
          {
            text: " between ",
            font: { size: 12 },
          },
          {
            text: `${startTime}`,
            font: { bold: true, size: 12 },
          },
          {
            text: " and ",
            font: { size: 12 },
          },
          {
            text: `${endTime}`,
            font: { bold: true, size: 12 },
          },
          {
            text: " at No.13-A1, Cutchery Road, ",
            font: { size: 14 },
          },
          {
            text: "Mayiladuturai",
            font: { bold: true, size: 12 },
          },
          {
            text: ".",
            font: { size: 12 },
          },
        ],
      },
      sz: 12,
      halign: "justify",
      valign: "middle",
      wrap: true,
    });

    // ── ROW 9: Note ───────────────────────────────────────────────
    setH(9, 21);
    ms(9, 1, 9, 13);
    applyStyle(ws.getCell(9, 1), {
      value:
        "Note : The Prized Subscriber is liable to pay CGST & SGST as per Central Govt. Notification.",
      bold: true,
      sz: 12,
      halign: "left",
      valign: "top",
    });
    // ── ROW 10: Section heading ──────────────────────────────────────
    setH(10, 28);

    // IMPORTANT:
    // Merge only once.
    // Do not call ms(10, 1, 10, 13) again anywhere for row 10.
    ms(10, 1, 10, 13);

    const tenderHeading = ws.getCell(10, 1);

    tenderHeading.value = "TENDERS RECEIVED";

    tenderHeading.font = {
      name: "Arial",
      size: 12,
      bold: true,
      underline: true,
    };

    tenderHeading.alignment = {
      horizontal: "center",
      vertical: "middle",
      wrapText: false,
    };

    // ── ROW 11: Table Headers ────────────────────────────────────────
    setH(11, 30);

    const hdrBorder = {
      top: {
        style: "thin",
      },
      bottom: {
        style: "thin",
      },
    };

    const setHdr = (cell, value, halign = "center") => {
      cell.value = value;

      cell.font = {
        name: "Arial",
        size: 13,
        bold: true,
      };

      cell.alignment = {
        horizontal: halign,
        vertical: "middle",
        wrapText: false,
        indent: halign === "left" ? 1 : 0,
      };

      cell.border = hdrBorder;
    };

    // S.No.
    setHdr(ws.getCell(11, 1), "S.No.", "center");

    // C.No.
    ms(11, 2, 11, 3);

    setHdr(ws.getCell(11, 2), "C.No.", "center");

    // Name of Subscribers
    ms(11, 4, 11, 9);

    setHdr(ws.getCell(11, 4), "Name of the Subscribers", "left");

    // Branch
    ms(11, 10, 11, 11);

    setHdr(ws.getCell(11, 10), "Branch", "left");

    // Discount
    ms(11, 12, 11, 13);

    setHdr(ws.getCell(11, 12), "Discount Rs.", "right");

    // ── Helper for Tender Data Rows ──────────────────────────────────
    const setTenderRow = (r, p, sNo, isWinner = false) => {
      // Give enough height so 14px font doesn't overlap
      setH(r, 28);

      const font = {
        name: "Arial",
        size: 13,
        bold: isWinner,
      };

      // S.No.
      const snoCell = ws.getCell(r, 1);

      snoCell.value = sNo;

      snoCell.font = font;

      snoCell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: false,
      };

      // C.No.
      ms(r, 2, r, 3);

      const cNoCell = ws.getCell(r, 2);

      cNoCell.value = fmt(p?.lot_no || p?.c_no);

      cNoCell.font = font;

      cNoCell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: false,
      };

      // Subscriber Name
      ms(r, 4, r, 9);

      const nameCell = ws.getCell(r, 4);

      nameCell.value = fmt(p?.full_name || p?.name);

      nameCell.font = font;

      nameCell.alignment = {
        horizontal: "left",
        vertical: "middle",
        wrapText: false,
        indent: 1,
      };

      // Branch
      ms(r, 10, r, 11);

      const branchCell = ws.getCell(r, 10);

      branchCell.value = fmt(formData?.branch || p?.branch || p?.office);

      branchCell.font = font;

      branchCell.alignment = {
        horizontal: "left",
        vertical: "middle",
        wrapText: false,
        indent: 1,
      };

      // Discount
      ms(r, 12, r, 13);

      const discountCell = ws.getCell(r, 12);

      discountCell.value = fmtAmount(p?.bid_amount || p?.discount);

      discountCell.font = font;

      discountCell.alignment = {
        horizontal: "right",
        vertical: "middle",
        wrapText: false,
        indent: 1,
      };
    };

    // ── ROW 12+: Accepted Participants ──────────────────────────────
    sorted.forEach((p, idx) => {
      const r = 12 + idx;

      const isWinner = p?.lot_no === winnerDetails?.lot_no;

      setTenderRow(r, p, idx + 1, isWinner);
    });

    // ── Rejected / Invalidated Participants ──────────────────────────
    rejectedParticipants.forEach((p, idx) => {
      const r = 12 + sorted.length + idx;

      const sNo = sorted.length + idx + 1;

      setTenderRow(r, p, sNo, false);
    });

    // Bottom border after the very last row (accepted + rejected combined)
    {
      const lastRow = 12 + sorted.length + rejectedParticipants.length - 1;
      [1, 2, 4, 10, 12].forEach((c) => {
        ws.getCell(lastRow, c).border = { bottom: { style: "thin" } };
      });
    }

    // ── Dynamic rows ──────────────────────────────────────────────
    const totalParticipantRows = sorted.length + rejectedParticipants.length;

    const emptyRow = 12 + totalParticipantRows;
    const noteRow = emptyRow + 1;
    // NOTE: the "BY LOT" highest-discount note used to be written to the
    // same row as the "DIVIDEND ASSESSMENT MEMO" heading (`divHead`). A
    // second applyStyle() call on that same cell (for the heading text)
    // overwrote the note's `value` entirely — cell.value is simply
    // replaced, not appended — so the "SI.Nos. 1 to N ... BY LOT" text
    // never actually made it into the exported file. It now gets its own
    // row (highestBidRow), the same way the rejected-tender note already
    // has its own row (noteRow). Everything below shifts down by one row
    // to make room, via the same relative `divHead`/`d0`/`f0` variables.
    const highestBidRow = noteRow + 1;
    const divHead = highestBidRow + 1;
    const d0 = divHead + 1;
    const f0 = d0 + 8;

    // ─────────────────────────────────────────────
    // Empty spacer row
    // ─────────────────────────────────────────────
    setH(emptyRow, 20);
    ms(emptyRow, 1, emptyRow, 13);

    // ─────────────────────────────────────────────
    // Note row (rejected / invalidated tenders)
    // ─────────────────────────────────────────────
    setH(noteRow, 20);
    ms(noteRow, 1, noteRow, 13);

    let noteText = "";
    let highestBidNote = "";

    // Rejected / invalidated tender note
    if (hasRejected && rejectedParticipants.length > 0) {
      const startNo = sorted.length + 1;
      const endNo = sorted.length + rejectedParticipants.length;

      const slNoText =
        startNo === endNo ? `${startNo}` : `${startNo} - ${endNo}`;

      noteText =
        `SI.No.${slNoText} has been invalidated, ` +
        `as below the ceiling amount of discount with minimum slab.`;
    }

    applyStyle(ws.getCell(noteRow, 1), {
      value: noteText,
      bold: true,
      sz: 12,
      halign: "left",
      valign: "middle",
      wrap: true,
    });

    // ─────────────────────────────────────────────
    // Highest-discount / "BY LOT" note row — its own row now, so it
    // no longer gets clobbered by the DIVIDEND ASSESSMENT MEMO heading.
    // ─────────────────────────────────────────────
    // if (highestBidCount > 1) {
    //   highestBidNote =
    //     `SI.Nos. 1 to ${highestBidCount} are the same highest amount of discount, ` +
    //     `the successful bidder was decided "BY LOT".`;
    // }

    // setH(highestBidRow, 20);
    // ms(highestBidRow, 1, highestBidRow, 13);
    // applyStyle(ws.getCell(highestBidRow, 1), {
    //   value: highestBidNote,
    //   bold: true,
    //   sz: 10,
    //   halign: "left",
    //   valign: "middle",
    //   wrap: true,
    // });

    // ─────────────────────────────────────────────
    // Dividend heading row
    // ─────────────────────────────────────────────
    setH(divHead, 20);
    ms(divHead, 1, divHead, 13);

    applyStyle(ws.getCell(divHead, 1), {
      value: "DIVIDEND ASSESSMENT MEMO",
      bold: true,
      sz: 12,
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
    ms(d0 + 1, 9, d0 + 1, 10);

    const dash = { style: "dashDot" };
    const dashBorder = { bottom: dash };

    // Prize Amount
    setH(d0, 20);
    applyStyle(ws.getCell(d0, 1), {
      value: "Prize Amount",
      bold: true,
      sz: 11,
    });
    applyStyle(ws.getCell(d0, 5), { value: "Rs.", sz: 13, halign: "right" });
    applyStyle(ws.getCell(d0, 6), {
      value: prizeAmount,
      sz: 13,
      halign: "right",
    });
    applyStyle(ws.getCell(d0, 9), {
      value: "Dividend Distributable",
      bold: true,
      sz: 11,
    });
    applyStyle(ws.getCell(d0, 11), { value: "Rs.", sz: 13, halign: "right" });
    applyStyle(ws.getCell(d0, 12), {
      value: netDividends,
      sz: 13,
      halign: "right",
    });

    // Commission
    setH(d0 + 1, 35);
    applyStyle(ws.getCell(d0 + 1, 1), {
      value: "Commission",
      bold: true,
      sz: 11,
      valign: "middle",
    });
    applyStyle(ws.getCell(d0 + 1, 3), {
      value: "Rs.",
      sz: 13,
      halign: "right",
      valign: "middle",
    });
    applyStyle(ws.getCell(d0 + 1, 4), {
      value: commission,
      sz: 13,
      halign: "right",
      valign: "middle",
    });
    // ws.getCell(d0 + 1, 4).border = dashBorder;
    applyStyle(ws.getCell(d0 + 1, 9), {
      value: "Dividend for each\nSubscriber",
      bold: true,
      sz: 11,
      valign: "middle",
      wrap: true,
    });
    applyStyle(ws.getCell(d0 + 1, 11), {
      value: "Rs.",
      sz: 13,
      halign: "right",
      valign: "middle",
    });
    applyStyle(ws.getCell(d0 + 1, 12), {
      value: divPerPerson,
      sz: 13,
      halign: "right",
      valign: "middle",
    });

    // Dividend
    setH(d0 + 2, 20);
    applyStyle(ws.getCell(d0 + 2, 1), {
      value: "Dividend",
      bold: true,
      sz: 11,
    });
    applyStyle(ws.getCell(d0 + 2, 3), {
      value: "Rs.",
      sz: 13,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 2, 4), {
      value: dividend,
      sz: 13,
      halign: "right",
    });
    ws.getCell(d0 + 2, 4).border = dashBorder;

    // Round Off A/C
    setH(d0 + 3, 20);
    applyStyle(ws.getCell(d0 + 3, 1), {
      value: "Round Off A/C",
      bold: true,
      sz: 11,
    });
    applyStyle(ws.getCell(d0 + 3, 3), {
      value: "Rs.",
      sz: 13,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 3, 4), {
      value: displayRoundOff,
      sz: 13,
      halign: "right",
    });

    // Discount
    setH(d0 + 4, 20);
    applyStyle(ws.getCell(d0 + 4, 1), {
      value: "Discount",
      bold: true,
      sz: 11,
    });
    applyStyle(ws.getCell(d0 + 4, 5), {
      value: "Rs.",
      sz: 13,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 4, 6), {
      value: discount,
      sz: 13,
      halign: "right",
    });
    ws.getCell(d0 + 4, 6).border = dashBorder;

    // Auction Amount
    setH(d0 + 5, 20);
    applyStyle(ws.getCell(d0 + 5, 1), {
      value: "Auction Amount",
      bold: true,
      sz: 11,
    });
    applyStyle(ws.getCell(d0 + 5, 5), {
      value: "Rs.",
      sz: 13,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 5, 6), {
      value: chitValue,
      sz: 13,
      halign: "right",
    });
    ws.getCell(d0 + 5, 6).border = dashBorder;

    // Authorised Officer
    setH(d0 + 6, 65);
    ms(d0 + 6, 1, d0 + 6, 13);
    applyStyle(ws.getCell(d0 + 6, 1), {
      value: "AUTHORISED OFFICER",
      bold: true,
      sz: 12,
      halign: "right",
      valign: "bottom",
    });

    // Bottom line
    setH(d0 + 7, 3);
    ms(d0 + 7, 1, d0 + 7, 13);
    const solidLine = { style: "medium" };
    for (let c = 1; c <= 13; c++) {
      ws.getCell(d0 + 7, c).border = { bottom: solidLine };
    }

    // ───────────────── Footer ─────────────────

    // Common footer style
    const footerFontSize = 12;

    const footerCellStyle = {
      sz: footerFontSize,
      halign: "left",
      valign: "middle",
      wrap: true,
    };

    // ─────────────────────────────────────────────
    // Next Auction Information
    // ─────────────────────────────────────────────
    setH(f0, 34);

    ms(f0, 1, f0, 13);

    applyStyle(ws.getCell(f0, 1), {
      value: {
        richText: [
          {
            text: "The next auction will be held on ",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: `${nextAucDate}`,
            font: { name: "Arial", size: footerFontSize, bold: true },
          },
          {
            text: " between ",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: `${startTime}`,
            font: { name: "Arial", size: footerFontSize, bold: true },
          },
          {
            text: " and ",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: `${endTime}`,
            font: { name: "Arial", size: footerFontSize, bold: true },
          },
          {
            text: " at No.13-A1, Cutchery Road, ",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: "Mayiladuturai",
            font: { name: "Arial", size: footerFontSize, bold: true },
          },
          {
            text: ".",
            font: { name: "Arial", size: footerFontSize },
          },
        ],
      },

      sz: footerFontSize,
      halign: "left",
      valign: "middle",
      wrap: true,
    });

    // ─────────────────────────────────────────────
    // Gap between paragraphs
    // ─────────────────────────────────────────────
    setH(f0 + 1, 8);
    ms(f0 + 1, 1, f0 + 1, 13);

    // ─────────────────────────────────────────────
    // Next Installment Information
    // ─────────────────────────────────────────────
    setH(f0 + 2, 44);

    ms(f0 + 2, 1, f0 + 2, 13);

    applyStyle(ws.getCell(f0 + 2, 1), {
      value: {
        richText: [
          {
            text: "Therefore Subscribers are requested to remit the next instalment due Rs.",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: `${nextInst}`,
            font: {
              size: footerFontSize,
              bold: true,
              name: "Arial",
            },
          },
          {
            text: "/- on or before ",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: `${nextAucDate}`,
            font: {
              size: footerFontSize,
              bold: true,
              name: "Arial",
            },
          },
          {
            text: " and maintain the schedule amount. On failure of payment, the dividend will be penalised.",
            font: { name: "Arial", size: footerFontSize },
          },
        ],
      },

      sz: footerFontSize,
      halign: "left",
      valign: "middle",
      wrap: true,
    });

    // ─────────────────────────────────────────────
    // Gap
    // ─────────────────────────────────────────────
    setH(f0 + 3, 8);
    ms(f0 + 3, 1, f0 + 3, 13);

    // ─────────────────────────────────────────────
    // Previous Winner Details
    // ─────────────────────────────────────────────
    setH(f0 + 4, 44);

    ms(f0 + 4, 1, f0 + 4, 13);

    const prevAuctionDate = previousWinner?.auction_date
      ? fmtDate(previousWinner.auction_date)
      : "-";

    const previousWinnerRichText =
      Number(auctionNo) === 2
        ? [
            {
              text: "The prize amount of Rs.",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevPrizeAmount || "-"} /-`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " in the auction No.",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevAuctionNo || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " held on ",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevAuctionDate || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " was paid to the subscriber Sri ",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevWinnerName || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " Lot No.",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevLotNo || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " of ",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevBranch || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " on ",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${chequeIssuedDate || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: ".",
              font: { name: "Arial", size: footerFontSize },
            },
          ]
        : [
            {
              text: "The prize amount of Rs.",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevPrizeAmount || "-"} /-`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " in the auction No.",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevAuctionNo || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " held on ",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevAucDate || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " was paid to the subscriber Sri ",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevWinnerName || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " Lot No.",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevLotNo || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " of ",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${prevBranch || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: " on ",
              font: { name: "Arial", size: footerFontSize },
            },
            {
              text: `${chequeIssuedDate || "-"}`,
              font: {
                size: footerFontSize,
                bold: true,
                name: "Arial",
              },
            },
            {
              text: ".",
              font: { name: "Arial", size: footerFontSize },
            },
          ];

    applyStyle(ws.getCell(f0 + 4, 1), {
      value: {
        richText: previousWinnerRichText,
      },

      sz: footerFontSize,
      halign: "left",
      valign: "middle",
      wrap: true,
    });

    // ─────────────────────────────────────────────
    // Gap
    // ─────────────────────────────────────────────
    setH(f0 + 5, 8);
    ms(f0 + 5, 1, f0 + 5, 13);

    // ─────────────────────────────────────────────
    // Deposit Information
    // ─────────────────────────────────────────────
    setH(f0 + 6, 44);

    ms(f0 + 6, 1, f0 + 6, 13);

    applyStyle(ws.getCell(f0 + 6, 1), {
      value: {
        richText: [
          {
            text: "The prize amount of Rs.",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: `${prevPrizeAmount || "-"} /-`,
            font: {
              size: footerFontSize,
              bold: true,
              name: "Arial",
            },
          },
          {
            text: " in the auction No.",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: `${prevAuctionNo || "-"}`,
            font: {
              size: footerFontSize,
              bold: true,
              name: "Arial",
            },
          },
          {
            text: " held on ",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: `${prevAuctionDate || "-"}`,
            font: {
              size: footerFontSize,
              bold: true,
              name: "Arial",
            },
          },
          {
            text: " was deposited on _____________ in ",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: "The Karur Vysya Bank Ltd.",
            font: {
              size: footerFontSize,
              bold: true,
              name: "Arial",
            },
          },
          {
            text: ", at ",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: "Mayiladuturai",
            font: {
              size: footerFontSize,
              bold: true,
              name: "Arial",
            },
          },
          {
            text: " for the subscriber Sri ",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: `${prevWinnerName || "-"}`,
            font: {
              size: footerFontSize,
              bold: true,
              name: "Arial",
            },
          },
          {
            text: " Lot No.",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: `${prevLotNo || "-"}`,
            font: {
              size: footerFontSize,
              bold: true,
              name: "Arial",
            },
          },
          {
            text: " of ",
            font: { name: "Arial", size: footerFontSize },
          },
          {
            text: `${prevBranch || "-"}`,
            font: {
              size: footerFontSize,
              bold: true,
              name: "Arial",
            },
          },
          {
            text: ".",
            font: { name: "Arial", size: footerFontSize },
          },
        ],
      },

      sz: footerFontSize,
      halign: "left",
      valign: "middle",
      wrap: true,
    });
    // ── Export ────────────────────────────────────────────────────
    const buffer = await wb.xlsx.writeBuffer();

    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = `OrdinaryTenderAuctionReport_${chitId}_${auctionNo}_${new Date()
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
