// src/utills/templates/GeneralIntimationXLS.js
import ExcelJS from "exceljs";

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
  if (!value) return "-";
  const num = Number(value);
  if (isNaN(num)) return value;
  return "Rs." + num.toLocaleString("en-IN") + "/-";
};

const extractGroupData = (groupData) => {
  return {
    monthly_due: groupData.monthly_due || "-",
    chit_id: groupData.chit_id || "-",
    duration: groupData.duration || "-",
    amount: groupData.amount || "-",
    commencement_date: formatDate(groupData.commencement_date),
    auction_time: groupData.auction_time || "03:30 and 03:45 P.M.",
    next_auction_date: formatDate(groupData.next_auction_date),
    member: groupData.member || "-",
    branch: groupData.branch || "Mayiladuturai",
  };
};

const FONT = "Arial";


export const generateIntimationXLS = async (groupData, returnBlob = false) => {
  const data = extractGroupData(groupData);

  const nextInstalmentNo = groupData.auction_no
    ? Number(groupData.auction_no) + 1
    : 2;

  const instalmentWord =
    nextInstalmentNo === 2 ? "second" : `${nextInstalmentNo}th`;

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Intimation Letter", {
    views: [{ showGridLines: false }],
    pageSetup: {
      paperSize: 11, // A5
      orientation: "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      margins: {
        left: 0.24, // ~6mm
        right: 0.24,
        top: 0.24,
        bottom: 0.24,
        header: 0.1,
        footer: 0.1,
      },
    },
  });

  // Columns A..H — four are used as the info-table quadrants,
  // and merged A:H for every full-width text block
  ws.columns = [
    { width: 15 },
    { width: 15 },
    { width: 15 },
    { width: 15 },
    { width: 15 },
    { width: 15 },
    { width: 15 },
    { width: 15 },
  ];

  const setCell = (r, c1, c2, value, opts = {}) => {
    const {
      bold = false,
      align = "left",
      valign = "middle",
      wrap = true,
      underline = false,
      size = 11,
      richText = null,
    } = opts;

    if (c2 > c1) ws.mergeCells(r, c1, r, c2);

    const cell = ws.getCell(r, c1);
    cell.value = richText ? { richText } : value;
    cell.font = { name: FONT, size, bold, underline };
    cell.alignment = { horizontal: align, vertical: valign, wrapText: wrap };
  };

  const run = (text, { bold = false, size = 11 } = {}) => ({
    text: String(text ?? ""),
    font: { name: FONT, size, bold },
  });

  const rowH = (r, h) => {
    ws.getRow(r).height = h;
  };

  let r = 1;

  // ── Header block ─────────────────────────────────────────
  setCell(r, 1, 8, "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD", {
    bold: true,
    align: "center",
    size: 14,
  });
  rowH(r, 22);
  r++;

  setCell(r, 1, 8, "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001", {
    align: "center",
    size: 11,
  });
  rowH(r, 18);
  r++;

  setCell(
    r,
    1,
    8,
    "Ph. 04364 - 223132, 223360    E-mail : auction@thinkmfc.com",
    { align: "center", size: 11 },
  );
  rowH(r, 18);
  r++;

  // ── Auc line ─────────────────────────────────────────────
  setCell(r, 1, 8, `Auc. ___ / ____  / ${data.commencement_date}`, {
    align: "center",
    size: 11,
  });
  rowH(r, 22);
  r++;

  // ── Title ────────────────────────────────────────────────
  setCell(r, 1, 8, "INTIMATION TO THE SUBSCRIBERS", {
    bold: true,
    underline: true,
    align: "center",
    size: 13,
  });
  rowH(r, 24);
  r++;

  // ── Info table (labels row, bold values row) ────────────
  setCell(r, 1, 2, "Monthly Rs.", { bold: true, align: "left", size: 11 });
  setCell(r, 3, 4, "Group No.", { bold: true, align: "left", size: 11 });
  setCell(r, 5, 6, "Chit No.", { bold: true, align: "left", size: 11 });
  setCell(r, 7, 8, "Chit Value Rs.", { bold: true, align: "left", size: 11 });
  rowH(r, 20);
  r++;

  setCell(r, 1, 2, formatAmount(data.monthly_due), {
    bold: true,
    align: "left",
    size: 11,
  });
  setCell(r, 3, 4, data.chit_id, { bold: true, align: "left", size: 11 });
  setCell(r, 5, 6, data.duration, { bold: true, align: "left", size: 11 });
  setCell(r, 7, 8, formatAmount(data.amount), {
    bold: true,
    align: "left",
    size: 11,
  });
  rowH(r, 20);
  r++;

  // spacer
  rowH(r, 8);
  r++;

  // ── Body paragraph 1 ─────────────────────────────────────
  setCell(r, 1, 8, null, {
    align: "justify",
    richText: [
      run("The above chit was commenced on "),
      run(data.commencement_date, { bold: true }),
      run(" between "),
      run(data.auction_time, { bold: true }),
      run(" P.M. at No. 13-A1, Cutchery Road, Mayiladuturai."),
    ],
  });
  rowH(r, 40);
  r++;

  // ── Body paragraph 2 ─────────────────────────────────────
  setCell(r, 1, 8, null, {
    align: "justify",
    richText: [
      run(
        "The Foreman being the subscriber to the above chit has appropriated the first instalment chit amount of ",
      ),
      run(formatAmount(data.amount), { bold: true }),
      run(" on "),
      run(data.commencement_date, { bold: true }),
      run(
        " without deduction of discount Under Section 21(1) of the Central Chit Funds Act 40/82.",
      ),
    ],
  });
  rowH(r, 55);
  r++;

  // ── Next auction line (fully bold) ──────────────────────
  setCell(
    r,
    1,
    8,
    `The next auction will be held on ${data.next_auction_date} between ${data.auction_time} P.M. at No.13-A1, Cutchery Road, Mayiladuturai.`,
    { bold: true, align: "justify", size: 11 },
  );
  rowH(r, 40);
  r++;

  // ── Body paragraph 3 ─────────────────────────────────────
  setCell(r, 1, 8, null, {
    align: "justify",
    richText: [
      run(
        `Therefore subscribers are requested to remit the ${instalmentWord} instalment of `,
      ),
      run(formatAmount(data.monthly_due), { bold: true }),
      run(" on or before the auction date "),
      run(data.next_auction_date, { bold: true }),
      run(" and can participate in the auction by offering their tender."),
    ],
  });
  rowH(r, 55);
  r += 2;

  // ── Footer ───────────────────────────────────────────────
  setCell(r, 1, 8, "AUTHORISED OFFICER", {
    bold: true,
    align: "right",
    size: 11,
  });
  rowH(r, 24);

  // ── Build workbook ───────────────────────────────────────
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const safeChitId = String(groupData.chit_id || "report").replace(
    /[\\/:*?"<>|]/g,
    "-",
  );
  const filename = `Intimation_Letter_${safeChitId}.xlsx`;

  if (returnBlob) {
    return { success: true, data: { blob, filename } };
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

export default generateIntimationXLS;
