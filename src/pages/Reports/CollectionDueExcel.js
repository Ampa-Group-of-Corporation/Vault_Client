import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";
import moment from "moment";

// ── helpers ────────────────────────────────────────────────────────────────
const fmt = (n) =>
  Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 0 });

const formatDate = (date) => {
  if (!date) return "-";
  const d = new Date(date);
  if (isNaN(d.getTime())) return "-";
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${d.getFullYear()}`;
};

const getFinalSuretyComment = (row) => {
  const suretyValue = row?.suretyDetails?.surety_value;

  if (!suretyValue) return "-";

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
    if (!suretyValue[key]) continue;

    let data = suretyValue[key];

    // Some surety values are stored as JSON strings
    if (typeof data === "string") {
      try {
        data = JSON.parse(data);
      } catch {
        continue;
      }
    }

    if (data?.final_surety_comment) {
      return data.final_surety_comment;
    }
  }

  return "-";
};

const getSuretyType = (row) => {
  return row?.suretyDetails?.final_surety_type || "";
};

const getPersonalSureties = (row) => {
  try {
    const suretyValue = row?.suretyDetails?.surety_value;

    if (!suretyValue) {
      return {
        surety1: "-",
        surety2: "-",
      };
    }

    let personalSuretyValue = suretyValue?.personal_surety_value;

    if (!personalSuretyValue) {
      return {
        surety1: "-",
        surety2: "-",
      };
    }

    // personal_surety_value is stored as JSON string
    if (typeof personalSuretyValue === "string") {
      personalSuretyValue = JSON.parse(personalSuretyValue);
    }

    const guaranteeValues = personalSuretyValue?.guarantee_values || [];

    const formatSurety = (surety) => {
      if (!surety) return "-";

      return [surety.name || "-", surety.phone_no || "-"].join(" | ");
    };

    return {
      surety1: formatSurety(guaranteeValues[0]),
      surety2: formatSurety(guaranteeValues[1]),
    };
  } catch (error) {
    console.error("Error parsing personal surety:", error);

    return {
      surety1: "-",
      surety2: "-",
    };
  }
};

// ── colour constants (match the PDF template's CSS) ─────────────────────────
const GREY = "f0f2f5"; // .report-title-row background
const THEAD = "eef1f6"; // thead th background
const TOTAL = "f7f8fb"; // tfoot td background
const WHITE = "ffffff";
const BLACK = "000000";

// ── border shorthand (matches `border: 1px solid #b9c0cc;` in the PDF) ─────
const THIN_BORDER = {
  top: { style: "thin", color: { argb: "FFb9c0cc" } },
  left: { style: "thin", color: { argb: "FFb9c0cc" } },
  bottom: { style: "thin", color: { argb: "FFb9c0cc" } },
  right: { style: "thin", color: { argb: "FFb9c0cc" } },
};

const applyBorder = (cell) => {
  cell.border = THIN_BORDER;
};

// ── logo helper: fetch → ArrayBuffer ───────────────────────────────────────
const fetchLogoBuffer = async (src) => {
  try {
    const res = await fetch(src);
    const blob = await res.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const b64 = reader.result.split(",")[1];
        const bin = atob(b64);
        const buf = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
        resolve(buf.buffer);
      };
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
};

export const generateCollectionDueExcel = async (rows, formData) => {
  if (!Array.isArray(rows)) {
    return { success: false, error: "No data returned to export" };
  }

  const soretedRows = rows?.sort(
    (a, b) => moment(a.due_date).valueOf() - moment(b.due_date).valueOf(),
  );

  const hasPersonalSurety = soretedRows.some(
    (row) => getSuretyType(row) === "personal_surety",
  );

  try {
    const dataRows = soretedRows.map((row, i) => {
      const suretyType = getSuretyType(row);
      const { surety1, surety2 } = getPersonalSureties(row);
      const formattedSuretyType = suretyType
        ? suretyType
            .replaceAll("_", " ")
            .replace(/\b\w/g, (char) => char.toUpperCase())
        : "-";
      return {
        sno: i + 1,
        branch: row.branch || "-",
        monthly_due: row.monthly_due || "-",
        chit_id: row.chit_id || "-",
        lot_no: row.lot_no || "-",
        chit_value: row.chit_value || "-",
        full_name: row.full_name || "-",
        auction_date: formatDate(row.auction_date) || "-",
        auction_no: row.auction_no || "-",
        due_count: row.total_ins || 0,
        ins_due: Number(row.total_due || 0),
        ins_due_date: formatDate(row.due_date),
        executive: row.excutive_name || "-",
        group_status: row.group_status || "-",
        winning_auction_no: row.winning_auction_no || "-",
        cheque_issuded_date: formatDate(row.cheque_issuded_date) || "-",
        winner_status: row.is_auction_winner === true ? "Prized" : "Non Prized",
        mobile_no: row.mobile_no || "-",
        email: row.email || "-",
        address: row.address || "-",
        surety: formattedSuretyType,

        // Only show personal surety details for personal_surety
        surety1: suretyType === "personal_surety" ? surety1 : "-",

        surety2: suretyType === "personal_surety" ? surety2 : "-",
      };
    });
    const totalInsDue = rows.reduce((sum, r) => sum + Number(r.total_due), 0);

    // ── column definitions — SAME 12 columns/order as the PDF thead ────────────
    const COLUMNS = [
      { header: "S.No", key: "sno", width: 5 },
      { header: "Branch", key: "branch", width: 16 },
      { header: "Monthly Subscription", key: "monthly_due", width: 18 },
      { header: "Chit ID", key: "chit_id", width: 18 },
      { header: "Lot No", key: "lot_no", width: 12 },
      { header: "Chit Value", key: "chit_value", width: 12 },
      { header: "Full Name", key: "full_name", width: 22 },
      { header: "Auction Date", key: "auction_date", width: 12 },
      { header: "Auction No", key: "auction_no", width: 12 },
      { header: "No of Ins.Due", key: "due_count", width: 14 },
      { header: "Net Due", key: "ins_due", width: 14 },
      { header: "Due Date", key: "ins_due_date", width: 12 },
      { header: "Executive", key: "executive", width: 18 },
      { header: "Group Status", key: "group_status", width: 12 },
      { header: "Winning Auction No", key: "winning_auction_no", width: 12 },
      { header: "Payment Date", key: "cheque_issuded_date", width: 12 },
      { header: "Winner", key: "winner_status", width: 12 },
      { header: "Phone Number", key: "mobile_no", width: 12 },
      { header: "Email", key: "email", width: 12 },
      { header: "Address", key: "address", width: 16 },
      { header: "Surety", key: "surety", width: 35 },
      ...(hasPersonalSurety
        ? [
            { header: "Surety 1", key: "surety1", width: 30 },
            { header: "Surety 2", key: "surety2", width: 30 },
          ]
        : []),
    ];
    const COL_COUNT = COLUMNS.length;

    // ── create workbook ─────────────────────────────────────────────────
    const workbook = new ExcelJS.Workbook();
    workbook.creator = "MFC System";

    const ws = workbook.addWorksheet("Collection Dues", {
      views: [{ showGridLines: true }],
      pageSetup: {
        paperSize: 9, // A4
        orientation: "landscape",
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
        margins: {
          left: 0.25,
          right: 0.25,
          top: 0.5,
          bottom: 0.5,
          header: 0.3,
          footer: 0.3,
        },
      },
    });

    ws.columns = COLUMNS.map((c) => ({ key: c.key, width: c.width }));

    // ─────────────────────────────────────────────────────────────────────
    // ROW 1-3 — Logo + Company name + address (matches .header in the PDF)
    // ─────────────────────────────────────────────────────────────────────
    ws.mergeCells(1, 1, 3, 1); // A1:A3 — logo area
    ws.mergeCells(1, 2, 1, COL_COUNT); // B1:L1 — company name
    ws.mergeCells(2, 2, 2, COL_COUNT); // B2:L2 — address
    ws.mergeCells(3, 2, 3, COL_COUNT); // B3:L3 — spacer

    const nameCell = ws.getCell("B1");
    nameCell.value = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
    nameCell.font = {
      name: "Arial",
      size: 16,
      bold: true,
      color: { argb: "FF" + BLACK },
    };
    nameCell.alignment = { horizontal: "center", vertical: "middle" };

    const addrCell = ws.getCell("B2");
    addrCell.value =
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu  Ph. 04364 - 223132, 223360";
    addrCell.font = { name: "Arial", size: 10, color: { argb: "FF" + BLACK } };
    addrCell.alignment = { horizontal: "center", vertical: "middle" };

    ws.getRow(1).height = 32;
    ws.getRow(2).height = 18;
    ws.getRow(3).height = 8;

    // ── try to embed logo ────────────────────────────────────────────────
    const logoBuf = await fetchLogoBuffer(logoImage);
    if (logoBuf) {
      const imgId = workbook.addImage({ buffer: logoBuf, extension: "png" });
      ws.addImage(imgId, {
        tl: { col: 2.3, row: 0.15 },
        ext: { width: 70, height: 70 },
        editAs: "oneCell",
      });
    }

    // ─────────────────────────────────────────────────────────────────────
    // ROW 4 — Report title (matches .report-title-row, grey band)
    // ─────────────────────────────────────────────────────────────────────
    ws.mergeCells(4, 1, 4, COL_COUNT);
    const titleCell = ws.getCell("A4");
    titleCell.value = "Collection Dues List";
    titleCell.font = {
      name: "Arial",
      size: 14,
      bold: true,
      color: { argb: "FF" + BLACK },
    };
    titleCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + GREY },
    };
    titleCell.alignment = { horizontal: "center", vertical: "middle" };
    ws.getRow(4).height = 26;

    ws.mergeCells(5, 1, 5, COL_COUNT);
    const dateCell = ws.getCell("A5");
    dateCell.value = `Branch: ${formData.branch}`;
    dateCell.font = {
      name: "Arial",
      size: 12,
      color: { argb: "FF" + BLACK },
    };
    dateCell.alignment = { horizontal: "center", vertical: "middle" };
    ws.getRow(5).height = 26;

    ws.mergeCells(6, 1, 6, COL_COUNT);
    const branchCell = ws.getCell("A6");
    branchCell.value = `To Date: ${moment(formData.date).format("DD-MM-YYYY")}`;
    branchCell.font = {
      name: "Arial",
      size: 12,
      color: { argb: "FF" + BLACK },
    };
    branchCell.alignment = { horizontal: "center", vertical: "middle" };
    ws.getRow(6).height = 26;

    // ─────────────────────────────────────────────────────────────────────
    // ROW 7 — Column headers (matches thead th)
    // ─────────────────────────────────────────────────────────────────────
    const headerRow = ws.getRow(7);
    headerRow.height = 32;
    COLUMNS.forEach((col, idx) => {
      const cell = headerRow.getCell(idx + 1);
      cell.value = col.header;
      cell.font = {
        name: "Arial",
        size: 10,
        bold: true,
        color: { argb: "FF" + BLACK },
      };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF" + THEAD },
      };
      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      applyBorder(cell);
    });

    // ─────────────────────────────────────────────────────────────────────
    // DATA ROWS (start at row 6) — plain white, centered, matches tbody
    // (the PDF template has no alternating-row colour, so we don't add one)
    // ─────────────────────────────────────────────────────────────────────
    const netDueColIdx = COLUMNS.findIndex((c) => c.key === "ins_due") + 1;
    const excessColIdx =
      COLUMNS.findIndex((c) => c.key === "excess_amount") + 1;

    dataRows.forEach((data, rowIdx) => {
      const excelRow = ws.getRow(8 + rowIdx);
      excelRow.height = 18;

      COLUMNS.forEach((col, colIdx) => {
        const cell = excelRow.getCell(colIdx + 1);
        const val = data[col.key];

        if (col.key === "ins_due" || col.key === "excess_amount") {
          cell.value = typeof val === "number" ? val : 0;
          cell.numFmt = "#,##0";
        } else {
          cell.value = val ?? "-";
        }

        cell.alignment = {
          horizontal: "center",
          vertical: "middle",
          wrapText: true,
        };
        cell.font = { name: "Arial", size: 10, color: { argb: "FF" + BLACK } };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FF" + WHITE },
        };
        applyBorder(cell);
      });
    });

    // ─────────────────────────────────────────────────────────────────────
    // TOTAL ROW (matches tfoot — "Total" spans cols 1-6, Net Due in col 7)
    // ─────────────────────────────────────────────────────────────────────
    const totalRowNum = 8 + dataRows.length;
    const totalRow = ws.getRow(totalRowNum);
    totalRow.height = 22;

    // Merge "Total" label across cols 1–6 (matches colspan="6" in tfoot)
    ws.mergeCells(totalRowNum, 1, totalRowNum, 7);
    const labelCell = totalRow.getCell(1);
    labelCell.value = `Total:${totalInsDue}`;
    labelCell.font = { name: "Arial", size: 11, bold: true };
    labelCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + TOTAL },
    };
    labelCell.alignment = { horizontal: "right", vertical: "middle" };
    applyBorder(labelCell);

    // Net Due total (col 7) — SUM formula
    const dataStart = 8;
    const dataEnd = totalRowNum - 1;
    const netDueColLetter = ws.getColumn(netDueColIdx).letter;
    const totalCell = totalRow.getCell(netDueColIdx);
    totalCell.value = {
      formula: `SUM(${netDueColLetter}${dataStart}:${netDueColLetter}${dataEnd})`,
    };
    totalCell.numFmt = "#,##0";
    totalCell.font = { name: "Arial", size: 11, bold: true };
    totalCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + TOTAL },
    };
    totalCell.alignment = { horizontal: "right", vertical: "middle" };
    applyBorder(totalCell);

    // Fill the remaining total-row cells (cols 8-12), matching tfoot's empty cells
    for (let c = 9; c <= COL_COUNT; c++) {
      if (c === netDueColIdx) continue;
      const cell = totalRow.getCell(c);
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF" + TOTAL },
      };
      applyBorder(cell);
    }

    // ─────────────────────────────────────────────────────────────────────
    // OUTPUT — write workbook + trigger browser download
    // ─────────────────────────────────────────────────────────────────────
    const buffer = await workbook.xlsx.writeBuffer();

    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = `CollectionDueList_${new Date()
      .toLocaleDateString("en-IN")
      .replace(/\//g, "-")}.xlsx`;

    return {
      success: true,
      type: "file",
      data: {
        blob,
        filename,
        type: "xlsx",
      },
    };
  } catch (error) {
    console.error("[generateCollectionDueExcel] failed:", error);
    return {
      success: false,
      error: error.message || "Failed to generate Excel file",
    };
  }
};

export default generateCollectionDueExcel;
