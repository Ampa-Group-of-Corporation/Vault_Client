import logoImage from "../../components/assets/Images/xlsLogo.png";
import Helpers from "../../utills/Helpers";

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

const getSIPStyles = () => `
  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: "Segoe UI", Arial, sans-serif;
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

  /* Each page after the first starts on a new printed sheet */
  .page + .page {
    page-break-before: always;
    break-before: page;
  }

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

  .date-line {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 10px;
    font-size: 13px;
  }

  .date-line .ps {
    font-weight: 600;
  }

  .recipient {
    margin-top: 20px;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.8;
  }

  .salutation {
    margin-top: 16px;
    font-size: 13px;
    font-weight: 600;
  }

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
    font-weight: 600;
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

  .body-para {
    margin-top: 16px;
    font-size: 13px;
    line-height: 1.7;
    text-align: justify;
  }
  
  .body-para-main {
    margin-top: 16px;
    font-size: 13px;
    line-height: 1.7;
    text-align: justify;
  }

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
    font-weight: 600;
    margin-top: 4px;
  }

  .sign-desig {
    font-weight: 600;
  }

  .sign-dept {
    font-size: 12px;
  }

  .copy-line {
    margin-top: 24px;
    font-size: 12.5px;
  }

  .note-section {
    font-size: 12.5px;
    display: flex;
    gap: 8px;
    align-items: flex-start;
  }

  .note-label {
    font-weight: 600;
    white-space: nowrap;
    min-width: 48px;
  }

  .note-text {
    font-weight: 600;
  }

  .divider {
    border: none;
    border-top: 1px solid #000;
    margin: 10px 0;
  }

  /* Preview-only toolbar (hidden automatically when printing) */
  .preview-toolbar {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    padding: 10px 20px;
    background: #f2f2f2;
    border-bottom: 1px solid #ccc;
    font-family: "Segoe UI", Arial, sans-serif;
  }

  .preview-toolbar button {
   font-family: "Segoe UI", Arial, sans-serif;
    font-size: 13px;
    padding: 7px 16px;
    border-radius: 4px;
    border: 1px solid #999;
    background: #fff;
    cursor: pointer;
  }

  .preview-toolbar button.primary {
    background: #1a73e8;
    border-color: #1a73e8;
    color: #fff;
  }

  .preview-count {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 13px;
    color: #555;
    align-self: center;
    margin-right: auto;
  }

  @media print {
    .preview-toolbar { display: none !important; }
    body { background: #fff; }
  }
`;

