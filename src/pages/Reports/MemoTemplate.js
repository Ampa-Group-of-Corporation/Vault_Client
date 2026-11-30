import Helpers from "../../utills/Helpers";
import logoImage from "../../components/assets/Images/xlsLogo.png";

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return "-";
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${d.getFullYear()}`;
};

const buildAddress = (item) =>
  [item?.address, item?.state, item?.pincode, item?.country]
    .filter(Boolean)
    .join(", ") || "-";

const splitGst = (companyCommission, isIgst = false) => {
  const commission = Number(companyCommission) || 0;

  if (isIgst) {
    return {
      cgst: 0,
      sgst: 0,
      igst: +(commission * 0.18).toFixed(2),
    };
  }

  return {
    cgst: +(commission * 0.09).toFixed(2),
    sgst: +(commission * 0.09).toFixed(2),
    igst: 0,
  };
};

const getLogoDataUrl = async (imgSrc) => {
  try {
    const response = await fetch(imgSrc);
    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (err) {
    console.error("Failed to convert logo to base64:", err);
    return "";
  }
};

const formatINR = (val) => {
  if (val === "-" || val === null || val === undefined || val === "")
    return "-";
  const num = Number(val);
  if (isNaN(num)) return String(val);
  return num.toLocaleString("en-IN");
};

const securityItems = [
  { label: "Bank Guarantee", key: "bankGuarantee" },
  { label: "Ampa Aishwariya Nidhi Ltd", key: "ampaAishwariyaNidhi" },
  { label: "Gold Surety", key: "goldSurety" },
  { label: "House Property", key: "houseProperty" },
  { label: "Vacant Site", key: "vacantSite" },
  { label: "Employees Surety", key: "employeesSurety" },
  { label: "Govt./Bank", key: "govtBank" },
  { label: "Businessman Surety", key: "businessmanSurety" },
  { label: "LIC Policy", key: "licPolicy" },
  { label: "Chit Undertaking", key: "chitUndertaking" },
  { label: "Model Letter", key: "modelLetter" },
  { label: "Full Settlement", key: "fullSettlement" },
  { label: "Final Payment", key: "finalPayment" },
  { label: "Own Signature", key: "ownSignature" },
  { label: "SIP Guarantee", key: "sipGuarantee" },
];

const checkBox = (checked) =>
  checked
    ? `<span style="display:inline-block;width:24px;height:24px;border:1.5px solid #000000;border-radius:3px;background:#1a2e5a;color:#fff;font-size:24px;line-height:14px;text-align:center;">&#10003;</span>`
    : `<span style="display:inline-block;width:24px;height:24px;border:1.5px solid #000000;border-radius:3px;background:#fff;"></span>`;

const row = (label, value, bold = false, align = "left") => `
    <tr>
      <td style="padding:5px 10px;font-size:24px;color:#555;font-weight:500;width:160px;white-space:nowrap;">${label}</td>
      <td style="padding:5px 4px;font-size:24px;color:#888;width:10px;">:</td>
      <td style="padding:5px 10px;font-size:24px;color:#1a2e5a;font-weight:${bold ? "700" : "500"};text-align:${align};">${value}</td>
    </tr>`;

const dateRow = (label, no, noVal, date, dateVal) => `
    <tr>
      <td style="padding:4px 10px;font-size:14px;color:#000;font-weight:500;">${label}</td>
      <td style="padding:4px 6px;font-size:14px;color:#888;">${no}</td>
      <td style="padding:4px 6px;font-size:14.5px;color:#1a2e5a;font-weight:600;">${noVal}</td>
      <td style="padding:4px 10px;font-size:19px;color:#000;font-weight:600">Date</td>
      <td style="padding:4px 6px;font-size:14.5px;color:#1a2e5a;font-weight:600;">${dateVal}</td>
    </tr>`;

