import logoImage from "../../components/assets/Images/xlsLogo.png";

// 🔥 Convert image → base64
async function getBase64Image(imgUrl) {
  const res = await fetch(imgUrl);
  const blob = await res.blob();

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export async function generatePassbookTemplate(apiData, formData, returnBlob) {
  const header = apiData.Main_section.application || {};
  const excessAmount = apiData.excess_amount || 0;
  const rows = apiData.Entry_section || [];

  // 🔥 Convert logo
  const logoBase64 = await getBase64Image(logoImage);

  const totalDividend = rows.reduce(
    (sum, r) => sum + Number(r.ins_dividend || 0),
    0,
  );
  const totalSubscription = rows.reduce(
    (sum, r) => sum + Number(r.ins_due || 0),
    0,
  );
  const totalReceived = rows.reduce(
    (sum, r) => sum + Number(r.prize_amount || 0),
    0,
  );

  const fmtDate = (d) => {
    if (!d) return "-";
    const dt = new Date(d);
    return isNaN(dt) ? d : dt.toLocaleDateString("en-GB");
  };

  const lastTotalSubscription =
    rows.length > 0 ? Number(rows[rows.length - 1].total_amount || 0) : 0;

  const salutation = header?.salutation
    ? header.salutation.charAt(0).toUpperCase() +
      header.salutation.slice(1).toLowerCase()
    : "";

  const formatParticulars = (text) => {
    if (!text) return "-";

    if (text.includes("Prize Amount Paid MC Debt Transferred To Future Dues")) {
      return `Prize Amount Paid<br>MC Debt Transferred<br>To Future Dues`;
    }

    return text;
  };

  const rowHtml = rows
    .map(
      (r) => `
      <tr class="${r.is_special ? "special-row" : ""}">
        <td>${fmtDate(r.date)}</td>
        <td>${r.ins_no || "-"}</td>
        <td>${formatParticulars(r.amount_type)}</td>
        <td>${Array.isArray(r.receipt_no) ? r.receipt_no.join(", ") : r.receipt_no || "-"}</td>
        <td>${r.ins_dividend || 0}</td>
        <td>${r.ins_due || 0}</td>
        <td>${r.prize_amount || 0}</td>
        <td>${r.total_amount || 0}</td>
      </tr>
    `,
    )
    .join("");

  const styles = `
body { font-family: Arial; background:#f5f5f5; padding:20px; }
.container { width:1000px; margin:auto; background:white; padding:30px; box-shadow:0 0 10px #0002; }

.header { text-align:center; padding-bottom:15px; }
.header img { width:80px; height:70px; object-fit:contain; margin-bottom:8px; }

.section-title { background:#eceff1; font-weight:bold; text-align:center; padding:8px; }
.info-section { display:grid; grid-template-columns:1fr 1fr; gap:10px; background:#f9f9f9; padding:15px; border:1px solid #ddd; }

.label { font-weight:bold; }

/* Fixed layout so header, body and footer columns always line up */
table { width:100%; border-collapse:collapse; margin-top:20px; font-size:12px; table-layout:fixed; }
td, th { border:1px solid #333; padding:6px; text-align:center; word-wrap:break-word; overflow-wrap:break-word; }
th { background:#cfd8dc; }

.special-row { background:#fffacd !important; font-weight:bold; }

tfoot td { background:#d1e7dd; font-weight:bold; }
tfoot td.total-label { text-align:right; padding-right:12px; }
tfoot td.num { text-align:center; }

@media print {
  body { background: #ffffff; }
  .page {
    padding: 10mm;
  }
  @page {
    size: A4 portrait;
    margin: 10mm;
  }

  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}
`;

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

    <!-- ✅ LOGO WORKING -->
    <div style="display:flex;">
      <img src="${logoBase64}" style="width:182px;height:135px;" />
      <div class="header">
        <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
        <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
        <p>Ph. 04364 - 223132, 223360</p>
      </div>
    </div>

    <div class="section-title">PassBook</div>

    <div class="info-section">
      <div><span class="label">Branch:</span> ${header.branch || "-"}</div>

      <div>
        <span class="label">Name of Subscriber:</span>
        ${salutation ? salutation + ". " : ""}${header.full_name || "-"}
      </div>

      <div><span class="label">Chit Id:</span> ${header.chit_id || "-"}</div>
      <div><span class="label">Lot No:</span> ${header.lot_no || "-"}</div>
    </div>

    <table id="passbookTable">
      <colgroup>
        <col style="width:11%">  <!-- Date -->
        <col style="width:9%">   <!-- Installment No -->
        <col style="width:24%">  <!-- Particulars -->
        <col style="width:14%">  <!-- Receipt No -->
        <col style="width:10%">  <!-- Dividend -->
        <col style="width:12%">  <!-- Subscription Paid -->
        <col style="width:10%">  <!-- Prized Amount -->
        <col style="width:10%">  <!-- Total -->
      </colgroup>

      <thead>
        <tr>
          <th>Date</th>
          <th>Installment No</th>
          <th>Particulars</th>
          <th>Receipt No</th>
          <th>Dividend</th>
          <th>Subscription Paid</th>
          <th>Prized Amount</th>
          <th>Total</th>
        </tr>
      </thead>

      <tbody>
        ${rowHtml}
      </tbody>

      <tfoot>
        <tr>
          <td></td>
          <td></td>
          <td></td>
          <td class="total-label">TOTAL</td>
          <td class="num">${totalDividend}</td>
          <td class="num">${totalSubscription}</td>
          <td class="num">${totalReceived}</td>
          <td class="num">${lastTotalSubscription}</td>
        </tr>
      </tfoot>
    </table>
  </div>
</body>
</html>
`;
}
