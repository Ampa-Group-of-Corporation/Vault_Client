import ExcelJS from "exceljs";
import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";

async function loadLogo(url) {
  if (!url) return null;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    const buffer = await blob.arrayBuffer();

    const type = (blob.type || "").toLowerCase();
    const extension =
      type.includes("jpeg") || type.includes("jpg") ? "jpeg" : "png";

    // natural size
    const dims = await new Promise((resolve) => {
      const objectUrl = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
        URL.revokeObjectURL(objectUrl);
      };
      img.onerror = () => {
        resolve({ width: 100, height: 100 });
        URL.revokeObjectURL(objectUrl);
      };
      img.src = objectUrl;
    });

    return { buffer, extension, ...dims };
  } catch (e) {
    console.error("Logo load failed:", e);
    return null; // statement is still generated without the logo
  }
}

async function buildAuctionStatementWorkbook({
  formNo = "",
  companyName = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD",
  companyAddress = "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001",
  companyPhone = "Ph. 04364 - 223132, 223360",
  chitAgreementNo = "",
  chitAgreementDate = "",
  toDate = "",
  monthlyAmount = "",
  groupNo = "",
  duration = 0,
  auctions = [],
  logo = null, // { buffer, extension, width, height }
}) {
  const workbook = new ExcelJS.Workbook();
  const ws = workbook.addWorksheet("Auction Statement", {
    pageSetup: {
      paperSize: 9,
      orientation: "portrait",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      margins: {
        left: 0.4,
        right: 0.4,
        top: 0.5,
        bottom: 0.5,
        header: 0.3,
        footer: 0.3,
      },
    },
  });

  const PADDING = {
    textIndent: 1,
    numberIndent: 1,
    extraColWidth: 1.5,
    headerRowExtra: 4,
    dataRowExtra: 6,
    totalRowExtra: 4,
  };

  const columnWidths = {
    A: 4,
    B: 4,
    C: 4,
    D: 6.56,
    E: 1.28,
    F: 2.28,
    G: 3.99,
    H: 0.85,
    I: 6.5,
    J: 10.5,
    K: 10.5,
    L: 11.13,
    M: 5.41,
    N: 7.56,
    O: 12.14,
    P: 3.99,
    Q: 8.7,
    R: 0.13,
  };

  const paddedColumns = new Set([
    "D",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
  ]);

  Object.entries(columnWidths).forEach(([col, width]) => {
    ws.getColumn(col).width = paddedColumns.has(col)
      ? width + PADDING.extraColWidth
      : width;
  });

  const FONT = { name: "Arial", size: 10 };
  const thinBorder = {
    top: { style: "thin" },
    bottom: { style: "thin" },
    left: { style: "thin" },
    right: { style: "thin" },
  };

  const centerWrap = {
    horizontal: "center",
    vertical: "middle",
    wrapText: true,
  };
  const centerOneLine = {
    horizontal: "center",
    vertical: "middle",
    wrapText: false,
    shrinkToFit: true,
  };
  const leftPad = {
    horizontal: "left",
    vertical: "middle",
    wrapText: true,
    indent: PADDING.textIndent,
  };
  const rightPad = {
    horizontal: "right",
    vertical: "middle",
    wrapText: true,
    indent: PADDING.numberIndent,
  };

  const numFmt = "#,##0";
  const decimalFmt = "#,##0.00";

  const setCell = (
    addr,
    value,
    { bold = false, align = centerWrap, border = null, format = null } = {},
  ) => {
    const cell = ws.getCell(addr);
    cell.value = value;
    cell.font = { ...FONT, bold };
    cell.alignment = align;
    if (border) cell.border = border;
    if (format) cell.numFmt = format;
    return cell;
  };

  const mergeAndSet = (range, value, opts = {}) => {
    ws.mergeCells(range);
    const anchor = range.split(":")[0];
    const cell = setCell(anchor, value, opts);
    if (opts.border) {
      const [start, end] = range.split(":");
      const startCell = ws.getCell(start);
      const endCell = ws.getCell(end);
      for (let r = startCell.row; r <= endCell.row; r++) {
        for (let c = startCell.col; c <= endCell.col; c++) {
          ws.getCell(r, c).border = opts.border;
        }
      }
    }
    return cell;
  };

  ws.getRow(1).height = 20.1;
  ws.getRow(2).height = 18.95;
  ws.getRow(3).height = 20.1;
  ws.getRow(4).height = 20.1;
  ws.getRow(5).height = 14.1;
  ws.getRow(6).height = 6.0;
  ws.getRow(7).height = 24.95;
  ws.getRow(8).height = 39.95;
  ws.getRow(9).height = 48.95 + PADDING.headerRowExtra;

  mergeAndSet("B1:F1", "", { bold: true });

  mergeAndSet("B2:G2", `Form No: ${formNo}`, {
    bold: true,
    align: {
      horizontal: "left",
      vertical: "middle",
      wrapText: true,
      indent: PADDING.textIndent,
    },
  });

  mergeAndSet("B4:D5", "", {});

  if (logo?.buffer) {
    const LOGO_BOX = { width: 115, height: 70 };
    const ratio = logo.width / logo.height;
    let w = LOGO_BOX.width;
    let h = w / ratio;
    if (h > LOGO_BOX.height) {
      h = LOGO_BOX.height;
      w = h * ratio;
    }

    const imageId = workbook.addImage({
      buffer: logo.buffer,
      extension: logo.extension,
    });
    ws.addImage(imageId, {
      tl: { col: 0.15, row: 2.1 }, // starts inside column A, row 3
      ext: { width: w, height: h },
      editAs: "oneCell",
    });
  }

  mergeAndSet("F3:R3", companyName, { bold: true });
  mergeAndSet("F4:R4", companyAddress, { bold: false });
  mergeAndSet("F5:R6", companyPhone, { bold: false });
  mergeAndSet("F7:R7", "STATEMENT OF AUCTIONS", { bold: true });

  mergeAndSet(
    "A8:R8",
    {
      richText: [
        { text: "Chit Agreement No.", font: { name: "Arial", size: 10 } },
        {
          text: String(chitAgreementNo),
          font: { name: "Arial", size: 10, bold: true },
        },
        { text: "      Dated : ", font: { name: "Arial", size: 10 } },
        {
          text: String(toDate),
          font: { name: "Arial", size: 10, bold: true },
        },
        { text: "       Monthly Rs.", font: { name: "Arial", size: 10 } },
        {
          text: String(monthlyAmount),
          font: { name: "Arial", size: 10, bold: true },
        },
        { text: "/-        Group No.", font: { name: "Arial", size: 10 } },
        {
          text: String(groupNo),
          font: { name: "Arial", size: 10, bold: true },
        },
        { text: ".", font: { name: "Arial", size: 10 } },
      ],
    },
    { bold: false },
  );

  const headerRow = 9;
  const headerCols = [
    {
      range: `A${headerRow}:C${headerRow}`,
      text: "Auction No.",
      oneLine: true,
    },
    { range: `D${headerRow}:H${headerRow}`, text: "Date of Auction" },
    { range: `I${headerRow}`, text: "Lot No." },
    { range: `J${headerRow}:K${headerRow}`, text: "Name" },
    { range: `L${headerRow}`, text: "Prize Amount Rs." },
    { range: `M${headerRow}:N${headerRow}`, text: "Office Commission Rs." },
    { range: `O${headerRow}`, text: "Dividend Declaration Rs." },
    {
      range: `P${headerRow}:Q${headerRow}`,
      text: "Dividend to each member Rs.",
    },
  ];
  headerCols.forEach(({ range, text, oneLine }) => {
    const opts = {
      bold: true,
      border: thinBorder,
      align: oneLine ? centerOneLine : centerWrap,
    };
    if (range.includes(":")) {
      mergeAndSet(range, text, opts);
    } else {
      setCell(range, text, opts);
    }
  });

  const DATA_START_ROW = 10;
  let row = DATA_START_ROW;

  let sumDividendDeclaration = 0; // column O
  let sumDividendPerMember = 0; // column P:Q

  auctions.forEach((entry, index) => {
    ws.getRow(row).height = 35.1 + PADDING.dataRowExtra;

    const dividendDeclaration = Number(entry.dividendDeclaration || 0);
    const dividendPerMember = Number(entry.dividendPerMember || 0);

    sumDividendDeclaration += dividendDeclaration;
    sumDividendPerMember += dividendPerMember;

    mergeAndSet(`A${row}:C${row}`, entry.auctionNo ?? index + 1, {
      border: thinBorder,
    });
    mergeAndSet(
      `D${row}:H${row}`,
      entry.auctionDate ? moment(entry.auctionDate).format("DD-MM-YYYY") : "",
      { border: thinBorder },
    );
    setCell(`I${row}`, entry.tktNo ?? "", { border: thinBorder });

    mergeAndSet(`J${row}:K${row}`, entry.name ?? "", {
      align: leftPad,
      border: thinBorder,
    });

    setCell(`L${row}`, Number(entry.prizeAmount || 0), {
      align: rightPad,
      border: thinBorder,
      format: numFmt,
    });
    mergeAndSet(`M${row}:N${row}`, Number(entry.officeCommission || 0), {
      align: rightPad,
      border: thinBorder,
      format: numFmt,
    });
    setCell(`O${row}`, dividendDeclaration, {
      align: rightPad,
      border: thinBorder,
      format: numFmt,
    });
    mergeAndSet(`P${row}:Q${row}`, dividendPerMember, {
      align: rightPad,
      border: thinBorder,
      format: numFmt,
    });

    row += 1;
  });

  const DATA_END_ROW = row - 1;

  // ---------------------------------------------------------------
  // Total row - real SUM formulas
  // ---------------------------------------------------------------
  const totalRow = row;
  ws.getRow(totalRow).height = 39.75 + PADDING.totalRowExtra;

  mergeAndSet(`A${totalRow}:K${totalRow}`, "Total :", {
    bold: true,
    align: rightPad,
    border: thinBorder,
  });
  setCell(
    `L${totalRow}`,
    { formula: `SUM(L${DATA_START_ROW}:L${DATA_END_ROW})` },
    { bold: true, align: rightPad, border: thinBorder, format: numFmt },
  );
  mergeAndSet(
    `M${totalRow}:N${totalRow}`,
    { formula: `SUM(M${DATA_START_ROW}:M${DATA_END_ROW})` },
    { bold: true, align: rightPad, border: thinBorder, format: numFmt },
  );
  setCell(
    `O${totalRow}`,
    {
      formula: `SUM(O${DATA_START_ROW}:O${DATA_END_ROW})`,
      result: sumDividendDeclaration,
    },
    { bold: true, align: rightPad, border: thinBorder, format: numFmt },
  );
  mergeAndSet(
    `P${totalRow}:Q${totalRow}`,
    {
      formula: `SUM(P${DATA_START_ROW}:P${DATA_END_ROW})`,
      result: sumDividendPerMember,
    },
    { bold: true, align: rightPad, border: thinBorder, format: numFmt },
  );

  // ---------------------------------------------------------------
  // Round Off row
  //   Round Off = (duration x total Dividend-to-each-member)
  //               - total Dividend Declaration
  //   Shows "Nil" when the difference is 0
  // ---------------------------------------------------------------
  const durationNum = Number(duration || 0);
  const roundOffValue =
    Math.round(
      (sumDividendDeclaration - durationNum * sumDividendPerMember) * 100,
    ) / 100;

  //   const roundOffValue =
  //     Math.round(
  //       (sumDividendDeclaration - durationNum * sumDividendPerMember) * 100,
  //     ) / 100;

  const roundOffExpr = `ROUND(O${totalRow}-${durationNum}*P${totalRow},2)`;
  const roundOffRow = totalRow + 1;
  ws.getRow(roundOffRow).height = 28.5;
  mergeAndSet(`C${roundOffRow}:F${roundOffRow}`, "Round Off Rs   ", {
    align: centerWrap,
  });
  mergeAndSet(
    `G${roundOffRow}:J${roundOffRow}`,
    {
      formula: `IF(${roundOffExpr}=0,"Nil",${roundOffExpr})`,
      result: roundOffValue === 0 ? "Nil" : roundOffValue,
    },
    { align: centerWrap, format: decimalFmt },
  );

  const certifiedRow = roundOffRow + 1;
  ws.getRow(certifiedRow).height = 22.5;
  mergeAndSet(
    `B${certifiedRow}:Q${certifiedRow}`,
    "Certified that the above particulars are the true extract of the Auction Minutes.",
    { align: { horizontal: "center", vertical: "top", wrapText: true } },
  );

  const verifiedRow = certifiedRow + 1;
  ws.getRow(verifiedRow).height = 18.0;
  mergeAndSet(`A${verifiedRow}:Q${verifiedRow}`, "VERIFIED", { bold: true });

  // ---------------------------------------------------------------
  // Signature block
  // ---------------------------------------------------------------
  const authOfficerStartRow = verifiedRow + 1;
  const assistantStartRow = authOfficerStartRow + 1;

  ws.getRow(authOfficerStartRow).height = 20.25;
  ws.getRow(authOfficerStartRow + 1).height = 14.1;

  mergeAndSet(
    `N${authOfficerStartRow}:Q${authOfficerStartRow + 1}`,
    "AUTHORISED OFFICER",
    {
      bold: true,
      align: {
        horizontal: "right",
        vertical: "bottom",
        wrapText: true,
        indent: PADDING.numberIndent,
      },
    },
  );

  mergeAndSet(`D${assistantStartRow}:I${assistantStartRow + 1}`, "ASSISTANT", {
    bold: true,
  });

  return workbook;
}

