// import ExcelJS from "exceljs";
// import { saveAs } from "file-saver";
// import logoImage from "../../components/assets/Images/xlsLogo.png";
// import Helpers from "../../utills/Helpers";

// async function getLogoBase64(src) {
//   try {
//     const response = await fetch(src);
//     const blob = await response.blob();
//     return new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const base64 = reader.result.split(",")[1];
//         resolve({ base64, ext: blob.type.includes("png") ? "png" : "jpeg" });
//       };
//       reader.onerror = reject;
//       reader.readAsDataURL(blob);
//     });
//   } catch (e) {
//     console.warn("Logo load failed:", e);
//     return null;
//   }
// }

// export async function generateOrdinaryTenderAuctionExcel(
//   data,
//   formData,
//   returnBlob = false,
// ) {
//   try {
//     // ── API field mapping ─────────────────────────────────────────
//     const participants = data?.participants || [];
//     const winnerDetails = data?.winner_details || {};
//     const groupDetails = data?.group_details || {};
//     const currentAuction = data?.current_auction || {};
//     const nextAuction = data?.next_auction || {};
//     const applicant = data?.applicant_details || {};
//     const nextInstalment = data?.next_installment_amount ?? 0;
//     const previousWinner = data?.previousWinner || {};

//     const chitId = formData?.chit_id || currentAuction?.chit_id || "";
//     const auctionNo = formData?.auction_no ?? currentAuction?.auction_no ?? "";

//     // ── Helpers ───────────────────────────────────────────────────
//     const fmt = (v) => (v == null ? "" : String(v));
//     const fmtAmount = (v) => {
//       const num = parseFloat(v);
//       return isNaN(num) ? "" : num.toLocaleString("en-IN");
//     };

//     const fmtDate = (d) => {
//       if (!d) return "";
//       const dt = new Date(d);
//       if (isNaN(dt.getTime())) return "";
//       const day = String(dt.getDate()).padStart(2, "0");
//       const month = String(dt.getMonth() + 1).padStart(2, "0");
//       const year = dt.getFullYear();
//       return `${day}.${month}.${year}`;
//     };

//     // ── Sort — winner first, then by bid_amount descending ────────
//     const sorted = [...participants].sort((a, b) => {
//       const aIsWinner = a.lot_no === winnerDetails.lot_no;
//       const bIsWinner = b.lot_no === winnerDetails.lot_no;
//       if (aIsWinner) return -1;
//       if (bIsWinner) return 1;
//       return (Number(b.bid_amount) || 0) - (Number(a.bid_amount) || 0);
//     });

//     // ── Derived values ────────────────────────────────────────────
//     const winner =
//       participants.find((p) => p.lot_no === winnerDetails.lot_no) || {};
//     const aucTimeParts = groupDetails.auction_time
//       ? groupDetails.auction_time.split(" - ")
//       : [];

//     const rejectedParticipants = [
//   {
//     lot_no: "MFC-01",
//     full_name: "Ananth",
//     branch: "Salem",
//     bid_amount: 41100,
//   },
//   {
//     lot_no: "MFC-02",
//     full_name: "Karthick",
//     branch: "Chennai",
//     bid_amount: 42500,
//   },
//   {
//     lot_no: "MFC-03",
//     full_name: "Priya",
//     branch: "Coimbatore",
//     bid_amount: 39800,
//   }
// ]
//     const startTime = aucTimeParts[0] || "03:30";
//     const endTime = aucTimeParts[1] || "03:45 P.M.";

