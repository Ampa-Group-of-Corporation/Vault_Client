import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";

// ── colour constants (consistent with the other MFC reports) ────────────────
const GREY = "eceff1"; // section-title band background
const THEAD = "cfd8dc"; // column header background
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

// ── same 5 columns as your original SheetJS version ─────────────────────────
const COLUMNS = [
  { header: "S.No", key: "sno", width: 8 },
  { header: "Full Name", key: "full_name", width: 24 },
  { header: "Father / Spouse Name", key: "relation", width: 26 },
  { header: "Address", key: "address", width: 42 },
  { header: "Mobile No", key: "mobile_no", width: 16 },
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
export const generateSubscriberAddressListExcel = async (
  data,
  formData,
  returnBlob = false,
) => {
  try {
    if (!Array.isArray(data)) {
      throw new Error("Invalid API response format");
    }

    const dataRows = data.map((item, index) => {
      const relation =
        item.marital_status === "married"
          ? `W/o ${item.spouse_name || ""}`
          : `S/o ${item.father_name || ""}`;

      const fullAddress = [
        item.address,
        item.city,
        item.state,
        item.country,
        item.pincode,
      ]
        .filter(Boolean)
        .join(", ");

      return {
        sno: index + 1,
        full_name: item.full_name || "-",
        relation: relation || "-",
        address: fullAddress || "-",
        mobile_no: item.mobile_no || "-",
      };
    });

    // ── create workbook ─────────────────────────────────────────────────
    const workbook = new ExcelJS.Workbook();
    workbook.creator = "MFC System";

    const ws = workbook.addWorksheet("Subscriber Address List", {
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
    // ROW 1-3 — Logo + Company name + address
    // ─────────────────────────────────────────────────────────────────────
    ws.mergeCells(1, 1, 3, 1); // logo area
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

    // ─────────────────────────────────────────────────────────────────────
    // ROW 4 — Ledger rule text (same as your other reports)
    // ─────────────────────────────────────────────────────────────────────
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

    // ─────────────────────────────────────────────────────────────────────
    // ROW 5 — Meta info (Chit ID, if provided in formData)
    // ─────────────────────────────────────────────────────────────────────
    if (formData?.chit_id) {
      ws.mergeCells(5, 1, 5, COL_COUNT);
      ws.getCell("A5").value = `Chit ID: ${formData.chit_id}`;
      ws.getCell("A5").font = { name: "Arial", size: 11, bold: true };
      ws.getCell("A5").alignment = { horizontal: "left", vertical: "middle" };
    }

    const titleRowNum = formData?.chit_id ? 6 : 5;

    // ─────────────────────────────────────────────────────────────────────
    // Section title (grey band)
    // ─────────────────────────────────────────────────────────────────────
    ws.mergeCells(titleRowNum, 1, titleRowNum, COL_COUNT);
    const titleCell = ws.getCell(`A${titleRowNum}`);
    titleCell.value = "SUBSCRIBER ADDRESS LIST";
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
    ws.getRow(titleRowNum).height = 24;

    // ─────────────────────────────────────────────────────────────────────
    // Column headers
    // ─────────────────────────────────────────────────────────────────────
    const headerRowNum = titleRowNum + 1;
    const headerRow = ws.getRow(headerRowNum);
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
    // DATA ROWS
    // ─────────────────────────────────────────────────────────────────────
    const dataStartRow = headerRowNum + 1;

    dataRows.forEach((data, rowIdx) => {
      const excelRow = ws.getRow(dataStartRow + rowIdx);
      excelRow.height = 18;

      COLUMNS.forEach((col, colIdx) => {
        const cell = excelRow.getCell(colIdx + 1);
        const val = data[col.key];

        cell.value = val ?? "-";
        cell.alignment = {
          horizontal: col.key === "address" ? "left" : "center",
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

    // If there's no data at all, show a friendly empty-state row
    if (dataRows.length === 0) {
      const emptyRow = ws.getRow(dataStartRow);
      emptyRow.height = 20;
      ws.mergeCells(dataStartRow, 1, dataStartRow, COL_COUNT);
      const cell = emptyRow.getCell(1);
      cell.value = "No records found.";
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.font = { name: "Arial", size: 10, italic: true };
      applyBorder(cell);
    }

    // ─────────────────────────────────────────────────────────────────────
    // OUTPUT — write workbook + trigger browser download (or return blob)
    // ─────────────────────────────────────────────────────────────────────
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = "Subscriber_Address_List.xlsx";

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
  } catch (error) {
    console.error("Subscriber Address List Excel error:", error);
    return { success: false, error: error.message };
  }
};

export default generateSubscriberAddressListExcel;