export const buildSIPPageContent = (rawItem = {}, formData = {}) => {
  const { icCharges, sgst, cgst, total } = Helpers.getIncidentalCharges(
    rawItem?.chit_amount,
  );

  const mapped = {
    date: formatDate(new Date()),

    recipientName: rawItem.full_name || "-",
    recipientRelation: "s/o",
    recipientFatherName: rawItem.father_name,
    recipientAddress1: rawItem.address || "-",
    recipientAddress2: "",
    recipientCity: rawItem.city || "-",
    recipientPincode: rawItem.pincode ?? "-",

    chitValue: rawItem.chit_amount ?? "-",
    groupNo: rawItem.lot_no || "-",
    chitNo: rawItem.chit_id || "-",
    prizeAmount: rawItem.prize_amount ?? "-",
    futureDues: rawItem.future_due ?? "-",

    monthly: rawItem.monthly_subscription || "-",
    subjectSuffix: formatText(rawItem.surety_type),

    consentLetterDate: formatDate(rawItem.applicant_created_date),

    declaredDate: formatDate(rawItem.winning_date),
    branchName: rawItem.branch || formData?.branch || "-",

    incidentalCharge: icCharges,
    cgstIncidental: sgst,
    sgstIncidental: cgst,
    totalIncidental: total,
    cgstAmount: (Number(rawItem.company_commission) * 9) / 100,
    sgstAmount: (Number(rawItem.company_commission) * 9) / 100,
    totalGst: (Number(rawItem.company_commission) * 18) / 100,

    signatoryName: "V.BALAMURUGAN",
    signatoryDesignation: "ASST. GENL. MANAGER",
    signatoryDept: "PAYMENT",

    copyBranch: rawItem.branch || formData?.branch || "-",

    logoUrl: logoImage,
  };

  const {
    date,
    recipientName,
    recipientRelation,
    recipientFatherName,
    recipientAddress1,
    recipientAddress2,
    recipientCity,
    recipientPincode,
    monthly,
    groupNo,
    chitNo,
    chitValue,
    prizeAmount,
    futureDues,
    subjectSuffix,
    consentLetterDate,
    declaredDate,
    branchName,
    incidentalCharge,
    cgstIncidental,
    sgstIncidental,
    totalIncidental,
    cgstAmount,
    sgstAmount,
    totalGst,
    signatoryName,
    signatoryDesignation,
    signatoryDept,
    copyBranch,
    logoUrl,
  } = mapped;

  const suretyType =
    rawItem.surety_type === "others" &&
    rawItem.other_surety_type === "sip_guarenty"
      ? `declared prized subscriber -- SIP Guarantee - reg.`
      : rawItem.surety_type === "others" &&
          rawItem.other_surety_type === "own_signature"
        ? `Own Signature -- reg.`
        : rawItem.surety_type === "others" &&
            rawItem.other_surety_type === "lic_policy"
          ? `Payment of Prize amount -- LIC Policy security - reg.`
          : rawItem.surety_type === "personal_surety" 
          ? `declared prized subscriber -- personal surety - reg.`
          : `declared prized subscriber - reg.`;

  const subjectLine = `Monthly Rs. ${monthly} / Group ${groupNo} /Chit No. ${chitNo} / Chit Value Rs. ${chitValue}/- Prize amount Rs. ${prizeAmount}/- Future dues Rs. ${futureDues}/- ${suretyType}`;

  const suretyBody =
    rawItem.surety_type === "personal_surety" &&
    rawItem.personal_surety_type === "employee_surety"
      ? `
      <div class="body-para">
        We are pleased to inform that you have been declared as a prized subscriber on ${declaredDate}.
      </div>

      <div class="body-para">
        As per your above assurance letter, kindly furnish the proposals for
        ${rawItem.no_of_guarantee} employee sureties (non-family members) from Government Service or
        Banking Service through our ${branchName} branch office along with pay
        certificates and ID Proofs with the following conditions.
      </div>
      <div class="body-para">
        <ol>
          <li>Each surety should draw above Rs. ${rawItem.monthly_income}/- as net salary per month.</li>
          <li>They must have no other liability in our Corporation and their salary certificates must bear gross and net salary with attestation.</li>
          <li>The age of the sureties should not exceed 50 years and service should be more than 3 years.</li>
          <li>Xerox copy of house tax receipt, if available, for subscriber and sureties.</li>
        </ol>
      </div>
      <div class="body-para">
        You are requested to contact our ${branchName} branch where you can get necessary proposals forms on payment of incidental charges Rs. ${incidentalCharge}/- and CGST 9% Rs. ${cgstIncidental}/- &
        SGST 9% Rs. ${sgstIncidental}/- Total Rs. ${totalIncidental}/- and obtain necessary receipt.
      </div>
      <div class="body-para">
        You are also liable to pay CGST 9% Rs.${cgstAmount}/- &
        SGST 9% Rs.${sgstAmount}/-. Total Rs.${totalGst}/- as per Central Government Notification .
      </div>
    `
      : rawItem.surety_type === "personal_surety" &&
          rawItem.personal_surety_type === "business_surety"
        ? `
      <div class="body-para">
        With reference to the above, we wish to inform your goodself that you have been declared as a prized subscriber in the above chit on ${declaredDate}.
      </div>

      <div class="body-para">
        Hence you are requested as per your above assurance letter furnish ${rawItem.no_of_guarantee} IT Assessee ( non-family members) with Annual Income of above Rs. ${rawItem.annual_salary}/- sureties
        along with business records with latest IT statements, Pan Card, I.D.Proof, Profit and Loss Account statements, Sales Tax assessment for yourself and your sureties
        at our ${branchName} branch so as to proceed in this regard.
      </div>
      <div class="body-para">
        Further kindly contact our ${branchName} branch and obtain the proposal forms for yourself and your proposed ${rawItem.no_of_guarantee} sureties and furnish the same after fulfil our
        requirements in the prescribed forms .
      </div>
      <div class="body-para">
        Further you are requested to remit incidental charges of Rs. ${incidentalCharge}/- and CGST 9% Rs. ${cgstIncidental}/- &
        SGST 9% Rs. ${sgstIncidental}/- Total Rs. ${totalIncidental}/- and obtain necessary receipt.
      </div>
      <div class="body-para">
        You are also liable to pay CGST 9% Rs.${cgstAmount}/- &
        SGST 9% Rs.${sgstAmount}/-. Total Rs.${totalGst}/- as per Central Government Notification .
      </div>
    `
        : rawItem.surety_type === "personal_surety" &&
            rawItem.personal_surety_type === "spouse_surety"
          ? `
      <div class="body-para">
        With reference to the above, we wish to inform your goodself that you have been declared as a prized subscriber on ${declaredDate}.
      </div>
      <div class="body-para">
        Hence you are requested to contact our ${branchName} branch obtain the proposals for yourself and your Husband/Wife/Son furnish the same through our ${branchName} 
        branch after fulfill our requirement in the said forms with ID Proof along with Income particulars so as to proceed in this regard
      </div>
      <div class="body-para">
        Further you are requested to remit incidental charges of Rs. ${incidentalCharge}/- and CGST 9% Rs. ${cgstIncidental}/- &
        SGST 9% Rs. ${sgstIncidental}/- Total Rs. ${totalIncidental}/- and obtain necessary receipt.
      </div>
      <div class="body-para">
        You are also liable to pay CGST 9% Rs.${cgstAmount}/- &
        SGST 9% Rs.${sgstAmount}/-. Total Rs.${totalGst}/- as per Central Government Notification .
      </div>
    `
          : rawItem.surety_type === "others" &&
              rawItem.other_surety_type === "own_signature"
            ? `
       <div class="body-para">
        We are pleased to inform that you have been declared as a prized subscriber on ${declaredDate}.
       </div>
       <div class="body-para">
        With reference to the above, your request has been considered to furnish on your own signature for the above chit liability.
       </div>
      <div class="body-para-main">
        Hence you are requested to contact our ${branchName} branch obtain the proposals for yourself and furnish the same through our ${branchName} branch after fulfill our requirements
        in the said form requirements in the said form along with I.D.Proof, Business Records and Income particulars to so as to proceed in this regard.
      </div>
      <div class="body-para">
        You are requested to contact our ${branchName} branch where you can get necessary proposals forms on payment of incidental charges Rs. ${incidentalCharge}/- and CGST 9% Rs. ${cgstIncidental}/- &
        SGST 9% Rs. ${sgstIncidental}/- Total Rs. ${totalIncidental}/- and obtain necessary receipt.
      </div>
      <div class="body-para">
        You are also liable to pay CGST 9% Rs.${cgstAmount}/- &
        SGST 9% Rs.${sgstAmount}/-. Total Rs.${totalGst}/- as per Central Government Notification .
      </div> `
            : rawItem.surety_type === "others" &&
                rawItem.other_surety_type === "lic_policy"
              ? `
       <div class="body-para">
        We are pleased to inform your goodself that you have been declared as a prized subscriber on ${declaredDate}.
       </div>
       <div class="body-para">
        We have consisdered the LIC Policy Assignment as security for your above chit liability as per your consent letter.
       </div>
       <div class="body-para">
        Hence you are requested to furnish the xerox copy of LIC Policy and Original Surrender Value Certificate through our ${branchName} branch for our perusal and further
        process.
       </div>
      <div class="body-para">
      Further you are requested to contact our ${branchName} branch to remit incidental charges Rs. ${incidentalCharge}/- and CGST 9% Rs. ${cgstIncidental}/- & SGST 9% Rs. ${sgstIncidental}/- Total Rs. ${totalIncidental}/- and
      obtain necessary receipt.
      </div>
      <div class="body-para">
        You are also liable to pay CGST 9% Rs.${cgstAmount}/- &
        SGST 9% Rs.${sgstAmount}/-. Total Rs.${totalGst}/- as per Central Government Notification .
      </div> `
              : `<div class="body-para">
        With reference to the above, we wish to inform your goodself that you
        have been declared as a prized subscriber on ${declaredDate}.
      </div>

      <div class="body-para-main">
        Hence you are requested to contact our ${branchName} branch obtain the proposals for yourself and furnish the same through our ${branchName} branch after fulfill our
        requirements in the said forms along with request letter from the subscriber to invest the future dues in Secure Investment Plan (S.I.P) for MFC security, xerox copy of
        Self attestation with Chit application,PAN card and Aadhaar card so as to proceed in this regard.
      </div>

      <div class="body-para">
        Further you are requested to contact our ${branchName} branch to remit incidental charges
        Rs.${incidentalCharge}/- and CGST 9% Rs.${cgstIncidental}/-
        & SGST 9% Rs.${sgstIncidental}/- Total Rs.${totalIncidental}/- and obtain necessary receipt.
      </div>

      <div class="body-para">
        You are also liable to pay CGST 9% Rs.${cgstAmount}/- &
        SGST 9% Rs.${sgstAmount}/-. Total Rs.${totalGst}/- as per Central Government Notification .
      </div>
    `;

  const refSection =
    rawItem.surety_type === "others" &&
    rawItem.other_surety_type === "own_signature"
      ? `
      <tr>
        <td class="label-col"><strong>Ref</td>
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

  const note_section =
    rawItem.surety_type === "others" &&
    rawItem.other_surety_type === "sip_guarantee"
      ? `<span class="note-text">
        Please furnish the subscriber mobile Nos/phone nos. while sending the payment proposals FormNo.6 &amp; 6A without fail. If not payment process withhold.
      </span>`
      : `<span class="note-text">NACH Mandate with letter, Blank cheque with letter & Bank pass book first page xerox copy are must for all payment proposals.
        Please furnish the subscriber/sureties mobile Nos/phone nos. while sending the payment proposals FormNo.6 & 6A without fail. If not
        payment process withhold.</span>`;

  return `
  <div class="page">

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

    <div class="date-line">
      <span class="ps"><strong>Ps.</strong></span>
      <span>${date}</span>
    </div>

    <div class="recipient">
      ${recipientName},<br/>
      ${recipientRelation} ${recipientFatherName},<br/>
      ${recipientAddress1},<br/>
      ${recipientAddress2 ? recipientAddress2 + ",<br/>" : ""}
      ${recipientCity} - ${recipientPincode}.
    </div>

    <div class="salutation">Sir/Madam,</div>

    <table class="sub-ref-table">
      <tr>
        <td class="label-col"><strong>Sub</td>
        <td class="colon-col">:</td>
        <td class="value-col">${subjectLine}</td>
      </tr>
       ${refSection}
    </table>

    ${suretyBody}

    <div class="sign-section">
      <div class="thanks">Thanking you,</div>
      <div class="thanks">Yours faithfully,</div>
      <div class="sign-img"><br/></div>
      <div class="sign-name">(${signatoryName})</div>
      <div class="sign-desig">${signatoryDesignation}</div>
      <div class="sign-dept">(${signatoryDept})</div>
    </div>

    <div class="copy-line">
      Copy to The Branch Head, &nbsp; ${copyBranch} branch. &nbsp; Contact the party and Obtain the above particulars &amp; submit to HO.
    </div>

    <div class="note-section">
      <span class="note-label">Note:</span>
       ${note_section}
    </div>

  </div>`;
};

export const buildSIPHtml = (rawItem = {}, formData = {}) => `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>${getSIPStyles()}</style>
</head>
<body>
${buildSIPPageContent(rawItem, formData)}
</body>
</html>`;

export const buildSIPDocument = (items = [], formData = {}, options = {}) => {
  const { showToolbar = false } = options;

  const pages = items
    .map((item) => buildSIPPageContent(item, formData))
    .join("\n");

  const toolbar = showToolbar
    ? `
    <div class="preview-toolbar">
      <span class="preview-count">${items.length} report${items.length > 1 ? "s" : ""}</span>
      <button class="primary" onclick="window.print()">Print</button>
      <button onclick="window.close()">Close</button>
    </div>`
    : "";

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>SIP Confirmation ${items.length > 1 ? "Reports" : "Report"}</title>
  <style>${getSIPStyles()}</style>
</head>
<body>
${toolbar}
${pages}
</body>
</html>`;
};