//     const monthlyDue = fmtAmount(groupDetails.monthly_due);
//     const chitValue = fmtAmount(groupDetails.amount);
//     const duration = fmt(groupDetails.duration);
//     const prizeAmount = fmtAmount(winnerDetails.prize_amount);
//     const prizeAmountInWords = Helpers.numberToWords(Number(winnerDetails.prize_amount) ?? 0)
//     const discount = fmtAmount(winnerDetails.bid_amount);
//     const commission = fmtAmount(winnerDetails.company_commission);
//     const dividend = fmtAmount(winnerDetails.total_dividend);
//     const divPerPerson = fmtAmount(winnerDetails.dividend_per_person);
//     const nextInst = fmtAmount(nextInstalment);
//     const chequeIssuedDate = fmtDate(data?.cheque_issued_date);
//     const prevPrizeAmount = fmtAmount(previousWinner.prize_amount);
//     const prevAuctionNo = fmt(previousWinner.auction_no);

//     // ── auction_no == 2 → first_auction_date, else → auction_date ──
//     const prevAucDate =
//       Number(auctionNo) === 2
//         ? fmtDate(previousWinner.first_auction_date)
//         : fmtDate(previousWinner.auction_date);

//     const prevWinnerName = previousWinner.full_name || "";
//     const prevLotNo = previousWinner.lot_no || "";
//     // auction_no == 2 → branch first word only
//     const prevBranch =
//       Number(auctionNo) === 2
//         ? previousWinner.branch
//           ? previousWinner.branch.split(" ")[0]
//           : ""
//         : previousWinner.branch || "";

//     const winnerName = winner.full_name || applicant.full_name || "";
//     const winnerAddr = applicant.address || winner.address || "";
//     const aucDate = fmtDate(currentAuction.auction_date);
//     const nextAucDate = fmtDate(nextAuction.auction_date);

//     // ── Load logo ─────────────────────────────────────────────────
//     const logoData = await getLogoBase64(logoImage);

//     // ── Workbook ──────────────────────────────────────────────────
//     const wb = new ExcelJS.Workbook();
//     const ws = wb.addWorksheet("Auction Report", {
//       pageSetup: {
//         orientation: "portrait",
//         paperSize: 9,
//         fitToPage: true,
//         fitToWidth: 1,
//         fitToHeight: 0,
//       },
//     });

//     // ── Column widths ─────────────────────────────────────────────
//     ws.columns = [
//       { width: 9 }, // A
//       { width: 6 }, // B
//       { width: 4 }, // C
//       { width: 14 }, // D
//       { width: 4 }, // E
//       { width: 4 }, // F
//       { width: 13 }, // G
//       { width: 4 }, // H
//       { width: 4 }, // I
//       { width: 20 }, // J
//       { width: 4 }, // K
//       { width: 16 }, // L
//       { width: 1 }, // M
//     ];

//     // ── Style helpers ─────────────────────────────────────────────
//     const applyStyle = (
//       cell,
//       {
//         bold = false,
//         sz = 10,
//         halign = "left",
//         valign = "middle",
//         wrap = false,
//         value = null,
//         border = false,
//         underline = false,
//       } = {},
//     ) => {
//       if (value !== null) cell.value = value;
//       cell.font = { name: "Arial", size: sz, bold, underline };
//       cell.alignment = { horizontal: halign, vertical: valign, wrapText: wrap };
//       if (border) {
//         const thin = { style: "thin" };
//         cell.border = { top: thin, bottom: thin, left: thin, right: thin };
//       }
//     };

//     const ms = (r1, c1, r2, c2) => ws.mergeCells(r1, c1, r2, c2);
//     const setH = (r, h) => {
//       ws.getRow(r).height = h;
//     };

//     // ── ROWS 1-3: Logo + Company header ───────────────────────────
//     setH(1, 20);
//     setH(2, 20);
//     setH(3, 20);

//     if (logoData) {
//       const logoId = wb.addImage({
//         base64: logoData.base64,
//         extension: logoData.ext,
//       });
//       ws.addImage(logoId, {
//         tl: { col: 0, row: 0 },
//         ext: { width: 70, height: 60 },
//         editAs: "oneCell",
//       });
//     }