export async function generateAuctionStatementExcel(
  apiData,
  formData,
  returnBlob = false,
) {
  const mappedAuctions = (apiData?.data || [])?.map((entry) => ({
    auctionNo: entry?.auction_no,
    auctionDate: entry?.auction_date ?? "",
    tktNo: entry?.lot_no ?? "",
    name: entry?.full_name ?? "",
    prizeAmount: entry?.prize_amount ?? 0,
    officeCommission: entry?.company_commission ?? 0,
    dividendDeclaration: entry?.net_dividend ?? 0,
    dividendPerMember: entry?.dividend_per_person ?? 0,
  }));

  // Load the imported logo (URL -> ArrayBuffer)
  const logo = await loadLogo(logoImage);

  const workbook = await buildAuctionStatementWorkbook({
    formNo: "82",
    companyName: "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD",
    companyAddress: "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001",
    companyPhone: "Ph. 04364 - 223132, 223360",
    chitAgreementNo: apiData?.registration_no ?? "",
    chitAgreementDate: apiData?.registration_date
      ? moment(apiData.registration_date).format("DD-MM-YYYY")
      : "",
    toDate: moment(apiData?.to_date).format("DD-MM-YYYY") ?? "",
    monthlyAmount: apiData?.monthly_due ?? "",
    groupNo: apiData?.chit_id ?? "",
    duration: apiData?.duration ?? 0,
    auctions: mappedAuctions,
    logo,
  });

  // Browser-side output: ArrayBuffer -> Blob
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  if (returnBlob) {
    return { success: true, data: { blob, type: "xlsx" } };
  }

  const filename = `AuctionStatement_${formData?.chit_id || ""}_${new Date()
    .toLocaleDateString("en-IN")
    .replace(/\//g, "-")}.xlsx`;

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return { success: true };
}