export const generateConfirmationSIPTemplate = (data, formData = {}) => {
  const items = resolveItemsForData(data, formData);

  if (items.length === 0) {
    console.error(
      "[generateConfirmationSIPTemplate] No matching applicant found for the given chit_id/lot_no.",
    );
  }

  return buildSIPHtml(items[0] || {}, formData);
};

export const previewConfirmationSIP = async (data, formData = {}) => {
  const items = resolveItemsForData(data, formData);

  if (items.length === 0) {
    alert("No matching records found to preview.");
    return { success: false, error: "No matching records found", files: [] };
  }

  try {
    const files = [];

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const html = buildSIPHtml(item, formData);
      const blob = await htmlToPdfBlob(html);
      const filename = buildFilename(item, i);
      const file = new File([blob], filename, { type: "application/pdf" });

      files.push(file);
    }

    return { success: true, count: files.length, files };
  } catch (error) {
    console.error("Error generating SIP preview file(s):", error);
    return { success: false, error: error.message, files: [] };
  }
};

export const printConfirmationSIP = (data, formData = {}) => {
  const items = resolveItemsForData(data, formData);

  if (items.length === 0) {
    alert("No matching records found to print.");
    return { success: false, error: "No matching records found" };
  }

  const html = buildSIPDocument(items, formData, { showToolbar: false });

  const iframe = document.createElement("iframe");
  iframe.style.cssText =
    "position:absolute;left:-9999px;top:-9999px;width:0;height:0;border:none;";
  document.body.appendChild(iframe);

  const idoc = iframe.contentDocument || iframe.contentWindow.document;
  idoc.open();
  idoc.write(html);
  idoc.close();

  const triggerPrint = () => {
    setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      setTimeout(() => {
        if (iframe.parentNode) document.body.removeChild(iframe);
      }, 1000);
    }, 300);
  };

  if (iframe.contentDocument.readyState === "complete") {
    triggerPrint();
  } else {
    iframe.onload = triggerPrint;
  }

  return { success: true, count: items.length };
};

