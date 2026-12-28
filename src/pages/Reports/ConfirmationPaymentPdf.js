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

export const resolveItemsForData = (data, formData = {}) => {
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

const getStyles = () => `
  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: "Segoe UI", Arial, sans-serif;
    background: #fff;
    color: #000;
    font-size: 13px;
    line-height: 1.6;
  }

  .print-page {
    width: 210mm;
    min-height: 297mm;
    margin: 0 auto;
    padding: 8mm 6mm;   /* CHANGED: was 5mm 10mm 5mm 10mm */
    background: #fff;
  }

  .print-page + .print-page {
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
    margin-top: 7.5px;
    font-size: 13px;
    text-align: justify;
  }

  .document-list {
    margin-left: 20px;
  }

  .sign-section {
    margin-top: 24px;
    font-size: 13px;
  }

  .sign-img {
    width:100px;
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
    margin-top: 12px;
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

  @media print {
    body { background: #fff; }
  }
`;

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

const SURETY_BODY_BUILDERS = {
  "sufficient_amt:yes": (ctx) => `
      <div class="body-para">
        With reference to the above, we are very much glad to inform your goodself that you have been declared as a prized subscriber on ${ctx.declaredDate}.
      </div>
      <div class="body-para">
       You have assured to furnish ${ctx.surety_type} at the time of joining the chit.
      </div>
      <div class="body-para">
      In this connection you may please visit our ${ctx.branchName} branch and furnish the appropriate and sufficient surety as requested by branch official to receive the prize
      amount as early as possible.
      </div>
      <div class="body-para">
      Awaiting your early response in this regard.
      </div>
      <div class="body-para">
        Further you are requested to contact our ${ctx.branchName} branch to remit incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.
      </div>
    `,
  "building_form:yes": (ctx) => `
      <div class="body-para">
        We are pleased to inform you that you have been declared as a prized subscriber on ${ctx.declaredDate}.
      </div>
      <div class="body-para">
       As per your assurance letter cited, kindly furnish the following documents and other connected records through our branch office ${ctx.branchName} along with Income particulars
      </div>
      <div class="body-para-main">
        <ol class="document-list">
          <li>Building photo (to be signed by the owner of the property on the backside of the photo)
            of terraced/tiled/partly tiled/ partly terraced.</li>
          <li>Original documents of the proposed builtup terraced house property</li>
          <li>Prior documents of the proposed property furnished by the vendor, sale deed/gift deed/
           settlement deed/Will etc.</li>
          <li>Patta in the name of the property owner</li>
          <li>Latest house tax receipt,Latest Electricity consumption receipt in the name of house owner</li>
          <li>Latest water tax receipt in the name of house owner</li>
          <li>Encumbrance certificate from 1.1.2012 to uptodate & guideline value report</li>
          <li>Valuation certificate of the house property from an approved Engineer</li>
          <li>Approved layout plan, Approved building plan</li>
          <li>The property should be unencumbered and situated at Municipal/Corporation limit.</li>
          <li>Consent letter to be obtained from the owner of the property about his/her willingness to furnish
          the property as security along with list of documents in duplicate.</li>
        </ol>
      </div>
      <div class="body-para">
      After obtaining the legal opinion and our satisfaction we shall send a draft security bond enabling you to register it as first
      charge to the future dues in favour of our Corporation. Please consultation with our branch office
      </div>
      <div class="body-para">
        Further you are requested to remit incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.
      </div>
    `,
  "property_security:house_property": (ctx) => `
      <div class="body-para">
        With reference to the above, we wish to inform your goodself that you have been declared as a prized subscriber in the above chit on ${ctx.declaredDate}.
      </div>
      <div class="body-para">
       As per your above assurance letter you are requested to furnish the proposed builtup terraced house property building photo and be it attested with date by the owner
       of the property with details of measurement of whole property with valuation certificate, Govt. Guideline value and current house tax receipt through our branch office
       ${ctx.branchName} as a preliminary steps to consider the proposed property as security.
      </div>
      <div class="body-para">
       Hence you are requested to send only building photo, valuation certificate,Govt. Guideline value and current house tax receipt at an early date. On perusal of the
       building photo, if it is found suitable and sufficient, the original documents and other details will be called for, for obtaining legal opinion and proceed further.
      </div>
      <div class="body-para">
        Further you are requested to remit the Incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.
      </div>
    `,

  "property_security:vacant_site": (ctx) => `
      <div class="body-para-main">
        With reference to the above, we wish to inform your goodself that you have been declared as prized subscriber on ${ctx.declaredDate}.
      </div>
      <div class="body-para-main">
       With reference to the above, as a special case, your request has been considered to furnish the said vacant site property owned by yourself as
       security for the above chit liability as ${Helpers.transformString(ctx.rawItem.property_value)} / without registration furnishing on Rs.200/- General Stamp Paper as Ist charge.
      </div>
      <div class="body-para-main">
       Hence kindly contact our ${ctx.branchName} branch and furnish the following Vacant Site documents
       and other connected records along with proposals for yourself and your surety along with Income particulars as early to proceed in this regard.
      </div>
      <div class="body-para-main">
        <ol class="document-list">
          <li>Vacant site photo</li>
          <li>Original documents of the proposed property</li>
          <li>Prior original documents of the proposed property</li>
          <li>EC from 1.1.2012 to up to date</li>
          <li>Approved layout</li>
          <li>Patta in the name of the property owner</li>
          <li>Land tax receipt</li>
          <li>U.L.T. Certificate</li>
          <li>Guideline printout copy</li>
          <li>Consent letter about the willingness to furnish property as security along with list of documents in duplicate</li>
        </ol>
      </div>
      <div class="body-para-main">
      On receipt of the above documents and after obtaining legal opinion from our Advocate with our satisfaction, we shall proceed in this regard.
      </div>
      <div class="body-para-main">
        Further you are requested to remit the Incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.
      </div>
    `,

  "personal_surety:employee_surety": (ctx) => `
      <div class="body-para">
        We are pleased to inform that you have been declared as a prized subscriber on ${ctx.declaredDate}.
      </div>
      <div class="body-para">
        As per your above assurance letter, kindly furnish the proposals for
        ${ctx.rawItem.no_of_guarantee} employee sureties (non-family members) from Government Service or
        Banking Service through our ${ctx.branchName} branch office along with pay
        certificates and ID Proofs with the following conditions.
      </div>
      <div class="body-para">
        <ol>
          <li>Each surety should draw above Rs. ${ctx.rawItem.monthly_income}/- as net salary per month.</li>
          <li>They must have no other liability in our Corporation and their salary certificates must bear gross and net salary with attestation.</li>
          <li>The age of the sureties should not exceed 50 years and service should be more than 3 years.</li>
          <li>Xerox copy of house tax receipt, if available, for subscriber and sureties.</li>
        </ol>
      </div>
      <div class="body-para">
        You are requested to contact our ${ctx.branchName} branch where you can get necessary proposals forms on payment of incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.
      </div>
    `,

  "personal_surety:business_surety": (ctx) => `
      <div class="body-para">
        With reference to the above, we wish to inform your goodself that you have been declared as a prized subscriber in the above chit on ${ctx.declaredDate}.
      </div>
      <div class="body-para">
        Hence you are requested as per your above assurance letter furnish ${ctx.rawItem.no_of_guarantee} IT Assessee ( non-family members) with Annual Income of above Rs. ${ctx.rawItem.annual_salary}/- sureties
        along with business records with latest IT statements, Pan Card, I.D.Proof, Profit and Loss Account statements, Sales Tax assessment for yourself and your sureties
        at our ${ctx.branchName} branch so as to proceed in this regard.
      </div>
      <div class="body-para">
        Further kindly contact our ${ctx.branchName} branch and obtain the proposal forms for yourself and your proposed ${ctx.rawItem.no_of_guarantee} sureties and furnish the same after fulfil our
        requirements in the prescribed forms .
      </div>
      <div class="body-para">
        Further you are requested to remit incidental charges of ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.
      </div>
    `,

  "personal_surety:spouse_surety": (ctx) => `
      <div class="body-para">
        With reference to the above, we wish to inform your goodself that you have been declared as a prized subscriber on ${ctx.declaredDate}.
      </div>
      <div class="body-para">
        Hence you are requested to contact our ${ctx.branchName} branch obtain the proposals for yourself and your Husband/Wife/Son furnish the same through our ${ctx.branchName}
        branch after fulfill our requirement in the said forms with ID Proof along with Income particulars so as to proceed in this regard
      </div>
      <div class="body-para">
        Further you are requested to remit incidental charges of ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.
      </div>
    `,

  "others:own_signature": (ctx) => `
      <div class="body-para">
        We are pleased to inform that you have been declared as a prized subscriber on ${ctx.declaredDate}.
      </div>
      <div class="body-para">
        With reference to the above, your request has been considered to furnish on your own signature for the above chit liability.
      </div>
      <div class="body-para">
        Hence you are requested to contact our ${ctx.branchName} branch obtain the proposals for yourself and furnish the same through our ${ctx.branchName} branch after fulfill our requirements
        in the said form requirements in the said form along with I.D.Proof, Business Records and Income particulars to so as to proceed in this regard.
      </div>
      <div class="body-para">
        You are requested to contact our ${ctx.branchName} branch where you can get necessary proposals forms on payment of incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.
      </div>
    `,

  "others:lic_policy": (ctx) => `
      <div class="body-para">
        We are pleased to inform your goodself that you have been declared as a prized subscriber on ${ctx.declaredDate}.
      </div>
      <div class="body-para">
        We have consisdered the LIC Policy Assignment as security for your above chit liability as per your consent letter.
      </div>
      <div class="body-para">
        Hence you are requested to furnish the xerox copy of LIC Policy and Original Surrender Value Certificate through our ${ctx.branchName} branch for our perusal and further
        process.
      </div>
      <div class="body-para">
      Further you are requested to contact our ${ctx.branchName} branch to remit incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.
      </div>`,
};

const DEFAULT_SURETY_BODY = (ctx) => `
      <div class="body-para">
        With reference to the above, we wish to inform your goodself that you
        have been declared as a prized subscriber on ${ctx.declaredDate}.
      </div>
      <div class="body-para">
        Hence you are requested to contact our ${ctx.branchName} branch obtain the proposals for yourself and furnish the same through our ${ctx.branchName} branch after fulfill our
        requirements in the said forms along with request letter from the subscriber to invest the future dues in Secure Investment Plan (S.I.P) for MFC security, xerox copy of
        Self attestation with Chit application,PAN card and Aadhaar card so as to proceed in this regard.
      </div>
      <div class="body-para">
        Further you are requested to contact our ${ctx.branchName} branch to remit incidental charges ${incidentalChargeAmounts(ctx)} and obtain necessary receipt.
      </div>
    `;

const getSuretyBody = (rawItem, ctx) => {
  const builder = SURETY_BODY_BUILDERS[getSuretyKey(rawItem)];
  return (builder || DEFAULT_SURETY_BODY)(ctx);
};

const getRefSection = (rawItem, ctx) => {
  if (
    (rawItem.surety_type === "others" &&
      rawItem.other_surety_type === "own_signature") ||
    rawItem?.sufficient_amt === "yes"
  ) {
    return `
      <tr>
        <td class="label-col">Ref</td>
        <td class="colon-col">:</td>
        <td class="value-col">
          1. Your requisition letter dt. ${ctx.consentLetterDate}<br/>
          2. Auction confirmation letter dt. ${ctx.declaredDate}
        </td>
      </tr>
    `;
  }
  return `
      <tr>
        <td class="label-col">Ref</td>
        <td class="colon-col">:</td>
        <td class="value-col">
          Your consent letter dt. ${ctx.consentLetterDate}
        </td>
      </tr>
    `;
};

const getMiniNoteSection = (rawItem, ctx) => {
  const key = getSuretyKey(rawItem);
  if (rawItem.sufficient_amt === "yes") {
    return `Copy to The Branch Head, ${ctx.branchName} branch. Please obtain the appropriate and sufficient security particulars to satisfy our payment criteria and submit to HO.`;
  }
  if (rawItem.building_form === "yes") {
    return `Copy to: The Branch Head, ${ctx.branchName} branch. Obtain the above documents and particular and submit to HO along with your Inspection Report.`;
  }
  if (key === "property_security:house_property") {
    return `Copy to The Branch Head, &nbsp; ${ctx.copyBranch} branch. &nbsp; Contact the party and Obtain the above particulars &amp; submit to HO with branch value property assessment.`;
  }
  if (key === "property_security:vacant_site") {
    return `Copy to The Branch Head, ${ctx.branchName} branch. Obtain the above documents and particular and submit to HO along with your inspection report.`;
  }
  return `Copy to The Branch Head, &nbsp; ${ctx.copyBranch} branch. &nbsp; Contact the party and Obtain the above particulars &amp; submit to HO.`;
};

const getNoteSection = (rawItem) => {
  const key = getSuretyKey(rawItem);
  if (rawItem.sufficient_amt === "yes") {
    return `<span class="note-text">NACH Mandate with letter, Blank cheque with letter & Bank pass book first page xerox copy are must for all payment proposals.
            Please furnish the subscriber/sureties mobile Nos/phone nos. while sending the payment proposals FormNo.6 & 6A without fail. If not payment
            process withhold.</span>`;
  }
  if (rawItem.building_form === "yes") {
    return `<span class="note-text">Original E.C issued by Department (or) E.C apply through Registrar Office website which is contained Q.R.Code /Bar code with Digital signature.<br/>NACH Mandate with letter, Blank cheque with letter & Bank pass book first page xerox copy are must for all payment proposals.<br/>Please furnish the Subscriber/Sureties Mobile No./Phone No. while sending the payment proposals F No.6 & F.No. 6A without fail.</span>`;
  }
  if (
    rawItem.surety_type === "others" &&
    rawItem.other_surety_type === "sip_guarantee"
  ) {
    return `<span class="note-text">
        Please furnish the subscriber mobile Nos/phone nos. while sending the payment proposals FormNo.6 &amp; 6A without fail. If not payment process withhold.
      </span>`;
  }
  if (key === "property_security:vacant_site") {
    return `<span class="note-text">
      Original EC issued by Department (or) E.C apply through Registrar Office website which is contained Q.R.Code /Bar code with Digital signature.<br/>
      Blank cheque with letter & Bank pass book first page xerox copy are must for all payment proposals.</span>`;
  }
  return `<span class="note-text">NACH Mandate with letter, Blank cheque with letter & Bank pass book first page xerox copy are must for all payment proposals.
        Please furnish the subscriber/sureties mobile Nos/phone nos. while sending the payment proposals FormNo.6 & 6A without fail. If not
        payment process withhold.</span>`;
};

export const buildPaymentPageContent = (rawItem = {}, formData = {}) => {
  const { icCharges, sgst, cgst, total } = Helpers.getIncidentalCharges(
    rawItem?.chit_amount,
  );

  const mapped = {
    date: formatDate(new Date()),

    recipientName: rawItem.full_name || "-",
    recipientRelation:
      rawItem.Salutation === "mrs"
        ? "W/o"
        : rawItem.Salutation === "mr"
          ? "S/o"
          : rawItem.Salutation === "miss"
            ? "D/o"
            : "",
    recipientFatherName: rawItem.father_name,
    recipientMaritalStatus: rawItem.marital_status,
    recipentgender:rawItem?.gender || "male",
    recipientSpouseName: rawItem.spouse_name,
    recipientAddress1: rawItem.address || "-",
    recipientAddress2: "",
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
    is_igst: rawItem.is_igst,
    igstIncidental: Number(sgst) + Number(cgst),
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

    copyBranch: rawItem.branch || "-",

    logoUrl: logoImage,
  };

  const ctx = { ...mapped, rawItem };

  const subjectSuffix = getSubjectSuffix(rawItem);
  const subjectLine = `Monthly Rs. ${ctx.monthly} / Group ${ctx.chitNo} /Lot No. ${ctx.groupNo} / Chit Value Rs. ${ctx.chitValue}/- Prize amount Rs. ${ctx.prizeAmount}/- Future dues Rs. ${ctx.futureDues}/- ${subjectSuffix}`;
  const suretyBody = getSuretyBody(rawItem, ctx);
  const refSection = getRefSection(rawItem, ctx);
  const commission = commissionAmounts(ctx);
  const miniNoteSection = getMiniNoteSection(rawItem, ctx);
  const noteSection = getNoteSection(rawItem);
  const isGender = ctx?.recipentgender
  const isMarried =
    ctx.recipientMaritalStatus === "married" ||
    ctx.recipientMaritalStatus === "widowed";

  return `
  <div class="print-page">

    <div class="page-header">
      <div class="header">
        <div class="logo-wrap">
          ${
            ctx.logoUrl
              ? `<img src="${ctx.logoUrl}" alt="MFC Logo" />`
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
        <span class="ps">Ps.</span>
        <span>${ctx.date}</span>
      </div>
    </div>

    <div class="page-body">
      <div class="recipient">
        ${ctx.recipientName},<br/>
        ${ctx.recipientRelation} ${(isMarried && isGender === "female") ? ctx.recipientSpouseName : ctx.recipientFatherName},<br/>
        ${ctx.recipientAddress1},<br/>
        ${ctx.recipientAddress2 ? ctx.recipientAddress2 + ",<br/>" : ""}
        ${ctx.recipientPincode}.
      </div>
      <div class="salutation">Sir/Madam,</div>
      <table class="sub-ref-table">
        <tr>
          <td class="label-col">Sub</td>
          <td class="colon-col">:</td>
          <td class="value-col">${subjectLine}</td>
        </tr>
        ${refSection}
      </table>
      ${suretyBody}
      <div class="body-para">
       ${commission}
      </div>
      <div class="sign-section">
        <div class="thanks">Thanking you,</div>
        <div class="thanks">Yours faithfully,</div>
        <div>
         <img class="sign-img" src="${Signature}" alt='sign'/>
        </div>
        <div class="sign-name">(${ctx.signatoryName})</div>
        <div class="sign-desig">${ctx.signatoryDesignation}</div>
        <div class="sign-dept">(${ctx.signatoryDept})</div>
      </div>
    </div>

    <div class="page-footer">
      <div class="copy-line">
        ${miniNoteSection}
      </div>

      <div class="note-section">
        <span class="note-label">Note:</span>
        ${noteSection}
      </div>
    </div>

  </div>`;
};

/** Full HTML document for ONE record. */
export const buildPaymentHtml = (
  rawItem = {},
  formData = {},
) => `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>${getStyles()}</style>
</head>
<body>
${buildPaymentPageContent(rawItem, formData)}
</body>
</html>`;

export const buildPaymentDocument = (items = [], formData = {}) => {
  const pages = items
    .map((item) => buildPaymentPageContent(item, formData))
    .join("\n");

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>Payment Confirmation ${items.length > 1 ? "Reports" : "Report"}</title>
  <style>${getStyles()}</style>
</head>
<body>
${pages}
</body>
</html>`;
};

export const generateConfirmationPaymentTemplate = async (
  data,
  formData = {},
) => {
  const items = resolveItemsForData(data, formData);

  if (items.length === 0) {
    console.error(
      "[generateConfirmationPaymentTemplate] No matching applicant found for the given chit_id/lot_no.",
    );
  }

  return buildPaymentDocument(items, formData);
};

export const buildFilename = (item, index) => {
  const chitId = item?.chit_id ?? "";
  const lotNo = item?.lot_no || index + 1;

  if (item?.sufficient_amt === "yes") {
    return `Confirmation Sufficient Security_${chitId}_${lotNo}.pdf`;
  }

  if (item?.building_form === "yes") {
    return `Confirmation Building Form_${chitId}_${lotNo}.pdf`;
  }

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
    ? `${prefix}_${chitId}_${lotNo}.pdf`
    : `Payment_Confirmation_${chitId}_${lotNo}.pdf`;
};

export const buildReportFilename = (
  items = [],
  reportValue = "Payment_Confirmation",
) => {
  const safeLabel = String(reportValue || "Payment_Confirmation").replace(
    /\s+/g,
    "_",
  );

  if (!items || items.length === 0) {
    return `${safeLabel}_${Date.now()}.pdf`;
  }
  if (items.length === 1) {
    return buildFilename(items[0], 0);
  }
  return `${safeLabel}_${items.length}_Records_${Date.now()}.pdf`;
};

export default generateConfirmationPaymentTemplate;
