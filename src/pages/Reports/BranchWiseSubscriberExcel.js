import ExcelJS from "exceljs";
import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";

const COLUMNS = [
  { header: "S.No", key: "sno", width: 8 },
  { header: "Lot No", key: "lotNo", width: 12 },
  { header: "Name", key: "name", width: 24 },
  { header: "Relation", key: "relation", width: 22 },
  { header: "Applied Date / Status", key: "dateStatus", width: 26 },
  { header: "Address", key: "address", width: 34 },
  { header: "Mobile No", key: "mobile", width: 20 },
  { header: "Email", key: "email", width: 26 },
];

const COL_COUNT = COLUMNS.length;
const LAST_COL_LETTER = String.fromCharCode(64 + COL_COUNT); // 8 -> 'H'

const COLORS = {
  sectionTitleFill: "FFECEFF1", // .section-title background
  tableHeaderFill: "FFD0D7DB", // th background
  branchHeadingFill: "FFDFE7EA", // .branch-heading background
  branchHeadingBorder: "FF37474F", // .branch-heading left border
  borderColor: "FF888888",
};

const thinBorder = {
  top: { style: "thin", color: { argb: COLORS.borderColor } },
  left: { style: "thin", color: { argb: COLORS.borderColor } },
  bottom: { style: "thin", color: { argb: COLORS.borderColor } },
  right: { style: "thin", color: { argb: COLORS.borderColor } },
};

const relationLabelFor = (row) => {
  if (row.salutation === "mrs") return "W/o";
  if (row.salutation === "mr") return "S/o";
  if (row.salutation === "miss") return "D/o";
  return "";
};

const guardianNameFor = (row) =>
  row.marital_status === "unmarried" ? row.father_name : row.spouse_name;

const appliedDateFor = (row) =>
  moment(row.created_date).isValid()
    ? moment(row.created_date).format("DD-MM-YYYY")
    : "-";

const buildBranchSections = (data) => {
  const rows = data || [];
  const branchMap = {};
  rows.forEach((row) => {
    const key = row.branch || "Unassigned";
    if (!branchMap[key]) branchMap[key] = [];
    branchMap[key].push(row);
  });
  return Object.keys(branchMap).map((branchName) => ({
    branchName,
    rows: branchMap[branchName],
  }));
};

const fetchLogoBuffer = async () => {
  try {
    const response = await fetch(logoImage);
    const blob = await response.blob();
    return await blob.arrayBuffer();
  } catch (err) {
    // Logo is optional — don't fail the whole export if it can't be fetched
    console.warn("Could not load logo image for Excel export:", err);
    return null;
  }
};