//     ms(1, 1, 3, 2);
//     ms(1, 3, 1, 11);
//     applyStyle(ws.getCell(1, 3), {
//       value: "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD",
//       bold: true,
//       sz: 11,
//       halign: "center",
//       valign: "middle",
//     });
//     ms(2, 3, 2, 11);
//     applyStyle(ws.getCell(2, 3), {
//       value: "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001",
//       sz: 10,
//       halign: "center",
//       valign: "middle",
//     });
//     ms(3, 3, 3, 11);
//     applyStyle(ws.getCell(3, 3), {
//       value: "Ph. 04364 - 223132, 223360    E-mail : auction@thinkmfc.com",
//       sz: 10,
//       halign: "center",
//       valign: "middle",
//     });

//     // ── ROW 4: Title ──────────────────────────────────────────────
//     setH(4, 20);
//     ms(4, 1, 4, 13);
//     applyStyle(ws.getCell(4, 1), {
//       value: "AUCTION PROCEEDINGS MEMO",
//       bold: true,
//       sz: 11,
//       halign: "center",
//       valign: "middle",
//     });

//     // ── ROW 5: Auc line ───────────────────────────────────────────
//     setH(5, 20);
//     ms(5, 1, 5, 13);
//     applyStyle(ws.getCell(5, 1), {
//       value: `   Auc. 194 / 1366 / ${aucDate}`,
//       sz: 10,
//       halign: "center",
//     });

//     // ── ROW 6: Labels ─────────────────────────────────────────────
//     setH(6, 20);
//     ms(6, 1, 6, 3);
//     applyStyle(ws.getCell(6, 1), {
//       value: "Monthly Rs.",
//       bold: true,
//       sz: 10,
//       halign: "right",
//     });
//     ms(6, 4, 6, 6);
//     applyStyle(ws.getCell(6, 4), {
//       value: "Group No.",
//       bold: true,
//       sz: 10,
//       halign: "center",
//     });
//     applyStyle(ws.getCell(6, 7), {
//       value: "Chit No.",
//       bold: true,
//       sz: 10,
//       halign: "center",
//     });
//     ms(6, 8, 6, 10);
//     applyStyle(ws.getCell(6, 8), {
//       value: "Auc No / T.Inst",
//       bold: true,
//       sz: 10,
//       halign: "center",
//     });
//     ms(6, 11, 6, 13);
//     applyStyle(ws.getCell(6, 11), {
//       value: "Chit Value Rs.",
//       bold: true,
//       sz: 10,
//       halign: "right",
//     });

//     // ── ROW 7: Values ─────────────────────────────────────────────
//     setH(7, 20);
//     ms(7, 1, 7, 3);
//     applyStyle(ws.getCell(7, 1), {
//       value: monthlyDue ? `${monthlyDue}/-` : "",
//       bold: true,
//       sz: 10,
//       halign: "right",
//     });
//     ms(7, 4, 7, 6);
//     applyStyle(ws.getCell(7, 4), {
//       value: chitId,
//       bold: true,
//       sz: 10,
//       halign: "center",
//     });
//     applyStyle(ws.getCell(7, 7), {
//       value: fmt(winnerDetails.lot_no),
//       bold: true,
//       sz: 10,
//       halign: "center",
//     });
//     ms(7, 8, 7, 10);
//     applyStyle(ws.getCell(7, 8), {
//       value: `${auctionNo} / ${duration}`,
//       bold: true,
//       sz: 10,
//       halign: "center",
//     });
//     ms(7, 11, 7, 12);
//     applyStyle(ws.getCell(7, 11), {
//       value: chitValue ? `${chitValue}/-` : "",
//       bold: true,
//       sz: 10,
//       halign: "right",
//     });