const renderSingleMemo = (applicant, formData = {}) => {
  // const logoUrl = await getLogoDataUrl(logoImage);
  const { icCharges, sgst, cgst, total } = Helpers.getIncidentalCharges(
    Number(applicant?.chit_value),
  );
  const latestCheque =
    Array.isArray(applicant.trans_details) && applicant.trans_details.length > 0
      ? applicant.trans_details[applicant.trans_details.length - 1]
      : null;

  const gst = splitGst(applicant.company_commission, applicant.is_igst);

  const totalIlc =
    (Number(applicant.company_commission) || 0) +
    gst.cgst +
    gst.sgst +
    gst.igst;

  const auctionNo = Number(applicant.auction_no) || 0;
  const chitDuration = Number(applicant.chit_duration) || 0;

  // Remaining installments
  const remainingInstallments = Math.max(chitDuration - auctionNo, 0);

  // Future dues
  const installmentAmount = Number(applicant.ins_actual_due) || 0;
  const futureDues = remainingInstallments * installmentAmount;

  const chitValue = Number(applicant.chit_value) || 0;
  const creditAmount = Number(applicant.total_paid_before_winning) || 0;

  const balance = chitValue - creditAmount;

  const rows = {
    branch: applicant.branch || formData?.branch || "-",
    name: applicant.full_name || "-",
    spouse_name: applicant.spouse_name || "-",
    marital_status: applicant.marital_status || "-",
    gender: applicant.gender || "-",
    sio: applicant.father_name || "-",
    relation:
      applicant.salutation?.toLowerCase() === "mrs"
        ? "W/o"
        : applicant.salutation?.toLowerCase() === "mr"
          ? "S/o"
          : applicant.salutation?.toLowerCase() === "miss"
            ? "D/o"
            : "S/o",
    address: buildAddress(applicant),
    occupation: applicant.occupation,
    subs: applicant.ins_actual_due ?? "-",
    chit_no: applicant.chit_id || "-",
    group_no: applicant.lot_no || "-",
    chit_value: applicant.chit_value ?? "-",
    auc_no: applicant.auction_no ?? "-",
    chit_duration: applicant.chit_duration ?? "-",
    auc_date: formatDate(applicant.winning_date),
    prize_amount: applicant.prize_amount ?? "-",
    is_igst: applicant.is_igst,
    igst: Number(sgst) + Number(cgst),
    future_dues: futureDues ?? "0",
    date_of_deposit_bank: latestCheque
      ? `${latestCheque.cheque_bank_name || "-"} (${formatDate(latestCheque.cheque_date)})`
      : "-",

    credit_as_on_date:
      formatDate(applicant.trans_date) !== "-"
        ? formatDate(applicant.trans_date)
        : formatDate(new Date()),
    credit_amount: applicant.total_paid_before_winning ?? "-",
    balance: balance ?? "0",
    company_commission: applicant.company_commission || "-",
    ic: icCharges ?? "-",
    cgst_ilc: cgst || "-",
    sgst_ilc: sgst || "-",
    total_ilc: total || "-",
    rt_no_date_1: "-",
    veri_fees_adv: "-",
    rt_no_date_2: "-",
    cgst_9: gst.cgst || "-",
    sgst_9: gst.sgst || "-",
    igst_18: gst.igst || "-",
    canvassed_by: applicant.employee_name_2
      ? `${applicant.employee_name_1} & ${applicant.employee_name}`
      : applicant.employee_name_1 || "-",

    prize_amount_report: applicant.prize_amount ?? "-",
    less_cgst_9: gst.cgst || "-",
    less_sgst_9: gst.sgst || "-",
    less_igst_18: gst.igst || "-",
    cheque_for:
      applicant.prize_amount !== undefined
        ? Number(applicant.prize_amount) - (gst.cgst + gst.sgst + gst.igst)
        : "-",

    pso_no: applicant.pso_no || "-",
    pso_date: formatDate(applicant.pso_date),
    ag_no: applicant.registration_no || "-",
    ag_date: formatDate(applicant.registration_date),
    commencement_cert_date: formatDate(applicant.commencement_date),
    dt_of_commencement: formatDate(applicant.commencement_date),
    dt_of_termination: formatDate(applicant.termination_date),

    security: {
      bankGuarantee: false,
      ampaAishwariyaNidhi: false,
      goldSurety: false,
      houseProperty: false,
      vacantSite: false,
      employeesSurety: false,
      govtBank: false,
      businessmanSurety: false,
      licPolicy: false,
      chitUndertaking: false,
      modelLetter: false,
      fullSettlement: false,
      finalPayment: false,
      ownSignature: false,
      sipGuarantee: false,
    },
  };

  const {
    branch,
    name,
    sio,
    marital_status,
    gender,
    spouse_name,
    relation,
    address,
    subs,
    group_no,
    chit_no,
    chit_value,
    auc_no,
    chit_duration,
    auc_date,
    prize_amount,
    future_dues,
    date_of_deposit_bank,
    credit_as_on_date,
    credit_amount,
    rt_no_date_1,
    veri_fees_adv,
    rt_no_date_2,
    cgst_9,
    sgst_9,
    igst_18,
    igst,
    canvassed_by,
    prize_amount_report,
    less_cgst_9,
    less_sgst_9,
    less_igst_18,
    cheque_for,
    pso_no,
    pso_date,
    ag_no,
    ag_date,
    commencement_cert_date,
    dt_of_commencement,
    dt_of_termination,
    security,
    occupation,
    is_igst,
  } = rows;

  return `
<div class="memo-wrap">

  <!-- ── TOP BAR ── -->
  <div class="top-bar">
   <div class="logo-wrap">
        ${logoImage ? `<img src="${logoImage}" alt="MFC Logo" />` : ""}
      </div>
    <span class="corp-name">The Mayavaram Financial Chit Corporation Limited — Mayiladuturai</span>
    <span class="branch-box">Branch : ${branch}</span>
  </div>

  <!-- ── SUB HEADER ── -->
  <div class="sub-header">
    <span class="section-tag">Payment Section</span>
    <span class="memo-badge">Memo Slip</span>
  </div>

  <!-- ── NAME BLOCK ── -->
  <div class="name-block">
    <div class="name-row">
      <span class="name-label">Name:</span>
      <span class="name-val">${name}</span>
      <span class="father-val">${relation}&nbsp;${marital_status === "married" && gender === "female" ? spouse_name : sio}</span>
    </div>
    <div class="address-val">${address}<br/>
${(occupation || "").toUpperCase() ?? "-"}</div>
  </div>

  <!-- ── CHIT TABLE ── -->
  <div class="main-table-wrap">
    <table class="chit-table">
      <thead>
        <tr>
          <th>SUBS</th>
          <th>Group No</th>
          <th>Lot No</th>
          <th>Chit Value</th>
          <th>Auc No</th>
          <th>Auc Date</th>
          <th>Prize Amount</th>
          <th>Future Dues</th>
          <th>Date of Deposit &amp; Bank</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>${subs}</td>
          <td>${chit_no}</td>
          <td>${group_no}</td>
          <td>${formatINR(chit_value)}</td>
          <td>${auc_no}/${chit_duration}</td>
          <td>${auc_date}</td>
          <td>${formatINR(prize_amount)}</td>
          <td>${formatINR(futureDues)}</td>
          <td>-</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- ── BODY TWO COLUMNS ── -->
  <div class="body-cols">

    <!-- LEFT — Regular/Defaulter + ILC -->
    <div class="left-col">
      <div class="sec-title">Regular / Defaulter</div>
      <table style="width:100%;border-collapse:collapse;color:#000000;font-size:19px;">
      ${row(
        '<span style="color:#000000;font-size:26px;">Chit Value</span>',
        `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">${formatINR(chit_value)}</span>`,
        false,
        "right",
      )}
      ${row(
        `<span style="color:#000000;font-size:26px;">Credit as on ${auc_date}</span>`,
        `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">${formatINR(credit_amount)}</span>`,
        false,
        "right",
      )}
      ${row(
        '<span style="color:#000000;font-size:26px;">Balance</span>',
        `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">${formatINR(balance)}</span>`,
        false,
        "right",
      )}
      </table>

      <div class="sec-title" style="margin-top:10px;">I.L.C Signature</div>
      <table style="width:100%;border-collapse:collapse;color:#000000;font-size:18px;">
      ${row(
        is_igst
          ? '<span style="color:#000000;font-size:26px;">IC + IGST</span>'
          : '<span style="color:#000000;font-size:26px;">IC + CGST + SGST</span>',

        Number(auc_no) === Number(chit_duration)
          ? `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">
        -
      </span>`
          : is_igst
            ? `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">
          ${formatINR(icCharges)} + ${formatINR(igst)} = ${formatINR(total)}
        </span>`
            : `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">
          ${formatINR(icCharges)} + ${formatINR(cgst)} + ${formatINR(sgst)} = ${formatINR(total)}
        </span>`,
      )}
        ${row(
          '<span style="color:#000000;font-size:26px;">RT No and Date</span>',
          `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">${rt_no_date_1}</span>`,
        )}

        ${row(
          '<span style="color:#000000;font-size:26px;">Veri. Fees &amp; Adv.</span>',
          `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">${veri_fees_adv}</span>`,
        )}

        ${row(
          '<span style="color:#000000;font-size:26px;">RT No and Date</span>',
          `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">${rt_no_date_2}</span>`,
        )}

        ${row(
          '<span style="color:#000000;font-size:26px;">CGST 9%</span>',
          `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">${cgst_9}</span>`,
        )}

        ${row(
          '<span style="color:#000000;font-size:26px;">SGST 9%</span>',
          `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">${sgst_9}</span>`,
        )}

        ${row(
          '<span style="color:#000000;font-size:26px;">IGST 18%</span>',
          `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">${igst_18}</span>`,
        )}

        ${row(
          '<span style="color:#000000;font-size:26px;">Canvassed by</span>',
          `<span style="font-size:26px;font-weight:700;color:#1a2e5a;">${canvassed_by}</span>`,
        )}
      </table>
    </div>

    <!-- RIGHT — Nature of Security -->
    <div class="right-col">
      <div class="sec-title">Nature of Security</div>
      <div class="security-grid">
        ${securityItems
          .map(
            (item) => `
          <div class="security-item">
            ${checkBox(security[item.key])}
            <span style="color:#000000;">${item.label}</span>
          </div>`,
          )
          .join("")}
      </div>
    </div>
  </div>

  <!-- ── BOTTOM TWO COLUMNS ── -->
  <div class="bottom-cols">

    <!-- LEFT — Section Report -->
    <div class="bottom-left">
      <div class="sec-title">Section Report</div>
      <table style="width:100%;border-collapse:collapse;color:#000000;">
       ${row(
         '<span style="color:#000000;font-size:26px;">Prize Amount</span>',
         `<span style="font-size:26px;font-weight:700;color:#1a2e5a;margin-left:25rem">${formatINR(prize_amount_report)}</span>`,
       )}

        <tr>
          <td colspan="3" style="padding:3px 10px;font-size:19px;color:#000;font-style:italic;font-weight:700;">
            Less
          </td>
        </tr>

        ${row(
          '<span style="color:#000000;font-size:26px;">CGST 9%</span>',
          `<span style="font-size:26px;font-weight:700;color:#1a2e5a;margin-left:27.3rem;margin-bottom:-20px">${formatINR(less_cgst_9)}</span>`,
        )}

        ${row(
          '<span style="color:#000000;font-size:26px;">SGST 9%</span>',
          `<span style="font-size:26px;font-weight:700;color:#1a2e5a;margin-left:27.3rem;margin-bottom:-20px">${formatINR(less_sgst_9)}</span>`,
        )}

        ${row(
          '<span style="color:#000000;font-size:26px;">IGST 18%</span>',
          `<span style="font-size:26px;font-weight:700;color:#1a2e5a;margin-left:27.3rem;">${formatINR(less_igst_18)}</span>`,
        )}
      </table>
      <div class="cheque-bar">
        <span class="label">Cheque For</span>
        <span class="value">₹ ${formatINR(cheque_for)}</span>
      </div>
    </div>

    <!-- RIGHT — Dates -->
    <div class="bottom-right">
      <div class="sec-title">Registration &amp; Agreement Details</div>

      <table class="date-info-table">
      ${dateRow(
        '<span style="color:#000000;font-size:21px;">P.SO.NO</span>',
        "",
        `<span style="font-size:18px;font-weight:700;color:#1a2e5a;margin-left:-35px">${pso_no}</span>`,
        '<span style="color:#000000;font-size:20px;font-weight:700">Date</span>',
        `<span style="font-size:18px;font-weight:700;color:#1a2e5a;">${pso_date}</span>`,
      )}

      ${dateRow(
        '<span style="color:#000000;font-size:23px;">AG.NO</span>',
        "",
        `<span style="font-size:18px;font-weight:700;color:#1a2e5a;margin-left:-35px">${ag_no}</span>`,
        '<span style="color:#000000;font-size:20px;font-weight:700;">Date</span>',
        `<span style="font-size:18px;font-weight:700;color:#1a2e5a;">${ag_date}</span>`,
      )}

      <tr>
        <td style="padding:4px 10px;font-size:20px;color:#000;font-weight:600;">
          Commencement Certificate Date
        </td>
        <td colspan="4" style="padding:4px 10px;font-size:20px;font-weight:700;color:#1a2e5a;">
          ${ag_date}
        </td>
      </tr>

      <tr>
        <td style="padding:4px 10px;font-size:20px;color:#000;font-weight:600;">
          Dt. Of Commencement of Chit
        </td>
        <td colspan="4" style="padding:4px 10px;font-size:20px;font-weight:700;color:#1a2e5a;">
          ${dt_of_commencement}
        </td>
      </tr>

      <tr>
        <td style="padding:4px 10px;font-size:20px;color:#000;font-weight:600;">
          Dt. Of Termination of Chit
        </td>
        <td colspan="4" style="padding:4px 10px;font-size:20px;font-weight:700;color:#1a2e5a;">
          ${dt_of_termination}
        </td>
      </tr>

    </table>
    </div>
  </div>

  <!-- ── FOOTER ── -->
  <div class="memo-footer">
    <div class="line"></div>
    <span class="footer-text">The Mayavaram Financial Chit Corporation Limited</span>
    <div class="line"></div>
  </div>

