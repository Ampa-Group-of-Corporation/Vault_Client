import ExcelJS from "exceljs";
import logoImage from "../../components/assets/Images/xlsLogo.png";
import Signature from "../../components/assets/Signature.jpg";
import Helpers from "../../utills/Helpers";

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return "-";
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${d.getFullYear()}`;
};

const resolveItemsForData = (data, formData = {}) => {
  const lotNoOnly = formData?.lot_no
    ? String(formData.lot_no).split(" - (")[0].trim()
    : formData?.lot_no;

  if (formData?.chit_id && lotNoOnly) {
    const match = data?.find(
      (r) => r.chit_id === formData.chit_id && r.lot_no === lotNoOnly,
    );
    return match ? [match] : [];
  }

  return data || [];
};

const incidentalChargeAmounts = (ctx) =>
  ctx.is_igst
    ? `Rs. ${ctx.incidentalCharge}/- and IGST 18% Rs. ${ctx.igstIncidental}/- Total Rs. ${ctx.totalIncidental}/-`
    : `Rs. ${ctx.incidentalCharge}/- and CGST 9% Rs. ${ctx.cgstIncidental}/- & SGST 9% Rs. ${ctx.sgstIncidental}/- Total Rs. ${ctx.totalIncidental}/-`;

const commissionAmounts = (ctx) =>
  ctx.is_igst
    ? `You are also liable to pay IGST 18% Rs.${ctx.totalGst}/-. Total Rs.${ctx.totalGst}/- as per Central Government Notification.`
    : ` You are also liable to pay CGST 9% Rs.${ctx.cgstAmount}/- &
        SGST 9% Rs.${ctx.sgstAmount}/-. Total Rs.${ctx.totalGst}/- as per Central Government Notification .`;

const getSuretyKey = (rawItem) => {
  const {
    surety_type,
    property_type,
    personal_surety_type,
    other_surety_type,
    sufficient_amt,
    building_form,
  } = rawItem;
  if (sufficient_amt === "yes") return `sufficient_amt:${sufficient_amt}`;
  if (surety_type === "property_security" && building_form === "yes")
    return `building_form:${building_form}`;
  if (surety_type === "property_security")
    return `property_security:${property_type}`;
  if (surety_type === "personal_surety")
    return `personal_surety:${personal_surety_type}`;
  if (surety_type === "others") return `others:${other_surety_type}`;
  return "default";
};

const SUBJECT_SUFFIX_MAP = {
  "others:sip_guarenty": "declared prized subscriber -- SIP Guarantee - reg.",
  "others:own_signature": "Own Signature -- reg.",
  "others:lic_policy": "Payment of Prize amount -- LIC Policy security - reg.",
};

const getSubjectSuffix = (rawItem) => {
  if (rawItem.sufficient_amt === "yes") {
    return "Payment of Prize amount -- sufficient security requested -- reg.";
  }
  if (rawItem.building_form === "yes") {
    return "declared prized -- required documents -- requested - reg.";
  }
  if (rawItem.surety_type === "personal_surety") {
    return "declared prized subscriber -- personal surety - reg.";
  }
  const key = getSuretyKey(rawItem);
  return SUBJECT_SUFFIX_MAP[key] || "declared prized subscriber - reg.";
};

/* ------------------------------------------------------------------ */
/*  Body content, as PLAIN PARAGRAPHS instead of HTML strings.         */
/*  Each builder returns { paragraphs: string[], documentList?: string[] } */
/* ------------------------------------------------------------------ */

const SURETY_BODY_BUILDERS = {
  "sufficient_amt:yes": (ctx) => ({
    paragraphs: [
      `With reference to the above, we are very much glad to inform your goodself that you have been declared as a prized subscriber on ${ctx.declaredDate}.`,
      `You have assured to furnish ${ctx.surety_type} at the time of joining the chit.`,
      `In this connection you may please visit our ${ctx.branchName} branch and furnish the appropriate and sufficient surety as requested by branch official to receive the prize amount as early as possible.`,
      `Awaiting your early response in this regard.`,
      `Further you are requested to contact our ${ctx.branchName} branch to remit incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.`,
    ],
  }),

  "building_form:yes": (ctx) => ({
    paragraphs: [
      `We are pleased to inform you that you have been declared as a prized subscriber on ${ctx.declaredDate}.`,
      `As per your assurance letter cited, kindly furnish the following documents and other connected records through our branch office ${ctx.branchName} along with Income particulars`,
    ],
    documentList: [
      "Building photo (to be signed by the owner of the property on the backside of the photo) of terraced/tiled/partly tiled/ partly terraced.",
      "Original documents of the proposed builtup terraced house property",
      "Prior documents of the proposed property furnished by the vendor, sale deed/gift deed/settlement deed/Will etc.",
      "Patta in the name of the property owner",
      "Latest house tax receipt, Latest Electricity consumption receipt in the name of house owner",
      "Latest water tax receipt in the name of house owner",
      "Encumbrance certificate from 1.1.2012 to uptodate & guideline value report",
      "Valuation certificate of the house property from an approved Engineer",
      "Approved layout plan, Approved building plan",
      "The property should be unencumbered and situated at Municipal/Corporation limit.",
      "Consent letter to be obtained from the owner of the property about his/her willingness to furnish the property as security along with list of documents in duplicate.",
    ],
    trailingParagraphs: [
      `After obtaining the legal opinion and our satisfaction we shall send a draft security bond enabling you to register it as first charge to the future dues in favour of our Corporation. Please consultation with our branch office`,
      `Further you are requested to remit incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.`,
    ],
  }),

  "property_security:house_property": (ctx) => ({
    paragraphs: [
      `With reference to the above, we wish to inform your goodself that you have been declared as a prized subscriber in the above chit on ${ctx.declaredDate}.`,
      `As per your above assurance letter you are requested to furnish the proposed builtup terraced house property building photo and be it attested with date by the owner of the property with details of measurement of whole property with valuation certificate, Govt. Guideline value and current house tax receipt through our branch office ${ctx.branchName} as a preliminary steps to consider the proposed property as security.`,
      `Hence you are requested to send only building photo, valuation certificate, Govt. Guideline value and current house tax receipt at an early date. On perusal of the building photo, if it is found suitable and sufficient, the original documents and other details will be called for, for obtaining legal opinion and proceed further.`,
      `Further you are requested to remit the Incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.`,
    ],
  }),

  "property_security:vacant_site": (ctx) => ({
    paragraphs: [
      `With reference to the above, we wish to inform your goodself that you have been declared as prized subscriber on ${ctx.declaredDate}.`,
      `With reference to the above, as a special case, your request has been considered to furnish the said vacant site property owned by yourself as security for the above chit liability as ${Helpers.transformString(ctx.rawItem.property_value)} without registration furnishing on Rs.200/- General Stamp Paper as Ist charge.`,
      `Hence kindly contact our ${ctx.branchName} branch and furnish the following Vacant Site documents and other connected records along with proposals for yourself and your surety along with Income particulars as early to proceed in this regard.`,
    ],
    documentList: [
      "Vacant site photo",
      "Original documents of the proposed property",
      "Prior original documents of the proposed property",
      "EC from 1.1.2012 to up to date",
      "Approved layout",
      "Patta in the name of the property owner",
      "Land tax receipt",
      "U.L.T. Certificate",
      "Guideline printout copy",
      "Consent letter about the willingness to furnish property as security along with list of documents in duplicate",
    ],
    trailingParagraphs: [
      `On receipt of the above documents and after obtaining legal opinion from our Advocate with our satisfaction, we shall proceed in this regard.`,
      `Further you are requested to remit the Incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.`,
    ],
  }),

  "personal_surety:employee_surety": (ctx) => ({
    paragraphs: [
      `We are pleased to inform that you have been declared as a prized subscriber on ${ctx.declaredDate}.`,
      `As per your above assurance letter, kindly furnish the proposals for ${ctx.rawItem.no_of_guarantee} employee sureties (non-family members) from Government Service or Banking Service through our ${ctx.branchName} branch office along with pay certificates and ID Proofs with the following conditions.`,
    ],
    documentList: [
      `Each surety should draw above Rs. ${ctx.rawItem.monthly_income}/- as net salary per month.`,
      "They must have no other liability in our Corporation and their salary certificates must bear gross and net salary with attestation.",
      "The age of the sureties should not exceed 50 years and service should be more than 3 years.",
      "Xerox copy of house tax receipt, if available, for subscriber and sureties.",
    ],
    trailingParagraphs: [
      `You are requested to contact our ${ctx.branchName} branch where you can get necessary proposals forms on payment of incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.`,
    ],
  }),

  "personal_surety:business_surety": (ctx) => ({
    paragraphs: [
      `With reference to the above, we wish to inform your goodself that you have been declared as a prized subscriber in the above chit on ${ctx.declaredDate}.`,
      `Hence you are requested as per your above assurance letter furnish ${ctx.rawItem.no_of_guarantee} IT Assessee (non-family members) with Annual Income of above Rs. ${ctx.rawItem.annual_salary}/- sureties along with business records with latest IT statements, Pan Card, I.D.Proof, Profit and Loss Account statements, Sales Tax assessment for yourself and your sureties at our ${ctx.branchName} branch so as to proceed in this regard.`,
      `Further kindly contact our ${ctx.branchName} branch and obtain the proposal forms for yourself and your proposed ${ctx.rawItem.no_of_guarantee} sureties and furnish the same after fulfil our requirements in the prescribed forms.`,
      `Further you are requested to remit incidental charges of ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.`,
    ],
  }),

  "personal_surety:spouse_surety": (ctx) => ({
    paragraphs: [
      `With reference to the above, we wish to inform your goodself that you have been declared as a prized subscriber on ${ctx.declaredDate}.`,
      `Hence you are requested to contact our ${ctx.branchName} branch obtain the proposals for yourself and your Husband/Wife/Son furnish the same through our ${ctx.branchName} branch after fulfill our requirement in the said forms with ID Proof along with Income particulars so as to proceed in this regard`,
      `Further you are requested to remit incidental charges of ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.`,
    ],
  }),

  "others:own_signature": (ctx) => ({
    paragraphs: [
      `We are pleased to inform that you have been declared as a prized subscriber on ${ctx.declaredDate}.`,
      `With reference to the above, your request has been considered to furnish on your own signature for the above chit liability.`,
      `Hence you are requested to contact our ${ctx.branchName} branch obtain the proposals for yourself and furnish the same through our ${ctx.branchName} branch after fulfill our requirements in the said form requirements in the said form along with I.D.Proof, Business Records and Income particulars to so as to proceed in this regard.`,
      `You are requested to contact our ${ctx.branchName} branch where you can get necessary proposals forms on payment of incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.`,
    ],
  }),

  "others:lic_policy": (ctx) => ({
    paragraphs: [
      `We are pleased to inform your goodself that you have been declared as a prized subscriber on ${ctx.declaredDate}.`,
      `We have consisdered the LIC Policy Assignment as security for your above chit liability as per your consent letter.`,
      `Hence you are requested to furnish the xerox copy of LIC Policy and Original Surrender Value Certificate through our ${ctx.branchName} branch for our perusal and further process.`,
      `Further you are requested to contact our ${ctx.branchName} branch to remit incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.`,
    ],
  }),
};

const DEFAULT_SURETY_BODY = (ctx) => ({
  paragraphs: [
    `With reference to the above, we wish to inform your goodself that you have been declared as a prized subscriber on ${ctx.declaredDate}.`,
    `Hence you are requested to contact our ${ctx.branchName} branch obtain the proposals for yourself and furnish the same through our ${ctx.branchName} branch after fulfill our requirements in the said forms along with request letter from the subscriber to invest the future dues in Secure Investment Plan (S.I.P) for MFC security, xerox copy of Self attestation with Chit application, PAN card and Aadhaar card so as to proceed in this regard.`,
    `Further you are requested to contact our ${ctx.branchName} branch to remit incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.`,
  ],
});

const getSuretyBody = (rawItem, ctx) => {
  const builder = SURETY_BODY_BUILDERS[getSuretyKey(rawItem)];
  return (builder || DEFAULT_SURETY_BODY)(ctx);
};

const getRefLines = (rawItem, ctx) => {
  if (
    (rawItem.surety_type === "others" &&
      rawItem.other_surety_type === "own_signature") ||
    rawItem?.sufficient_amt === "yes"
  ) {
    return [
      `1. Your requisition letter dt. ${ctx.consentLetterDate}`,
      `2. Auction confirmation letter dt. ${ctx.declaredDate}`,
    ];
  }
  return [`Your consent letter dt. ${ctx.consentLetterDate}`];
};

const getMiniNoteLine = (rawItem, ctx) => {
  const key = getSuretyKey(rawItem);
  if (rawItem.sufficient_amt === "yes") {
    return `Copy to The Branch Head, ${ctx.branchName} branch. Please obtain the appropriate and sufficient security particulars to satisfy our payment criteria and submit to HO.`;
  }
  if (rawItem.building_form === "yes") {
    return `Copy to: The Branch Head, ${ctx.branchName} branch. Obtain the above documents and particular and submit to HO along with your Inspection Report.`;
  }
  if (key === "property_security:house_property") {
    return `Copy to The Branch Head, ${ctx.copyBranch} branch. Contact the party and Obtain the above particulars & submit to HO with branch value property assessment.`;
  }
  if (key === "property_security:vacant_site") {
    return `Copy to The Branch Head, ${ctx.branchName} branch. Obtain the above documents and particular and submit to HO along with your inspection report.`;
  }
  return `Copy to The Branch Head, ${ctx.copyBranch} branch. Contact the party and Obtain the above particulars & submit to HO.`;
};

const getNoteLine = (rawItem) => {
  const key = getSuretyKey(rawItem);
  if (rawItem.sufficient_amt === "yes") {
    return "NACH Mandate with letter, Blank cheque with letter & Bank pass book first page xerox copy are must for all payment proposals. Please furnish the subscriber/sureties mobile Nos/phone nos. while sending the payment proposals FormNo.6 & 6A without fail. If not payment process withhold.";
  }
  if (rawItem.building_form === "yes") {
    return "Original E.C issued by Department (or) E.C apply through Registrar Office website which is contained Q.R.Code /Bar code with Digital signature.\nNACH Mandate with letter, Blank cheque with letter & Bank pass book first page xerox copy are must for all payment proposals.\nPlease furnish the Subscriber/Sureties Mobile No./Phone No. while sending the payment proposals F No.6 & F.No. 6A without fail.";
  }
  if (
    rawItem.surety_type === "others" &&
    rawItem.other_surety_type === "sip_guarantee"
  ) {
    return "Please furnish the subscriber mobile Nos/phone nos. while sending the payment proposals FormNo.6 & 6A without fail. If not payment process withhold.";
  }
  if (key === "property_security:vacant_site") {
    return "Original EC issued by Department (or) E.C apply through Registrar Office website which is contained Q.R.Code /Bar code with Digital signature.\nBlank cheque with letter & Bank pass book first page xerox copy are must for all payment proposals.";
  }
  return "NACH Mandate with letter, Blank cheque with letter & Bank pass book first page xerox copy are must for all payment proposals. Please furnish the subscriber/sureties mobile Nos/phone nos. while sending the payment proposals FormNo.6 & 6A without fail. If not payment process withhold.";
};

/* ------------------------------------------------------------------ */
/*  Sheet layout constants                                             */
/* ------------------------------------------------------------------ */

const TOTAL_COLS = 8; // A..H
const CHARS_PER_COL = 11; // rough char width per column at the font sizes used below
const FULL_WIDTH_CHARS = TOTAL_COLS * CHARS_PER_COL;

const colLetter = (n) => String.fromCharCode(64 + n); // 1 -> A

/** crude row-height estimate for wrapped text so nothing gets clipped */
const estimateHeight = (text, widthChars, lineHeight = 14) => {
  const lines = String(text)
    .split("\n")
    .reduce(
      (sum, line) => sum + Math.max(1, Math.ceil(line.length / widthChars)),
      0,
    );
  return Math.max(lineHeight, lines * lineHeight);
};

/* ------------------------------------------------------------------ */
/*  Worksheet builder for ONE record                                   */
/* ------------------------------------------------------------------ */

const fetchLogoBuffer = async () => {
  try {
    const res = await fetch(logoImage);
    return await res.arrayBuffer();
  } catch (e) {
    console.warn("SIP xlsx: could not load logo image", e);
    return null;
  }
};

const fetchSignBuffer = async () => {
  try {
    const res = await fetch(Signature);
    return await res.arrayBuffer();
  } catch (e) {
    console.warn("SIP xlsx: could not load logo image", e);
    return null;
  }
};

export const buildSIPWorksheet = async (
  workbook,
  rawItem = {},
  formData = {},
  sheetName,
) => {
  const { icCharges, sgst, cgst, total } = Helpers.getIncidentalCharges(
    rawItem?.chit_amount,
  );

  const mapped = {
    date: formatDate(new Date()),
    recipientName: rawItem.full_name || "-",
    recipientFatherName: rawItem.father_name,
    isGender:rawItem?.gender || "male",
    recipientRelation:
      rawItem.Salutation === "mrs"
        ? "W/o"
        : rawItem.Salutation === "mr"
          ? "S/o"
          : rawItem.Salutation === "miss"
            ? "D/o"
            : "",
    recipientAddress1: rawItem.address || "-",
    recipientCity: rawItem.city || "-",
    recipientPincode: rawItem.pincode ?? "-",
    chitValue: rawItem.chit_amount ?? "-",
    groupNo: rawItem.lot_no || "-",
    chitNo: rawItem.chit_id || "-",
    prizeAmount: rawItem.prize_amount ?? "-",
    futureDues: rawItem.future_due ?? "-",
    monthly: rawItem.ins_actual_due || "-",
    surety_type: rawItem.surety_type ?? "-",
    consentLetterDate: formatDate(rawItem.applicant_created_date),
    declaredDate: formatDate(rawItem.winning_date),
    branchName: rawItem.branch || "-",
    incidentalCharge: icCharges,
    cgstIncidental: sgst,
    sgstIncidental: cgst,
    totalIncidental: total,
    igstIncidental: Number(sgst) + Number(cgst),
    is_igst: rawItem.is_igst,
    cgstAmount: (Number(rawItem.company_commission) * 9) / 100,
    sgstAmount: (Number(rawItem.company_commission) * 9) / 100,
    totalGst: (Number(rawItem.company_commission) * 18) / 100,
    signatoryName: "V.BALAMURUGAN",
    signatoryDesignation: "ASST. GENL. MANAGER",
    signatoryDept: "PAYMENT",
    copyBranch: rawItem.branch || "-",
    SpouseName: rawItem.spouse_name || "-",
    isMarried: ["married", "widowed"].includes(rawItem.marital_status),
  };
  const ctx = { ...mapped, rawItem };

  const ws = workbook.addWorksheet(sheetName, {
    pageSetup: {
      paperSize: 9, // A4
      orientation: "portrait",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      margins: {
        left: 0.4,
        right: 0.4,
        top: 0.35,
        bottom: 0.35,
        header: 0.2,
        footer: 0.2,
      },
    },
    views: [{ showGridLines: false }],
  });

  // column widths -> roughly CHARS_PER_COL wide, uniform grid
  ws.columns = Array.from({ length: TOTAL_COLS }, () => ({
    width: CHARS_PER_COL,
  }));

  let row = 1;

  /* ---------- header: logo + corp name/detail ---------- */
  ws.mergeCells(`A${row}:B${row + 3}`); // logo block
  const logoBuffer = await fetchLogoBuffer();
  if (logoBuffer) {
    const imgId = workbook.addImage({ buffer: logoBuffer, extension: "png" });
    ws.addImage(imgId, {
      tl: { col: 0.15, row: row - 1 + 0.15 },
      ext: { width: 60, height: 60 },
    });
  }

  ws.mergeCells(`C${row}:H${row}`);
  const nameCell = ws.getCell(`C${row}`);
  nameCell.value = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
  nameCell.font = { bold: true, size: 13 };
  nameCell.alignment = { horizontal: "center", vertical: "middle" };
  ws.getRow(row).height = 18;
  row += 1;

  ws.mergeCells(`C${row}:H${row + 2}`);
  const detailCell = ws.getCell(`C${row}`);
  detailCell.value =
    "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu\n" +
    "GSTIN T.N:33AAACT2594F1ZH, PDY34AAACT2594F1ZH\n" +
    "Ph. 04364 - 223132, 223360   CIN:U65991TN1947PLC001646";
  detailCell.font = { size: 10 };
  detailCell.alignment = {
    horizontal: "center",
    vertical: "middle",
    wrapText: true,
  };
  ws.getRow(row).height = 14;
  ws.getRow(row + 1).height = 14;
  ws.getRow(row + 2).height = 14;
  row += 3;

  // divider
  for (let c = 1; c <= TOTAL_COLS; c++) {
    ws.getCell(row, c).border = { top: { style: "medium" } };
  }
  row += 1;

  /* ---------- date line ---------- */
  ws.getCell(`A${row}`).value = "Ps.";
  ws.getCell(`A${row}`).font = { bold: true, size: 12 };
  ws.mergeCells(`D${row}:H${row}`);
  const dateCell = ws.getCell(`D${row}`);
  dateCell.value = ctx.date;
  dateCell.alignment = { horizontal: "right" };
  ws.getRow(row).height = 16;
  row += 2;

  /* ---------- recipient ---------- */
  const recipientLines = [
    `${ctx.recipientName},`,
    `${ctx.recipientRelation} ${(ctx.isMarried && ctx.isGender === "female") ? ctx.SpouseName : ctx.recipientFatherName},`,
    `${ctx.recipientAddress1},`,
    `${ctx.recipientPincode}.`,
  ];
  recipientLines.forEach((line) => {
    ws.mergeCells(`A${row}:H${row}`);
    const c = ws.getCell(`A${row}`);
    c.value = line;
    c.font = { bold: true, size: 12 };
    c.alignment = { wrapText: true, vertical: "middle" };
    ws.getRow(row).height = estimateHeight(line, FULL_WIDTH_CHARS);
    row += 1;
  });
  row += 1;

  ws.mergeCells(`A${row}:H${row}`);
  ws.getCell(`A${row}`).value = "Sir/Madam,";
  ws.getCell(`A${row}`).font = { bold: true, size: 12 };
  row += 2;

  /* ---------- Subject / Ref table ---------- */
  const subjectSuffix = getSubjectSuffix(rawItem);
  const subjectLine = `Monthly Rs. ${ctx.monthly} / Group ${ctx.groupNo} / Chit No. ${ctx.chitNo} / Chit Value Rs. ${ctx.chitValue}/- Prize amount Rs. ${ctx.prizeAmount}/- Future dues Rs. ${ctx.futureDues}/- ${subjectSuffix}`;
  const commission = commissionAmounts(ctx);

  const writeLabelValueRow = (label, value) => {
    ws.getCell(`A${row}`).value = label;
    ws.getCell(`A${row}`).font = { bold: true, size: 12 };
    ws.getCell(`B${row}`).value = ":";
    ws.getCell(`B${row}`).alignment = { horizontal: "center" };
    ws.mergeCells(`C${row}:H${row}`);
    const vCell = ws.getCell(`C${row}`);
    vCell.value = value;
    vCell.alignment = { wrapText: true, vertical: "top" };
    vCell.font = { size: 12 };
    ws.getRow(row).height = estimateHeight(
      value,
      (TOTAL_COLS - 2) * CHARS_PER_COL,
    );
    row += 1;
  };

  writeLabelValueRow("Sub", subjectLine);
  getRefLines(rawItem, ctx).forEach((line, i) =>
    writeLabelValueRow(i === 0 ? "Ref" : "", line),
  );
  row += 1;

  /* ---------- body paragraphs ---------- */
  const writeParagraph = (text, { bold = false, italic = false } = {}) => {
    ws.mergeCells(`A${row}:H${row}`);
    const c = ws.getCell(`A${row}`);
    c.value = text;
    c.alignment = { wrapText: true, horizontal: "justify", vertical: "top" };
    c.font = { size: 12, bold, italic };
    ws.getRow(row).height = estimateHeight(text, FULL_WIDTH_CHARS);
    row += 1;
  };

  const writeDocumentList = (items) => {
    for (let i = 0; i < items.length; i += 2) {
      const left = items[i];
      const right = items[i + 1];
      ws.mergeCells(`A${row}:D${row}`);
      const lCell = ws.getCell(`A${row}`);
      lCell.value = `\u2022 ${left}`;
      lCell.alignment = { wrapText: true, vertical: "top" };
      lCell.font = { size: 11 };

      let h = estimateHeight(left, 4 * CHARS_PER_COL);
      if (right) {
        ws.mergeCells(`E${row}:H${row}`);
        const rCell = ws.getCell(`E${row}`);
        rCell.value = `\u2022 ${right}`;
        rCell.alignment = { wrapText: true, vertical: "top" };
        rCell.font = { size: 11 };
        h = Math.max(h, estimateHeight(right, 4 * CHARS_PER_COL));
      }
      ws.getRow(row).height = h;
      row += 1;
    }
    row += 1;
  };

  const body = getSuretyBody(rawItem, ctx);
  body.paragraphs.forEach((p) => writeParagraph(p));
  if (body.documentList) writeDocumentList(body.documentList);
  if (body.trailingParagraphs)
    body.trailingParagraphs.forEach((p) => writeParagraph(p));

  writeParagraph(
    `${commission}`,
  );
  row += 1;

  /* ---------- signature ---------- */
  ["Thanking you,", "Yours faithfully,"].forEach((line) => {
    ws.mergeCells(`A${row}:H${row}`);
    ws.getCell(`A${row}`).value = line;
    ws.getCell(`A${row}`).font = { size: 12 };
    row += 1;
  });

  const sginBuffer = await fetchSignBuffer();
  if (sginBuffer) {
    const imgId = workbook.addImage({ buffer: sginBuffer, extension: "png" });
    ws.addImage(imgId, {
      tl: { col: 0.15, row: row - 1 + 0.15 },
      ext: { width: 60, height: 60 },
    });
  }

  [sginBuffer].forEach((line) => {
    ws.mergeCells(`A${row}:H${row}`);
    ws.getCell(`A${row}`).value = line;
    row += 1;
  });
  row += 2;
  [
    [`(${ctx.signatoryName})`, { bold: true, size: 12 }],
    [ctx.signatoryDesignation, { bold: true, size: 12 }],
    [`(${ctx.signatoryDept})`, { size: 11 }],
  ].forEach(([text, font]) => {
    ws.mergeCells(`A${row}:H${row}`);
    ws.getCell(`A${row}`).value = text;
    ws.getCell(`A${row}`).font = font;
    row += 1;
  });
  row += 1;

  /* ---------- footer ---------- */
  const miniNote = getMiniNoteLine(rawItem, ctx);
  if (miniNote) {
    ws.mergeCells(`A${row}:H${row}`);
    const c = ws.getCell(`A${row}`);
    c.value = miniNote;
    c.font = { size: 10 };
    c.alignment = { wrapText: true };
    ws.getRow(row).height = estimateHeight(miniNote, FULL_WIDTH_CHARS);
    row += 1;
  }

  ws.getCell(`A${row}`).value = "Note:";
  ws.getCell(`A${row}`).font = { bold: true, size: 10 };
  ws.mergeCells(`B${row}:H${row}`);
  const noteCell = ws.getCell(`B${row}`);
  noteCell.value = getNoteLine(rawItem);
  noteCell.font = { bold: true, size: 10 };
  noteCell.alignment = { wrapText: true };
  ws.getRow(row).height = estimateHeight(
    noteCell.value,
    (TOTAL_COLS - 1) * CHARS_PER_COL,
  );
  row += 1;

  // print area = everything we used
  ws.pageSetup.printArea = `A1:H${row}`;

  return ws;
};

const safeSheetName = (item, index) => {
  const raw = `${item?.chit_id ?? "Sheet"}_${item?.lot_no ?? index + 1}`;
  return raw.replace(/[\\/?*\[\]:]/g, "-").slice(0, 31) || `Sheet${index + 1}`;
};

export const buildSIPWorkbook = async (items = [], formData = {}) => {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "MFC SIP Confirmation";
  workbook.created = new Date();

  const usedNames = new Set();
  for (let i = 0; i < items.length; i++) {
    let name = safeSheetName(items[i], i);
    while (usedNames.has(name)) name = `${name.slice(0, 28)}_${i}`;
    usedNames.add(name);
    // eslint-disable-next-line no-await-in-loop
    await buildSIPWorksheet(workbook, items[i], formData, name);
  }
  return workbook;
};

const buildFilename = (item, index, ext = "xlsx") => {
  const chitId = item?.chit_id ?? "";
  const lotNo = item?.lot_no || index + 1;

  if (item?.sufficient_amt === "yes")
    return `Confirmation Sufficient Security_${chitId}_${lotNo}.${ext}`;
  if (item?.building_form === "yes")
    return `Confirmation Building Form_${chitId}_${lotNo}.${ext}`;

  const filenameMap = {
    "property_security:house_property":
      "Confirmation House Property (Building)",
    "property_security:vacant_site": "Confirmation Vacant Site",
    "others:own_signature": "Confirmation Own Signature",
    "others:sip_guarantee": "Confirmation SIP",
    "others:lic_policy": "Confirmation LIC Policy",
    "personal_surety:employee_surety": "Confirmation Employee Surety",
    "personal_surety:spouse_surety": "Confirmation Husband Wife and Son Surety",
    "personal_surety:business_surety": "Confirmation IT Assessee Surety",
  };

  const key =
    item?.surety_type === "property_security"
      ? `property_security:${item?.property_type}`
      : item?.surety_type === "others"
        ? `others:${item?.other_surety_type}`
        : item?.surety_type === "personal_surety"
          ? `personal_surety:${item?.personal_surety_type}`
          : "";

  const prefix = filenameMap[key];
  return prefix
    ? `${prefix}_${chitId}_${lotNo}.${ext}`
    : `Confirmation_${chitId}_${lotNo}.${ext}`;
};

const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 3000);
};

export const previewConfirmationSIPXLSX = async (data, formData = {}) => {
  const items = resolveItemsForData(data, formData);
  if (items.length === 0) {
    alert("No matching records found to preview.");
    return { success: false, error: "No matching records found", blob: null };
  }
  try {
    const workbook = await buildSIPWorkbook(items, formData);
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetxml.sheet",
    });
    return { success: true, count: items.length, blob, workbook };
  } catch (error) {
    console.error("Error generating SIP preview workbook:", error);
    return { success: false, error: error.message, blob: null };
  }
};

export const printConfirmationSIPXLSX = async (data, formData = {}) => {
  const items = resolveItemsForData(data, formData);
  if (items.length === 0) {
    alert("No matching records found to print.");
    return { success: false, error: "No matching records found" };
  }
  try {
    const workbook = await buildSIPWorkbook(items, formData);
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetxml.sheet",
    });
    const filename = `SIP_Confirmation_Print_${Date.now()}.xlsx`;
    downloadBlob(blob, filename);
    return { success: true, count: items.length, filename };
  } catch (error) {
    console.error("Error generating SIP print workbook:", error);
    return { success: false, error: error.message };
  }
};

export const generateConfirmationPaymentExcel = async (data, formData = {}) => {
  try {
    const items = resolveItemsForData(data, formData);
    if (items.length === 0) {
      return { success: false, error: "No matching records found" };
    }

    const files = [];
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const workbook = new ExcelJS.Workbook();
      // eslint-disable-next-line no-await-in-loop
      await buildSIPWorksheet(workbook, item, formData, safeSheetName(item, i));
      // eslint-disable-next-line no-await-in-loop
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetxml.sheet",
      });
      const filename = buildFilename(item, i);
      downloadBlob(blob, filename);
      files.push({ chit_id: item?.chit_id, lot_no: item?.lot_no, filename });
    }
    return { success: true, count: files.length, files };
  } catch (error) {
    console.error("Error generating SIP confirmation XLSX(s):", error);
    return { success: false, error: error.message };
  }
};

export default generateConfirmationPaymentExcel;
