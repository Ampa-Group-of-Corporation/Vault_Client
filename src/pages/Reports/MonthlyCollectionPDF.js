import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";
import {
  COMPANY_ADDRESS,
  COMPANY_NAME,
  buildMonthlyCollection,
  fetchLogoDataUrl,
  formatINR,
  getReportInfo,
} from "./monthlyCollectionHelpers";

// Same page size and margin as the Collection Paid List PDF
const PAGE_W = 1123;
const PAGE_H = 794;
const MARGIN = 24;

const COLUMNS = [
  { header: "S.No", dataKey: "sno", align: "center" },
  { header: "Customer Name", dataKey: "name", align: "center" },
  { header: "Group No", dataKey: "groupNo", align: "center" },
  { header: "Lot No", dataKey: "chitNo", align: "center" },
  { header: "First Auction", dataKey: "firstAuction", align: "center" },
  { header: "Amount", dataKey: "amount", align: "center" },
  { header: "Arrears", dataKey: "arrears", align: "center" },
  { header: "Due on", dataKey: "dueOn", align: "center" },
  { header: "Instalment No", dataKey: "insNo", align: "center" },
  { header: "Collected on/mode", dataKey: "collected", align: "center" },
  { header: "Receipt", dataKey: "receipt", align: "center" },
];

const loadScript = (src) =>
  new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });

const loadJsPDF = async () => {
  const cdn = "https://cdnjs.cloudflare.com/ajax/libs";
  if (!window.jspdf) {
    await loadScript(`${cdn}/jspdf/2.5.1/jspdf.umd.min.js`);
  }
  if (typeof window.jspdf.jsPDF.API.autoTable !== "function") {
    await loadScript(
      `${cdn}/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js`,
    );
  }
  return window.jspdf.jsPDF;
};

// The selected canvasser is employee 1 or employee 2 in every row.
// If no single name is common to all rows, the report covers many canvassers.
const getCanvasserName = (rows) => {
  const namesOf = (row) =>
    [row.employee_name_1, row.employee_name_2].filter(Boolean);
  const common = namesOf(rows[0]).find((name) =>
    rows.every((row) => namesOf(row).includes(name)),
  );
  if (common) return common;
  return rows.some((row) => namesOf(row).length > 0) ? "All" : "-";
};

// Logo + company on the left, title + dates on the right. Returns table startY.
const drawHeader = (pdf, info, logo) => {
  const right = PAGE_W - MARGIN;

  if (logo) {
    const { width, height } = pdf.getImageProperties(logo);
    const scale = Math.min(40 / width, 40 / height);
    pdf.addImage(logo, "PNG", MARGIN, 24, width * scale, height * scale);
  }

  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(26, 26, 26);
  pdf.setFontSize(16);
  pdf.text(COMPANY_NAME, 74, 43);
  pdf.text(info.title, right, 43, { align: "right" });

  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(100, 100, 100);
  pdf.setFontSize(10.5);
  pdf.text(COMPANY_ADDRESS, 74, 58);

  // Labels in grey, values in bold black. Drawn from right to left so the
  // line stays right-aligned.
  const infoParts = [
    { text: "Canvasser Name: ", bold: true },
    { text: info.canvasserName, bold: true },
    { text: "    Branch: ", bold: true },
    { text: `${info.branch}`, bold: true },
    { text: "    From: ", bold: true },
    { text: info.from, bold: true },
    { text: "    To ", bold: true },
    { text: info.to, bold: true },
  ];
  let x = right;
  [...infoParts].reverse().forEach(({ text, bold }) => {
    pdf.setFont("helvetica", bold ? "bold" : "normal");
    pdf.setTextColor(...(bold ? [0, 0, 0] : [100, 100, 100]));
    x -= pdf.getTextWidth(text);
    pdf.text(text, x, 58);
  });
  pdf.setFont("helvetica", "normal");

  pdf.setDrawColor(26, 26, 26);
  pdf.setLineWidth(1);
  pdf.line(MARGIN, 80, right, 80);

  pdf.setTextColor(150, 150, 150);
  pdf.setFontSize(9);
  pdf.text(`Generated on ${moment().format("DD-MM-YYYY")}`, right, 100, {
    align: "right",
  });

  return 114;
};

export const generateMonthlyCollectionPDF = async (
  rows,
  formData,
  returnBlob = false,
) => {
  if (!Array.isArray(rows) || rows.length === 0) {
    return { success: false, error: "No data returned to export" };
  }

  try {
    const { groups, total, totalArrears } = buildMonthlyCollection(rows);
    const info = {
      ...getReportInfo(formData),
      canvasserName: getCanvasserName(rows),
    };
    const [JsPDF, logo] = await Promise.all([
      loadJsPDF(),
      fetchLogoDataUrl(logoImage),
    ]);

    const pdf = new JsPDF({
      orientation: "landscape",
      unit: "px",
      format: [PAGE_W, PAGE_H],
    });
    const startY = drawHeader(pdf, info, logo);

    // One blank row between months
    const body = groups.flatMap((group, index) => [
      ...(index > 0 ? [{ isBlank: true }] : []),
      ...group.map((row) => ({
        ...row,
        value: formatINR(row.value),
        amount: formatINR(row.amount),
        arrears: formatINR(row.arrears),
      })),
    ]);

    pdf.autoTable({
      columns: COLUMNS.map(({ header, dataKey }) => ({ header, dataKey })),
      body,
      foot: [
        {
          firstAuction: "Total",
          amount: formatINR(total),
          arrears: formatINR(totalArrears),
        },
      ],
      showFoot: "lastPage",
      startY,
      margin: { top: MARGIN, left: MARGIN, right: MARGIN, bottom: 32 },
      theme: "plain",
      rowPageBreak: "avoid",
      styles: {
        font: "helvetica",
        fontSize: 9.5,
        cellPadding: 4,
        overflow: "linebreak",
        textColor: [60, 60, 60],
      },
      headStyles: {
        fillColor: [240, 242, 245],
        textColor: [0, 0, 0],
        fontStyle: "bold",
      },
      footStyles: {
        fillColor: [240, 242, 245],
        textColor: [0, 0, 0],
        fontStyle: "bold",
      },
      columnStyles: { name: { cellWidth: 200 } },
      didParseCell: ({ cell, column, row, section }) => {
        cell.styles.halign = COLUMNS[column.index].align;
        if (section !== "body") return;

        if (row.raw.isBlank) {
          cell.styles.cellPadding = 0;
          cell.styles.minCellHeight = 10;
          cell.styles.fontSize = 1;
          return;
        }
        if (row.raw.sno % 2 === 1) cell.styles.fillColor = [245, 245, 245];
        if (column.dataKey === "amount" && row.raw.isCollected) {
          cell.styles.fillColor = [255, 255, 0];
          cell.styles.textColor = [0, 0, 0];
        }
      },
      didDrawPage: ({ pageNumber }) => {
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(9);
        pdf.setTextColor(0, 0, 0);
        pdf.text(`Page ${pageNumber}`, PAGE_W - MARGIN, PAGE_H - 12, {
          align: "right",
        });
      },
    });

    const filename = `${info.fileName}.pdf`;

    // Preview
    if (returnBlob) {
      return {
        success: true,
        data: { blob: pdf.output("blob"), filename, type: "pdf" },
      };
    }

    // Export
    pdf.save(filename);
    return { success: true };
  } catch (error) {
    console.error("[generateMonthlyCollectionPDF] failed:", error);
    return { success: false, error: error.message || "Failed to generate PDF" };
  }
};

export default generateMonthlyCollectionPDF;