//     // ── ROW 8: Winner declaration ─────────────────────────────────
//     setH(8, 101);
//     ms(8, 1, 8, 13);
//     applyStyle(ws.getCell(8, 1), {
//       value:
//         `${winnerName}, ${winnerAddr} has been declared as prized subscriber for ` +
//         `Rs.${prizeAmount}/-(${prizeAmountInWords}) in the ${auctionNo}th auction held on ${aucDate} ` +
//         `between ${startTime} and ${endTime} at No.13-A1, Cutchery Road, Mayiladuturai.`,
//       sz: 10,
//       halign: "justify",
//       valign: "middle",
//       wrap: true,
//     });

//     // ── ROW 9: Note ───────────────────────────────────────────────
//     setH(9, 21);
//     ms(9, 1, 9, 13);
//     applyStyle(ws.getCell(9, 1), {
//       value:
//         "Note : The Prized Subscriber is liable to pay CGST & SGST as per Central Govt. Notification.",
//       bold: true,
//       sz: 10,
//       halign: "left",
//       valign: "top",
//     });

//     // ── ROW 10: Section heading ────────────────────────────────────
//     setH(10, 17);
//     ms(10, 1, 10, 13);
//     applyStyle(ws.getCell(10, 1), {
//       value: "TENDERS RECEIVED",
//       bold: true,
//       sz: 10,
//       halign: "center",
//       underline: true,
//     });

//     // ── ROW 11: Table headers ─────────────────────────────────────
//     setH(11, 20);
//     const hdrBorder = { top: { style: "thin" }, bottom: { style: "thin" } };
//     const setHdr = (cell, value, halign = "center") => {
//       cell.value = value;
//       cell.font = { name: "Arial", size: 10, bold: true };
//       cell.alignment = { horizontal: halign, vertical: "middle" };
//       cell.border = hdrBorder;
//     };
//     setHdr(ws.getCell(11, 1), "S.No.", "center");
//     ms(11, 2, 11, 3);
//     setHdr(ws.getCell(11, 2), "C.No.", "center");
//     ms(11, 4, 11, 9);
//     setHdr(ws.getCell(11, 4), "Name of the Subscribers", "left");
//     ms(11, 10, 11, 11);
//     setHdr(ws.getCell(11, 10), "Branch", "left");
//     ms(11, 12, 11, 13);
//     setHdr(ws.getCell(11, 12), "Discount Rs.", "right");

//     // ── ROW 12+: Participants (sorted — winner first) ─────────────
//     sorted.forEach((p, idx) => {
//       const r = 12 + idx;
//       const bld = p.lot_no === winnerDetails.lot_no;
//       setH(r, 20);
//       applyStyle(ws.getCell(r, 1), {
//         value: idx + 1,
//         bold: bld,
//         sz: 10,
//         halign: "center",
//       });
//       ms(r, 2, r, 3);
//       applyStyle(ws.getCell(r, 2), {
//         value: fmt(p.lot_no),
//         bold: bld,
//         sz: 10,
//         halign: "center",
//       });
//       ms(r, 4, r, 9);
//       applyStyle(ws.getCell(r, 4), {
//         value: fmt(p.full_name),
//         bold: bld,
//         sz: 10,
//         halign: "left",
//       });
//       ms(r, 10, r, 11);
//       applyStyle(ws.getCell(r, 10), {
//         value: fmt(p.branch),
//         bold: bld,
//         sz: 10,
//         halign: "left",
//       });
//       ms(r, 12, r, 13);
//       applyStyle(ws.getCell(r, 12), {
//         value: fmtAmount(p.bid_amount),
//         bold: bld,
//         sz: 10,
//         halign: "right",
//       });

//       // Bottom border after last participant
//       if (idx === sorted.length - 1) {
//         [1, 2, 4, 10, 12].forEach((c) => {
//           ws.getCell(r, c).border = { bottom: { style: "thin" } };
//         });
//       }
//     });

//     // ── Dynamic rows ──────────────────────────────────────────────
//     const emptyRow = 12 + sorted.length;
//     const noteRow = emptyRow + 1;
//     const divHead = noteRow + 1;
//     const d0 = divHead + 1;
//     const f0 = d0 + 8;

