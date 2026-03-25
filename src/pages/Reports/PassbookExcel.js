import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

export async function generatePassbookExcel(apiData, formData) {
  const header = apiData.applicantData || {};
  const rows = apiData.passbook || [];

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Passbook");

  // ⭐ Title
  worksheet.mergeCells("A1:H1");
  worksheet.getCell("A1").value =
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
  worksheet.getCell("A1").alignment = { horizontal: "center" };
  worksheet.getCell("A1").font = { bold: true, size: 14 };

  worksheet.mergeCells("A2:H2");
  worksheet.getCell("A2").value =
    "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu";
  worksheet.getCell("A2").alignment = { horizontal: "center" };

  worksheet.mergeCells("A3:H3");
  worksheet.getCell("A3").value = "Ph. 04364 - 223132, 223360";
  worksheet.getCell("A3").alignment = { horizontal: "center" };

  // ⭐ Passbook Title
  worksheet.mergeCells("A5:H5");
  worksheet.getCell("A5").value = "PassBook";
  worksheet.getCell("A5").alignment = { horizontal: "center" };
  worksheet.getCell("A5").font = { bold: true };

  // ⭐ Info Section
  worksheet.addRow([]);
  worksheet.addRow([
    "Branch:",
    header.branch || "-",
    "",
    "Name:",
    header.full_name || "-",
  ]);

  worksheet.addRow([
    "Chit Id:",
    header.chit_id || "-",
    "",
    "Lot No:",
    header.lot_no || "-",
  ]);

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
    "Total",
  ];

  const headerRow = worksheet.addRow(tableHeader);

  headerRow.eachCell((cell) => {
    cell.font = { bold: true };
    cell.alignment = { horizontal: "center" };
    cell.border = borderStyle();
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFD9D9D9" },
    };
  });

  // ⭐ Date format
  const fmtDate = (d) => {
    if (!d) return "-";
    const dt = new Date(d);
    return isNaN(dt) ? d : dt.toLocaleDateString("en-GB");
  };

  // ⭐ Rows
  rows.forEach((r) => {
    const row = worksheet.addRow([
      fmtDate(r.date),
      r.ins_no || "-",
      r.particulars || "-",
      Array.isArray(r.receipt_no)
        ? r.receipt_no.join(", ")
        : r.receipt_no || "-",
      r.Dividend || 0,
      r.Subscription_paid || 0,
      r.amount_received_back || 0,
      r.total_subscription || 0,
    ]);

    row.eachCell((cell) => {
      cell.alignment = { horizontal: "center" };
      cell.border = borderStyle();
    });

    // ⭐ Highlight special row
    if (r.is_special) {
      row.eachCell((cell) => {
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFFFFACD" },
        };
        cell.font = { bold: true };
      });
    }
  });

  // ⭐ Totals Calculation
  const totalDividend = rows.reduce(
    (sum, r) => sum + Number(r.Dividend || 0),
    0,
  );
  const totalSubscription = rows.reduce(
    (sum, r) => sum + Number(r.Subscription_paid || 0),
    0,
  );
  const totalReceived = rows.reduce(
    (sum, r) => sum + Number(r.amount_received_back || 0),
    0,
  );

  const lastTotalSubscription =
    rows.length > 0 ? rows[rows.length - 1].total_subscription : 0;

  // ⭐ TOTAL ROW (Merged like PDF)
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
    cell.font = { bold: true };
    cell.border = borderStyle();
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFD1E7DD" },
    };

    // Align TOTAL text right
    if (col === 4) {
      cell.alignment = { horizontal: "right" };
    } else {
      cell.alignment = { horizontal: "center" };
    }
  });

  // ⭐ Excess Amount Row (Correct Alignment)
  const excessRow = worksheet.addRow([
    "",
    "",
    "",
    "",
    "",
    "",
    "Excess Amount",
    header.excess_amount || 0,
  ]);

  worksheet.mergeCells(`A${excessRow.number}:F${excessRow.number}`);

  excessRow.getCell(7).alignment = { horizontal: "right" };
  excessRow.getCell(8).alignment = { horizontal: "center" };

  excessRow.eachCell((cell) => {
    cell.font = { bold: true };
    cell.border = borderStyle();
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFFFEBAA" },
    };
  });

  // ⭐ Column Width
  worksheet.columns = [
    { width: 15 },
    { width: 18 },
    { width: 20 },
    { width: 18 },
    { width: 15 },
    { width: 20 },
    { width: 20 },
    { width: 15 },
  ];

  // ⭐ Export
  const buffer = await workbook.xlsx.writeBuffer();
  saveAs(new Blob([buffer]), "Passbook_Report.xlsx");
}

// ⭐ Reusable Border
function borderStyle() {
  return {
    top: { style: "thin" },
    bottom: { style: "thin" },
    left: { style: "thin" },
    right: { style: "thin" },
  };
}
 