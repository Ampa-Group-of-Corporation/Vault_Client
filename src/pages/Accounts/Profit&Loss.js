import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import ExcelJS from "exceljs";
import moment from "moment";
// TODO: change this path to your company logo (PNG or JPG)
import logo from "../../components/assets/Images/xlsLogo.png";

const COMPANY_NAME = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
const COMPANY_ADDRESS =
  "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu";

const fmt = (n) => Number(n || 0).toFixed(2);

const dateText = (d) =>
  moment(d).isValid() ? moment(d).format("DD-MM-YYYY") : "-";

const fileName = (filters, ext) =>
  `Profit_Loss_${filters.branch || "All"}_${dateText(
    filters.startDate,
  )}_${dateText(filters.endDate)}.${ext}`;

// sorted rows + totals
// const prepare = (rows = []) => {
//   const sorted = [...rows].sort((a, b) =>
//     String(a.acc_name || "").localeCompare(String(b.acc_name || "")),
//   );
//   const debit = sorted.reduce((s, r) => s + Number(r.debit_amt || 0), 0);
//   const credit = sorted.reduce((s, r) => s + Number(r.credit_amt || 0), 0);
//   return { sorted, debit, credit };
// };

const prepare = (rows = []) => {
  const sorted = [...rows]; // original order preserved
  const debit = sorted.reduce((s, r) => s + Number(r.debit_amt || 0), 0);
  const credit = sorted.reduce((s, r) => s + Number(r.credit_amt || 0), 0);
  return { sorted, debit, credit };
};

const toDataURL = async (src) => {
  try {
    const res = await fetch(src);
    const blob = await res.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
};

/* ============================== PDF ============================== */

const drawCell = (doc, x, y, w, h, text, opts = {}) => {
  doc.rect(x, y, w, h);
  if (!text) return;
  doc.setFont("helvetica", opts.bold ? "bold" : "normal");
  doc.setFontSize(opts.size || 9);
  const center = opts.align === "center";
  doc.text(String(text), center ? x + w / 2 : x + 6, y + h / 2, {
    align: center ? "center" : "left",
    baseline: "middle",
    maxWidth: w - 12,
  });
};

export const generateProfitLossPDF = async (rows, filters) => {
  const { sorted, debit, credit } = prepare(rows);
  const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });

  const left = 30;
  const totalW = 535; // 595 - 2 * 30
  const colW = [70, 225, 120, 120]; // S.No | Description | Debit | Credit

  doc.setDrawColor(0);
  doc.setTextColor(0);
  doc.setLineWidth(0.5);

  // ---- header block ----
  let y = 30;
  doc.rect(left, y, colW[0], 58); // logo cell
  const logoData = await toDataURL(logo);
  if (logoData) {
    const type = logoData.includes("image/png") ? "PNG" : "JPEG";
    doc.addImage(logoData, type, left + 10, y + 8, 50, 42);
  }
  drawCell(doc, left + colW[0], y, totalW - colW[0], 30, COMPANY_NAME, {
    bold: true,
    align: "center",
    size: 10,
  });
  drawCell(doc, left + colW[0], y + 30, totalW - colW[0], 28, COMPANY_ADDRESS, {
    align: "center",
    size: 9,
  });

  y += 58;
  drawCell(doc, left, y, totalW, 22, "Profit & Loss Statement", { bold: true });

  y += 22;
  drawCell(doc, left, y, colW[0], 26, "From Date", { bold: true });
  drawCell(doc, left + colW[0], y, colW[1], 26, dateText(filters.startDate), {
    bold: true,
  });
  drawCell(doc, left + colW[0] + colW[1], y, colW[2], 26, "ToDate", {
    bold: true,
  });
  drawCell(
    doc,
    left + colW[0] + colW[1] + colW[2],
    y,
    colW[3],
    26,
    dateText(filters.endDate),
    { bold: true },
  );

  y += 26;
  drawCell(doc, left, y, colW[0], 26, "Branch", { bold: true });
  drawCell(doc, left + colW[0], y, colW[1], 26, filters.branch || "All", {
    bold: true,
  });
  doc.rect(left + colW[0] + colW[1], y, colW[2] + colW[3], 26);

  y += 26;

  // ---- table ----
  autoTable(doc, {
    startY: y,
    margin: { left, right: left, top: 30, bottom: 30 },
    tableWidth: totalW,
    theme: "grid",
    head: [["S.No", "Description", "Debit", "Credit"]],
    body: sorted.map((r, i) => [
      i + 1,
      r.acc_name,
      fmt(r.debit_amt),
      fmt(r.credit_amt),
    ]),
    foot: [["", "Total", fmt(debit), fmt(credit)]],
    showFoot: "lastPage",
    styles: {
      font: "helvetica",
      fontSize: 9,
      textColor: 0,
      lineColor: 0,
      lineWidth: 0.5,
      cellPadding: { top: 6, bottom: 6, left: 6, right: 6 },
      valign: "middle",
      minCellHeight: 22,
    },
    headStyles: {
      fillColor: 255,
      textColor: 0,
      fontStyle: "bold",
      halign: "center",
    },
    footStyles: { fillColor: 255, textColor: 0, fontStyle: "bold" },
    columnStyles: {
      0: { cellWidth: colW[0], halign: "center" },
      1: { cellWidth: colW[1], halign: "left" },
      2: { cellWidth: colW[2], halign: "right" },
      3: { cellWidth: colW[3], halign: "right" },
    },
    didParseCell: (data) => {
      // keep the header/footer alignment in line with the columns
      if (data.section === "head") {
        data.cell.styles.halign = "center";
      }
      if (data.section === "foot") {
        data.cell.styles.halign = data.column.index >= 2 ? "right" : "left";
      }
    },
  });

  doc.save(fileName(filters, "pdf"));
};