//     setH(emptyRow, 20);
//     ms(emptyRow, 1, emptyRow, 13);

//     setH(noteRow, 20);
//     ms(noteRow, 1, noteRow, 13);

//     applyStyle(ws.getCell(noteRow, 1), {
//       value:
//         "SI.Nos :______are invalidated, as ___________________________________________________________________.",
//       bold: true,
//       sz: 10,
//       halign: "left",
//     });

//     setH(divHead, 20);
//     ms(divHead, 1, divHead, 13);
//     applyStyle(ws.getCell(divHead, 1), {
//       value: "DIVIDEND ASSESSMENT MEMO",
//       bold: true,
//       sz: 10,
//       halign: "center",
//       underline: true,
//     });

//     // ── Dividend rows ─────────────────────────────────────────────
//     ms(d0, 1, d0, 4);
//     ms(d0 + 1, 1, d0 + 1, 2);
//     ms(d0 + 2, 1, d0 + 2, 2);
//     ms(d0 + 3, 1, d0 + 3, 2);
//     ms(d0, 6, d0, 7);
//     ms(d0 + 4, 1, d0 + 4, 4);
//     ms(d0 + 4, 6, d0 + 4, 7);
//     ms(d0 + 5, 1, d0 + 5, 4);
//     ms(d0 + 5, 6, d0 + 5, 7);
//     ms(d0 + 1, 9, d0 + 1, 10);

//     const dash = { style: "dashDot" };
//     const dashBorder = { bottom: dash };

//     // Prize Amount
//     setH(d0, 20);
//     applyStyle(ws.getCell(d0, 1), {
//       value: "Prize Amount",
//       bold: true,
//       sz: 10,
//     });
//     applyStyle(ws.getCell(d0, 5), { value: "Rs.", sz: 10, halign: "right" });
//     applyStyle(ws.getCell(d0, 6), {
//       value: prizeAmount,
//       sz: 10,
//       halign: "right",
//     });
//     applyStyle(ws.getCell(d0, 9), {
//       value: "Dividend Distributable",
//       bold: true,
//       sz: 10,
//     });
//     applyStyle(ws.getCell(d0, 11), { value: "Rs.", sz: 10, halign: "right" });
//     applyStyle(ws.getCell(d0, 12), {
//       value: dividend,
//       sz: 10,
//       halign: "right",
//     });

//     // Commission
//     setH(d0 + 1, 35);
//     applyStyle(ws.getCell(d0 + 1, 1), {
//       value: "Commission",
//       bold: true,
//       sz: 10,
//       valign: "middle",
//     });
//     applyStyle(ws.getCell(d0 + 1, 3), {
//       value: "Rs.",
//       sz: 10,
//       halign: "right",
//       valign: "middle",
//     });
//     applyStyle(ws.getCell(d0 + 1, 4), {
//       value: commission,
//       sz: 10,
//       halign: "right",
//       valign: "middle",
//     });
//     ws.getCell(d0 + 1, 4).border = dashBorder;
//     applyStyle(ws.getCell(d0 + 1, 9), {
//       value: "Dividend for each\nSubscriber",
//       bold: true,
//       sz: 10,
//       valign: "middle",
//       wrap: true,
//     });
//     applyStyle(ws.getCell(d0 + 1, 11), {
//       value: "Rs.",
//       sz: 10,
//       halign: "right",
//       valign: "middle",
//     });
//     applyStyle(ws.getCell(d0 + 1, 12), {
//       value: divPerPerson,
//       sz: 10,
//       halign: "right",
//       valign: "middle",
//     });

//     // Dividend
//     setH(d0 + 2, 20);
//     applyStyle(ws.getCell(d0 + 2, 1), {
//       value: "Dividend",
//       bold: true,
//       sz: 10,
//     });
//     applyStyle(ws.getCell(d0 + 2, 3), {
//       value: "Rs.",
//       sz: 10,
//       halign: "right",
//     });
//     applyStyle(ws.getCell(d0 + 2, 4), {
//       value: dividend,
//       sz: 10,
//       halign: "right",
//     });
//     ws.getCell(d0 + 2, 4).border = dashBorder;

