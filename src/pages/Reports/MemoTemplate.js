export const generateMemoTemplate = (data, formData = {}) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "-";
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    return `${day}-${month}-${d.getFullYear()}`;
  };

  const buildAddress = (item) =>
    [item?.address, item?.city, item?.state, item?.pincode, item?.country]
      .filter(Boolean)
      .join(", ") || "-";

  // GST split helper (9% CGST + 9% SGST for intra-state, or 18% IGST for
  // inter-state). Adjust the base amount if your business logic charges
  // GST on something other than company_commission.
  const splitGst = (baseAmount, isIgst) => {
    const base = Number(baseAmount) || 0;
    if (isIgst) {
      return { cgst: 0, sgst: 0, igst: Math.round(base * 0.18) };
    }
    return {
      cgst: Math.round(base * 0.09),
      sgst: Math.round(base * 0.09),
      igst: 0,
    };
  };

  const applicant = Array.isArray(data) ? data[0] : data;

  console.log("applicant..", applicant);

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

  const rows = {
    // ── Top bar / header ────────────────────────────────────────────────
    branch: applicant.branch || "-",
    name: applicant.full_name || "-",
    sio: applicant.father_name || "-",
    address: buildAddress(applicant),

    subs: applicant.ins_actual_due ?? "-",
    group_no: applicant.lot_no || "-",
    chit_no: applicant.chit_id || "-",
    chit_value: applicant.chit_value ?? "-",
    auc_no: applicant.auction_no ?? "-",
    auc_date: formatDate(applicant.winning_date),
    prize_amount: applicant.prize_amount ?? "-",
    future_dues: data.future_due ?? "0",
    date_of_deposit_bank: latestCheque
      ? `${latestCheque.cheque_bank_name || "-"} (${formatDate(latestCheque.cheque_date)})`
      : "-",

    // ── Regular / Defaulter box ──────────────────────────────────────────
    // isRegular: Number(applicant.future_due) === 0,
    credit_as_on_date:
      formatDate(applicant.trans_date) !== "-"
        ? formatDate(applicant.trans_date)
        : formatDate(new Date()),
    credit_amount: applicant.total_paid ?? "-",
    balance: applicant.future_due ?? "0",

    // ── I.L.C Signature section ─────────────────────────────────────────
    // NOTE: the raw API data has no direct equivalent for these — derived
    // from company_commission + a GST split. Replace with real values if
    // your backend calculates these separately.
    ic: applicant.company_commission ?? "-",
    cgst_ilc: gst.cgst || "-",
    sgst_ilc: gst.sgst || "-",
    total_ilc: totalIlc || "-",
    rt_no_date_1: "-", // not present in raw data
    veri_fees_adv: "-", // not present in raw data
    rt_no_date_2: "-", // not present in raw data
    cgst_9: gst.cgst || "-",
    sgst_9: gst.sgst || "-",
    igst_18: gst.igst || "-",
    canvassed_by: applicant.employee_name || "-",

    // ── Section Report (bottom-left) ─────────────────────────────────────
    prize_amount_report: applicant.prize_amount ?? "-",
    less_cgst_9: gst.cgst || "-",
    less_sgst_9: gst.sgst || "-",
    less_igst_18: gst.igst || "-",
    cheque_for:
      applicant.prize_amount !== undefined
        ? Number(applicant.prize_amount) - (gst.cgst + gst.sgst + gst.igst)
        : "-",

    // ── Registration & Agreement details (bottom-right) ──────────────────
    pso_no: applicant.pso_no || "-",
    pso_date: formatDate(applicant.pso_date),
    ag_no: applicant.registration_no || "-",
    ag_date: formatDate(applicant.registration_date),
    commencement_cert_date: formatDate(applicant.commencement_date),
    dt_of_commencement: formatDate(applicant.commencement_date),
    dt_of_termination: formatDate(applicant.termination_date),

    // ── Nature of Security checkboxes ────────────────────────────────────
    // NOTE: not present anywhere in the raw API data — defaulting to false
    // so the memo still renders. Replace with real values if/when your
    // surety records are available.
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
    branch = "-",
    name = "-",
    sio = "-",
    address = "-",
    subs = "-",
    group_no = "-",
    chit_no = "-",
    chit_value = "-",
    auc_no = "-",
    auc_date = "-",
    prize_amount = "-",
    future_dues = "-",
    date_of_deposit_bank = "-",
    isRegular = "-",
    credit_as_on_date = "-",
    credit_amount = "-",
    balance = "-",
    rt_no_date_1 = "-",
    veri_fees_adv = "-",
    rt_no_date_2 = "-",
    cgst_9 = "-",
    sgst_9 = "-",
    igst_18 = "-",
    canvassed_by = "-",
    // Section Report
    prize_amount_report = "-",
    less_cgst_9 = "-",
    less_sgst_9 = "-",
    less_igst_18 = "-",
    cheque_for = "-",
    // Right side dates
    pso_no = "-",
    pso_date = "-",
    ag_no = "-",
    ag_date = "-",
    commencement_cert_date = "-",
    dt_of_commencement = "-",
    dt_of_termination = "-",

    // Nature of Security checkboxes
    security = {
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
  } = rows;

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
      ? `<span style="display:inline-block;width:14px;height:14px;border:1.5px solid #1a2e5a;border-radius:3px;background:#1a2e5a;color:#fff;font-size:11px;line-height:14px;text-align:center;">&#10003;</span>`
      : `<span style="display:inline-block;width:14px;height:14px;border:1.5px solid #aab0c6;border-radius:3px;background:#fff;"></span>`;

  const row = (label, value, bold = false) => `
    <tr>
      <td style="padding:5px 10px;font-size:11.5px;color:#555;font-weight:500;width:160px;white-space:nowrap;">${label}</td>
      <td style="padding:5px 4px;font-size:11px;color:#888;width:10px;">:</td>
      <td style="padding:5px 10px;font-size:11.5px;color:#1a2e5a;font-weight:${bold ? "700" : "500"};">${value}</td>
    </tr>`;

  const dateRow = (label, no, noVal, date, dateVal) => `
    <tr>
      <td style="padding:4px 10px;font-size:11px;color:#555;font-weight:500;">${label}</td>
      <td style="padding:4px 6px;font-size:11px;color:#888;">${no}</td>
      <td style="padding:4px 6px;font-size:11.5px;color:#1a2e5a;font-weight:600;">${noVal}</td>
      <td style="padding:4px 10px;font-size:11px;color:#555;">Date</td>
      <td style="padding:4px 6px;font-size:11.5px;color:#1a2e5a;font-weight:600;">${dateVal}</td>
    </tr>`;

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      background: #fff;
      width: 1050px;
      padding: 20px;
    }

    /* ── OUTER WRAPPER ── */
    .memo-wrap {
      border: 2px solid #1a2e5a;
      border-radius: 10px;
      overflow: hidden;
      background: #fff;
    }

    /* ── TOP HEADER BAR ── */
    .top-bar {
      background: #1a2e5a;
      padding: 10px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .top-bar .corp-name {
      color: #fff;
      font-size: 13.5px;
      font-weight: 700;
      letter-spacing: 1.2px;
      text-transform: uppercase;
    }
    .top-bar .branch-box {
      background: rgba(255,255,255,0.15);
      border: 1px solid rgba(255,255,255,0.4);
      border-radius: 6px;
      padding: 4px 14px;
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.5px;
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
      font-size: 11px;
      font-weight: 700;
      color: #1a2e5a;
      letter-spacing: 1.5px;
      text-transform: uppercase;
    }
    .sub-header .memo-badge {
      background: #1a2e5a;
      color: #fff;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 3px;
      padding: 4px 18px;
      border-radius: 20px;
      text-transform: uppercase;
    }

    /* ── NAME BLOCK ── */
    .name-block {
      padding: 10px 24px 6px;
      border-bottom: 1px solid #e8ebf4;
      background: #fff;
    }
    .name-block .name-row {
      display: flex;
      align-items: baseline;
      gap: 8px;
    }
    .name-block .name-label {
      font-size: 11px;
      font-weight: 700;
      color: #000000;
      text-transform: uppercase;
      letter-spacing: 1px;
      min-width: 50px;
    }
    .name-block .name-val {
      font-size: 14px;
      font-weight: 700;
      color: #1a2e5a;
    }
    .name-block .father-val {
      font-size: 12px;
      color: #000000;
      margin-left: auto;
    }
    .name-block .address-val {
      font-size: 11px;
      color: #000000;
      margin-top: 4px;
      padding-left: 58px;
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
      font-size: 12px;
    }
    .chit-table thead tr {
      background: #1a2e5a;
      color: #fff;
    }
    .chit-table thead th {
      padding: 8px 10px;
      font-size: 11px;
      font-weight: 600;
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
      font-size: 12px;
      font-weight: 600;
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
      font-size: 11px;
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
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5px 10px;
      margin-top: 4px;
    }
    .security-item {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 11px;
      color: #000000;
    }

    /* ── BOTTOM COLS ── */
    .bottom-cols {
      display: flex;
      padding: 0 24px 12px;
      gap: 0;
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
      background: #1a2e5a;
      border-radius: 6px;
      padding: 8px 14px;
      margin-top: 8px;
      gap: 10px;
    }
    .cheque-bar .label {
      color: rgba(255,255,255,0.75);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    .cheque-bar .value {
      color: #fff;
      font-size: 17px;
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
      font-size: 10px;
      font-weight: 700;
      color: #1a2e5a;
      letter-spacing: 2px;
      text-transform: uppercase;
    }
  </style>
</head>
<body>
<div class="memo-wrap">

  <!-- ── TOP BAR ── -->
  <div class="top-bar">
    <span class="corp-name">The Mayavaram Financial Chit Corporation Limited — Mayiladuturai</span>
    <span class="branch-box">Branch : ${branch}</span>
  </div>

  <!-- ── SUB HEADER ── -->
  <div class="sub-header">
    <span class="section-tag">Payment Section</span>
    <span class="memo-badge">Memo Slip</span>
    <span style="font-size:11px;color:#000000;font-weight:500;width:120px;text-align:right;">
      ${applicant.is_employee_chit ? "👤 Employee" : "✔ Regular"}
    </span>
  </div>

  <!-- ── NAME BLOCK ── -->
  <div class="name-block">
    <div class="name-row">
      <span class="name-label">Name</span>
      <span class="name-val">${name}</span>
      <span class="father-val">s/o &nbsp;${sio}</span>
    </div>
    <div class="address-val">${address}</div>
  </div>

  <!-- ── CHIT TABLE ── -->
  <div class="main-table-wrap">
    <table class="chit-table">
      <thead>
        <tr>
          <th>SUBS</th>
          <th>Group No</th>
          <th>Chit No</th>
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
          <td>${group_no}</td>
          <td>${chit_no}</td>
          <td>${formatINR(chit_value)}</td>
          <td>${auc_no}</td>
          <td>${auc_date}</td>
          <td>${formatINR(prize_amount)}</td>
          <td>${formatINR(future_dues)}</td>
          <td>${date_of_deposit_bank}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- ── BODY TWO COLUMNS ── -->
  <div class="body-cols">

    <!-- LEFT — Regular/Defaulter + ILC -->
    <div class="left-col">
      <div class="sec-title">Regular / Defaulter</div>
      <table style="width:100%;border-collapse:collapse;color:#000000;">
      ${row('<span style="color:#000000;">Chit Value</span>', formatINR(chit_value))}
      ${row(`<span style="color:#000000;">Credit as on ${credit_as_on_date}</span>`, formatINR(credit_amount))}
      ${row('<span style="color:#000000;">Balance</span>', formatINR(balance))}
      </table>

      <div class="sec-title" style="margin-top:10px;">I.L.C Signature</div>
      <table style="width:100%;border-collapse:collapse;color:#000000;">
        ${row(
          '<span style="color:#000000;">IC + CGST + SGST</span>',
          `${formatINR(rows.ic)} + ${formatINR(rows.cgst_ilc)} + ${formatINR(rows.sgst_ilc)} = ${formatINR(rows.total_ilc)}`,
        )}
        ${row('<span style="color:#000000;">RT No and Date</span>', rt_no_date_1)}
        ${row('<span style="color:#000000;">Veri. Fees &amp; Adv.</span>', veri_fees_adv)}
        ${row('<span style="color:#000000;">RT No and Date</span>', rt_no_date_2)}
        ${row('<span style="color:#000000;">CGST 9%</span>', cgst_9)}
        ${row('<span style="color:#000000;">SGST 9%</span>', sgst_9)}
        ${row('<span style="color:#000000;">IGST 18%</span>', igst_18)}
        ${row('<span style="color:#000000;">Canvassed by</span>', canvassed_by)}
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
        ${row('<span style="color:#000000;">Prize Amount</span>', formatINR(prize_amount_report), true)}
        <tr><td colspan="3" style="padding:3px 10px;font-size:11px;color:#888;font-style:italic;">Less</td></tr>
        ${row('<span style="color:#000000;">CGST 9%</span>', less_cgst_9)}
        ${row('<span style="color:#000000;">SGST 9%</span>', less_sgst_9)}
        ${row('<span style="color:#000000;">IGST 18%</span>', less_igst_18)}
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
        ${dateRow('<span style="color:#000000;">P.SO.NO</span>', "", pso_no, '<span style="color:#000000;">Date</span>', pso_date)}
        ${dateRow('<span style="color:#000000;">AG.NO</span>', "", ag_no, '<span style="color:#000000;">Date</span>', ag_date)}
        <tr>
          <td style="padding:4px 10px;font-size:11px;color:#000000;font-weight:500;">Commencement Certificate Date</td>
          <td colspan="4" style="padding:4px 10px;font-size:11.5px;color:#1a2e5a;font-weight:600;">${commencement_cert_date}</td>
        </tr>
        <tr>
          <td style="padding:4px 10px;font-size:11px;color:#000000;font-weight:500;">Dt. Of Commencement of Chit</td>
          <td colspan="4" style="padding:4px 10px;font-size:11.5px;color:#1a2e5a;font-weight:600;">${dt_of_commencement}</td>
        </tr>
        <tr>
          <td style="padding:4px 10px;font-size:11px;color:#000000;font-weight:500;">Dt. Of Termination of Chit</td>
          <td colspan="4" style="padding:4px 10px;font-size:11.5px;color:#1a2e5a;font-weight:600;">${dt_of_termination}</td>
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

</div>
</body>
</html>`;
};

export default generateMemoTemplate;