/* ============================== XLS ============================== */

const BORDER = {
  top: { style: "thin" },
  left: { style: "thin" },
  bottom: { style: "thin" },
  right: { style: "thin" },
};

export const generateProfitLossXLS = async (rows, filters) => {
  const { sorted, debit, credit } = prepare(rows);

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Profit & Loss Statement", {
    pageSetup: { paperSize: 9, orientation: "portrait", fitToPage: true },
  });

  ws.columns = [
    { key: "sno", width: 10 },
    { key: "desc", width: 48 },
    { key: "debit", width: 22 },
    { key: "credit", width: 22 },
  ];

  const style = (cell, { bold = false, align = "left", size = 10 } = {}) => {
    cell.font = { name: "Arial", size, bold };
    cell.alignment = { vertical: "middle", horizontal: align, wrapText: true };
    cell.border = BORDER;
  };

  // row 1-2: logo + company name + address
  ws.mergeCells("A1:A2");
  ws.mergeCells("B1:D1");
  ws.mergeCells("B2:D2");
  ws.getCell("B1").value = COMPANY_NAME;
  ws.getCell("B2").value = COMPANY_ADDRESS;
  ws.getRow(1).height = 26;
  ws.getRow(2).height = 22;
  ["A1", "B1", "C1", "D1", "A2", "B2", "C2", "D2"].forEach((a) =>
    style(ws.getCell(a), { align: "center" }),
  );
  ws.getCell("B1").font = { name: "Arial", size: 11, bold: true };

  const logoData = await toDataURL(logo);
  if (logoData) {
    const id = wb.addImage({
      base64: logoData,
      extension: logoData.includes("image/png") ? "png" : "jpeg",
    });
    ws.addImage(id, {
      tl: { col: 0.2, row: 0.1 },
      ext: { width: 50, height: 44 },
    });
  }

  // row 3: title
  ws.mergeCells("A3:D3");
  ws.getCell("A3").value = "Profit & Loss Statement";
  ["A3", "B3", "C3", "D3"].forEach((a) => style(ws.getCell(a), { bold: true }));
  ws.getRow(3).height = 20;

  // row 4: dates
  ws.getCell("A4").value = "From Date";
  ws.getCell("B4").value = dateText(filters.startDate);
  ws.getCell("C4").value = "ToDate";
  ws.getCell("D4").value = dateText(filters.endDate);
  ["A4", "B4", "C4", "D4"].forEach((a) => style(ws.getCell(a), { bold: true }));
  ws.getRow(4).height = 22;

  // row 5: branch
  ws.mergeCells("C5:D5");
  ws.getCell("A5").value = "Branch";
  ws.getCell("B5").value = filters.branch || "All";
  ["A5", "B5", "C5", "D5"].forEach((a) => style(ws.getCell(a), { bold: true }));
  ws.getRow(5).height = 22;

  // row 6: column heads
  const headRow = ws.getRow(6);
  headRow.values = ["S.No", "Description", "Debit", "Credit"];
  headRow.height = 22;
  headRow.eachCell((c) => style(c, { bold: true, align: "center" }));

  // data rows
  sorted.forEach((r, i) => {
    const row = ws.addRow([
      i + 1,
      r.acc_name,
      Number(r.debit_amt || 0),
      Number(r.credit_amt || 0),
    ]);
    row.height = 20;
    style(row.getCell(1), { align: "center" });
    style(row.getCell(2));
    style(row.getCell(3), { align: "right" });
    style(row.getCell(4), { align: "right" });
    row.getCell(3).numFmt = "0.00";
    row.getCell(4).numFmt = "0.00";
  });

  // total row
  const totalRow = ws.addRow(["", "Total", debit, credit]);
  totalRow.height = 22;
  style(totalRow.getCell(1), { bold: true });
  style(totalRow.getCell(2), { bold: true });
  style(totalRow.getCell(3), { bold: true, align: "right" });
  style(totalRow.getCell(4), { bold: true, align: "right" });
  totalRow.getCell(3).numFmt = "0.00";
  totalRow.getCell(4).numFmt = "0.00";

  // download
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName(filters, "xlsx");
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
