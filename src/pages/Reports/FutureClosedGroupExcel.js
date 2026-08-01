import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";
import moment from "moment";

// ── helpers ────────────────────────────────────────────────────────────────
const fmtDate = (d) => {
  if (!d) return "-";
  try {
    const dt = new Date(d);
    if (isNaN(dt)) return d;
    const day = String(dt.getDate()).padStart(2, "0");
    const month = String(dt.getMonth() + 1).padStart(2, "0");
    return `${day}-${month}-${dt.getFullYear()}`;
  } catch {
    return d;
  }
};

// ── colour constants (match the PDF template's CSS) ─────────────────────────
const GREY = "eceff1"; // .section-title background
const THEAD = "cfd8dc"; // th background
const TOTAL = "eef6ee"; // tfoot td background
const WHITE = "ffffff";
const BLACK = "000000";

const THIN_BORDER = {
  top: { style: "thin", color: { argb: "FF444444" } },
  left: { style: "thin", color: { argb: "FF444444" } },
  bottom: { style: "thin", color: { argb: "FF444444" } },
  right: { style: "thin", color: { argb: "FF444444" } },
};

const applyBorder = (cell) => {
  cell.border = THIN_BORDER;
};

// ── SAME 6 columns/order as the PDF thead — no filtering, uses raw data ────
const COLUMNS = [
  { header: "Future Closed Date", key: "future_date", width: 16 },
  { header: "Status", key: "status", width: 14 },
  { header: "Group / Chit ID", key: "chit_id", width: 22 },
  { header: "Monthly Subscription", key: "monthly_due", width: 20 },
  { header: "Members", key: "members", width: 12 },
  { header: "Chit Value", key: "amount", width: 18 },
];
const COL_COUNT = COLUMNS.length;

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

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export const generateFutureClosedGroupExcel = async (
  jsonData,
  formData,
  returnBlob = false,
) => {
  try {
    // ✅ FIX: the PDF template (generateFutureClosedGroupReport) does NOT
    // filter by active_status at all — it just maps over `data` directly.
    // The old Excel function filtered for "Closed" status only, which made
    // the two outputs show different rows. Matching the PDF exactly means
    // no filtering here either.
    const dataObj = jsonData && typeof jsonData === "object" ? jsonData : {};
    const data = Array.isArray(jsonData)
      ? jsonData
      : Array.isArray(jsonData?.data)
        ? jsonData.data
        : [];

    const dataRows = data.map((item) => {
      const date = item.termination_date || item.future_date || "";
      return {
        future_date: fmtDate(date),
        status: item.active_status || "-",
        chit_id: item.chit_id || "-",
        monthly_due:
          item.monthly_due !== undefined && item.monthly_due !== null
            ? Number(item.monthly_due)
            : null,
        members:
          item.member !== undefined && item.member !== null
            ? Number(item.member)
            : null,
        amount:
          item.amount !== undefined && item.amount !== null
            ? Number(item.amount)
            : null,
      };
    });

    const totalMembers = data.reduce(
      (s, it) => s + (Number(it.member) || 0),
      0,
    );
    const totalSubscribtion = data.reduce(
      (s, it) => s + (Number(it.monthly_due) || 0),
      0,
    );
    const totalValue = data.reduce((s, it) => s + (Number(it.amount) || 0), 0);

    // ── create workbook ─────────────────────────────────────────────────
    const workbook = new ExcelJS.Workbook();
    workbook.creator = "MFC System";

    const ws = workbook.addWorksheet("Future Closed Groups", {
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
    // ROW 1-3 — Logo + Company name + address (matches .header-row in PDF)
    // ─────────────────────────────────────────────────────────────────────
    ws.mergeCells(1, 1, 3, 1); // A1:A3 — logo area
    ws.mergeCells(1, 2, 1, COL_COUNT); // company name
    ws.mergeCells(2, 2, 2, COL_COUNT); // address
    ws.mergeCells(3, 2, 3, COL_COUNT); // spacer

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
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu";
    addrCell.font = { name: "Arial", size: 10, color: { argb: "FF" + BLACK } };
    addrCell.alignment = { horizontal: "center", vertical: "middle" };

    ws.getRow(1).height = 32;
    ws.getRow(2).height = 18;
    ws.getRow(3).height = 8;

    const logoBuf = await fetchLogoBuffer(logoImage);
    if (logoBuf) {
      const imgId = workbook.addImage({ buffer: logoBuf, extension: "png" });
      ws.addImage(imgId, {
        tl: { col: 0.3, row: 0.15 },
        ext: { width: 70, height: 70 },
        editAs: "oneCell",
      });
    }

    ws.mergeCells(4, 1, 4, COL_COUNT);
    const ruleCell = ws.getCell("A4");
    ruleCell.value =
      "LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82) AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES";
    ruleCell.font = {
      name: "Arial",
      size: 9,
      bold: true,
      color: { argb: "FF" + BLACK },
    };
    ruleCell.alignment = {
      horizontal: "center",
      vertical: "middle",
      wrapText: true,
    };
    ws.getRow(4).height = 28;

    const branchLabel = formData?.branch || dataObj?.branch || "All Branches";
    const fromDateLabel = fmtDate(dataObj?.date || formData?.date);
    const toDateLabel = fmtDate(dataObj?.future_date || formData?.future_date);

    ws.getCell("A5").value = `Branch: ${branchLabel}`;
    ws.getCell("A5").font = {
      name: "Arial",
      size: 11,
      bold: true,
    };
    ws.getCell("A5").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    ws.getCell("A6").value = `From Date: ${fromDateLabel}`;
    ws.getCell("A6").font = {
      name: "Arial",
      size: 11,
      bold: true,
    };
    ws.getCell("A6").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    ws.getCell("A7").value = `To / Future Date: ${toDateLabel}`;
    ws.getCell("A7").font = {
      name: "Arial",
      size: 11,
      bold: true,
    };
    ws.getCell("A7").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    ws.mergeCells(8, 1, 8, COL_COUNT);
    const titleCell = ws.getCell("A8");
    titleCell.value = "FUTURE CLOSED GROUPS REPORT";
    titleCell.font = {
      name: "Arial",
      size: 13,
      bold: true,
      color: { argb: "FF" + BLACK },
    };
    titleCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + GREY },
    };
    titleCell.alignment = { horizontal: "center", vertical: "middle" };
    ws.getRow(8).height = 24;

    // ─────────────────────────────────────────────────────────────────────
    // ROW 9 — Column headers (matches thead th)
    // ─────────────────────────────────────────────────────────────────────
    const headerRow = ws.getRow(9);
    headerRow.height = 28;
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
    // DATA ROWS (start at row 10) — matches tbody
    // ─────────────────────────────────────────────────────────────────────
    dataRows
      .sort(
        (a, b) =>
          moment(a.termination_date).valueOf() -
          moment(b.termination_date).valueOf(),
      )
      .forEach((data, rowIdx) => {
        const excelRow = ws.getRow(10 + rowIdx);
        excelRow.height = 18;

        COLUMNS.forEach((col, colIdx) => {
          const cell = excelRow.getCell(colIdx + 1);
          const val = data[col.key];

          if (col.key === "monthly_due" || col.key === "amount") {
            cell.value = typeof val === "number" ? val : null;
            cell.numFmt = '""#,##0';
          } else if (col.key === "members") {
            cell.value = typeof val === "number" ? val : "-";
          } else {
            cell.value = val ?? "-";
          }

          cell.alignment = {
            horizontal: "center",
            vertical: "middle",
            wrapText: true,
          };
          cell.font = {
            name: "Arial",
            size: 10,
            color: { argb: "FF" + BLACK },
          };
          cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FF" + WHITE },
          };
          applyBorder(cell);
        });
      });

    // If there's no data at all, show the same "No records found." row the
    // PDF shows.
    if (dataRows.length === 0) {
      const emptyRow = ws.getRow(10);
      emptyRow.height = 20;
      ws.mergeCells(10, 1, 10, COL_COUNT);
      const cell = emptyRow.getCell(1);
      cell.value = "No records found.";
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.font = { name: "Arial", size: 10, italic: true };
      applyBorder(cell);
    }

    // ─────────────────────────────────────────────────────────────────────
    // TOTAL ROW (matches tfoot — "Totals:" spans cols 1-4)
    // ─────────────────────────────────────────────────────────────────────
    const totalRowNum = 10 + Math.max(dataRows.length, 1);
    const totalRow = ws.getRow(totalRowNum);
    totalRow.height = 22;

    ws.mergeCells(totalRowNum, 1, totalRowNum, 3);
    const labelCell = totalRow.getCell(1);
    labelCell.value = "Totals:";
    labelCell.font = { name: "Arial", size: 11, bold: true };
    labelCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + TOTAL },
    };
    labelCell.alignment = { horizontal: "right", vertical: "middle" };
    applyBorder(labelCell);

    const subscriptionCell = totalRow.getCell(4);
    subscriptionCell.value = totalSubscribtion;
    subscriptionCell.numFmt = '"₹"#,##0';
    subscriptionCell.font = { name: "Arial", size: 11, bold: true };
    subscriptionCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + TOTAL },
    };
    subscriptionCell.alignment = { horizontal: "center", vertical: "middle" };
    applyBorder(subscriptionCell);

    const membersCell = totalRow.getCell(5);
    membersCell.value = totalMembers;
    membersCell.numFmt = '""#,##0';
    membersCell.font = { name: "Arial", size: 11, bold: true };
    membersCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + TOTAL },
    };
    membersCell.alignment = { horizontal: "center", vertical: "middle" };
    applyBorder(membersCell);

    const valueCell = totalRow.getCell(6);
    valueCell.value = totalValue;
    valueCell.numFmt = '"₹"#,##0';
    valueCell.font = { name: "Arial", size: 11, bold: true };
    valueCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF" + TOTAL },
    };
    valueCell.alignment = { horizontal: "center", vertical: "middle" };
    applyBorder(valueCell);

    // ─────────────────────────────────────────────────────────────────────
    // OUTPUT — write workbook + trigger browser download (or return blob)
    // ─────────────────────────────────────────────────────────────────────
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = "Future_Closed_Groups.xlsx";

    if (returnBlob) {
      return {
        success: true,
        data: {
          blob,
          type: "xlsx",
          filename,
        },
      };
    }

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);

    return {
      success: true,
      type: "file",
      data: {
        blob,
        filename,
      },
    };
  } catch (err) {
    throw new Error(
      "Failed to generate Future Closed Group Excel: " + err.message,
    );
  }
};

export default generateFutureClosedGroupExcel;
