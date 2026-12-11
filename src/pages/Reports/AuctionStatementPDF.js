import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";

export function generateAuctionStatementPdf(apiData, formData, logoUrl = null) {
  const rows = Array.isArray(apiData?.data) ? apiData.data : [];

  // ---------------- helpers ----------------
  const fmtDate = (d) => {
    if (!d) return "";
    const m = moment(d);
    return m.isValid() ? m.format("DD-MM-YYYY") : d;
  };

  const fmtNumber = (v) =>
    Number(v || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 });

  const fmtDecimal = (v) =>
    Number(v || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  // ---------------- header values ----------------
  const formNo = "82";
  const companyName = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD";
  const companyAddress = "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001";
  const companyPhone = "Ph. 04364 - 223132, 223360";

  const chitAgreementNo = apiData?.registration_no ?? "";
  const chitAgreementDate = apiData?.registration_date
    ? moment(apiData.registration_date).format("DD-MM-YYYY")
    : "";
  const toDate = moment(apiData?.to_date).format("DD-MM-YYYY") ?? "";
  const monthlyAmount = apiData?.monthly_due ?? "";
  const groupNo = apiData?.chit_id ?? formData?.chit_id ?? "";
  const duration = Number(apiData?.duration || 0);

  // Logo must be an absolute URL when opened in a new window / iframe
  const logoSrc =
    logoUrl ||
    (logoImage ? new URL(logoImage, window.location.origin).href : "");

  // ---------------- totals ----------------
  let totalPrize = 0;
  let totalCommission = 0;
  let totalDividendDeclaration = 0;
  let totalDividendPerMember = 0;

  const rowHtml = rows
    .map((r, i) => {
      const prize = Number(r.prize_amount || 0);
      const commission = Number(r.company_commission || 0);
      const declaration = Number(r.net_dividend || 0);
      const perMember = Number(r.dividend_per_person || 0);

      totalPrize += prize;
      totalCommission += commission;
      totalDividendDeclaration += declaration;
      totalDividendPerMember += perMember;

      return `
      <tr>
        <td class="c">${esc(r.auction_no ?? i + 1)}</td>
        <td class="c">${fmtDate(r.auction_date)}</td>
        <td class="c">${esc(r.lot_no ?? "")}</td>
        <td class="l">${esc(r.full_name ?? "")}</td>
        <td class="r">${fmtNumber(prize)}</td>
        <td class="r">${fmtNumber(commission)}</td>
        <td class="r">${fmtNumber(declaration)}</td>
        <td class="r">${fmtNumber(perMember)}</td>
      </tr>`;
    })
    .join("");

  const roundOffValue =
    Math.round(
      (totalDividendDeclaration - totalDividendPerMember * duration) * 100,
    ) / 100;

  const roundOffText =
    roundOffValue === 0
      ? "Nil"
      : `${roundOffValue > 0 ? "+" : "-"}${fmtDecimal(
          Math.abs(roundOffValue),
        )}`;

  // ---------------- styles ----------------
  const styles = `
    body { font-family: Arial, sans-serif; font-size:13px; padding:20px; background:#f5f5f5; color:#000; }
    .container { width:760px; margin:auto; background:#fff; padding:20px; box-shadow:0 0 10px #0002; }

    .form-no { font-weight:bold; font-size:13px; }
    .top { display:flex; align-items:center; margin-top:6px; }
    .logo { width:110px; flex-shrink:0; }
    .logo img { max-width:100px; max-height:80px; }
    .company { flex:1; text-align:center; }
    .company h2 { margin:0 0 4px; font-size:17px; }
    .company p { margin:2px 0; font-size:13px; }
    .stmt-title { margin-top:6px; font-size:16px; font-weight:bold; }

    .chit-line { text-align:center; margin:14px 0 10px; font-size:13px; white-space:pre-wrap; }

    table { width:100%; border-collapse:collapse; table-layout:fixed; }
    th, td { border:1px solid #000; padding:12px 8px; vertical-align:middle; word-wrap:break-word; }
    th { font-weight:bold; text-align:center; padding:14px 6px; }
    th.nowrap { white-space:nowrap; font-size:12px; }
    td.c { text-align:center; }
    td.l { text-align:left; padding-left:10px; }
    td.r { text-align:right; padding-right:10px; }
    tfoot td { font-weight:bold; text-align:right; padding:14px 10px; }
    thead { display:table-header-group; }
    tfoot { display:table-footer-group; }
    tr { page-break-inside:avoid; }

    .roundoff { margin-top:20px; display:flex; gap:60px; padding-left:60px; }
    .certified { text-align:center; margin-top:28px; }
    .verified { text-align:center; margin-top:22px; font-weight:bold; }
    .signs { display:flex; justify-content:space-between; margin-top:70px; font-weight:bold; padding:0 30px; page-break-inside:avoid; }

    @media print {
      body { background:#fff; padding:0; }
      .container { width:100%; box-shadow:none; padding:0; }
      @page { size: A4 portrait; margin: 10mm; }
      * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  `;

  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Auction Statement</title>
<style>${styles}</style>
</head>

<body>
  <div class="container">

    <div class="form-no">Form No: ${esc(formNo)}</div>

    <div class="top">
      <div class="logo">${logoSrc ? `<img src="${logoSrc}" alt="logo" />` : ""}</div>
      <div class="company">
        <h2>${esc(companyName)}</h2>
        <p>${esc(companyAddress)}</p>
        <p>${esc(companyPhone)}</p>
        <div class="stmt-title">STATEMENT OF AUCTIONS</div>
      </div>
    </div>

    <div class="chit-line">Chit Agreement No.<strong>${esc(chitAgreementNo)}</strong>       Dated : <strong>${esc(toDate)}</strong>         Monthly Rs.<strong>${esc(monthlyAmount)}/-</strong>        Group No.<strong>${esc(groupNo)}</strong>.</div>

    <table>
      <colgroup>
        <col style="width:11%" />
        <col style="width:14%" />
        <col style="width:9%" />
        <col style="width:21%" />
        <col style="width:12%" />
        <col style="width:13%" />
        <col style="width:12%" />
        <col style="width:10%" />
      </colgroup>

      <thead>
        <tr>
          <th class="nowrap">Auction No.</th>
          <th>Date of Auction</th>
          <th>Lot No.</th>
          <th>Name</th>
          <th>Prize Amount Rs.</th>
          <th>Office Commission Rs.</th>
          <th>Dividend Declaration Rs.</th>
          <th>Dividend to each member Rs.</th>
        </tr>
      </thead>

      <tbody>${rowHtml}</tbody>

      <tfoot>
        <tr>
          <td colspan="4">Total :</td>
          <td>${fmtNumber(totalPrize)}</td>
          <td>${fmtNumber(totalCommission)}</td>
          <td>${fmtNumber(totalDividendDeclaration)}</td>
          <td>${fmtNumber(totalDividendPerMember)}</td>
        </tr>
      </tfoot>
    </table>

    <div class="roundoff">
      <div>Round Off Rs</div>
      <div>${roundOffText}</div>
    </div>

    <div class="certified">Certified that the above particulars are the true extract of the Auction Minutes.</div>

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
