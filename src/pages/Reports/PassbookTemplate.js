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

export async function generatePassbookTemplate(apiData, formData) {
  console.log("apiData..",apiData.Entry_section);
  const header = apiData.applicantData || {};
  const excessAmount = apiData.excess_amount || 0;
  const rows = apiData.passbook?.sort((a,b) => new Date(a.date) - new Date(b.date)) || [];

  // 🔥 Convert logo
  const logoBase64 = await getBase64Image(logoImage);

  const totalDividend = rows.reduce(
    (sum, r) => sum + Number(r.Dividend || 0),
    0,
  );
  const totalSubscription = rows.reduce(
    (sum, r) => sum + Number(r.Subscription_paid || 0),
    0,
  );
  const totalReceived = rows.reduce(
    (sum, r) => sum + Number(r.amount_received_back || 0),
    0,
  );

  const fmtDate = (d) => {
    if (!d) return "-";
    const dt = new Date(d);
    return isNaN(dt) ? d : dt.toLocaleDateString("en-GB");
  };

  const lastTotalSubscription =
    rows.length > 0 ? Number(rows[rows.length - 1].total_subscription || 0) : 0;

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
        <td>${formatParticulars(r.particulars)}</td>
        <td>${Array.isArray(r.receipt_no) ? r.receipt_no.join(", ") : r.receipt_no || "-"}</td>
        <td>${r.Dividend || 0}</td>
        <td>${r.Subscription_paid || 0}</td>
        <td>${r.amount_received_back || 0}</td>
        <td>${r.total_subscription || 0}</td>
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

table { width:100%; border-collapse:collapse; margin-top:20px; font-size:12px; }
td,th { border:1px solid #333; padding:6px; text-align:center; }
th { background:#cfd8dc; }

.special-row { background:#fffacd !important; font-weight:bold; }

tfoot td { background:#d1e7dd; font-weight:bold; }
@media print {
      body { background: #ffffff; }
      .page {
        padding: 10mm;
      }
      @page { size: A5 landscape; margin: 6mm; }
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
    <div style="display:flex; ">
      <img src="${logoBase64}" style="width:182px;height:135px "/>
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

    <table>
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
          <td colspan="4" style="text-align:right;">TOTAL</td>
          <td>${totalDividend}</td>
          <td>${totalSubscription}</td>
          <td>Closing Balance</td>
          <td>${lastTotalSubscription}</td>
        </tr>
      </tfoot>
    </table>

    <!-- ✅ Excess Amount -->
    <div style="display:flex; justify-content:space-between; align-items:flex-end; font-weight:bold; font-size:16px; width:220px; margin-top:15px; margin-left:25px">
      <span>Excess Amount :</span>
      <span style="display:inline-block; text-align:right; font-size:20px;">
        ${Number(excessAmount || 0).toLocaleString("en-IN")}
        <div style="border-bottom:1.4px dashed black; width:80px; margin-top:-2px;"></div>
      </span>
    </div>

  </div>
</body>
</html>
`;
}
 