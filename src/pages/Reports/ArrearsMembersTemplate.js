export const generateArrearsMembersTemplate = (data, formData) => {
  const MfcLogo = "../../assets/Images/logo-mfc.png";
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${date.getFullYear()}`;
  };
  return `
  <html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Arrears Members List</title>

    <style>
      body {
        font-family: Arial, sans-serif;
        background: #fff;
        margin: 0;
        padding: 10px 20px;
      }

      /* HEADER */
      .header-container {
        text-align: center;
        margin-bottom: 10px;
      }

      .header-container img {
        width: 90px;
        max-width: 100%;
      }

      .header-container h2 {
        margin: 5px 0;
        font-size: 20px;
        font-weight: bold;
      }

      .header-container p {
        font-size: 13px;
        margin: 2px 0;
      }

      .rule {
        text-align: center;
        font-size: 11px;
        font-weight: bold;
        margin: 10px 0;
        line-height: 1.4;
      }

      h2.section {
        text-align: center;
      }

      /* META INFO */
      .meta-info {
        font-size: 14px;
        margin: 12px 0;
      }

      .meta-info strong {
        display: inline-block;
        width: 90px;
      }

      /* TABLE WRAPPER FOR RESPONSIVE */
      .table-container {
        width: 100%;
        overflow-x: auto;
        margin-top: 10px;
      }
        .section-title {
        background-color: #eceff1;
        font-weight: bold;
        padding: 8px;
        text-align: center;
        margin-top: 10px;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12px;
        min-width: 600px;
      }

      th, td {
        border: 1px solid #888;
        padding: 8px;
        text-align: center;
        word-wrap: break-word;
      }

      th {
        background-color: #d0d7db;
      }

      /* MOBILE RESPONSIVE */
      @media (max-width: 600px) {
        body {
          padding: 10px;
        }

        .header-container img {
          width: 65px;
        }

        .header-container h2 {
          font-size: 16px;
        }

        .header-container p {
          font-size: 11px;
        }

        .meta-info {
          font-size: 12px;
        }

        table {
          font-size: 11px;
        }

        th, td {
          padding: 5px;
        }

        table {
          min-width: 500px;
        }
      }
    </style>
  </head>

  <body>
    <div class="header-container">
      <img src="${MfcLogo}" alt="Company Logo" />
      <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
      <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
    </div>

    <div class="rule">
      LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82)
      AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES 1984 / PUDUCHERRY CHIT FUNDS RULES
    </div>

    <h2 class="section-title">Arrears Members List</h2>

    <div class="meta-info">
      <p><strong>Branch:</strong> ${formData.branch}</p>
      <p><strong>From:</strong>${formatDate(formData.from_date)}</p>
      <p><strong>To:</strong> ${formatDate(formData.to_date)}</p>
    </div>

    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>Chit ID</th>
            <th>Branch</th>
            <th>Applicant ID</th>
            <th>Full Name</th>
            <th>Lot No</th>
            <th>Total Amount Pending</th>
          </tr>
        </thead>
        <tbody>
          ${data
            .map(
              (row) => `
              <tr>
                <td>${row.chit_id}</td>
                <td>${row.branch}</td>
                <td>${row.applicant_id}</td>
                <td>${row.full_name}</td>
                <td>${row.lot_no}</td>
                <td>${row.total_pending_due}</td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
  </body>
  </html>
  `;
};

export default generateArrearsMembersTemplate;