//     // Round Off A/C
//     setH(d0 + 3, 20);
//     applyStyle(ws.getCell(d0 + 3, 1), {
//       value: "Round Off A/C",
//       bold: true,
//       sz: 10,
//     });
//     applyStyle(ws.getCell(d0 + 3, 3), {
//       value: "Rs.",
//       sz: 10,
//       halign: "right",
//     });
//     applyStyle(ws.getCell(d0 + 3, 4), { value: "0", sz: 10, halign: "right" });

//     // Discount
//     setH(d0 + 4, 20);
//     applyStyle(ws.getCell(d0 + 4, 1), {
//       value: "Discount",
//       bold: true,
//       sz: 10,
//     });
//     applyStyle(ws.getCell(d0 + 4, 5), {
//       value: "Rs.",
//       sz: 10,
//       halign: "right",
//     });
//     applyStyle(ws.getCell(d0 + 4, 6), {
//       value: discount,
//       sz: 10,
//       halign: "right",
//     });
//     ws.getCell(d0 + 4, 6).border = dashBorder;

//     // Auction Amount
//     setH(d0 + 5, 20);
//     applyStyle(ws.getCell(d0 + 5, 1), {
//       value: "Auction Amount",
//       bold: true,
//       sz: 10,
//     });
//     applyStyle(ws.getCell(d0 + 5, 5), {
//       value: "Rs.",
//       sz: 10,
//       halign: "right",
//     });
//     applyStyle(ws.getCell(d0 + 5, 6), {
//       value: chitValue,
//       sz: 10,
//       halign: "right",
//     });
//     ws.getCell(d0 + 5, 6).border = dashBorder;

//     // Authorised Officer
//     setH(d0 + 6, 65);
//     ms(d0 + 6, 1, d0 + 6, 13);
//     applyStyle(ws.getCell(d0 + 6, 1), {
//       value: "AUTHORISED OFFICER",
//       bold: true,
//       sz: 10,
//       halign: "right",
//       valign: "bottom",
//     });

//     // Bottom line
//     setH(d0 + 7, 3);
//     ms(d0 + 7, 1, d0 + 7, 13);
//     const solidLine = { style: "medium" };
//     for (let c = 1; c <= 13; c++) {
//       ws.getCell(d0 + 7, c).border = { bottom: solidLine };
//     }

//     // ── Footer ────────────────────────────────────────────────────
//     setH(f0, 30);
//     ms(f0, 1, f0, 13);
//     applyStyle(ws.getCell(f0, 1), {
//       value: `The next auction will be held on ${nextAucDate} between ${startTime} and ${endTime} at No.13-A1, Cutchery Road, Mayiladuturai.`,
//       sz: 10,
//       halign: "justify",
//       wrap: true,
//     });

//     setH(f0 + 1, 40);
//     ms(f0 + 1, 1, f0 + 1, 13);
//     applyStyle(ws.getCell(f0 + 1, 1), {
//       value: `Therefore Subscribers are requested to remit the next instalment due Rs.${nextInst}/- on or before ${nextAucDate} and maintain the schedule amount. On failure of payment, the dividend will be penalised.`,
//       sz: 10,
//       halign: "justify",
//       wrap: true,
//     });

//     // ── Page 2 text — auction_no == 2 → first_auction_date ────────
//     setH(f0 + 2, 40);
//     ms(f0 + 2, 1, f0 + 2, 13);

