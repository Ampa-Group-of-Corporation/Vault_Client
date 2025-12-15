export function generatePassbookTemplate(apiData, formData) {
  const header = apiData.applicantData || {};
  const rows = apiData.passbook || [];

  const totalDividend = rows.reduce(
    (sum, r) => sum + Number(r.Dividend || 0),
    0
  );
  const totalSubscription = rows.reduce(
    (sum, r) => sum + Number(r.Subscription_paid || 0),
    0
  );
  const totalReceived = rows.reduce(
    (sum, r) => sum + Number(r.amount_received_back || 0),
    0
  );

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

  const lastTotalSubscription =
    rows.length > 0 ? rows[rows.length - 1].total_subscription : 0;

  // ⭐ Table Rows HTML
  const rowHtml = rows
    .map(
      (r) => `
      <tr class="${r.is_special ? "special-row" : ""}">
        <td>${fmtDate(r.date)}</td>
        <td>${r.ins_no || "-"}</td>
        <td>${r.particulars || "-"}</td>
        <td>${r.receipt_no || "-"}</td>
        <td>${r.Dividend || 0}</td>
        <td>${r.Subscription_paid || 0}</td>
        <td>${r.amount_received_back || 0}</td>
        <td>${r.total_subscription || 0}</td>
      </tr>
    `
    )
    .join("");

  // ⭐ Styles
  const styles = `
body { font-family: Arial; background:#f5f5f5; padding:20px; }
.container { width:1000px; margin:auto; background:white; padding:30px; box-shadow:0 0 10px #0002; }
.header { text-align:center; border-bottom:2px solid #333; padding-bottom:15px; }
.section-title { background:#eceff1; font-weight:bold; text-align:center; padding:8px; }
.info-section { display:grid; grid-template-columns:1fr 1fr; gap:10px; background:#f9f9f9; padding:15px; border:1px solid #ddd; }
.label { font-weight:bold; }
table { width:100%; border-collapse:collapse; margin-top:20px; font-size:12px; }
td,th { border:1px solid #333; padding:6px;text-align:center; }
th { background:#cfd8dc; }
.special-row { background:#fffacd !important; font-weight:bold; text-align:center; }
tfoot td { background:#d1e7dd; font-weight:bold;text-align:center; }
`;

  // ⭐ Final HTML
  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Passbook Report</title>

<style>${styles}</style>

</head>

<body>
  <div class="container">

    <div class="header">
      <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
      <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
      <p>Ph. 04364 - 223132, 223360</p>
    </div>

    <div class="section-title">PassBook</div>

    <div class="info-section">
      <div><span class="label">Branch:</span> ${header.branch || "-"}</div>
      <div><span class="label">Name of Subscriber:</span> ${
        header.full_name || "-"
      }</div>
      <div><span class="label">Chit Id:</span> ${header.chit_id || "-"}</div>
      <div><span class="label">Lot No:</span> ${header.lot_no || "-"}</div>
    </div>

    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Installment No</th>
          <th>Particulars</th>
          <th>Receipt No</th>
          <th>Dividend</th>
          <th>Subscription Paid</th>
          <th>Amount Received</th>
          <th>Total</th>
        </tr>
      </thead>

      <tbody>
        ${rowHtml}
      </tbody>

      <tfoot>
        <tr>
          <td colspan="4" style="text-align:right;font-weight:bold">TOTAL</td>
          <td>${totalDividend}</td>
          <td>${totalSubscription}</td>
          <td>${totalReceived}</td>
        <td>${lastTotalSubscription}</td>
        </tr>
        <tr style="background:#ffeeba;font-weight:bold;">
         <td colspan="7" style="text-align:right;font-weight:bold">Excess Amount</td>
         <td>${header.excess_amount || 0}</td>
        </tr>
      </tfoot>
    </table>
  </div>
</body>
</html>
`;
}