export const generateBranchwiseSubScriberExcel = async (data, formData) => {
  // ---- 1. Group rows by branch (preserving first-seen order) ----
  const branchSections = buildBranchSections(data);

  // ---- 2. Set up workbook / worksheet ----
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "The Mayavaram Financial Chit Corporation Limited";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet("BranchWiseSubscriberStatement", {
    pageSetup: {
      paperSize: 9, // A4
      orientation: "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0, // let it flow across as many pages tall as needed
      margins: {
        left: 0.4,
        right: 0.4,
        top: 0.5,
        bottom: 0.5,
        header: 0.2,
        footer: 0.2,
      },
    },
  });

  sheet.columns = COLUMNS;

  let currentRow = 1;

  // ---- 3. Letterhead / company header ----
  const logoBuffer = await fetchLogoBuffer();
  if (logoBuffer) {
    const imageId = workbook.addImage({ buffer: logoBuffer, extension: "png" });
    sheet.addImage(imageId, {
      tl: { col: 0, row: 0 },
      ext: { width: 60, height: 60 },
    });
  }

  sheet.mergeCells(`A${currentRow}:${LAST_COL_LETTER}${currentRow}`);
  sheet.getCell(`A${currentRow}`).value =
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
  sheet.getCell(`A${currentRow}`).font = { bold: true, size: 14 };
  sheet.getCell(`A${currentRow}`).alignment = {
    horizontal: "center",
    vertical: "middle",
  };
  sheet.getRow(currentRow).height = 22;
  currentRow++;

  sheet.mergeCells(`A${currentRow}:${LAST_COL_LETTER}${currentRow}`);
  sheet.getCell(`A${currentRow}`).value =
    "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu";
  sheet.getCell(`A${currentRow}`).font = { size: 10 };
  sheet.getCell(`A${currentRow}`).alignment = { horizontal: "center" };
  currentRow++;

  sheet.mergeCells(`A${currentRow}:${LAST_COL_LETTER}${currentRow}`);
  sheet.getCell(`A${currentRow}`).value =
    "LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82) " +
    "AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES 1984 / PUDUCHERRY CHIT FUNDS RULES";
  sheet.getCell(`A${currentRow}`).font = { bold: true, size: 9 };
  sheet.getCell(`A${currentRow}`).alignment = {
    horizontal: "center",
    wrapText: true,
  };
  sheet.getRow(currentRow).height = 28;
  currentRow++;

  sheet.mergeCells(`A${currentRow}:${LAST_COL_LETTER}${currentRow}`);
  const sectionTitleCell = sheet.getCell(`A${currentRow}`);
  sectionTitleCell.value = "BranchWise Subscriber Statement";
  sectionTitleCell.font = { bold: true, size: 12 };
  sectionTitleCell.alignment = { horizontal: "center" };
  sectionTitleCell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: COLORS.sectionTitleFill },
  };
  currentRow++;

  sheet.mergeCells(`A${currentRow}:${LAST_COL_LETTER}${currentRow}`);
  sheet.getCell(`A${currentRow}`).value =
    `Chit ID: ${formData?.chit_id || "-"}`;
  sheet.getCell(`A${currentRow}`).font = { bold: true, size: 11 };
  currentRow++;

  currentRow++; // spacer row

  // ---- 4. Branch heading + table header + rows, back to back ----
  const columnHeaderLabels = COLUMNS.map((c) => c.header);

  const writeColumnHeaderRow = () => {
    const headerRow = sheet.getRow(currentRow);
    columnHeaderLabels.forEach((label, i) => {
      const cell = headerRow.getCell(i + 1);
      cell.value = label;
      cell.font = { bold: true, size: 10 };
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: COLORS.tableHeaderFill },
      };
      cell.border = thinBorder;
    });
    headerRow.height = 18;
    currentRow++;
  };

  const writeBranchHeadingRow = (branchName) => {
    sheet.mergeCells(`A${currentRow}:${LAST_COL_LETTER}${currentRow}`);
    const cell = sheet.getCell(`A${currentRow}`);
    cell.value = `Branch: ${branchName}`;
    cell.font = { bold: true, size: 11 };
    cell.alignment = { horizontal: "left", vertical: "middle", indent: 1 };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: COLORS.branchHeadingFill },
    };
    cell.border = {
      ...thinBorder,
      left: { style: "medium", color: { argb: COLORS.branchHeadingBorder } },
    };
    sheet.getRow(currentRow).height = 20;
    currentRow++;
  };

  const writeDataRow = (row, idx) => {
    const relationLabel = relationLabelFor(row);
    const guardianName = guardianNameFor(row);
    const appliedDate = appliedDateFor(row);

    const values = [
      idx + 1,
      row.lot_no || "-",
      row.full_name || "-",
      `${relationLabel} ${guardianName || "-"}`.trim(),
      `${appliedDate}, ${row.app_status || "-"}`,
      `${row.address || "-"}, ${row.state || "-"}, ${row.country || "-"}, ${row.pincode || "-"}`,
      `${row.mobile_no || "-"}${row.alt_mobile_no ? ", " + row.alt_mobile_no : ""}`,
      row.email || "-",
    ];

    const dataRow = sheet.getRow(currentRow);
    values.forEach((val, i) => {
      const cell = dataRow.getCell(i + 1);
      cell.value = val;
      cell.font = { size: 10 };
      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      cell.border = thinBorder;
    });
    currentRow++;
  };

  branchSections.forEach(({ branchName, rows: branchRows }) => {
    writeBranchHeadingRow(branchName);
    writeColumnHeaderRow();

    if (branchRows.length === 0) {
      // no data rows for this branch — still show an empty-state row
      sheet.mergeCells(`A${currentRow}:${LAST_COL_LETTER}${currentRow}`);
      const cell = sheet.getCell(`A${currentRow}`);
      cell.value = "No records";
      cell.font = { italic: true, size: 10 };
      cell.alignment = { horizontal: "center" };
      cell.border = thinBorder;
      currentRow++;
    } else {
      branchRows.forEach((row, idx) => writeDataRow(row, idx));
    }

    currentRow++;
  });

  workbook.definedNames.add(`'${sheet.name}'!$1:$4`, "_xlnm.Print_Titles");

  sheet.views = [{ state: "frozen", ySplit: 6 }];

  return workbook;
};

export const downloadBranchwiseSubScriberExcel = async (
  data,
  formData,
  returnBlob = false,
  fileName = "BranchWiseSubscriberStatement.xlsx",
) => {
  const workbook = await generateBranchwiseSubScriberExcel(data, formData);
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  if (returnBlob) {
    return { success: true, data: { blob, type: "xlsx" } };
  }

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);

  return { success: true };
};