//     const prevText = auctionNo
//       ? Number(auctionNo) === 2
//         ? `The prize amount of Rs.${prevPrizeAmount}/- in the auction No.1 held on ${fmtDate(previousWinner.first_auction_date)} was paid to the subscriber Sri ${prevWinnerName} Chit No.${prevLotNo} of ${prevBranch} on ${chequeIssuedDate}`
//         : `The prize amount of Rs.${prevPrizeAmount}/- in the auction No.${prevAuctionNo} held on ${prevAucDate} was paid to the subscriber Sri ${prevWinnerName} Chit No.${prevLotNo} of ${prevBranch} on ${chequeIssuedDate}`
//       : "";

//     applyStyle(ws.getCell(f0 + 2, 1), {
//       value: prevText,
//       sz: 10,
//       halign: "justify",
//       wrap: true,
//     });

//     setH(f0 + 3, 65);
//     ms(f0 + 3, 1, f0 + 3, 13);

//     // ── Export ────────────────────────────────────────────────────
//     const buffer = await wb.xlsx.writeBuffer();

//     const blob = new Blob([buffer], {
//       type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//     });

//     const filename = `AuctionReport_${chitId}_${auctionNo}_${new Date()
//       .toLocaleDateString("en-IN")
//       .replace(/\//g, "-")}.xlsx`;

//     if (returnBlob) {
//       return {
//         success: true,
//         data: {
//           blob,
//           filename,
//           type: "xlsx",
//         },
//       };
//     }

//     saveAs(blob, filename);

