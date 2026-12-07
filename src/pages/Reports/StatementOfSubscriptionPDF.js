import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";

const toNum = (v) => Number(v || 0);
const hasValue = (v) => v !== undefined && v !== null && v !== "";

function mapSubscriptions(apiData) {
  const rows = (apiData?.data || []).map((e, i) => {
    const saAmount = toNum(e?.total_actual_due ?? "0");
    const subsPaid = toNum(e?.subs_paid);
    const dividendCredited = toNum(e?.total_dividend);
    const total = hasValue(e?.combined_total)
      ? toNum(e.combined_total)
      : subsPaid + dividendCredited;
    const amountYetDue = hasValue(e?.due) ? toNum(e.due) : 0;
    const penalty = toNum(e?.penalty);
    const excess = hasValue(e?.excess) ? toNum(e.excess) : 0;

    return {
      chitNo: e?.lot_no ?? i + 1,
      name: e?.full_name ?? "",
      subsPaid,
      dividendCredited,
      total,
      amountYetDue,
      penalty,
      excess,
    };
  });

  return { rows };
}

const fmtNumber = (v) =>
  Math.round(Number(v || 0)).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  });
const blankIfZero = (v) =>
  Math.round(Number(v || 0)) === 0 ? "" : fmtNumber(v);
const dashIfZero = (v) =>
  Math.round(Number(v || 0)) === 0 ? "-" : fmtNumber(v);

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export function generateSTATEMENTOFSUBSCRIPTIONSCOLLECTEDPdf(
  apiData,
  formData,
  logoUrl = null,
) {
  const { saAmount, rows } = mapSubscriptions(apiData);

  // ---------------- header values ----------------
  const formNo = "82.A";
  const companyName = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
  const companyPlace = "MAYILADUTURAI.";

  const asOnRaw = moment(apiData?.to_date).format("DD.MM.YYYY") ?? "";
  const asOnDate = moment(asOnRaw).format("DD.MM.YYYY");

  const chitAgreementNo = apiData?.registration_no ?? "";
  const chitAgreementDate = moment(apiData?.registration_date).format("DD.MM.YYYY") ?? "";
  const monthlyAmount = Number(apiData?.monthly_due || 0);
  const months = Number(apiData?.months || 0);
  const groupNo = apiData?.chit_id ?? formData?.chit_id ?? "";

  const monthlyAmountNum = monthlyAmount * months;
  // Logo must be an absolute URL when the HTML is opened in a new window
  const logoSrc =
    logoUrl ||
    (logoImage ? new URL(logoImage, window.location.origin).href : "");

  // ---------------- rows + totals ----------------
  const sums = {
    subsPaid: 0,
    dividendCredited: 0,
    total: 0,
    amountYetDue: 0,
    penalty: 0,
    excess: 0,
  };

  const rowHtml = rows
    .map((r) => {
      Object.keys(sums).forEach((k) => {
        sums[k] += r[k];
      });

      return `
      <tr>
        <td class="c">${esc(r.chitNo)}</td>
        <td class="l">${esc(r.name)}</td>
        <td class="r">${fmtNumber(r.subsPaid)}</td>
        <td class="r">${fmtNumber(r.dividendCredited)}</td>
        <td class="r">${fmtNumber(r.total)}</td>
        <td class="r">${blankIfZero(r.amountYetDue)}</td>
        <td class="r">${blankIfZero(r.penalty)}</td>
        <td class="r">${dashIfZero(r.excess)}</td>
        <td class="r">${fmtNumber(monthlyAmountNum)}</td>
      </tr>`;
    })
    .join("");

  // ---------------- styles ----------------
  const styles = `
    body { font-family: Arial, sans-serif; font-size:12px; padding:20px; background:#f5f5f5; color:#000; }
    .container { width:860px; margin:auto; background:#fff; padding:20px; box-shadow:0 0 10px #0002; }

    .form-no { font-weight:bold; font-size:12px; }
    .top { display:flex; align-items:center; margin-top:4px; }
    .logo { width:90px; flex-shrink:0; }
    .logo img { max-width:70px; max-height:70px; }
    .company { flex:1; text-align:center; }
    .company-row { display:flex; justify-content:space-between; align-items:baseline; }
    .company-row .name { flex:1; text-align:center; font-weight:bold; font-size:14px; }
    .company-row .sa { font-weight:bold; font-size:13px; white-space:nowrap; }
    .place { font-weight:bold; font-size:13px; margin-top:3px; }
    .extract { font-size:12px; margin-top:4px; line-height:1.4;margin-left:-5rem; }
    .title { margin-top:6px; font-size:13px; font-weight:bold; text-align:center;margin-left:1rem; }

    .info { display:flex; margin-top:6px; }
    .info .chit-no { width:37%; font-weight:bold; font-size:13px; align-self:flex-end; padding:0 0 6px 2px; }
    .info .box { text-align:center; padding:6px 4px; font-size:12px; line-height:1.5; }
    .info .box b { display:block; font-size:13px; }
    .info .dated { width:20%; }
    .info .monthly { width:21%; margin-left:-1px; }
    .info .group { width:22%; margin-left:-1px; }

    table { width:100%; border-collapse:collapse; table-layout:fixed; font-size:12px; }
    th, td { border:1px solid #000; padding:5px 8px; vertical-align:middle; word-wrap:break-word; }
    th { font-weight:bold; text-align:center; padding:8px 4px; line-height:1.4; }
    th.name { vertical-align:bottom; }
    td.c { text-align:center; }
    td.l { text-align:left; padding-left:8px; }
    td.r { text-align:right; padding-right:8px; }
    tfoot td { font-weight:bold; text-align:right; padding:8px; }
    tfoot td.co { text-align:center; }
    thead { display:table-header-group; }
    tfoot { display:table-footer-group; }
    tr { page-break-inside:avoid; }

    .certified { margin-top:14px; font-size:12px; }
    .verified { text-align:center; margin-top:14px; font-size:13px; }
    .signs { display:flex; justify-content:space-between; margin-top:50px; font-size:13px; padding:0 20px; page-break-inside:avoid; }

    @media print {
      body { background:#fff; padding:0; }
      .container { width:100%; box-shadow:none; padding:0; }
      @page { size: A4 portrait; margin: 8mm; }
      * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  `;

  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Statement of Subscriptions Collected</title>
<style>${styles}</style>
</head>

<body>
  <div class="container">

    <div class="form-no">Form No:${esc(formNo)}</div>

    <div class="top">
      <div class="logo">${logoSrc ? `<img src="${logoSrc}" alt="logo" />` : ""}</div>
      <div class="company">
        <div class="company-row">
          <div class="name">${esc(companyName)}</div>
          <div class="sa">S.A. Rs. ${fmtNumber(monthlyAmountNum)}/-</div>
        </div>
        <div class="place">${esc(companyPlace)}</div>
        <div class="extract">
          Extract from Registers and books of accounts maintained by<br/>
          The Foreman for the Payment of prized amounts to the prized subscribers
        </div>
      </div>
    </div>

    <div class="title">STATEMENT OF SUBSCRIPTIONS COLLECTED UPTO ${asOnRaw}</div>

    <div class="info">
      <div class="chit-no">Chit Agreement No. ${esc(chitAgreementNo)}</div>
      <div class="box dated">Dated:<b>${chitAgreementDate}</b></div>
      <div class="box monthly">Monthly Rs.<b>${fmtNumber(monthlyAmount)}/-</b></div>
      <div class="box group">Group No.<b>${esc(groupNo)}</b></div>
    </div>

    <table>
      <colgroup>
        <col style="width:30%" />
        <col style="width:50%" />
        <col style="width:40%" />
        <col style="width:40%" />
        <col style="width:40%" />
        <col style="width:40%" />
        <col style="width:40%" />
        <col style="width:40%" />
        <col style="width:40%" />
      </colgroup>

      <thead>
        <tr>
          <th>Chit<br/>No.</th>
          <th class="name">Name</th>
          <th>Subs.Paid in<br/>Cash<br/>Rs.</th>
          <th>Dividend<br/>Credited<br/>Rs.</th>
          <th>Total<br/>Rs.</th>
          <th>Amount<br/>yet due<br/>Rs.</th>
          <th>Penalty<br/>levied<br/>Rs.</th>
          <th>Excess<br/>Colln.<br/>Rs.</th>
          <th>Schedule<br/>Amount.<br/>Rs.</th>
        </tr>
      </thead>

      <tbody>${rowHtml}</tbody>

      <tfoot>
        <tr>
          <td class="co">Total</td>
          <td></td>
          <td>${fmtNumber(sums.subsPaid)}</td>
          <td>${fmtNumber(sums.dividendCredited)}</td>
          <td>${fmtNumber(sums.total)}</td>
          <td>${blankIfZero(sums.amountYetDue)}</td>
          <td>${blankIfZero(sums.penalty)}</td>
          <td>${dashIfZero(sums.excess)}</td>
          <td></td>
        </tr>
      </tfoot>
    </table>

    <div class="certified">Certified that the above particulars are the true extract of the individual ledger maintained for the group.</div>

    <div class="verified">VERIFIED</div>

    <div class="signs">
      <div>ASSISTANT</div>
      <div>AUTHORISED OFFICER</div>
    </div>

  </div>
</body>
</html>
`;
}
