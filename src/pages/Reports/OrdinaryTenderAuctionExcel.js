import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import logoImage from "../../components/assets/Images/xlsLogo.png";
import moment from "moment";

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

export async function generateOrdinaryTenderAuctionExcel(data, formData) {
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
    const bidRange = groupDetails.bid_range || "0-30";
    const minPercentage = Number(bidRange.split("-")[0]);
    const calculatedValue = Number(groupDetails.amount * minPercentage) / 100;
    const previousAuctionDate = moment(data?.current_auction?.auction_date)
      .subtract(30, "days")
      .format("YYYY-MM-DD");
    const formatMFC = (num) => {
      const value = Math.abs(Number(num));
      return `MFC-${value.toString().padStart(2, "0")}`;
    };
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
      return isNaN(dt.getTime())
        ? ""
        : dt.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          });
    };

    // ── Derived values ────────────────────────────────────────────
    const winner =
      participants.find((p) => p.lot_no === winnerDetails.lot_no) || {};
    const aucTimeParts = groupDetails.auction_time
      ? groupDetails.auction_time.split(" - ")
      : [];
    const startTime = aucTimeParts[0] || "";
    const endTime = aucTimeParts[1] || "";

    const monthlyDue = fmtAmount(groupDetails.monthly_due);
    const chitValue = fmtAmount(groupDetails.amount);
    const duration = fmt(groupDetails.duration);
    const prizeAmount = fmtAmount(winnerDetails.prize_amount);
    const discount = fmtAmount(winnerDetails.bid_amount);
    const commission = fmtAmount(winnerDetails.company_commission);
    const dividend = fmtAmount(winnerDetails.total_dividend);
    const divPerPerson = fmtAmount(winnerDetails.dividend_per_person);
    const nextInst = fmtAmount(nextInstalment);

    const prevPrizeAmount = fmtAmount(previousWinner.prize_amount);
    const prevAuctionNo = fmt(previousWinner.auction_no);
    const prevAucDate = fmtDate(previousWinner.auction_date);
    const prevWinnerName = previousWinner.full_name || "";
    const prevLotNo = previousWinner.lot_no || "";
    const prevBranch = previousWinner.branch || "";

    const winnerName = winner.full_name || applicant.full_name || "";
    const winnerAddr = applicant.address || winner.address || "";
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

    // ── Column widths (matching original wpx) ─────────────────────
    ws.columns = [
      { width: 9 }, // A  63px
      { width: 6 }, // B  40px
      { width: 4 }, // C  25px
      { width: 14 }, // D  96px
      { width: 4 }, // E  25px
      { width: 4 }, // F  28px
      { width: 13 }, // G  94px
      { width: 4 }, // H  26px
      { width: 4 }, // I  24px
      { width: 20 }, // J  138px
      { width: 4 }, // K  29px
      { width: 16 }, // L  108px
      { width: 1 }, // M  1px
    ];

    // ── Style helpers ─────────────────────────────────────────────
    const applyStyle = (
      cell,
      {
        bold = false,
        sz = 10,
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

    // Merge helper (1-indexed rows & cols)
    const ms = (r1, c1, r2, c2) => ws.mergeCells(r1, c1, r2, c2);

    // ── ROW HEIGHTS ───────────────────────────────────────────────
    const setH = (r, h) => {
      ws.getRow(r).height = h;
    };

    // ── ROWS 1-3: Logo + Company header ───────────────────────────
    setH(1, 20);
    setH(2, 20);
    setH(3, 20);

    // Logo: rows 1-3, col A-B (left side)
    if (logoData) {
      const logoId = wb.addImage({
        base64: logoData.base64,
        extension: logoData.ext,
      });
      ws.addImage(logoId, {
        tl: { col: 0, row: 0 },
        ext: { width: 90, height: 70 },
        editAs: "oneCell",
      });
    }

    // Company name — col C:K rows 1-3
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
    // Style logo area (A-B rows 1-3)
    ms(1, 1, 3, 2);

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
      value: `   Auc.__________/__________/ ${aucDate}`,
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
      value: "Chit No.",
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
    applyStyle(ws.getCell(8, 1), {
      value:
        `${winnerName}, ${winnerAddr} has been declared as prized subscriber for ` +
        `Rs.${prizeAmount}/- in the ${auctionNo}th auction held on ${aucDate} ` +
        `between ${startTime} and ${endTime} at No.13-A1, Cutchery Road, Mayiladuturai.`,
      sz: 10,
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
      sz: 10,
      halign: "left",
      valign: "top",
    });

    // ── ROW 10: Section heading ────────────────────────────────────
    setH(10, 17);
    ms(10, 1, 10, 13);
    applyStyle(ws.getCell(10, 1), {
      value: "TENDERS RECEIVED",
      bold: true,
      sz: 10,
      halign: "center",
      underline: true,
    });

    // ── ROW 11: Table headers ─────────────────────────────────────
    setH(11, 20);
    applyStyle(ws.getCell(11, 1), {
      value: "S.No.",
      bold: true,
      sz: 10,
      halign: "center",
      border: true,
    });
    ms(11, 2, 11, 3);
    applyStyle(ws.getCell(11, 2), {
      value: "C.No.",
      bold: true,
      sz: 10,
      halign: "center",
      border: true,
    });
    ms(11, 4, 11, 9);
    applyStyle(ws.getCell(11, 4), {
      value: "Name of the Subscribers",
      bold: true,
      sz: 10,
      halign: "left",
      border: true,
    });
    ms(11, 10, 11, 11);
    applyStyle(ws.getCell(11, 10), {
      value: "Branch",
      bold: true,
      sz: 10,
      halign: "left",
      border: true,
    });
    ms(11, 12, 11, 13);
    applyStyle(ws.getCell(11, 12), {
      value: "Discount Rs.",
      bold: true,
      sz: 10,
      halign: "right",
      border: true,
    });

    // ── ROW 12+: Participants ─────────────────────────────────────
    participants.forEach((p, idx) => {
      const r = 12 + idx;
      setH(r, 20);
      const bld = p.lot_no === winnerDetails.lot_no;
      applyStyle(ws.getCell(r, 1), {
        value: idx + 1,
        bold: bld,
        sz: 10,
        halign: "center",
        border: true,
      });
      ms(r, 2, r, 3);
      applyStyle(ws.getCell(r, 2), {
        value: fmt(p.lot_no),
        bold: bld,
        sz: 10,
        halign: "center",
        border: true,
      });
      ms(r, 4, r, 9);
      applyStyle(ws.getCell(r, 4), {
        value: fmt(p.full_name),
        bold: bld,
        sz: 10,
        halign: "left",
        border: true,
      });
      ms(r, 10, r, 11);
      applyStyle(ws.getCell(r, 10), {
        value: fmt(p.branch),
        bold: bld,
        sz: 10,
        halign: "left",
        border: true,
      });
      ms(r, 12, r, 13);
      applyStyle(ws.getCell(r, 12), {
        value: fmtAmount(p.bid_amount),
        bold: bld,
        sz: 10,
        halign: "right",
        border: true,
      });
    });

    // ── Dynamic rows ──────────────────────────────────────────────
    const emptyRow = 12 + participants.length;
    const noteRow = emptyRow + 1;
    const divHead = noteRow + 1;
    const d0 = divHead + 1; // 1-indexed
    const f0 = d0 + 8; // d0+6=Auth Officer, d0+7=bottom line, f0=footer start

    // Empty row
    setH(emptyRow, 20);
    ms(emptyRow, 1, emptyRow, 13);

    // Note row
    setH(noteRow, 20);
    ms(noteRow, 1, noteRow, 13);
    applyStyle(ws.getCell(noteRow, 1), {
      value:
        "SI.Nos :______are invalidated, as ___________________________________________________________________.  ",
      bold: true,
      sz: 10,
      halign: "left",
    });

    // Dividend heading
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
    const dRow = (
      r,
      labelCol,
      label,
      rsCol,
      amtCol,
      amt,
      rLabel2,
      rsCol2,
      amtCol2,
      amt2,
    ) => {
      setH(r, 20);
      if (label)
        applyStyle(ws.getCell(r, labelCol), {
          value: label,
          bold: true,
          sz: 10,
          halign: "left",
        });
      if (amt)
        applyStyle(ws.getCell(r, rsCol), {
          value: "Rs.",
          bold: false,
          sz: 10,
          halign: "right",
        });
      if (amt)
        applyStyle(ws.getCell(r, amtCol), {
          value: amt,
          bold: false,
          sz: 10,
          halign: "right",
        });
      if (rLabel2)
        applyStyle(ws.getCell(r, 9), {
          value: rLabel2,
          bold: true,
          sz: 10,
          halign: "left",
        });
      if (rsCol2)
        applyStyle(ws.getCell(r, rsCol2), {
          value: "Rs.",
          bold: false,
          sz: 10,
          halign: "right",
        });
      if (amtCol2)
        applyStyle(ws.getCell(r, amtCol2), {
          value: amt2,
          bold: false,
          sz: 10,
          halign: "right",
        });
    };

    // Merge left label areas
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
    ms(d0 + 1, 12, d0 + 2, 12);

    setH(d0, 20);
    applyStyle(ws.getCell(d0, 1), {
      value: "Prize Amount",
      bold: true,
      sz: 10,
      halign: "left",
    });
    applyStyle(ws.getCell(d0, 5), {
      value: "Rs.",
      bold: false,
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0, 6), {
      value: prizeAmount,
      bold: false,
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0, 9), {
      value: "Dividend Distributable",
      bold: true,
      sz: 10,
      halign: "left",
    });
    applyStyle(ws.getCell(d0, 11), {
      value: "Rs.",
      bold: false,
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0, 12), {
      value: dividend,
      bold: false,
      sz: 10,
      halign: "right",
    });

    setH(d0 + 1, 20);
    applyStyle(ws.getCell(d0 + 1, 1), {
      value: "Commission",
      bold: true,
      sz: 10,
      halign: "left",
    });
    applyStyle(ws.getCell(d0 + 1, 3), {
      value: "Rs.",
      bold: false,
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 1, 4), {
      value: commission,
      bold: false,
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 1, 9), {
      value: "Dividend for each Subscriber",
      bold: true,
      sz: 10,
      halign: "left",
      wrap: true,
    });
    applyStyle(ws.getCell(d0 + 1, 11), {
      value: "Rs.",
      bold: false,
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 1, 12), {
      value: divPerPerson,
      bold: false,
      sz: 10,
      halign: "right",
    });

    setH(d0 + 2, 20);
    applyStyle(ws.getCell(d0 + 2, 1), {
      value: "Dividend",
      bold: true,
      sz: 10,
      halign: "left",
    });
    applyStyle(ws.getCell(d0 + 2, 3), {
      value: "Rs.",
      bold: false,
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 2, 4), {
      value: dividend,
      bold: false,
      sz: 10,
      halign: "right",
    });

    setH(d0 + 3, 20);
    applyStyle(ws.getCell(d0 + 3, 1), {
      value: "Round Off A/C",
      bold: true,
      sz: 10,
      halign: "left",
    });
    applyStyle(ws.getCell(d0 + 3, 3), {
      value: "Rs.",
      bold: false,
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 3, 4), {
      value: "0",
      bold: false,
      sz: 10,
      halign: "right",
    });

    setH(d0 + 4, 20);
    applyStyle(ws.getCell(d0 + 4, 1), {
      value: "Discount",
      bold: true,
      sz: 10,
      halign: "left",
    });
    applyStyle(ws.getCell(d0 + 4, 5), {
      value: "Rs.",
      bold: false,
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 4, 6), {
      value: discount,
      bold: false,
      sz: 10,
      halign: "right",
    });

    setH(d0 + 5, 20);
    applyStyle(ws.getCell(d0 + 5, 1), {
      value: "Auction Amount",
      bold: true,
      sz: 10,
      halign: "left",
    });
    applyStyle(ws.getCell(d0 + 5, 5), {
      value: "Rs.",
      bold: false,
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 5, 6), {
      value: chitValue,
      bold: false,
      sz: 10,
      halign: "right",
    });

    // Authorised officer
    setH(d0 + 6, 65);
    ms(d0 + 6, 1, d0 + 6, 13);
    applyStyle(ws.getCell(d0 + 6, 1), {
      value: "AUTHORISED OFFICER",
      bold: true,
      sz: 10,
      halign: "right",
      valign: "bottom",
    });

    // Bottom line
    setH(d0 + 7, 1);
    ms(d0 + 7, 1, d0 + 7, 13);

    // ── Footer ────────────────────────────────────────────────────
    setH(f0, 30);
    ms(f0, 1, f0, 13);
    applyStyle(ws.getCell(f0, 1), {
      value: `The next auction will be held on ${nextAucDate} between ${startTime} and ${endTime} at No.13-A1, Cutchery Road, Mayiladuturai.`,
      sz: 10,
      halign: "justify",
      wrap: true,
    });

    setH(f0 + 1, 40);
    ms(f0 + 1, 1, f0 + 1, 13);
    applyStyle(ws.getCell(f0 + 1, 1), {
      value: `Therefore Subscribers are requested to remit the next instalment due Rs.${nextInst}/- on or before ${nextAucDate} and maintain the schedule amount. On failure of payment, the dividend will be penalised.`,
      sz: 10,
      halign: "justify",
      wrap: true,
    });

    setH(f0 + 2, 40);
    ms(f0 + 2, 1, f0 + 2, 13);
    applyStyle(ws.getCell(f0 + 2, 1), {
      value:
        Number(auctionNo) !== 2 && prevPrizeAmount
          ? `The prize amount of Rs.${prevPrizeAmount}/- in the auction No.${prevAuctionNo} held on ${prevAucDate} was paid to the subscriber ${prevWinnerName} Chit No.${prevLotNo} of ${prevBranch} on _____________`
          : Number(auctionNo) === 2
            ? `The prize amount of Rs.${Number(groupDetails.amount - calculatedValue)}/- in the auction No.1 held on ${previousAuctionDate} was paid to the subscriber The Foreman and Managing Director Chit No.${formatMFC(groupDetails.duration)} of Mayiladuturai Head Office on _____________`
            : "",
      sz: 10,
      halign: "justify",
      wrap: true,
    });
    setH(f0 + 3, 65);
    ms(f0 + 3, 1, f0 + 3, 13);

    // ── Export ────────────────────────────────────────────────────
    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(blob, `OrdinaryTenderAuction_${chitId}.xlsx`);

    return { success: true, type: "file" };
  } catch (error) {
    console.error("Excel generation error:", error);
    return { success: false, error: error.message };
  }
}