</div>`;
};

export const generateMemoTemplate = (data, formData = {}) => {
  const rawList = Array.isArray(data) ? data : data ? [data] : [];

  const seen = new Set();
  const applicants = rawList.filter((item) => {
    const id = item?.applicant_id;
    if (id && seen.has(id)) return false;
    if (id) seen.add(id);
    return true;
  });

  const pages = applicants
    .map(
      (applicant) => `
    <div class="print-page">
      ${renderSingleMemo(applicant, formData)}
    </div>
  `,
    )
    .join("");

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      background: #fff;
    }

    .print-page {
      width: 1400px;  
      min-height: 793px;
      padding: 4px;
      background: #fff;
      box-sizing: border-box;
    }

    /* ── OUTER WRAPPER ── */
    .memo-wrap {
      width: 100%;
      border: 1.5px solid #1a2e5a;
      border-radius: 2px;
      overflow: hidden;
      background: #fff;
    }

    /* ── TOP HEADER BAR ── */
    .top-bar {
      border: 1px solid #1a2e5a;
      padding: 10px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .top-bar .corp-name {
      color: #1a2e5a;
      font-size: 19px;
      font-weight: 700;
      letter-spacing: 1.2px;
      text-transform: uppercase;
    }
    .top-bar .branch-box {
      border: 1px solid #1a2e5a;
      border-radius: 6px;
      padding: 4px 14px;
      font-weight: 700;
      color: #000000;
      font-size: 20px;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }

    /* ── SUB HEADER ── */
    .sub-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 24px;
      background: #eef1f9;
      border-bottom: 1px solid #d0d6ec;
    }
    .sub-header .section-tag {
      font-size: 17px;
      font-weight: 700;
      color: #1a2e5a;
      letter-spacing: 1.5px;
      text-transform: uppercase;
    }
    .sub-header .memo-badge {
      border: 1px solid #1a2e5a;
      color: #1a2e5a;
      font-size: 17px;
      font-weight: 700;
      letter-spacing: 3px;
      padding: 4px 18px;
      border-radius: 20px;
      text-transform: uppercase;
      position: absolute;
      left: 38rem;
    }

    /* ── NAME BLOCK ── */
    .name-block {
      padding: 10px 24px 6px;
      margin-bottom:10px;
      border-bottom: 1px solid #e8ebf4;
      background: #fff;
    }
    .name-block .name-row {
      display: flex;
      align-items: baseline;
      gap: 8px;
    }
    .name-block .name-label {
      font-size: 18px;
      font-weight: 700;
      color: #000000;
      text-transform: uppercase;
      letter-spacing: 1px;
      min-width: 50px;
    }
    
    .name-block .name-val {
      flex: 1 1 auto;
      min-width: 0;          
      font-size: 26px;
      font-weight: 700;
      color: #1a2e5a;
      margin-left: 15px;
      text-transform: uppercase;
      white-space: nowrap;  
      display: inline-block;
      padding: 4px;
    }
    .name-block .father-val {
      font-size: 26px;
      color: #000000;
      font-weight: 700;
      margin-left: 45rem;
    }
    .name-block .address-val {
      font-size: 22px;
      color: #000000;
      margin-top: 4px;
      font-weight: 700;
      padding-left: 58px;
      margin-bottom: 40px;
    }

    /* ── MAIN TABLE SECTION ── */
    .main-table-wrap {
      padding: 12px 24px 0;
    }
    .chit-table {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #c8cdd8;
      border-radius: 8px;
      overflow: hidden;
      font-size: 18px;
    }
    .chit-table thead tr {
      border: 1px solid #1a2e5a;
      color: #1a2e5a;
      font-weight: 700;
    }
    .chit-table thead th {
      padding: 8px 10px;
      font-size: 21px;
      font-weight: 700;
      letter-spacing: 0.3px;
      text-align: center;
      border-right: 1px solid rgba(255,255,255,0.15);
    }
    .chit-table thead th:last-child { border-right: none; }
    .chit-table tbody tr {
      background: #f7f9ff;
    }
    .chit-table tbody td {
      padding: 9px 10px;
      text-align: center;
      font-size: 21px;
      font-weight: 700;
      color: #1a2e5a;
      border-right: 1px solid #dde2f0;
    }
    .chit-table tbody td:last-child { border-right: none; }

    /* ── TWO COLUMN BODY ── */
    .body-cols {
      display: flex;
      gap: 0;
      padding: 12px 24px;
      border-bottom: 1px solid #e8ebf4;
    }
    .left-col {
      flex: 1;
      padding-right: 16px;
      border-right: 1.5px solid #dde2f0;
    }
    .right-col {
      flex: 1;
      padding-left: 16px;
    }

    /* ── SECTION TITLE ── */
    .sec-title {
      font-size: 17px;
      font-weight: 700;
      color: #1a2e5a;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      padding: 4px 0 6px;
      border-bottom: 1.5px solid #1a2e5a;
      margin-bottom: 6px;
    }

    /* ── SECURITY GRID ── */
    .security-grid {
      display: column;
      grid-template-columns: 1fr 1fr;
      gap: 5px 10px;
      column-gap: 20px;
      margin-bottom: 10px;
    }
    .security-item {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 26px;
      color: #000000;
      font-weight: 600;
      margin-bottom: 10px;
    }

    /* ── BOTTOM COLS ── */
    .bottom-cols {
      display: flex;
      padding: 0 24px 12px;
      gap: 0;
      margin-bottom: 150px;
    }
    .bottom-left {
      flex: 1;
      padding-right: 16px;
      border-right: 1.5px solid #dde2f0;
    }
    .bottom-right {
      flex: 1;
      padding-left: 16px;
    }

    /* ── AMOUNT HIGHLIGHT ── */
    .cheque-bar {
      display: flex;
      align-items: center;
      border: 1px solid #1a2e5a;
      border-radius: 6px;
      padding: 8px 14px;
      margin-top: 8px;
      gap: 10px;
    }
    .cheque-bar .label {
      color: #1a2e5a;
      font-size: 26px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    .cheque-bar .value {
      color: #1a2e5a;
      font-size: 26px;
      font-weight: 700;
      margin-left: auto;
    }

    /* ── DATE INFO TABLE ── */
    .date-info-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 4px;
    }

    /* ── FOOTER ── */
    .memo-footer {
      background: #eef1f9;
      border-top: 1.5px solid #d0d6ec;
      padding: 7px 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }
    .memo-footer .line {
      flex: 1;
      height: 1px;
      background: #1a2e5a;
      opacity: 0.2;
    }
    .memo-footer .footer-text {
      font-size: 16px;
      font-weight: 700;
      color: #1a2e5a;
      letter-spacing: 2px;
      text-transform: uppercase;
    }

    @media print {
      .print-page { page-break-after: always; }
      .print-page:last-child { page-break-after: auto; }
    }
  </style>
</head>
<body>
${pages}
</body>
</html>`;
};

export default generateMemoTemplate;
