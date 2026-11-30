export function generateAuctionPerformance(apiData, formData) {
  const rows = Array.isArray(apiData) ? apiData : [];

  const fmtDate = (d) => {
    if (!d) return "-";
    const dt = new Date(d);
    return isNaN(dt) ? d : dt.toLocaleDateString("en-GB");
  };

  // Calculate total dividend
  const totalDividend = rows.reduce(
    (sum, r) => sum + Number(r.dividend_per_person || 0),
    0
  );

  const rowHtml = rows
    .map(
      (r, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${r.chit_id || "-"}</td>
        <td>${r.auction_no || "-"}</td>
        <td>${fmtDate(r.auction_date)}</td>
        <td>${r.dividend_per_person || 0}</td>
      </tr>`
    )
    .join("");

  const styles = `
    body { font-family: Arial; padding:20px; background:#f5f5f5; }
    .container { width:900px; margin:auto; background:white; padding:25px; box-shadow:0 0 10px #0002; }
    .header { text-align:center; border-bottom:2px solid #333; padding-bottom:10px; }
    h2 { margin:0; font-size:20px; }
    .sub-text { margin:0; font-size:12px; }
    .title { margin-top:15px; font-size:18px; font-weight:bold; text-align:center; text-decoration:underline;background:#eceff1; padding:8px;  }
    .date-box { margin-top:10px; font-size:14px;}
    table { width:100%; border-collapse:collapse; margin-top:20px; font-size:13px; }
    th, td { border:1px solid #000; padding:8px; text-align:center; }
   th { background:#cfd8dc; }
    .footer-total { font-weight:bold; background:#d1e7dd; }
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
<title>Auction Performance Report</title>
<style>${styles}</style>
</head>

<body>
  <div class="container">

    <div class="header">
      <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
      <p class="sub-text">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001</p>
      <p class="sub-text">LEDGER MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT</p>
    </div>

    <div class="title">AUCTION PERFORMANCE REPORT</div>

    <div class="date-box">
  <div><strong>From Date:</strong> ${fmtDate(formData.from_date)}</div>
  <div style="margin-top:3px;"><strong>To Date:</strong> ${fmtDate(formData.to_date)}</div>
</div>


    <table>
      <thead>
        <tr>
          <th>S.No</th>
          <th>Group Name</th>
          <th>Auction No</th>
          <th>Auction Date</th>
          <th>Dividend per Person</th>
        </tr>
      </thead>

      <tbody>${rowHtml}</tbody>

      <tfoot>
        <tr class="footer-total">
          <td colspan="4">Total</td>
          <td>${totalDividend}</td>
        </tr>
      </tfoot>
    </table>

  </div>
</body>
</html>
`;
}
