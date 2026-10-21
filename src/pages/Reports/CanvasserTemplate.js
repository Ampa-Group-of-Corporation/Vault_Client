import logoImage from "../../components/assets/Images/logo-mfc.png";

export const generateCanvasserTemplate = (data, formData) => {
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(amount);

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}-${date.getFullYear()}`;
  };

  let totalOld = 0,
    totalNew = 0,
    totalTotal = 0,
    totalBusiness = 0;

  const tableRows = data
    .map((item) => {
      const old = Number(item.old || 0);
      const newVal = Number(item.new || 0);
      const total = Number(item.total || 0);
      const business = Number(item.secured_business || 0);

      totalOld += old;
      totalNew += newVal;
      totalTotal += total;
      totalBusiness += business;

      return `
      <tr>
        <td>${item.canvasser_name || "-"}</td>
        <td>${item.branch || "-"}</td>
        <td>${old}</td>
        <td>${newVal}</td>
        <td>${total}</td>
        <td>${formatCurrency(business)}</td>
      </tr>
    `;
    })
    .join("");

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Canvasser Report</title>

  <style>
    body {
      font-family: Arial, sans-serif;
      background: #fff;
      margin: 0px 20px;
    }

    /* HEADER */
    .header-container {
      text-align: center;
      margin-bottom: 5px;
    }

    .header-container img {
      width: 90px;
      height: auto;
      display: block;
      margin: 0 auto 10px auto;
    }

    .header-container h2 {
      margin: 0;
      font-size: 20px;
      font-weight: bold;
    }

    .header-container p {
      font-size: 13px;
      margin-top: 4px;
    }

    .header-flex {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 10px;
      }

      .logo {
        width: 60px;
        height: 60px;
        object-fit: contain;
      }

      .header-text {
        flex: 1;
        text-align: center;
      }

      .header-text h2 {
        margin: 5px 0;
        font-size: 20px;
        font-weight: bold;
      }

      .header-text p {
        font-size: 13px;
        margin: 2px 0;
      }

    /* RULE */
    .rule {
      text-align: center;
      font-size: 11px;
      font-weight: bold;
      margin: 12px 0;
    }

    /* META INFO */
    .meta {
      font-size: 13px;
      margin-bottom: 15px;
    }
    .meta p {
      margin: 5px 0;
    }
    .meta strong {
      width: 120px;
      display: inline-block;
    }

    /* SECTION TITLE */
    .section-title {
      background-color: #eceff1;
      text-align: center;
      padding: 8px;
      font-size: 14px;
      font-weight: bold;
      border-radius: 4px;
      margin-top: 15px;
    }

    /* TABLE */
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
      font-size: 12px;
    }
    th, td {
      border: 1px solid #888;
      padding: 8px;
      text-align: center;
    }
    th {
      background-color: #d0d7db;
    }
    tfoot td {
      background-color: #d1e7dd;
      font-weight: bold;
    }

    /* RESPONSIVE DESIGN */
    @media (max-width: 600px) {
      body {
        margin: 0 8px;
      }

      .header-container img {
        width: 70px;
      }

      .header-container h2 {
        font-size: 16px;
      }

      .header-container p {
        font-size: 11px;
      }

      th, td {
        font-size: 10px;
        padding: 5px;
      }

      .meta strong {
        width: 100px;
      }
    @media print {
      body { background: #ffffff; }
      .page {
        padding: 10mm;
      }
      @page { size: A5 landscape; margin: 6mm; }
      * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
    }
  </style>
</head>

<body>

  <div class="header-flex">
       <img src="${logoImage}" class="logo" />
       <div class="header-text">
         <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
         <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
       </div>
     </div>

  <div class="rule">
    LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82)
    AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES 1984 / PUDUCHERRY CHIT FUNDS RULES
  </div>

  <div class="meta">
    
  <p>
  <strong>Financial Year:</strong>
  ${
    formData.financial_year
      ? formData.financial_year.charAt(0).toUpperCase() +
        formData.financial_year.slice(1).toLowerCase()
      : ""
  }
  </p>
    <p><strong>Branch:</strong> ${formData.branch}</p>
    <p><strong>From Date:</strong> ${formatDate(formData.from_date)}</p>
    <p><strong>To Date:</strong> ${formatDate(formData.to_date)}</p>
    ${
      formData.canvasser_comment
        ? `<p><strong>Comment:</strong> ${formData.canvasser_comment}</p>`
        : ""
    }
  </div>

  <h3 class="section-title">Canvasser Report</h3>

  <table>
    <thead>
      <tr>
        <th>Canvasser Name</th>
        <th>Branch</th>
        <th>Old</th>
        <th>New</th>
        <th>Total</th>
        <th>Secured Business</th>
      </tr>
    </thead>

    <tbody>
      ${tableRows}
    </tbody>

    <tfoot>
      <tr>
        <td colspan="2" style="text-align:right;">Grand Total:</td>
        <td>${totalOld}</td>
        <td>${totalNew}</td>
        <td>${totalTotal}</td>
        <td>${formatCurrency(totalBusiness)}</td>
      </tr>
    </tfoot>
  </table>

</body>
</html>
`;
};
export default generateCanvasserTemplate;
