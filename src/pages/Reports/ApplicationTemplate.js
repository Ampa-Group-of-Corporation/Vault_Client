import logoImage from "../../components/assets/Images/xlsLogo.png";
import Helpers from "../../utills/Helpers";

export function generateApplicationTemplate(data, formData) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}-${date.getFullYear()}`;
  };
  const formatIncome = (income) => {
    if (income === null || income === undefined || income === "") return income;
    const numMatch = String(income).match(/\d+(\.\d+)?/);
    if (!numMatch) return income;
    const formattedNum = Number(numMatch[0]).toLocaleString("en-IN");
    return String(income).replace(numMatch[0], formattedNum);
  };
  const rows = data
    ?.sort((a, b) => {
      const lotA = parseInt(a.lot_no.match(/\d+/)?.[0] || 0, 10);
      const lotB = parseInt(b.lot_no.match(/\d+/)?.[0] || 0, 10);
      return lotA - lotB;
    })
    ?.map(
      (item) => `
      <tr>
        <td>${item.branch}</td>
        <td>${item.chit_id}</td>
        <td>${item.amount}</td>
        <td>${item.lot_no}</td>
        <td class="app-id">${item.application_id}</td>
        <td>${item.full_name}</td>
        <td>${item.age}</td>
        <td>${item.occupation}</td>
        <td>${item.mobile_no}</td>
        <td>${formatIncome(item.income)}</td>
        <td>${item.introducer_name_1 ?? '-'}</td>
        <td>${item.introducer_name_2 ?? '-'}</td>
        <td>${Helpers.transform(item.status)}</td>
        <td>${item.operativeStatus}</td>
        <td class="app-id">${formatDate(item.doj)}</td>
      </tr>
    `,
    )
    .join("");

  return `
  <html>
    <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Application List</title>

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
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12px;
        min-width: 600px;
      }

      th, td {
        border: 1px solid #888;
        padding: 10px;
        text-align: center;
      }

      th {
        background-color: #d0d7db;
      }

      /* Force these columns onto a single line no matter how long the
         value is: Lot No (3), Full Name (4), Application ID (8),
         Date of Joining (12). Occupation/Income are left to wrap since
         those values are genuinely long paragraphs of text. */
      th:nth-child(3), td:nth-child(3),
      th:nth-child(4), td:nth-child(4),
       th:nth-child(6), td:nth-child(6),
      th:nth-child(8), td:nth-child(8),
      th:nth-child(12), td:nth-child(12) {
        white-space: nowrap;
      }
      th.app-id, td.app-id {
        white-space: nowrap;
        width: 130px;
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
      LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82)
      AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES 1984 / PUDUCHERRY CHIT FUNDS RULES
    </div>
        <h2 class="section-title">Application List</h2>
        <h4 class="section-text">Chit ID:${formData.chit_id}</h4>
      <table>
        <thead>
          <tr>
            <th>Branch</th>
            <th>Chit ID</th>
            <th>Chit Value</th>
            <th>Lot No</th>
            <th class="app-id">Application ID</th>
            <th>Full Name</th>
            <th>Age</th>
            <th>Occupation</th>
            <th>Mobile Number</th>
            <th>Income</th>
            <th>Introducer Name 1</th>
            <th>Introducer Name 2</th>
            <th>Status</th>
            <th>Operative Status</th>
            <th class="app-id">Date of Joining</th>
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