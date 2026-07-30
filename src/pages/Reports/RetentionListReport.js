export const generateRetentionListReport = (dataObj = {}, formData = {}) => {
  const data = Array.isArray(dataObj.data) ? dataObj.data : [];

  // const logoUrl =
  //   formData.logoUrl ||
  //   "sandbox:/mnt/data/1bcd033a-50af-43d5-8d15-0a03cd2bb984.png";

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

  // -----------------------------------
  // TABLE ROWS
  // -----------------------------------
  const rows = data.length
    ? data
        .map((item, index) => {
          const fullAddress = [
            item.address,
            item.city,
            item.state,
            item.country,
            item.pincode,
          ]
            .filter(Boolean)
            .join(", ");

          const groupDetails = Array.isArray(item.lates_chit)
            ? item.lates_chit.join(" / ")
            : "-";

          return `
            <tr>
              <td>${index + 1}</td>
              <td>${item.full_name || "-"}</td>
              <td>${item.employee_name || "-"}</td>
              <td>${item.branch || formData?.branch || "-"}</td>
              <td>${groupDetails}</td>
              <td>${item.mobile || "-"}</td>
              <td>${fullAddress || "-"}</td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="6" style="text-align:center;">No records found</td></tr>`;

  // -----------------------------------
  // RETURN HTML TEMPLATE
  // -----------------------------------
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Retention List</title>

<style>
  body { font-family: Arial, Helvetica, sans-serif; margin: 10px 20px; color:#000; background: #fff; }
  .header-row { display:flex; align-items:center; justify-content:center; gap:16px; flex-wrap:wrap; margin-bottom:6px; }
  .logo-left { width:120px; max-width:25%; }
  .title-wrap { text-align:center; flex:1; min-width:200px; }
  .title-wrap h2 { margin:0; font-size:18px; }
  .title-wrap p { margin:4px 0 0; font-size:13px; color:#222; }
  .rule { text-align:center; font-size:11px; font-weight:bold; margin:8px 0 12px; }

  .meta { font-size:13px; margin:6px 0; }

  table { width:100%; border-collapse:collapse; margin-top:8px; table-layout:fixed; }
  th, td { border: 1px solid #444; padding:8px; text-align:left; font-size:12px; word-break:break-word; }
  th { background:#cfd8dc; font-weight:700; }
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
  }
</style>

</head>

<body>

  <div class="header-row">
    <div class="title-wrap">
      <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
      <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
    </div>
  </div>

  <div class="rule">
    LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82)
    AND RULE 25 OF THE TAMILNADU CHIT FUNDS RULES 1984
  </div>

  <div class="meta">
    <p><strong>Branch:</strong> ${
      formData.branch || dataObj.branch || "All"
    }</p>
    <p><strong>From Date:</strong> ${fmtDate(formData.from_date)}</p>
    <p><strong>To Date:</strong> ${fmtDate(formData.to_date)}</p>
  </div>

  <h4 class="section-title">RETENTION LIST</h4>

  <table>
    <thead>
      <tr>
        <th>S.No</th>
        <th>Full Name</th>
        <th>Introducer Name</th>
        <th>Branch</th>
        <th>Last Group Details</th>
        <th>Mobile</th>
        <th>Address</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>

</body>
</html>`;
};

export default generateRetentionListReport;
