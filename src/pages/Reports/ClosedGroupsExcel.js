// generateClosedGroupsExcel.js
import moment from "moment";
import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";

const getImageBuffer = async (url) => {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return await blob.arrayBuffer();
  } catch (err) {
    console.error("Failed to load logo for Excel:", err);
    return null;
  }
};

const formatDateExcel = (str) => {
  if (!str) return "-";
  const date = new Date(str);
  if (isNaN(date)) return "-";
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${date.getFullYear()}`;
};

const LIGHT_GREY = "FFCFD8DC";
const SECTION_BG = "FFECEFF1";
const TOTAL_BG = "FFD1E7DD";
const BORDER_GREY = "FF999999";

const thinBorder = { style: "thin", color: { argb: BORDER_GREY } };
const allBorders = {
  top: thinBorder,
  bottom: thinBorder,
  left: thinBorder,
  right: thinBorder,
};

export const generateClosedGroupsExcel = async (data, formData = {}) => {

   const terminationGroup = (data?.terminationGroup || [])
      ?.sort(
        (a, b) =>
          moment(a.termination_date).valueOf() -
          moment(b.termination_date).valueOf(),
      )
      .map((item) => ({
        ...item,
        termination_date: moment(item.termination_date).format("YYYY-MM-DD"),
      }));

  const dateField = "termination_date";
  const statusLabel = "Closed";

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Closed Groups Report", {
    pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true },
  });

  const totalCols = 6;
  sheet.columns = [
    { width: 18 }, // Date field
    { width: 14 }, // Status
    { width: 20 }, // Monthly Subscription
    { width: 12 }, // Members
    { width: 18 }, // Chit Value
  ];

  let r = 1;

  // ── LOGO ─────────────────────────────────────────────────────────────
  const imageBuffer = await getImageBuffer(logoImage);
  if (imageBuffer) {
    const imageId = workbook.addImage({
      buffer: imageBuffer,
      extension: "png",
    });
    sheet.addImage(imageId, {
      tl: { col: 0.1, row: 0.1 },
      ext: { width: 70, height: 55 },
    });
  }

  // ── HEADER — company name + address + Act reference ────────────────
  sheet.mergeCells(`B${r}:${sheet.getColumn(totalCols).letter}${r}`);
  sheet.getCell(`B${r}`).value =
    "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
  sheet.getCell(`B${r}`).font = { bold: true, size: 15 };
  sheet.getCell(`B${r}`).alignment = {
    horizontal: "center",
    vertical: "middle",
  };
  sheet.getRow(r).height = 22;
  r++;

  sheet.mergeCells(`B${r}:${sheet.getColumn(totalCols).letter}${r}`);
  sheet.getCell(`B${r}`).value =
    "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu";
  sheet.getCell(`B${r}`).font = { size: 11 };
  sheet.getCell(`B${r}`).alignment = {
    horizontal: "center",
    vertical: "middle",
  };
  sheet.getRow(r).height = 18;
  r++;

  sheet.mergeCells(`B${r}:${sheet.getColumn(totalCols).letter}${r}`);
  sheet.getCell(`B${r}`).value =
    "LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82) AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES";
  sheet.getCell(`B${r}`).font = { bold: true, size: 9.5 };
  sheet.getCell(`B${r}`).alignment = {
    horizontal: "center",
    vertical: "middle",
    wrapText: true,
  };
  sheet.getRow(r).height = 28;
  r += 2;

  // ── META (Branch / From Date / To Date) ─────────────────────────────
  sheet.getCell(`A${r}`).value = {
    richText: [
      { text: "Branch: ", font: { bold: true, size: 10 } },
      { text: `${formData.branch || "-"}`, font: { size: 10 } },
    ],
  };
  r++;
  sheet.getCell(`A${r}`).value = {
    richText: [
      { text: "From Date: ", font: { bold: true, size: 10 } },
      { text: `${formatDateExcel(formData.from_date)}`, font: { size: 10 } },
    ],
  };
  r++;
  sheet.getCell(`A${r}`).value = {
    richText: [
      { text: "To Date: ", font: { bold: true, size: 10 } },
      { text: `${formatDateExcel(formData.to_date)}`, font: { size: 10 } },
    ],
  };
  r += 2;

  // ── SECTION TITLE ────────────────────────────────────────────────────
  sheet.mergeCells(`A${r}:${sheet.getColumn(totalCols).letter}${r}`);
  sheet.getCell(`A${r}`).value = "Closed Groups Reports";
  sheet.getCell(`A${r}`).font = { bold: true, size: 12 };
  sheet.getCell(`A${r}`).alignment = {
    horizontal: "center",
    vertical: "middle",
  };
  sheet.getCell(`A${r}`).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: SECTION_BG },
  };
  sheet.getRow(r).height = 20;
  r += 2;

  // ── TABLE HEADER ─────────────────────────────────────────────────────
  const headers = [
    "Closed Date",
    "Status",
    "Chit Id",
    "Monthly Subscription",
    "Members",
    "Chit Value",
  ];

  const headerRow = sheet.getRow(r);
  headers.forEach((h, i) => {
    const cell = headerRow.getCell(i + 1);
    cell.value = h;
    cell.font = { bold: true, size: 10.5 };
    cell.alignment = { horizontal: "center", vertical: "middle" };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: LIGHT_GREY },
    };
    cell.border = allBorders;
  });
  headerRow.height = 20;
  r++;

  // ── TABLE ROWS ───────────────────────────────────────────────────────
  let totalMembers = 0;
  let totalAmount = 0;

  if (!terminationGroup || terminationGroup.length === 0) {
    sheet.mergeCells(`A${r}:${sheet.getColumn(totalCols).letter}${r}`);
    sheet.getCell(`A${r}`).value = "No records available.";
    sheet.getCell(`A${r}`).alignment = { horizontal: "center" };
    sheet.getCell(`A${r}`).font = { italic: true, size: 10 };
    sheet.getCell(`A${r}`).border = allBorders;
    r++;
  } else {
    terminationGroup
      .sort(
        (a, b) =>
          moment(a.termination_date).valueOf() -
          moment(b.termination_date).valueOf(),
      )
      .forEach((item) => {
        const chitValue = Number(item.amount || 0);
        const members = Number(item.members || item.member || 0);
        const monthly = item.monthly_due || (members ? chitValue / members : 0);

        totalMembers += members;
        totalAmount += chitValue;

        const dataRow = sheet.getRow(r);
        const values = [
          formatDateExcel(item[dateField]),
          "Closed",
          item.chit_id,
          Math.round(monthly),
          members,
          chitValue,
        ];

        values.forEach((v, idx) => {
          const cell = dataRow.getCell(idx + 1);
          cell.value = v;
          cell.font = { size: 10 };
          cell.alignment = { horizontal: "center", vertical: "middle" };
          cell.border = allBorders;
          if (idx === 2 || idx === 4) {
            cell.numFmt = "#,##0";
          }
        });
        r++;
      });
  }

  // ── TOTAL ROW ────────────────────────────────────────────────────────
  sheet.mergeCells(`E${r}:${sheet.getColumn(totalCols).letter}${r}`);
  const totalCell = sheet.getCell(`E${r}`);
  totalCell.value = {
    richText: [
      {
        text: `Total Members: ${totalMembers}   |   `,
        font: { bold: true, size: 10.5 },
      },
      {
        text: `Total Value: ₹${totalAmount.toLocaleString("en-IN")}`,
        font: { bold: true, size: 10.5 },
      },
    ],
  };
  totalCell.alignment = { horizontal: "right", vertical: "middle" };
  totalCell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: TOTAL_BG },
  };
  totalCell.border = allBorders;
  sheet.getRow(r).height = 20;

  // ── OUTPUT ───────────────────────────────────────────────────────────
  const buffer = await workbook.xlsx.writeBuffer();

  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const filename = `ClosedGroup_${new Date()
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
};

export default generateClosedGroupsExcel;
