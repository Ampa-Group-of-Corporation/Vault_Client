import logoImage from "../../components/assets/Images/xlsLogo.png";

export function generateDailyCanvasserReport(data, formData) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}-${date.getFullYear()}`;
  };

  const formatAmount = (amount) => {
    if (amount === null || amount === undefined || amount === "") return "-";
    const numMatch = String(amount).match(/\d+(\.\d+)?/);
    if (!numMatch) return amount;
    const formattedNum = Number(numMatch[0]).toLocaleString("en-IN");
    return String(amount).replace(numMatch[0], formattedNum);
  };

  const formatChitApplication = (value) => {
    return value === true ? "Yes" : "No";
  };

  const employeeId = formData?.ref_code
    ?.trim()
    .split(/\s+/)[0]
    .replaceAll("_", " ");

  const employeeName = formData?.ref_code?.match(/\(\s*(.*?)\s*\)/)?.[1] || "";

  const isAllCanvasser = formData?.canvasser_type === true;

  const rows = data
    ?.slice()
    ?.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateA - dateB;
    })
    ?.map(
      (item, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${formatDate(item.date)}</td>

          ${
            isAllCanvasser
              ? `
                <td>${item.employee_id || "-"}</td>
                <td>${item.branch || "-"}</td>
                <td>${item.full_name || "-"}</td>
              `
              : ""
          }

          <td>${item.time_in || "-"}</td>
          <td>${item.customer_name || "-"}</td>
          <td>${item.purpose_of_visit || "-"}</td>
          <td>${item.details_of_customer || "-"}</td>
          <td>${formatChitApplication(item.chit_application_obtained)}</td>
          <td>${item.chit_id || "-"}</td>
          <td>${item.application_type || "-"}</td>
          <td>${item.mobile_number || "-"}</td>
        </tr>
      `,
    )
    .join("");

  return `
  <html>
    <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Daily Canvasser Report</title>

    <style>
      html, body {
        height: auto;
      }
      body {
        font-family: Arial, sans-serif;
        background: #fff;
        margin: 0;
        padding: 10px 20px;
      }

      /* HEADER */
      .header-container {
        display: flex; 
        justify-content: center;
        align-items: center;
        margin-bottom: 10px;
        gap: 10px;
      }    
        text-align: center;
        margin-bottom: 10px;
      }
      
       .logo {
        width: 80px;
        height: 70px;
        object-fit: contain;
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
        text-align: center;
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
        .section-text {
          margin: 3px 0;
          font-size: 15px;
          line-height: 1.2;
        }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12px;
        min-width: 600px;
      }

      th, td {
        border: 1px solid #888;
        padding: 15px;
        text-align: center;
        width: 100px
      }

      th {
        background-color: #d0d7db;
      }

      th:nth-child(1), td:nth-child(1),
      th:nth-child(2), td:nth-child(2),
      th:nth-child(8), td:nth-child(8),
      th:nth-child(11), td:nth-child(11) {
        white-space: nowrap;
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

      /* PRINT — fixes for blank/extra pages */
      @media print {
        html, body {
          height: auto !important;
          overflow: visible !important;
          margin: 0 !important;
          padding: 0 6mm !important;
        }

        .page {
          padding: 10mm;
        }

        @page {
          size: A4 landscape;
          margin: 2mm;
        }

        * {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        /* kill the responsive min-widths that force overflow on paper */
        .table-container {
          overflow: visible !important;
        }

        table {
          min-width: 0 !important;
          width: 100% !important;
        }

        /* stop a row from splitting across a page break, which
           otherwise pushes a near-empty trailing page */
        tr, td, th {
          page-break-inside: avoid;
          break-inside: avoid;
        }

        table {
          page-break-after: auto;
        }

        /* repeat header row on each printed page instead of
           leaving a gap that can spill into a blank page */
        thead {
          display: table-header-group;
        }

        tbody {
          display: table-row-group;
        }

        /* avoid a stray blank page after the very last element */
        body > *:last-child {
          page-break-after: avoid;
          break-after: avoid;
        }
      }
    </style>
  </head>

    <body>
    <div class="header-container">
      <img src="${logoImage}" class="logo" />
    <div>
      <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
      <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
    </div>
    </div>
    <div class="rule">
      DAILY CANVASSER ACTIVITY REGISTER
    </div>
        <h2 class="section-title">Daily Canvasser Report</h2>
        ${
          !isAllCanvasser && formData?.branch
            ? `<h4 class="section-text">Branch: ${formData.branch}</h4>`
            : ""
        }

        ${
          !isAllCanvasser && employeeId
            ? `<h4 class="section-text">Employee ID: ${employeeId}</h4>`
            : ""
        }

        ${
          !isAllCanvasser && employeeName
            ? `<h4 class="section-text">Employee Name: ${employeeName}</h4>`
            : ""
        }
      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Date</th>
            ${
              isAllCanvasser
                ? `
                    <th>Employee ID</th>
                    <th>Branch</th>
                    <th>Employee Name</th>
                  `
                : ""
            }
            <th>Time In</th>
            <th>Customer Name</th>
            <th>Purpose of Visit</th>
            <th>Details of Customer</th>
            <th>Chit Application Obtained</th>
            <th>Chit ID</th>
            <th>Application Type</th>
            <th>Mobile Number</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </body>
  </html>
  `;
}
