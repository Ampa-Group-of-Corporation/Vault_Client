import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import logoImage from "../../components/assets/Images/xlsLogo.png";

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
    console.warn("Logo load failed, skipping logo:", e);
    return null;
  }
}

export async function generateIndividualLedgerExcel(
  json,
  formData,
  returnBlob = false,
) {
  try {
    const main = json?.Main_section || {};
    const group = main?.group || {};
    const application = main?.application || {};
    const roc = main?.roc || {};
    const payment = main?.payment || {};
    const auctionList = Array.isArray(main?.auction) ? main.auction : [];
    const auction =
      auctionList?.filter((item) => item.lot_no == application?.lot_no) || {};
    const transactions = Array.isArray(json?.Entry_section)
      ? json.Entry_section
      : [];

    // ── Helpers ───────────────────────────────────────────────────
    const fmt = (v) =>
      v == null || v === "null" || v === "-" ? "" : String(v);

    const fmtDate = (d) => {
      if (!d || d === "-" || d === "null") return "";
      const dt = new Date(d);
      return isNaN(dt.getTime()) ? fmt(d) : dt.toLocaleDateString("en-GB");
    };

    const fmtAmt = (v) => {
      if (v == null || v === "" || v === "-" || v === "null") return "";
      const n = parseFloat(v);
      return isNaN(n) ? String(v) : n.toLocaleString("en-IN");
    };

    const fmtReceipt = (v) => {
      if (!v || v === "-") return "-";
      if (Array.isArray(v)) return v.join(", ");
      return String(v);
    };

    const formatLabel = (str) => {
      if (!str || str === "-" || str === "--") return "--";
      return str
        .split("_")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(" ");
    };

    const capFirst = (str) => {
      if (!str || str === "-" || str === "--") return "--";
      return str.charAt(0).toUpperCase() + str.slice(1);
    };

    const safeParse = (val) => {
      try {
        return val ? JSON.parse(val) : null;
      } catch {
        return null;
      }
    };

    const fmtDateSurety = (dateStr) => {
      if (!dateStr || typeof dateStr !== "string") return "-";
      const [datePart = ""] = dateStr.trim().split(/[ T]/);
      const [year, month, day] = datePart.split("-");
      if (!year || !month || !day) return "-";
      return day.padStart(2, "0") + "-" + month.padStart(2, "0") + "-" + year;
    };

    const isPaymentCompleted = !!payment.cheque_issued_date;

    // ── Full getSuretyDisplay ──────────────────────────────────────
    const getSuretyDisplay = () => {
      if (!payment?.cheque_issued_date) return "-";

      const p = payment;
      if (!p?.final_surety_type) return "-";

      const valueKeys = [
        "property_security_value",
        "undertaking_values",
        "personal_surety_value",
        "gold_guarantee_value",
        "sip_guarantee_value",
        "lic_policy_value",
        "bank_guarantee_value",
        "chit_undertaking_value",
        "full_settlement_value",
        "continuous_property_value",
        "final_settlement_value",
      ];

      for (const key of valueKeys) {
        if (!p[key]) continue;
        const data = safeParse(p[key]);
        if (data?.final_surety_comment)
          return capFirst(data.final_surety_comment);
      }

      return "-";
    };

    const suretyInfo = getSuretyDisplay();

    const modeOfSec = isPaymentCompleted
      ? formatLabel(payment?.final_surety_type) || "-"
      : "-";

    const branch = fmt(application.branch);
    const commDate = fmtDate(group.commencement_date);
    const termDate = fmtDate(group.termination_date);
    const subscription = fmtAmt(group.monthly_due);
    const groupNo = fmt(group.chit_id || formData?.chit_id);
    const duration = fmt(group.duration);
    const auctionInfo =
      auctionList.find((a) => a.lot_no == application?.lot_no) || {};
    const auctionDate = fmtDate(auctionInfo.auction_date);
    const noOfAuction = fmt(auctionInfo.auction_no);
    const prizeAmount = fmtAmt(auctionInfo.prize_amount);
    const voucherNo = isPaymentCompleted ? fmt(payment.trans_id || "-") : "-";
    const paymentDate = isPaymentCompleted
      ? fmtDate(payment.cheque_issued_date)
      : "";
    const officeReg = fmt(
      roc.registration_office_name ||
        "Deputy Registrar of Chits, Mayiladuturai",
    );
    const agreementNo =
      fmt(roc.registration_no) +
      (roc.registration_date ? " - " + fmtDate(roc.registration_date) : "");
    const psoNo =
      fmt(roc.pso_no) + (roc.pso_date ? " - " + fmtDate(roc.pso_date) : "");
    const lotNo = fmt(application?.lot_no || auctionInfo?.lot_no);
    const chitAmount = fmtAmt(group.amount);
    const status = fmt(application.app_status || "-");

    const salutation = fmt(application.salutation || "");
    const salutationFormatted = salutation
      ? salutation.charAt(0).toUpperCase() +
        salutation.slice(1).toLowerCase() +
        "."
      : "";
    const subName = salutationFormatted
      ? `${salutationFormatted} ${fmt(application.full_name)}`
      : fmt(application.full_name);
    const subAddress = [
      application.address,
      application.city,
      application.state,
      application.pincode,
    ]
      .filter(Boolean)
      .join(", ");

    const visibleAll = transactions.filter(
      (t) => t.date !== null && t.date !== undefined && t.date !== "",
    );

    const filteredTxns = visibleAll.filter((t) => {
      const isPrize =
        typeof t.amount_type === "string" &&
        t.amount_type.toUpperCase().includes("PRIZE");
      if (isPrize && !isPaymentCompleted) return false;
      return true;
    });

    let grandDueTotal = 0;
    let grandDividendTotal = 0;
    let grandPaidTotal = 0;

    filteredTxns.forEach((t) => {
      grandDueTotal += Number(t.ins_due) || 0;
      grandDividendTotal += Number(t.ins_dividend) || 0;
      grandPaidTotal +=
        t.amount_type === "SUB" ? Number(t.pay_amount) : (0 ?? 0);
    });

    const lastFilteredTxn = filteredTxns[filteredTxns.length - 1];
    const closingBal = fmtAmt(lastFilteredTxn?.total_amount || 0);
    const totalSub = fmtAmt(grandDueTotal);
    const totalDiv = fmtAmt(grandDividendTotal);
    const totalPaid = fmtAmt(grandPaidTotal);

    const mapTxn = (txn) => {
      const isSub = txn.amount_type === "SUB";
      const isDiv =
        txn.amount_type === "DIV" ||
        txn.amount_type === "DIV.GRN" ||
        txn.amount_type === "DIV.REV";
      const isPrize =
        typeof txn.amount_type === "string" &&
        txn.amount_type.toUpperCase().includes("PRIZE");
      const installNo =
        txn.ins_no != null
          ? String(txn.ins_no)
          : txn.auction_no != null
            ? String(txn.auction_no)
            : "";
      const amountTypeClean = fmt(txn.amount_type)
        .replace(/<\/?\s*br\s*\/?>/gi, " ")
        .trim();
      const subAmt2 = isSub ? fmtAmt(txn.ins_due) : "";
      const divAmt = isDiv ? fmtAmt(txn.ins_dividend) : "";
      const receivedBk = isPrize ? fmtAmt(txn.prize_amount) : "";
      const shareAmt = isSub ? fmtAmt(txn.pay_amount) : "";
      return [
        fmtDate(txn.date),
        installNo,
        amountTypeClean,
        subAmt2,
        divAmt,
        fmtReceipt(txn.receipt_no),
        "",
        shareAmt,
        fmtAmt(txn.interest || txn.interest_amount || 0),
        receivedBk,
        fmtAmt(txn.total_amount),
        "",
        "",
        "",
        fmt(txn.remarks || ""),
      ];
    };

    // ── Load logo ─────────────────────────────────────────────────
    const logoData = await getLogoBase64(logoImage);

    // ── ExcelJS Workbook ──────────────────────────────────────────
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("Individual Ledger", {
      pageSetup: {
        orientation: "landscape",
        paperSize: 9,
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
      },
    });

    ws.columns = [
      { width: 11 },
      { width: 8 },
      { width: 17 },
      { width: 15 },
      { width: 20 },
      { width: 20 },
      { width: 12 },
      { width: 9 },
      { width: 7 },
      { width: 10 },
      { width: 12 },
      { width: 12 },
      { width: 12 },
      { width: 10 },
      { width: 13 },
    ];

    const thinBorder = {
      top: { style: "thin" },
      bottom: { style: "thin" },
      left: { style: "thin" },
      right: { style: "thin" },
    };

    const applyStyle = (
      cell,
      {
        bold = false,
        sz = 9,
        border = true,
        halign = "center",
        valign = "middle",
        wrap = true,
        value = null,
      } = {},
    ) => {
      if (value !== null) cell.value = value;
      cell.font = { name: "Arial", size: sz, bold };
      cell.alignment = {
        horizontal: halign,
        vertical: valign,
        wrapText: wrap,
      };
      if (border) cell.border = thinBorder;
    };

    const styleRange = (ws, startRow, startCol, endRow, endCol, styleOpts) => {
      for (let r = startRow; r <= endRow; r++)
        for (let c = startCol; c <= endCol; c++)
          applyStyle(ws.getCell(r, c), styleOpts);
    };

    const ms = (r1, c1, r2, c2, value, styleOpts = {}) => {
      ws.mergeCells(r1, c1, r2, c2);
      applyStyle(ws.getCell(r1, c1), { ...styleOpts, value });
    };

    const rowHeights = {
      1: 60,
      2: 25,
      3: 4,
      4: 26,
      5: 20,
      6: 30,
      7: 20,
      8: 30,
      9: 20,
      10: 20,
      11: 20,
      12: 40,
      13: 33,
      14: 50,
      15: 20,
      16: 25,
      17: 48,
      18: 48,
    };
    Object.entries(rowHeights).forEach(
      ([r, h]) => (ws.getRow(Number(r)).height = h),
    );

    // ── ROW 1 — Logo + Company name ───────────────────────────────
    if (logoData) {
      const logoId = wb.addImage({
        base64: logoData.base64,
        extension: logoData.ext,
      });
      ws.addImage(logoId, {
        tl: { col: 0, row: 0 },
        ext: { width: 100, height: 80 }, // ✅ Lion logo size
      });
    }

    ms(1, 1, 1, 15, "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED", {
      bold: true,
      sz: 14,
      border: false,
      halign: "center",
      valign: "middle",
    });
    ms(
      2,
      1,
      2,
      15,
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu",
      {
        bold: false,
        sz: 10,
        border: false,
        halign: "center",
        valign: "middle",
      },
    );
    ms(
      4,
      1,
      4,
      15,
      "LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82) AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES 1984/PUDUCHERY CHIT FUNDS RULES 1986",
      { bold: true, sz: 8, border: true, halign: "center" },
    );

    ms(5, 1, 5, 2, "BRANCH", { bold: true, sz: 8 });
    ms(5, 3, 5, 15, branch, { bold: false, sz: 9, halign: "left" });

    ms(6, 1, 6, 2, "DATE OF\nCOMMENCEMENT", { bold: true, sz: 8 });
    ms(6, 3, 6, 3, "DATE OF\nTERMINATION", { bold: true, sz: 8 });
    ms(6, 4, 6, 4, "SUBSCRIPTION\nRS.", { bold: true, sz: 8 });
    ms(6, 5, 6, 6, "GROUP NO", { bold: true, sz: 8 });
    ms(6, 7, 6, 7, "DURATION\n( MONTHS )", { bold: true, sz: 8 });
    ms(6, 8, 6, 8, "DATE OF\nAUCTION", { bold: true, sz: 8 });
    ms(6, 9, 6, 9, "NO OF\nAUCTION", { bold: true, sz: 8 });
    ms(6, 10, 6, 11, "PRIZE AMOUNT RS.", { bold: true, sz: 8 });
    ms(6, 12, 6, 13, "VOUCHER NO.", { bold: true, sz: 8 });
    ms(6, 14, 6, 15, "DATE OF PAYMENT", { bold: true, sz: 8 });

    ms(7, 1, 7, 2, commDate, { sz: 9 });
    ms(7, 3, 7, 3, termDate, { sz: 9 });
    ms(7, 4, 7, 4, subscription, { sz: 9 });
    ms(7, 5, 7, 6, groupNo, { sz: 9 });
    ms(7, 7, 7, 7, duration, { sz: 9 });
    ms(7, 8, 7, 8, auctionDate, { sz: 9 });
    ms(7, 9, 7, 9, noOfAuction, { sz: 9 });
    ms(7, 10, 7, 11, prizeAmount, { sz: 9 });
    ms(7, 12, 7, 13, voucherNo, { sz: 9 });
    ms(7, 14, 7, 15, paymentDate, { sz: 9 });

    ms(
      8,
      1,
      8,
      4,
      "OFFICE WHERE THE CHIT AGREEMENT\nOF THE CHIT IS REGISTERED",
      { bold: true, sz: 8 },
    );
    ms(8, 5, 8, 6, "REGISTRATION NO. OF THE CHIT AGREEMENT", {
      bold: true,
      sz: 8,
    });
    ms(
      8,
      7,
      10,
      9,
      "SECTION - I\nRECEIPTS AND PAYMENTS\nIN RESPECT OF SUBSCRIBER",
      { bold: true, sz: 8 },
    );
    ms(8, 10, 8, 11, "LOT NO", { bold: true, sz: 8 });
    ms(8, 12, 8, 13, "NO. OF TICKETS TAKEN", { bold: true, sz: 8 });
    ms(8, 14, 8, 15, "CHIT AMOUNT RS.", { bold: true, sz: 8 });

    ms(9, 1, 9, 4, officeReg, { sz: 9 });
    ms(9, 5, 9, 5, "AGREEMENT NO", { bold: true, sz: 8 });
    ms(9, 6, 9, 6, "PSO NO", { bold: true, sz: 8 });
    ms(9, 10, 9, 11, lotNo, { sz: 9 });
    ms(9, 12, 9, 13, lotNo, { sz: 9 });
    ms(9, 14, 9, 15, chitAmount, { sz: 9 });

    ms(10, 1, 10, 4, "", { sz: 9 });
    ms(10, 5, 10, 5, agreementNo, { sz: 9 });
    ms(10, 6, 10, 6, psoNo, { sz: 9 });
    styleRange(ws, 10, 7, 10, 15, { sz: 9 });

    ms(11, 1, 11, 3, "NAME OF THE SUBSCRIBER", { bold: true, sz: 8 });
    ms(11, 4, 11, 6, "SUBSCRIBER ADDRESS", { bold: true, sz: 8 });
    ms(11, 7, 11, 15, "NAME OF THE SURETY AND ADDRESS", { bold: true, sz: 8 });

    ms(12, 1, 12, 3, subName, { sz: 9, halign: "left" });
    ms(12, 4, 12, 6, subAddress, { sz: 9, halign: "left" });
    ms(12, 7, 12, 15, suretyInfo, { sz: 9 });

    ms(
      13,
      1,
      13,
      6,
      "SECTION - II DEPOSIT AND WITHDRAWAL ACCOUNT OF THE FOREMAN\nNAME OF THE BANK IN WHICH MONEY IS DEPOSITED",
      { bold: true, sz: 8 },
    );
    ms(13, 7, 13, 7, "MODE OF\nSECURITY", { bold: true, sz: 8 });
    ms(13, 8, 13, 9, modeOfSec, { sz: 9 });
    ms(13, 10, 13, 11, "STATUS :", { bold: true, sz: 8 });
    ms(13, 12, 13, 15, status, { bold: true, sz: 9 });

    ms(14, 1, 14, 1, "DATE", { bold: true, sz: 8 });
    ms(14, 2, 14, 3, "FOR WHAT PURPOSE\nDEPOSITED OR WITHDRAWN", {
      bold: true,
      sz: 8,
    });
    ms(14, 4, 14, 4, "AMOUNT\nDEPOSITED", { bold: true, sz: 8 });
    ms(14, 5, 14, 5, "INTEREST\nACCRUING", { bold: true, sz: 8 });
    ms(14, 6, 14, 7, "BALANCE AFTER EACH\nTRANSACTION", { bold: true, sz: 8 });
    ms(14, 8, 14, 9, "AMOUNT WITHDRAWN", { bold: true, sz: 8 });
    ms(14, 10, 14, 11, "BALANCE", { bold: true, sz: 8 });
    ms(14, 12, 14, 13, "NUMBER IN THE\nDAY BOOK", { bold: true, sz: 8 });
    ms(14, 14, 14, 14, "SIGNATURE OF\nTHE FOREMAN", { bold: true, sz: 8 });
    ms(14, 15, 14, 15, "REMARKS", { bold: true, sz: 8 });

    ms(15, 1, 15, 1, "-", { sz: 9 });
    styleRange(ws, 15, 2, 15, 15, { sz: 9 });

    ms(16, 1, 16, 15, "SECTION - I       ( CONTINUED )", { bold: true, sz: 9 });

    ms(17, 1, 18, 1, "DATE", { bold: true, sz: 8 });
    ms(17, 2, 18, 2, "NUMBER OF\nINSTALLMENT", { bold: true, sz: 8 });
    ms(17, 3, 18, 3, "ON WHAT A/C\nRECEIVED / PAID\nBY THE FOREMAN", {
      bold: true,
      sz: 8,
    });
    ms(17, 4, 18, 4, "AMOUNT OF\nSUBSCRIPTION\nFOR EACH\nINSTALLMENT", {
      bold: true,
      sz: 8,
    });
    ms(17, 5, 18, 5, "DIVIDEND DUE TO THE\nSUBSCRIBER FOR\nEACH INSTALLMENT", {
      bold: true,
      sz: 8,
    });
    ms(17, 6, 18, 6, "JOURNAL VOUCHER /\nRECEIPT NO.", { bold: true, sz: 8 });
    ms(17, 7, 18, 7, "DATE OF\nREALISATION", { bold: true, sz: 8 });
    ms(17, 8, 17, 9, "AMOUNT PAID BY\nSUBSCRIBER", { bold: true, sz: 8 });
    applyStyle(ws.getCell(18, 8), {
      value: "SHARE\nAMOUNT",
      bold: true,
      sz: 8,
    });
    applyStyle(ws.getCell(18, 9), { value: "INTEREST", bold: true, sz: 8 });
    ms(17, 10, 18, 10, "AMOUNT\nRECEIVED\nBACK BY\nSUBSCRIBER", {
      bold: true,
      sz: 8,
    });
    ms(17, 11, 18, 11, "TOTAL", { bold: true, sz: 8 });
    ms(17, 12, 18, 12, "THE GENERAL\nNUMBER IN\nDAY BOOK", {
      bold: true,
      sz: 8,
    });
    ms(17, 13, 17, 14, "SIGNATURE OF THE", { bold: true, sz: 8 });
    applyStyle(ws.getCell(18, 13), { value: "SUBSCRIBER", bold: true, sz: 8 });
    applyStyle(ws.getCell(18, 14), { value: "FOREMAN", bold: true, sz: 8 });
    ms(17, 15, 18, 15, "REMARKS", { bold: true, sz: 8 });

    // ── Transaction data rows ─────────────────────────────────────
    let currentRow = 19;
    filteredTxns.forEach((txn) => {
      const data = mapTxn(txn);
      ws.getRow(currentRow).height = 30;
      data.forEach((val, idx) => {
        applyStyle(ws.getCell(currentRow, idx + 1), {
          value: val,
          sz: 9,
          bold: false,
        });
      });
      currentRow++;
    });

    // ── Summary row ───────────────────────────────────────────────
    ws.getRow(currentRow).height = 25;
    [
      "",
      "",
      "",
      totalSub,
      totalDiv,
      "",
      "",
      totalPaid,
      "CLOSING BALANCE",
      "",
      closingBal,
      "",
      "",
      "",
      "",
    ].forEach((val, idx) => {
      applyStyle(ws.getCell(currentRow, idx + 1), {
        value: val,
        sz: 9,
        bold: [3, 4, 7, 8, 10].includes(idx),
      });
    });
    ws.mergeCells(currentRow, 9, currentRow, 10);

    // ── Excess row ────────────────────────────────────────────────
    currentRow++;
    ws.getRow(currentRow).height = 25;
    ws.mergeCells(currentRow, 1, currentRow, 2);
    applyStyle(ws.getCell(currentRow, 1), {
      value: "EXCESS AMOUNT",
      sz: 9,
      bold: true,
    });
    applyStyle(ws.getCell(currentRow, 3), { value: "0", sz: 9 });
    for (let c = 4; c <= 15; c++)
      applyStyle(ws.getCell(currentRow, c), { sz: 9 });

    // ── Export ────────────────────────────────────────────────────
    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    if (returnBlob) {
      return {
        success: true,
        data: { blob, type: "xlsx" },
      };
    }
    saveAs(
      blob,
      `IndividualLedger_${formData?.chit_id || ""}_${formData?.lot_no || ""}.xlsx`,
    );

    return { success: true, type: "file" };
  } catch (error) {
    console.error("Individual Ledger Excel error:", error);
    return { success: false, error: error.message };
  }
}