const loadScript = (src) =>
  new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src.trim()}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src.trim();
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });

const htmlToPdfBlob = async (htmlString) => {
  await loadScript(
    "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
  );
  await loadScript(
    "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  );
  await new Promise((r) => setTimeout(r, 100));

  if (!window.html2canvas || !window.jspdf) {
    throw new Error("Required libraries failed to load");
  }

  const iframe = document.createElement("iframe");
  iframe.style.cssText =
    "position:absolute;left:-9999px;top:-9999px;width:794px;border:none;";
  document.body.appendChild(iframe);

  const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
  iframeDoc.open();
  iframeDoc.write(htmlString);
  iframeDoc.close();

  await new Promise((resolve) => setTimeout(resolve, 400));

  const pageEl = iframeDoc.querySelector(".page");
  if (!pageEl) {
    document.body.removeChild(iframe);
    throw new Error("Report content not found for rendering");
  }

  const canvas = await window.html2canvas(pageEl, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: "#ffffff",
    logging: false,
  });

  document.body.removeChild(iframe);

  const imgData = canvas.toDataURL("image/jpeg", 0.95);

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidthMm = 210;
  const pageHeightMm = (canvas.height * pageWidthMm) / canvas.width;
  pdf.addImage(imgData, "JPEG", 0, 0, pageWidthMm, pageHeightMm);

  const blob = pdf.output("blob");
  return blob;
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

const buildFilename = (item, index) => {
  const chitId = item?.chit_id || "SIP";
  const lotNo = item?.lot_no || index + 1;
  const today = new Date().toLocaleDateString("en-IN").replace(/\//g, "-");
  return `SIP_Confirmation_${chitId}_${lotNo}_${today}.pdf`;
};

export const generateConfirmationSIPPDF = async (data, formData = {}) => {
  try {
    const items = resolveItemsForData(data, formData);

    if (items.length === 0) {
      return { success: false, error: "No matching records found" };
    }

    const files = [];

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const html = buildSIPHtml(item, formData);
      const blob = await htmlToPdfBlob(html);
      const filename = buildFilename(item, i);

      downloadBlob(blob, filename);

      files.push({
        chit_id: item?.chit_id,
        lot_no: item?.lot_no,
        filename,
      });

      if (i < items.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 400));
      }
    }

    return { success: true, count: files.length, files };
  } catch (error) {
    console.error("Error generating SIP confirmation PDF(s):", error);
    return { success: false, error: error.message };
  }
};

export default generateConfirmationSIPTemplate;
