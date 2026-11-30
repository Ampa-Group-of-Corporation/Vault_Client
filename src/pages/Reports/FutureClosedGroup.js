import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";
import Helpers from "../../utills/Helpers";

export const generateFutureClosedGroupReport = (
  dataObj = {},
  formData = {},
) => {
  const data = Array.isArray(dataObj.data) ? dataObj.data : [];
  const fmtDate = (d) => {
    if (!d) return "-";
    try {
      const dt = new Date(d);
      if (isNaN(dt)) return d;
      return dt.toLocaleDateString("en-GB");
    } catch {
      return d;
    }
  };

  const rows = data.length
    ? data
        .sort(
          (a, b) =>
            moment(a.termination_date).valueOf() -
            moment(b.termination_date).valueOf(),
        )
        .map((item) => {
          const date = item.termination_date || "";
          return `
          <tr>
            <td>${fmtDate(date)}</td>
            <td>${item.active_status || "-"}</td>
            <td>${item.chit_id || "-"}</td>
            <td>${Helpers.priceFormate(Number(item.monthly_due)) ?? "-"}</td>
            <td>${item.member ?? "-"}</td>
            <td>${Helpers.priceFormate(Number(item.amount)) ?? "-"}</td>
            
          </tr>
        `;
        })
        .join("")
    : `<tr><td colspan="6">No records found.</td></tr>`;

  const totalSubscription = data?.reduce(
    (s, it) => s + (Number(it.monthly_due) || 0),
    0,
  );
  const totalMembers = data?.reduce((s, it) => s + (Number(it.member) || 0), 0);
  const totalValue = data?.reduce((s, it) => s + (Number(it.amount) || 0), 0);

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Future Closed Groups Report</title>
<style>
  body { font-family: Arial, Helvetica, sans-serif; margin: 10px 20px; color:#000; background: #fff; }
  .header-row { display:flex; align-items:center; justify-content:center; gap:16px; flex-wrap:wrap; margin-bottom:6px; }
  .logo-left { width:120px; max-width:25%; }
  .header-container {
        display: flex; 
        justify-content: center;
        align-items: center;
        gap: 10px;
      }  
  .logo {
        width: 80px;
        height: 70px;
        object-fit: contain;
      }  
  .title-wrap { text-align:center; flex:1; min-width:200px; }
  .title-wrap h2 { margin:-10px; font-size:18px; }
  .title-wrap p { margin-top:-10px; font-size:13px; color:#222; }
  .rule { text-align:center; font-size:11px; font-weight:bold; margin:8px 0 12px; }
  .meta { font-size:13px; margin:6px 0; }
  table { width:100%; border-collapse:collapse; margin-top:8px; table-layout:fixed; }
  th, td { border: 1px solid #444; padding:8px; text-align:center; font-size:12px; word-break:break-word; }
  th { background:#cfd8dc; font-weight:700; }
  tfoot td { background:#eef6ee; font-weight:700; }
  .section-title { background:#eceff1; padding:8px; text-align:center; font-weight:bold; margin-top:12px; }
  @media (max-width: 700px) {
    .logo-left { width:70px; }
    .title-wrap h2 { font-size:16px; }
    th, td { padding:6px; font-size:11px; }
  }
  @media print {
      body { background: #ffffff; }
      .page {
        padding: 10mm;
      }
      @page { size: A5 landscape; margin: 6mm; }
      * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }

      thead { display: table-header-group; }
      tfoot { display: table-row-group; }

      tbody tr:last-child { page-break-after: avoid; break-after: avoid; }
      tfoot { page-break-before: avoid; break-before: avoid; }
  }
</style>
</head>
<body>
  <div class="header-row">
    <div class="title-wrap">
      <div class="header-container">
      <img src="${logoImage}" class="logo" />
      <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
      </div>
      <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
    </div>
  </div>

  <div class="rule">LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82) AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES</div>

  <div class="meta">
    <p><strong>Branch:</strong> ${
      formData.branch || dataObj.branch || "All Branches"
    }</p>
    <p><strong>From Date:</strong> ${fmtDate(dataObj.date || formData.date)}</p>
    <p><strong>To / Future Date:</strong> ${fmtDate(
      dataObj.future_date || formData.future_date,
    )}</p>
  </div>

  <h4 class="section-title">FUTURE CLOSED GROUPS REPORT</h4>

  <table>
    <thead>
      <tr>
        <th>Future Closed Date</th>
         <th>Status</th>
        <th>Group / Chit ID</th>
        <th>Monthly Subscription</th>
        <th>Members</th>
        <th>Chit Value</th>
       
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
    <tfoot>
      <tr>
        <td colspan="3" style="text-align:right">Totals:</td>
        <td>₹${totalSubscription.toLocaleString()}</td>
        <td>${totalMembers.toLocaleString()}</td>
        <td>₹${totalValue.toLocaleString()}</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`;
};

export default generateFutureClosedGroupReport;
