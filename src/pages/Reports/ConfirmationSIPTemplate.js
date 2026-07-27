import logoImage from "../../components/assets/Images/xlsLogo.png";

export const generateConfirmationSIPTemplate = (data, formData = {}) => {
  const candidateArray = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
      ? data.data
      : null;

  const lotNoOnly = formData?.lot_no
    ? String(formData.lot_no).split(" - (")[0].trim()
    : formData?.lot_no;

  let rawItem;

  if (candidateArray) {
    rawItem =
      candidateArray.find(
        (r) => r.chit_id === formData?.chit_id && r.lot_no === lotNoOnly,
      ) || {};

    if (Object.keys(rawItem).length === 0) {
      console.error(
        "[generateConfirmationSIPTemplate] No matching applicant found! Available chit_id/lot_no pairs:",
        candidateArray.map((r) => ({ chit_id: r.chit_id, lot_no: r.lot_no })),
      );
    }
  } else {
    rawItem = data || {};
  }

  console.log("rawItem..", rawItem);

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "-";
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    return `${day}-${month}-${d.getFullYear()}`;
  };

  const formatText = (value) =>
    value
      ? value.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
      : "-";

  const mapped = {
    date: formatDate(new Date()),

    recipientName: rawItem.full_name || "-",
    recipientRelation: "s/o",
    recipientFatherName: "-",
    recipientAddress1: rawItem.address || "-",
    recipientAddress2: "",
    recipientCity: rawItem.city || "-",
    recipientPincode: rawItem.pincode ?? "-",

    chitValue: rawItem.chit_amount ?? "-",
    groupNo: rawItem.lot_no || "-",
    chitNo: rawItem.chit_id || "-",
    prizeAmount: rawItem.prize_amount ?? "-",
    futureDues: rawItem.future_due ?? "-",

    monthly: rawItem.monthly_income || "-",
    subjectSuffix: formatText(rawItem.surety_type),

    consentLetterDate: formatDate(rawItem.applicant_created_date),

    // ── Body ──────────────────────────────────────────────────────────────
    declaredDate: formatDate(rawItem.winning_date),
    branchName: rawItem.branch || formData?.branch || "-",

    incidentalCharge: "-",
    cgstIncidental: "-",
    sgstIncidental: "-",
    totalIncidental: "-",
    cgstAmount: "-",
    sgstAmount: "-",
    totalGst: "-",

    // ── Signatory (static, unrelated to applicant data) ──────────────────
    signatoryName: "V.BALAMURUGAN",
    signatoryDesignation: "ASST. GENL. MANAGER",
    signatoryDept: "PAYMENT",

    // ── Copy to ───────────────────────────────────────────────────────────
    copyBranch: rawItem.branch || formData?.branch || "-",

    // ── Logo ──────────────────────────────────────────────────────────────
    logoUrl: logoImage,
  };

  const {
    date = "-",
    recipientName = "-",
    recipientRelation = "s/o",
    recipientFatherName = "-",
    recipientAddress1 = "-",
    recipientAddress2 = "",
    recipientCity = "-",
    recipientPincode = "-",
    monthly = "-",
    groupNo = "-",
    chitNo = "-",
    chitValue = "-",
    prizeAmount = "-",
    futureDues = "-",
    subjectSuffix = "-",
    consentLetterDate = "-",
    declaredDate = "-",
    branchName = "-",
    incidentalCharge = "-",
    cgstIncidental = "-",
    sgstIncidental = "-",
    totalIncidental = "-",
    cgstAmount = "-",
    sgstAmount = "-",
    totalGst = "-",
    signatoryName = "V.BALAMURUGAN",
    signatoryDesignation = "ASST. GENL. MANAGER",
    signatoryDept = "PAYMENT",
    copyBranch = "-",
    logoUrl = logoImage,
  } = mapped;

  const subjectLine = `Monthly Rs. ${monthly} / Group ${groupNo} /Chit No. ${chitNo} / Chit Value Rs. ${chitValue}/- Prize amount Rs. ${prizeAmount}/- Future dues Rs. ${futureDues}/- ${subjectSuffix}`;

  // ── ✅ Build the body BEFORE the return, so it can be interpolated below ──
  const suretyBody =
    rawItem.surety_type === "personal_surety"
      ? `
      <div class="body-para">
        We are pleased to inform that you have been declared as a prized subscriber on ${declaredDate}.
      </div>

      <div class="body-para">
        As per your above assurance letter, kindly furnish the proposals for
        3 employee sureties (non-family members) from Government Service or
        Banking Service through our ${branchName} branch office along with pay
        certificates and ID Proofs with the following conditions.
      </div>

      <div class="body-para">
        <ol>
          <li>Each surety should draw above Rs.30,000/- as net salary per month.</li>
          <li>They must have no other liability in our Corporation and their salary certificates must bear gross and net salary with attestation.</li>
          <li>The age of the sureties should not exceed 50 years and service should be more than 3 years.</li>
          <li>Xerox copy of house tax receipt, if available, for subscriber and sureties.</li>
        </ol>
      </div>

      <div class="body-para">
        You are requested to contact our ${branchName} branch and obtain the
        necessary proposal forms on payment of incidental charges.
      </div>
    `
      : `
      <div class="body-para">
        With reference to the above, we wish to inform your goodself that you
        have been declared as a prized subscriber on ${declaredDate}.
      </div>

      <div class="body-para">
        Hence you are requested to contact our ${branchName} branch obtain the
        proposals for yourself and furnish the same through our
        ${branchName} branch after fulfilling our requirements in the said
        forms along with request letter from the subscriber to invest the
        future dues in Secure Investment Plan (S.I.P).
      </div>

      <div class="body-para">
        Further you are requested to remit incidental charges
        Rs.${incidentalCharge}/- and CGST 9% Rs.${cgstIncidental}/-
        & SGST 9% Rs.${sgstIncidental}/- Total Rs.${totalIncidental}/-.
      </div>

      <div class="body-para">
        You are also liable to pay CGST 9% Rs.${cgstAmount}/- &
        SGST 9% Rs.${sgstAmount}/-. Total Rs.${totalGst}/-.
      </div>
    `;

  const refSection =
    rawItem.surety_type === "own_signature"
      ? `
      <tr>
        <td class="label-col"><strong>Ref</strong></td>
        <td class="colon-col">:</td>
        <td class="value-col">
          1. Your requisition letter dt. ${consentLetterDate}<br/>
          2. Auction confirmation letter dt. ${declaredDate}
        </td>
      </tr>
    `
      : `
      <tr>
        <td class="label-col"><strong>Ref</strong></td>
        <td class="colon-col">:</td>
        <td class="value-col">
          Your consent letter dt. ${consentLetterDate}
        </td>
      </tr>
    `;

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Times New Roman', Times, serif;
      background: #fff;
      color: #000;
      font-size: 13px;
      line-height: 1.6;
    }

    .page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      padding: 18mm 20mm 18mm 20mm;
      background: #fff;
    }

    /* ── HEADER ── */
    .header {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 6px;
    }

    .logo-wrap img {
      width: 70px;
      height: 70px;
      object-fit: contain;
    }

    .logo-placeholder {
      width: 70px;
      height: 70px;
      border: 1px solid #ccc;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 9px;
      color: #aaa;
      text-align: center;
    }

    .header-text {
      flex: 1;
      text-align: center;
    }

    .corp-name {
      font-size: 15px;
      font-weight: 700;
      color: #000;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }

    .corp-detail {
      font-size: 11.5px;
      color: #000;
      line-height: 1.7;
    }

    /* ── DATE LINE ── */
    .date-line {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 10px;
      font-size: 13px;
    }

    .date-line .ps {
      font-weight: 700;
    }

    /* ── RECIPIENT ── */
    .recipient {
      margin-top: 20px;
      font-size: 13px;
      font-weight: 700;
      line-height: 1.8;
    }

    /* ── SALUTATION ── */
    .salutation {
      margin-top: 16px;
      font-size: 13px;
      font-weight: 700;
    }

    /* ── SUB REF TABLE ── */
    .sub-ref-table {
      width: 100%;
      margin-top: 14px;
      border-collapse: collapse;
      font-size: 13px;
    }

    .sub-ref-table td {
      vertical-align: top;
      padding: 3px 0;
    }

    .sub-ref-table .label-col {
      font-weight: 700;
      width: 70px;
      white-space: nowrap;
    }

    .sub-ref-table .colon-col {
      width: 20px;
      text-align: center;
    }

    .sub-ref-table .value-col {
      line-height: 1.6;
    }

    /* ── BODY PARAGRAPHS ── */
    .body-para {
      margin-top: 16px;
      font-size: 13px;
      line-height: 1.7;
      text-align: justify;
    }

    /* ── SIGNATURE ── */
    .sign-section {
      margin-top: 30px;
      font-size: 13px;
    }

    .sign-section .thanks {
      margin-bottom: 4px;
    }

    .sign-img {
      margin-top: 8px;
      margin-bottom: 2px;
      font-style: italic;
      font-size: 14px;
      font-family: 'Brush Script MT', cursive;
      color: #000;
    }

    .sign-name {
      font-weight: 700;
      margin-top: 4px;
    }

    .sign-desig {
      font-weight: 700;
    }

    .sign-dept {
      font-size: 12px;
    }

    /* ── COPY LINE ── */
    .copy-line {
      margin-top: 24px;
      font-size: 12.5px;
    }

    /* ── NOTE ── */
    .note-section {
      margin-top: 12px;
      font-size: 12.5px;
      display: flex;
      gap: 8px;
      align-items: flex-start;
    }

    .note-label {
      font-weight: 700;
      white-space: nowrap;
      min-width: 48px;
    }

    .note-text {
      font-weight: 700;
    }

    /* ── DIVIDER ── */
    .divider {
      border: none;
      border-top: 1px solid #000;
      margin: 10px 0;
    }
  </style>
</head>
<body>
<div class="page">

  <!-- ── HEADER ── -->
  <div class="header">
    <div class="logo-wrap">
      ${
        logoUrl
          ? `<img src="${logoUrl}" alt="MFC Logo" />`
          : `<div class="logo-placeholder">MFC<br/>Logo</div>`
      }
    </div>
    <div class="header-text">
      <div class="corp-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
      <div class="corp-detail">
        13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu<br/>
        GSTIN T.N:33AAACT2594F1ZH,PDY34AAACT2594F1ZH<br/>
        Ph. 04364 - 223132, 223360 &nbsp;&nbsp; CIN:U65991TN1947PLC001646
      </div>
    </div>
  </div>

  <hr class="divider"/>

  <!-- ── DATE LINE ── -->
  <div class="date-line">
    <span class="ps"><strong>Ps.</strong></span>
    <span>${date}</span>
  </div>

  <!-- ── RECIPIENT ── -->
  <div class="recipient">
    ${recipientName},<br/>
    ${recipientRelation} ${recipientFatherName},<br/>
    ${recipientAddress1},<br/>
    ${recipientAddress2 ? recipientAddress2 + ",<br/>" : ""}
    ${recipientCity} - ${recipientPincode}.
  </div>

  <!-- ── SALUTATION ── -->
  <div class="salutation">Sir/Madam,</div>

  <!-- ── SUB & REF ── -->
  <table class="sub-ref-table">
    <tr>
      <td class="label-col"><strong>Sub</strong></td>
      <td class="colon-col">:</td>
      <td class="value-col">${subjectLine}</td>
    </tr>
     ${refSection}
  </table>

  <!-- ── BODY ── -->
  ${suretyBody}

  <!-- ── SIGNATURE ── -->
  <div class="sign-section">
    <div class="thanks">Thanking you,</div>
    <div class="thanks">Yours faithfully,</div>
    <div class="sign-img">V - Mugun</div>
    <div class="sign-name">(${signatoryName})</div>
    <div class="sign-desig">${signatoryDesignation}</div>
    <div class="sign-dept">(${signatoryDept})</div>
  </div>

  <!-- ── COPY LINE ── -->
  <div class="copy-line">
    Copy to The Branch Head, &nbsp; ${copyBranch} branch. &nbsp; Contact the party and Obtain the above particulars &amp; submit to HO.
  </div>

  <!-- ── NOTE ── -->
  <div class="note-section">
    <span class="note-label">Note:</span>
    <span class="note-text">
      Please furnish the subscriber mobile Nos/phone nos. while sending the payment proposals FormNo.6 &amp; 6A without fail. If not payment process withhold.
    </span>
  </div>

</div>
</body>
</html>`;
};

export default generateConfirmationSIPTemplate;
