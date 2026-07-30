import ExcelJS from "exceljs";

const THIN_BORDER = {
  top: { style: "thin", color: { argb: "FF444444" } },
  left: { style: "thin", color: { argb: "FF444444" } },
  bottom: { style: "thin", color: { argb: "FF444444" } },
  right: { style: "thin", color: { argb: "FF444444" } },
};

const applyBorder = (cell) => {
  cell.border = THIN_BORDER;
};

const capitalizeWord = (w) =>
  w ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : "";

const buildEntryText = (item, index) => {
  const salutation = item.salutation
    ? `${capitalizeWord(item.salutation)}. `
    : "";
  const isMarried = item.marital_status === "married";
  const relationLabel =
    item.salutation === "mrs"
      ? "W/o"
      : item.salutation === "mr"
        ? "S/o"
        : item.salutation === "miss"
          ? "D/o"
          : "";
  const relatedName = isMarried
    ? item.spouse_name || "-"
    : item.father_name || "-";

  const cityState = [item.city, item.state].filter(Boolean).join(", ");
  const cityLine = [cityState, item.pincode].filter(Boolean).join(" - ");

  const lines = [
    `${item.lot_no} . ${salutation}${item.full_name || "-"} ,`,
    `${relationLabel} ${relatedName},`,
    item.address ? `${item.address},` : null,
    cityLine ? `${cityLine}.` : null,
    item.mobile_no || "-",
  ].filter(Boolean);

  return lines.join("\n");
};

export const generateSubscriberAddressListExcel = async (
  data,
  formData,
  returnBlob = false,
) => {
  try {
    if (!Array.isArray(data)) {
      throw new Error("Invalid API response format");
    }

    // ── create workbook ─────────────────────────────────────────────────
    const workbook = new ExcelJS.Workbook();
    workbook.creator = "MFC System";

    const ws = workbook.addWorksheet("Subscriber Address List", {
      views: [{ showGridLines: false }],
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
          header: 0.3,
          footer: 0.3,
        },
      },
    });

    ws.columns = [
      { key: "col_a", width: 46 },
      { key: "col_b", width: 46 },
    ];

    ws.mergeCells(1, 1, 1, 2);
    const nameCell = ws.getCell("A1");
    nameCell.value = "The Mayavaram Financial Chit Corporation Limited";
    nameCell.font = { name: "Calibri Light", size: 14, bold: true };
    nameCell.alignment = { horizontal: "center", vertical: "middle" };

    // ── Row 2 — Company address ──────────────────────────────────────────
    ws.mergeCells(2, 1, 2, 2);
    const addrCell = ws.getCell("A2");
    addrCell.value = "No.13-A1, Cutchery Road, Mayiladuturai - 609 001.";
    addrCell.font = { name: "Calibri Light", size: 14, bold: true };
    addrCell.alignment = { horizontal: "center", vertical: "middle" };

    ws.getRow(1).height = 20;
    ws.getRow(2).height = 20;
    ws.getRow(3).height = 10; // spacer

    // ── Row 4 — Section title ────────────────────────────────────────────
    ws.mergeCells(4, 1, 4, 2);
    const titleCell = ws.getCell("A4");
    titleCell.value = "Subscribers Address List";
    titleCell.font = { name: "Calibri Light", size: 14, bold: true };
    titleCell.alignment = { horizontal: "center", vertical: "middle" };
    ws.getRow(4).height = 20;

    // ── Row 5 — Group ID (only if provided) ──────────────────────────────
    let nextRow = 5;
    if (formData?.chit_id) {
      ws.mergeCells(5, 1, 5, 2);
      const groupCell = ws.getCell("A5");
      groupCell.value = `Group ID : ${formData.chit_id}`;
      groupCell.font = { name: "Calibri Light", size: 14, bold: true };
      groupCell.alignment = { horizontal: "center", vertical: "middle" };
      ws.getRow(5).height = 20;
      nextRow = 6;
    }

    ws.getRow(nextRow).height = 10; // spacer before entries start
    const dataStartRow = nextRow + 1;

    if (data.length === 0) {
      ws.mergeCells(dataStartRow, 1, dataStartRow, 2);
      const cell = ws.getCell(dataStartRow, 1);
      cell.value = "No records found.";
      cell.font = { name: "Calibri Light", size: 11, italic: true };
      cell.alignment = { horizontal: "center", vertical: "middle" };
      applyBorder(cell);
    } else {
      const sortedData = [...data].sort((a, b) => {
        const lotA = parseInt((a.lot_no || "").match(/\d+$/)?.[0] || 0, 10);
        const lotB = parseInt((b.lot_no || "").match(/\d+$/)?.[0] || 0, 10);

        return lotA - lotB;
      });
      sortedData.forEach((item, index) => {
        const row = dataStartRow + Math.floor(index / 2);
        const col = index % 2 === 0 ? 1 : 2; // A = odd entries, B = even entries

        if (col === 1) ws.getRow(row).height = 120.75;

        const cell = ws.getCell(row, col);
        cell.value = buildEntryText(item, index);
        cell.font = { name: "Calibri Light", size: 11, bold: true };
        cell.alignment = {
          horizontal: "left",
          vertical: "top",
          wrapText: true,
        };
        applyBorder(cell);
      });

      if (data.length % 2 === 1) {
        const lastRow = dataStartRow + Math.floor((data.length - 1) / 2);
        applyBorder(ws.getCell(lastRow, 2));
      }
    }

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
