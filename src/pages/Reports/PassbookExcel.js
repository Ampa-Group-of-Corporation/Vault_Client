import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import logoImage from "../../components/assets/Images/xlsLogo.png";

// ⭐ Convert image to base64
async function getLogoBase64(src) {
  try {
    const response = await fetch(src);
    const blob = await response.blob();

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result.split(",")[1];
        resolve({
          base64,
          ext: blob.type.includes("png") ? "png" : "jpeg",
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (e) {
    console.warn("Logo load failed:", e);
    return null;
  }
}

export async function generatePassbookExcel(
  apiData,
  formData,
  returnBlob = false,
) {
  const header = apiData.Main_section.application || {};
  const excessAmount = apiData.excess_amount ?? 0;
  const rows = apiData.Entry_section || [];

  // ⭐ Base font sizes bumped +4pt from the original defaults
  const FONT = {
    title: 18,      // was 14
    subtitle: 15,   // was default 11
    sectionTitle: 15, // was default 11 (bold)
    label: 15,      // was default 11
    tableHeader: 15, // was default 11 (bold)
    body: 15,       // was default 11
    total: 15,      // was default 11 (bold)
    excess: 15,     // was default 11 (bold)
  };

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Passbook");

  // ⭐ Load Logo
  const logoData = await getLogoBase64(logoImage);

  if (logoData) {
    const logoId = workbook.addImage({
      base64: logoData.base64,
      extension: logoData.ext,
    });

    worksheet.addImage(logoId, {
      tl: { col: 1.3, row: 1.5 },
      ext: { width: 120, height: 100 },
    });
  }

  // ⭐ HEADER (Shifted down because of logo)
  worksheet.mergeCells("A3:H3");
  worksheet.getCell("A3").value =
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
  worksheet.getCell("A3").alignment = { horizontal: "center" };
  worksheet.getCell("A3").font = { bold: true, size: FONT.title };

  worksheet.mergeCells("A4:H4");
  worksheet.getCell("A4").value =
    "13 - A1, Cutchery Road, MAYILADUTURAI - 609001, Tamil Nadu";
  worksheet.getCell("A4").alignment = { horizontal: "center" };
  worksheet.getCell("A4").font = { size: FONT.subtitle };

  worksheet.mergeCells("A5:H5");
  worksheet.getCell("A5").value = "Ph: 04364-223132, 223360";
  worksheet.getCell("A5").alignment = { horizontal: "center" };
  worksheet.getCell("A5").font = { size: FONT.subtitle };

  // ⭐ Title
  worksheet.mergeCells("A7:H7");
  worksheet.getCell("A7").value = "PassBook";
  worksheet.getCell("A7").alignment = { horizontal: "center" };
  worksheet.getCell("A7").font = { bold: true, size: FONT.sectionTitle };

  // ⭐ Salutation
  const salutation = header?.salutation
    ? header.salutation.charAt(0).toUpperCase() +
      header.salutation.slice(1).toLowerCase()
    : "";

  // ⭐ Info Section
  worksheet.addRow([]);
  const infoRow1 = worksheet.addRow([
    "Branch:",
    header.branch || "-",
    "",
    "Name:",
    `${salutation ? salutation + ". " : ""}${header.full_name || "-"}`,
  ]);
  infoRow1.eachCell((cell) => {
    cell.font = { size: FONT.label };
  });

  const infoRow2 = worksheet.addRow([
    "Chit Id:",
    header.chit_id || "-",
    "",
    "Lot No:",
    header.lot_no || "-",
  ]);
  infoRow2.eachCell((cell) => {
    cell.font = { size: FONT.label };
  });

  worksheet.addRow([]);

  // ⭐ Table Header
  const tableHeader = [
    "Date",
    "Installment No",
    "Particulars",
    "Receipt No",
    "Dividend",
    "Subscription Paid",
    "Prized Amount",
    "Closing Balance",
  ];

  const headerRow = worksheet.addRow(tableHeader);

  headerRow.eachCell((cell) => {
    cell.font = { bold: true, size: FONT.tableHeader };
    cell.alignment = { horizontal: "center" };
    cell.border = borderStyle();
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFD9D9D9" },
    };
  });

  // ⭐ Date Format
  const fmtDate = (d) => {
    if (!d) return "-";
    const dt = new Date(d);
    return isNaN(dt) ? d : dt.toLocaleDateString("en-GB");
  };

  // ⭐ Particulars (line break support)
  const formatParticulars = (text) => {
    if (!text) return "-";
    if (text.includes("MC Debt")) {
      return text.replace("MC Debt", "\nMC Debt");
    }
    return text;
  };

  // ⭐ Rows
  rows.forEach((r) => {
    const row = worksheet.addRow([
      fmtDate(r.date),
      r.ins_no || "-",
      formatParticulars(r.amount_type),
      Array.isArray(r.receipt_no)
        ? r.receipt_no.join(", ")
        : r.receipt_no || "-",
      r.ins_dividend || 0,
      r.ins_due || 0,
      r.prize_amount || 0,
      r.total_amount || 0,
    ]);

    row.eachCell((cell) => {
      cell.alignment = { horizontal: "center", wrapText: true };
      cell.border = borderStyle();
      cell.font = { size: FONT.body };
    });

    // ⭐ Special Row Highlight
    if (r.is_special) {
      row.eachCell((cell) => {
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFFFFACD" },
        };
        cell.font = { bold: true, size: FONT.body };
      });
    }
  });

  const totalDividend = rows.reduce(
    (sum, r) => sum + Number(r.ins_dividend || 0),
    0,
  );
  const totalSubscription = rows.reduce(
    (sum, r) => sum + Number(r.ins_due || 0),
    0,
  );
  const totalReceived = rows.reduce(
    (sum, r) => sum + Number(r.prize_amount || 0),
    0,
  );

  const lastTotalSubscription =
    rows.length > 0 ? Number(rows[rows.length - 1].total_amount || 0) : 0;

  // ⭐ TOTAL ROW
  const totalRow = worksheet.addRow([
    "",
    "",
    "",
    "TOTAL",
    totalDividend,
    totalSubscription,
    totalReceived,
    lastTotalSubscription,
  ]);

  worksheet.mergeCells(`A${totalRow.number}:C${totalRow.number}`);

  totalRow.eachCell((cell, col) => {
    cell.font = { bold: true, size: FONT.total };
    cell.border = borderStyle();
    if (col === 4) {
      cell.alignment = { horizontal: "right" };
    } else {
      cell.alignment = { horizontal: "center" };
    }
  });

  // ⭐ Excess Amount (PDF style)
  worksheet.addRow([]);

  const excessRow = worksheet.addRow(["Excess Amount :", excessAmount]);

  worksheet.mergeCells(`A${excessRow.number}:G${excessRow.number}`);

  excessRow.getCell(1).alignment = { horizontal: "left" };
  excessRow.getCell(1).font = { bold: true, size: FONT.excess };

  excessRow.getCell(2).alignment = { horizontal: "left" };
  excessRow.getCell(2).font = { bold: true, size: FONT.excess };

  // ⭐ Column Width
  worksheet.columns = [
    { width: 15 },
    { width: 18 },
    { width: 30 },
    { width: 18 },
    { width: 15 },
    { width: 20 },
    { width: 20 },
    { width: 18 },
  ];

  // ⭐ Page Setup — force portrait, fit all columns to one page width
  worksheet.pageSetup = {
    orientation: "portrait",
    paperSize: 9, // A4
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0, // 0 = unlimited pages tall, rows flow naturally
    horizontalCentered: true,
    margins: {
      left: 0.4,
      right: 0.4,
      top: 0.5,
      bottom: 0.5,
      header: 0.2,
      footer: 0.2,
    },
  };

  // ⭐ Export
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const fileName = `Passbook_${header.chit_id}_${header.lot_no}.xlsx`;

  if (returnBlob === true) {
    // Preview
    const blobUrl = URL.createObjectURL(blob);

    return {
      data: {
        blob,
        url: blobUrl,
        fileName,
        type: "xlsx",
      },
    };
  } else if (Array.isArray(returnBlob) && returnBlob.length > 0) {
    saveAs(new Blob([buffer]), fileName);
  } else {
    // fallback: default download when returnBlob wasn't passed or was plain false
    saveAs(new Blob([buffer]), fileName);
  }
}

function borderStyle() {
  return {
    top: { style: "thin" },
    bottom: { style: "thin" },
    left: { style: "thin" },
    right: { style: "thin" },
  };
}