const escapeHtml = (val) =>
  String(val ?? "").replace(
    /[&<>"']/g,
    (ch) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[ch],
  );

const renderPreviewLetterhead = () => `
  <div class="letterhead">
    <img src="${logoImage}" class="logo" />
    <div class="letterhead-text">
      <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
      <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
    </div>
  </div>
  <div class="rule">
    LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82)
    AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES 1984 / PUDUCHERRY CHIT FUNDS RULES
  </div>
  <h2 class="section-title">BranchWise Subscriber Statement</h2>
`;

const renderPreviewBranchSection = ({ branchName, rows: branchRows }) => {
  const dataRowsHtml = branchRows.length
    ? branchRows
        .map((row, idx) => {
          const relationLabel = relationLabelFor(row);
          const guardianName = guardianNameFor(row);
          const appliedDate = appliedDateFor(row);
          return `
            <tr>
              <td>${idx + 1}</td>
              <td>${escapeHtml(row.lot_no || "-")}</td>
              <td>${escapeHtml(row.full_name || "-")}</td>
              <td>${escapeHtml(`${relationLabel} ${guardianName || "-"}`.trim())}</td>
              <td>${escapeHtml(`${appliedDate}, ${row.app_status || "-"}`)}</td>
              <td>${escapeHtml(`${row.address || "-"}, ${row.state || "-"}, ${row.country || "-"}, ${row.pincode || "-"}`)}</td>
              <td>${escapeHtml(`${row.mobile_no || "-"}${row.alt_mobile_no ? ", " + row.alt_mobile_no : ""}`)}</td>
              <td>${escapeHtml(row.email || "-")}</td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="${COL_COUNT}" class="no-records">No records</td></tr>`;

  return `
    <div class="branch-heading">Branch: ${escapeHtml(branchName)}</div>
    <table>
      <thead>
        <tr>${COLUMNS.map((c) => `<th>${c.header}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${dataRowsHtml}
      </tbody>
    </table>
  `;
};

export const generateBranchwiseSubScriberExcelPreviewHTML = (
  data,
  formData,
) => {
  const branchSections = buildBranchSections(data);

  const bodyHtml = branchSections.map(renderPreviewBranchSection).join("");

  return `
  <html>
  <head>
    <meta charset="UTF-8" />
    <title>BranchWise Subscriber Statement Preview</title>
    <style>
      body {
        font-family: Calibri, Arial, sans-serif;
        margin: 0;
        padding: 20px;
        color: #000;
      }
      .letterhead {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 10px;
      }
      .logo { width: 60px; height: 60px; object-fit: contain; }
      .letterhead-text { flex: 1; text-align: center; }
      .letterhead-text h2 { margin: 5px 0; font-size: 20px; }
      .letterhead-text p { font-size: 13px; margin: 2px 0; }
      .rule {
        text-align: center;
        font-size: 11px;
        font-weight: bold;
        margin: 10px 0;
        line-height: 1.4;
      }
      .section-title {
        background-color: #eceff1;
        font-size: 14px;
        font-weight: bold;
        padding: 8px;
        text-align: center;
        margin: 10px 0;
      }
      .branch-heading {
        background-color: #dfe7ea;
        border-left: 4px solid #37474f;
        padding: 6px 10px;
        margin: 14px 0 0 0;
        font-size: 13px;
        font-weight: bold;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 11px;
        margin-bottom: 4px;
      }
      th, td {
        border: 1px solid #888;
        padding: 6px;
        text-align: center;
      }
      th { background-color: #d0d7db; }
      thead { display: table-header-group; } /* repeats on every printed page */
      .no-records { font-style: italic; color: #666; }

      @media print {
        body { margin: 0; padding: 10mm; }
        @page { size: A4 landscape; margin: 10mm; }
        tr, td, th { page-break-inside: avoid; break-inside: avoid; }
      }
    </style>
  </head>
  <body>
    ${renderPreviewLetterhead()}
    <div class="meta-info"><strong>Chit ID:</strong> ${escapeHtml(formData?.chit_id || "-")}</div>
    ${bodyHtml}
  </body>
  </html>
  `;
};

export const previewAndPrintBranchwiseSubScriberExcel = (
  data,
  formData,
  returnBlob = false,
) => {
  const htmlContent = generateBranchwiseSubScriberExcelPreviewHTML(
    data,
    formData,
  );

  if (returnBlob) {
    return { success: true, data: { html: htmlContent, type: "html" } };
  }

  const printWindow = window.open("", "_blank");
  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();

  printWindow.onload = () => {
    printWindow.focus();
    printWindow.print();
  };

  return { success: true };
};

export default generateBranchwiseSubScriberExcel;