//     return {
//       success: true,
//       data: {
//         blob,
//         filename,
//         type: "xlsx",
//       },
//     };
//   } catch (error) {
//     console.error("Excel generation error:", error);
//     return { success: false, error: error.message };
//   }
// }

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
      value: `   Auc. 194 / 1366 / ${aucDate}`,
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
        `Rs.${prizeAmount}/-(${prizeAmountInWords}) in the ${auctionNo}th auction held on ${aucDate} ` +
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
    const hdrBorder = { top: { style: "thin" }, bottom: { style: "thin" } };
    const setHdr = (cell, value, halign = "center") => {
      cell.value = value;
      cell.font = { name: "Arial", size: 10, bold: true };
      cell.alignment = { horizontal: halign, vertical: "middle" };
      cell.border = hdrBorder;
    };
    setHdr(ws.getCell(11, 1), "S.No.", "center");
    ms(11, 2, 11, 3);
    setHdr(ws.getCell(11, 2), "C.No.", "center");
    ms(11, 4, 11, 9);
    setHdr(ws.getCell(11, 4), "Name of the Subscribers", "left");
    ms(11, 10, 11, 11);
    setHdr(ws.getCell(11, 10), "Branch", "left");
    ms(11, 12, 11, 13);
    setHdr(ws.getCell(11, 12), "Discount Rs.", "right");

    // ── ROW 12+: Accepted participants (sorted — winner first) ────
    sorted.forEach((p, idx) => {
      const r = 12 + idx;
      const bld = p.lot_no === winnerDetails.lot_no;
      setH(r, 20);
      applyStyle(ws.getCell(r, 1), {
        value: idx + 1,
        bold: bld,
        sz: 10,
        halign: "center",
      });
      ms(r, 2, r, 3);
      applyStyle(ws.getCell(r, 2), {
        value: fmt(p.lot_no),
        bold: bld,
        sz: 10,
        halign: "center",
      });
      ms(r, 4, r, 9);
      applyStyle(ws.getCell(r, 4), {
        value: fmt(p.full_name),
        bold: bld,
        sz: 10,
        halign: "left",
      });
      ms(r, 10, r, 11);
      applyStyle(ws.getCell(r, 10), {
        value: fmt(p.branch),
        bold: bld,
        sz: 10,
        halign: "left",
      });
      ms(r, 12, r, 13);
      applyStyle(ws.getCell(r, 12), {
        value: fmtAmount(p.bid_amount),
        bold: bld,
        sz: 10,
        halign: "right",
      });
    });

    // ── Rejected / invalidated participants — listed right below the
    //    accepted ones, continuing the same S.No sequence ──────────
    rejectedParticipants.forEach((p, idx) => {
      const r = 12 + sorted.length + idx;
      const sNo = sorted.length + idx + 1;
      setH(r, 20);
      applyStyle(ws.getCell(r, 1), {
        value: sNo,
        sz: 10,
        halign: "center",
      });
      ms(r, 2, r, 3);
      applyStyle(ws.getCell(r, 2), {
        value: fmt(p.lot_no),
        sz: 10,
        halign: "center",
      });
      ms(r, 4, r, 9);
      applyStyle(ws.getCell(r, 4), {
        value: fmt(p.full_name),
        sz: 10,
        halign: "left",
      });
      ms(r, 10, r, 11);
      applyStyle(ws.getCell(r, 10), {
        value: fmt(p.branch),
        sz: 10,
        halign: "left",
      });
      ms(r, 12, r, 13);
      applyStyle(ws.getCell(r, 12), {
        value: fmtAmount(p.bid_amount),
        sz: 10,
        halign: "right",
      });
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
    const divHead = noteRow + 1;
    const d0 = divHead + 1;
    const f0 = d0 + 8;

    setH(emptyRow, 20);
    ms(emptyRow, 1, emptyRow, 13);

    setH(noteRow, 20);
    ms(noteRow, 1, noteRow, 13);

    // If there are rejected/invalidated tenders, replace the blank
    // fill-in-the-blanks line with the auto-generated Sl.No range note.
    let noteText = "";
    if (hasRejected) {
      const startNo = sorted.length + 1;
      const endNo = sorted.length + rejectedParticipants.length;
      const slNoText =
        startNo === endNo ? `${startNo}` : `${startNo} - ${endNo}`;
      noteText = `SI.No.${slNoText} has been invalidated, as below the ceiling amount of discount with minimum slab.`;
    }

    applyStyle(ws.getCell(noteRow, 1), {
      value: noteText,
      bold: true,
      sz: 10,
      halign: "left",
    });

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

    // Discount
    setH(d0 + 4, 20);
    applyStyle(ws.getCell(d0 + 4, 1), {
      value: "Discount",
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

    // Auction Amount
    setH(d0 + 5, 20);
    applyStyle(ws.getCell(d0 + 5, 1), {
      value: "Auction Amount",
      bold: true,
      sz: 10,
    });
    applyStyle(ws.getCell(d0 + 5, 5), {
      value: "Rs.",
      sz: 10,
      halign: "right",
    });
    applyStyle(ws.getCell(d0 + 5, 6), {
      value: chitValue,
      sz: 10,
      halign: "right",
    });
    ws.getCell(d0 + 5, 6).border = dashBorder;

    // Authorised Officer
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
    setH(d0 + 7, 3);
    ms(d0 + 7, 1, d0 + 7, 13);
    const solidLine = { style: "medium" };
    for (let c = 1; c <= 13; c++) {
      ws.getCell(d0 + 7, c).border = { bottom: solidLine };
    }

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

    // ── Page 2 text — auction_no == 2 → first_auction_date ────────
    setH(f0 + 2, 40);
    ms(f0 + 2, 1, f0 + 2, 13);

    const prevText = auctionNo
      ? Number(auctionNo) === 2
        ? `The prize amount of Rs.${prevPrizeAmount}/- in the auction No.1 held on ${fmtDate(previousWinner.first_auction_date)} was paid to the subscriber Sri ${prevWinnerName} Chit No.${prevLotNo} of ${prevBranch} on ${chequeIssuedDate}`
        : `The prize amount of Rs.${prevPrizeAmount}/- in the auction No.${prevAuctionNo} held on ${prevAucDate} was paid to the subscriber Sri ${prevWinnerName} Chit No.${prevLotNo} of ${prevBranch} on ${chequeIssuedDate}`
      : "";

    applyStyle(ws.getCell(f0 + 2, 1), {
      value: prevText,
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
