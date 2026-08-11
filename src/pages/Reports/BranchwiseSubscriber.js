
import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";
import Helpers from "../../utills/Helpers";

export const generateSubscriberStatementTemplate = (
  data,
  formData,
  branch,
) => {
  const rows = data || [];

  // ---- 1. Group rows by branch (preserving first-seen order) ----
  const branchMap = {};
  rows.forEach((row) => {
    const key = row.branch || "Unassigned";
    if (!branchMap[key]) branchMap[key] = [];
    branchMap[key].push(row);
  });

  const branchSections = Object.keys(branchMap).map((branchName) => ({
    branchName,
    rows: branchMap[branchName],
  }));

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

    <h2 class="section-title">Group List</h2>

    <div class="meta-info">
      <p><strong>Chit ID:</strong> ${formData.chit_id}</p>
    </div>
  `;

  const renderBranchHeading = (branchName, isContinuation) => `
    <div class="branch-heading">
      <h3>Branch: ${branchName}${isContinuation ? " (contd.)" : ""}</h3>
    </div>
  `;

  const renderRow = (row, idx) => {
    const relationLabel =
      row.salutation === "mrs"
        ? "W/o"
        : row.salutation === "mr"
          ? "S/o"
          : row.salutation === "miss"
            ? "D/o"
            : "";

    const guardianName =
      row.marital_status === "unmarried" ? row.father_name : row.spouse_name;

    const appliedDate = moment(row.created_date).isValid()
      ? moment(row.created_date).format("DD-MM-YYYY")
      : "-";

    return `
      <tr>
        <td>${idx + 1}</td>
        <td>${row.lot_no || "-"}</td>
        <td>${row.full_name || "-"}</td>
        <td>${relationLabel} ${guardianName || "-"}</td>
        <td>${appliedDate}, ${row.app_status || "-"}</td>
        <td>${row.address || "-"}, ${row.state || "-"}, ${row.country || "-"}, ${row.pincode || "-"}</td>
        <td>${row.mobile_no || "-"}${row.alt_mobile_no ? ", " + row.alt_mobile_no : ""}</td>
        <td>${row.email || "-"}</td>
      </tr>
    `;
  };

  const renderTable = (pageRows, startIndex) => `
    <table>
      <thead>
        <tr>
          <th>S.No</th>
          <th>Lot No</th>
          <th>Name</th>
          <th>Relation</th>
          <th>Applied Date / Status</th>
          <th>Address</th>
          <th>Mobile No</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        ${pageRows.map((row, i) => renderRow(row, startIndex + i)).join("")}
      </tbody>
    </table>
  `;

  const ROWS_PER_PAGE = 20;

  const pages = []; // array of pages; each page is an array of segments
  let currentPageSegments = [];
  let currentPageRowCount = 0;

  const startNewPageIfFull = () => {
    if (currentPageRowCount >= ROWS_PER_PAGE) {
      pages.push(currentPageSegments);
      currentPageSegments = [];
      currentPageRowCount = 0;
    }
  };

  branchSections.forEach(({ branchName, rows: branchRows }) => {
    if (branchRows.length === 0) {
      // still show the branch heading even if it has no rows
      startNewPageIfFull();
      currentPageSegments.push({
        branchName,
        rows: [],
        isContinuation: false,
        startIndex: 0,
      });
      return;
    }

    let idx = 0;
    let isFirstSegmentForBranch = true;

    while (idx < branchRows.length) {
      startNewPageIfFull();

      const remainingCapacity = ROWS_PER_PAGE - currentPageRowCount;
      const chunk = branchRows.slice(idx, idx + remainingCapacity);

      currentPageSegments.push({
        branchName,
        rows: chunk,
        isContinuation: !isFirstSegmentForBranch,
        startIndex: idx,
      });

      idx += chunk.length;
      currentPageRowCount += chunk.length;
      isFirstSegmentForBranch = false;
    }
  });

  if (currentPageSegments.length > 0) pages.push(currentPageSegments);
  if (pages.length === 0) pages.push([]);

  const renderSegment = (segment) => `
    ${renderBranchHeading(segment.branchName, segment.isContinuation)}
    ${renderTable(segment.rows, segment.startIndex)}
  `;

  const pagesHtml = pages
    .map((segments, pageIdx) => {
      const isFirstPage = pageIdx === 0;
      const isLastPage = pageIdx === pages.length - 1;
      return `
        <div class="page-box${isLastPage ? "" : " page-break"}">
          ${isFirstPage ? renderHeader() : ""}
          ${segments.map(renderSegment).join("")}
        </div>
      `;
    })
    .join("");

  return `
  <html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Group List</title>

    <style> 
      body {
        font-family: Arial, sans-serif;
        background: #f2f4f7;
        margin: 0;
        padding: 0;
      }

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
        width: 100%;
        background: #fff;
        border-radius: 6px;
        padding: 20px;
        margin-bottom: 20px;
      }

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

      .branch-heading {
        background-color: #dfe7ea;
        border-left: 4px solid #37474f;
        padding: 6px 10px;
        margin: 14px 0 8px 0;
      }

      .branch-heading h3 {
        margin: 0;
        font-size: 14px;
        font-weight: bold;
      }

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
        html, body {
          background: #ffffff !important;
          height: auto !important;
          overflow: visible !important;
          margin: 0 !important;
        }

        .page-wrapper {
          padding: 0 !important;
        }

        .page-box {
          width: 100% !important;
          box-shadow: none !important;
          border-radius: 0 !important;
          margin-bottom: 0 !important;
        }

        @page {
          size: A4;
          margin: 10mm;
        }

        * {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        tr, td, th {
          page-break-inside: avoid;
          break-inside: avoid;
        }

        .page-box:last-child {
          page-break-after: avoid;
          break-after: avoid;
        }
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

export default generateSubscriberStatementTemplate;