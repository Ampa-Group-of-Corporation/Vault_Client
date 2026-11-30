import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";

// Fetches the imported logo asset (webpack/vite resolves it to a URL)
// and returns it as an ArrayBuffer that ExcelJS can embed.
async function fetchLogoBuffer(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    return await response.arrayBuffer();
  } catch (err) {
    console.error("Failed to fetch logo image:", err);
    return null;
  }
}

export async function generateDailyCanvasserExcel(
  data,
  formData,
  returnBlob = false,
) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}-${date.getFullYear()}`;
  };

  const formatChitApplication = (value) => {
    return value === true ? "Yes" : "No";
  };

  const employeeId = formData?.ref_code
    ?.trim()
    .split(/\s+/)[0]
    .replaceAll("_", " ");

  const employeeName = formData?.ref_code?.match(/\(\s*(.*?)\s*\)/)?.[1] || "";

  const isAllCanvasser = formData?.canvasser_type === true;

  const sortedData = (data || [])
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  // ------------------------------------------
  // COLUMNS (same order as the PDF table headers)
  // ------------------------------------------

  const columns = [
    "S.No",
    "Date",
    ...(isAllCanvasser ? ["Employee ID", "Branch", "Employee Name"] : []),
    "Time In",
    "Customer Name",
    "Purpose of Visit",
    "Details of Customer",
    "Chit Application Obtained",
    "Chit ID",
    "Application Type",
    "Mobile Number",
  ];

  const totalCols = columns.length;

  // ------------------------------------------
  // DATA ROWS
  // ------------------------------------------

  const dataRows = sortedData.map((item, index) => {
    const row = [index + 1, formatDate(item.date)];

    if (isAllCanvasser) {
      row.push(
        item.employee_id || "-",
        item.branch || "-",
        item.full_name || "-",
      );
    }

    row.push(
      item.time_in || "-",
      item.customer_name || "-",
      item.purpose_of_visit || "-",
      item.details_of_customer || "-",
      formatChitApplication(item.chit_application_obtained),
      item.chit_id || "-",
      item.application_type || "-",
      item.mobile_number || "-",
    );

    return row;
  });

  // ------------------------------------------
  // TITLE / HEADER ROWS (mirrors the PDF header block)
  // ------------------------------------------

  const titleRows = [
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED",
    "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu",
    "DAILY CANVASSER ACTIVITY REGISTER",
    "Daily Canvasser Report",
  ];

  if (!isAllCanvasser && formData?.branch) {
    titleRows.push(`Branch: ${formData.branch}`);
  }
  if (!isAllCanvasser && employeeId) {
    titleRows.push(`Employee ID: ${employeeId}`);
  }
  if (!isAllCanvasser && employeeName) {
    titleRows.push(`Employee Name: ${employeeName}`);
  }

  // ------------------------------------------
  // BUILD WORKBOOK / WORKSHEET
  // ------------------------------------------

  const workbook = new ExcelJS.Workbook();
  const ws = workbook.addWorksheet("Canvasser Report");

  const borderStyle = {
    top: { style: "thin", color: { argb: "FF888888" } },
    bottom: { style: "thin", color: { argb: "FF888888" } },
    left: { style: "thin", color: { argb: "FF888888" } },
    right: { style: "thin", color: { argb: "FF888888" } },
  };

  let currentRow = 1;

  // Title rows — merged across all columns, bold, centered
  titleRows.forEach((text, idx) => {
    ws.mergeCells(currentRow, 1, currentRow, totalCols);
    const cell = ws.getCell(currentRow, 1);
    cell.value = text;
    cell.font = { bold: true, size: idx === 0 ? 14 : 11 };
    cell.alignment = { horizontal: "center", vertical: "middle" };
    ws.getRow(currentRow).height = idx === 0 ? 22 : 18;
    currentRow++;
  });

  // Spacer row
  currentRow++;

  // Table header row — bold + grey background, matching the PDF's <th>
  const headerRowIndex = currentRow;
  columns.forEach((colName, idx) => {
    const cell = ws.getCell(headerRowIndex, idx + 1);
    cell.value = colName;
    cell.font = { bold: true };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFD0D7DB" },
    };
    cell.alignment = {
      horizontal: "center",
      vertical: "middle",
      wrapText: true,
    };
    cell.border = borderStyle;
  });
  currentRow++;

  // Data rows — centered, bordered, matching the PDF's <td>
  dataRows.forEach((row) => {
    row.forEach((value, idx) => {
      const cell = ws.getCell(currentRow, idx + 1);
      cell.value = value;
      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      cell.border = borderStyle;
    });
    currentRow++;
  });

  // Column widths
  columns.forEach((col, idx) => {
    ws.getColumn(idx + 1).width = Math.max(col.length + 4, 14);
  });

  // ------------------------------------------
  // EMBED LOGO
  // ------------------------------------------

  const logoBuf = await fetchLogoBuffer(logoImage);
  if (logoBuf) {
    const imgId = workbook.addImage({ buffer: logoBuf, extension: "png" });
    ws.addImage(imgId, {
      tl: { col: 2.3, row: 0.15 },
      ext: { width: 70, height: 70 },
      editAs: "oneCell",
    });
  }

  // ------------------------------------------
  // OUTPUT
  // ------------------------------------------

  const todayStr = new Date().toISOString().slice(0, 10);
  const fileName = `Daily_Canvasser_Report_${todayStr}.xlsx`;

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  // Return blob (e.g. for email attachment / preview) instead of
  // triggering a direct download — mirrors the PDF branch's returnBlob
  // handling so the caller's `.success` check always has something to read.
  if (returnBlob) {
    return {
      success: true,
      data: { blob, type: "xlsx", fileName },
    };
  }

  // Default: trigger browser download
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return { success: true };
}
