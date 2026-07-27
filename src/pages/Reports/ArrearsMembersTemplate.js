import logoImage from "../../components/assets/Images/xlsLogo.png";
import Helpers from "../../utills/Helpers";

export const generateArrearsMembersTemplate = (data, formData, branch) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}-${date.getFullYear()}`;
  };

  const totalPendingDue = data?.reduce(
    (total, row) => total + Number(row.total_pending_due || 0),
    0,
  );

  const ROWS_PER_PAGE = 20;
  const pages = [];
  const rows = data || [];
  for (let i = 0; i < rows.length; i += ROWS_PER_PAGE) {
    pages.push(rows.slice(i, i + ROWS_PER_PAGE));
  }
  if (pages.length === 0) pages.push([]);

  const renderHeader = () => `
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

    <h2 class="section-title">Arrears Members List</h2>

    <div class="meta-info">
      <p><strong>Branch:</strong> ${branch}</p>
      <p><strong>From Date:</strong> ${formatDate(formData.from_date)}</p>
      <p><strong>To Date:</strong> ${formatDate(formData.to_date)}</p>
    </div>
  `;

  const renderRow = (row) => `
    <tr>
      <td>${row.chit_id}</td>
      <td>${row.branch || formData?.branch || "-"}</td>
      <td>${row.applicant_id}</td>
      <td>${row.full_name}</td>
      <td>${row.lot_no}</td>
      <td>${Helpers.priceFormate(row.total_pending_due)}</td>
    </tr>
  `;

  const renderPage = (pageRows, isFirstPage, isLastPage) => `
    <div class="page-box${isLastPage ? "" : " page-break"}">
      ${isFirstPage ? renderHeader() : ""}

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
          ${pageRows.map(renderRow).join("")}
        </tbody>
        ${
          isLastPage
            ? `
        <tfoot>
          <tr>
            <td colspan="5" style="text-align: right; font-weight: bold;">
              Total Pending Amount
            </td>
            <td style="font-weight: bold;">
              ${Helpers.priceFormate(totalPendingDue)}
            </td>
          </tr>
        </tfoot>
        `
            : ""
        }
      </table>
    </div>
  `;

  const pagesHtml = pages
    .map((pageRows, idx) =>
      renderPage(pageRows, idx === 0, idx === pages.length - 1),
    )
    .join("");

  return `
  <html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Arrears Members List</title>

    <style> 
      body {
        font-family: Arial, sans-serif;
        background: #f2f4f7;   /* contrast for shadow */
        margin: 0;
        padding: 0;
      }

      /* PAGE SHADOW */
      .page-wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 20px 0;
      }
      .section-title { 
        background-color: #eceff1;
        font-size: 14px;
        font-weight: bold;
        padding: 8px; 
        text-align: center;
        margin-top: 10px; 
        }
      .page-box {
        width: 80%;
        background: #fff;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18);
        border-radius: 6px;
        padding: 20px;
        margin-bottom: 20px;
      }

      /* HEADER */
      .header-container {
        text-align: center;
        margin-bottom: 10px;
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

      .rule {
        text-align: center;
        font-size: 11px;
        font-weight: bold;
        margin: 10px 0;
        line-height: 1.4;
      }

      .meta-info {
        font-size: 14px;
        margin: 1px 0;
      }

      .meta-info strong {
        display: inline-block;
        width: 90px;
      }

      /* TABLE */
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12px;
        margin-top: 10px;
      }

      th, td {
        border: 1px solid #888;
        padding: 8px;
        text-align: center;
      }

      th {
        background-color: #d0d7db;
      }

      thead {
        display: table-header-group;
      }

      tfoot {
        display: table-row-group;
      }
      .page-break {
        page-break-after: always;
        break-after: page;
      }

      /* MOBILE */
      @media (max-width: 600px) {
        .page-box {
          width: 95%;
          padding: 15px;
        }

        table {
          font-size: 11px;
        }

        th, td {
          padding: 5px;
        }
      }
      @media print {
        body { background: #ffffff; }
        .page {
          padding: 10mm;
        }
        @page { size: A4; margin: 10mm; }
        * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      }
    </style>
  </head>

  <body>
    <div class="page-wrapper">
      ${pagesHtml}
    </div>
  </body>
  </html>
  `;
};

export default generateArrearsMembersTemplate;
