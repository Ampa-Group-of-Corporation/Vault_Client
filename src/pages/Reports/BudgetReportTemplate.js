import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";

export const generateBudgetReport = (data, formData) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;
    return `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}-${date.getFullYear()}`;
  };

  const terminationGroup = data?.terminationGroup.map((item) => ({
    ...item,
    termination_date: moment(item.termination_date)
      .subtract(30, "days")
      .format("YYYY-MM-DD"),
  }));

  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Budget Report</title>

    <style>
        body {
          font-family: Arial, sans-serif;
          color: #000;
          background-color: #fff;
          margin: 0px 60px;
        }

        h2, h3, h4 {
          text-align: center;
          margin: 4px 0;
        }

        .header-info {
          text-align: center;
          font-size: 12px;
          margin-bottom: 5px;
        }
        .header-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px 0;
          flex-wrap: wrap; 
        }
        .logo {
          width: 110px;
          height: auto;
        }
        /* Title container */
        .title-wrap {
          flex: 1 1 auto;
          text-align: center;
        }

        .title-wrap h2 {
          margin: 0;
          font-size: 22px;
          font-weight: 700;
        }

        .title-wrap p {
          margin: 4px 0 0;
          font-size: 14px;
          color: #222;
        }

        /* Subtitle under the header */
        .sub-title {
          text-align: center;
          font-weight: bold;
          font-size: 13px;
          margin-top: 5px;
        }

        /* MOBILE RESPONSIVE */
        @media (max-width: 768px) {

          .title-wrap h2 {
            font-size: 18px;
          }

          .title-wrap p {
            font-size: 13px;
          }

          .sub-title {
            font-size: 11px;
            padding: 0 10px;
          }
        }

        @media (max-width: 480px) {
          .title-wrap h2 {
            font-size: 16px;
            line-height: 20px;
          }

          .title-wrap p {
            font-size: 12px;
          }

          .sub-title {
            font-size: 10px;
          }
        }


      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 15px;
      }

      th, td {
        border: 1px solid #999;
        padding: 8px 10px;
        font-size: 12px;
        text-align: center;
      }

      th {
        background-color: #cfd8dc;
      }

      .section-title {
        background-color: #eceff1;
        font-weight: bold;
        padding: 8px;
        text-align: left;
        margin-top: 20px;
      }

      tfoot td {
        background-color: #d1e7dd;
        font-weight: bold;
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

  <body id="report">

    <!-- Header Layout -->
    <div class="header-row">
    <img src="${logoImage}" class="logo" />
      <div class="title-wrap">
        <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
        <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
    <p style="text-align: center; font-weight: bold; font-size: 12px; margin-top: 10px;">
      LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82) 
      AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES
    </p>
      </div>
    </div>

    <p style="margin-bottom: -10px"><strong>Branch:</strong> ${formData.branch}</p>
    <p style="margin-bottom: -10px"><strong>From Date:</strong>${formatDate(formData.from_date)}</p>
    <p style="margin-bottom: -10px"><strong>To Date:</strong> ${formatDate(formData.to_date)}</p>

    <h4>BUDGET REPORT</h4>

    <!-- CLOSED GROUPS -->
    <h4 class="section-title">Closed Groups FY Report</h4>
    ${generateTable(terminationGroup, "termination_date", "Closed")}

    <!-- PROPOSED GROUPS -->
    <h4 class="section-title">Proposed Groups Report</h4>
    ${generateTable(data.proposedGroup, "proposed_date", "Proposed")}

    <!-- COMMENCED GROUPS -->
    <h4 class="section-title">Commenced Groups Report</h4>
    ${generateTable(data.commencementGroup, "commencement_date", "Started")}

  </body>
</html>
`;
};

const formatDate = (str) => {
  if (!str) return "-";
  const date = new Date(str);
  if (isNaN(date)) return "-";
  return date.toLocaleDateString("en-GB");
};

const currency = (num) => new Intl.NumberFormat("en-IN").format(num || 0);

// ========== TABLE RENDER FUNCTION ==========
export const generateTable = (records = [], dateField, statusLabel) => {
  if (!records || records.length === 0) {
    return `
      <table>
        <tbody>
          <tr><td colspan="6">No records available.</td></tr>
        </tbody>
      </table>`;
  }

  let totalMembers = 0;
  let totalAmount = 0;

  const rows = records
    .map((item) => {
      const chitValue = Number(item.amount || 0);
      const members = Number(item.members || item.member || 0);

      totalMembers += members;
      totalAmount += chitValue;

      const monthly = item.monthly_due || (members ? chitValue / members : 0);

      return `
        <tr>
          <td>${formatDate(item[dateField])}</td>
          <td>${currency(monthly)}</td>
          <td>${members}</td>
          <td>${item.active_status || statusLabel}</td>
          <td>${currency(chitValue)}</td>
        </tr>
      `;
    })
    .join("");

  return `
  <table>
    <thead>
      <tr>
        <th>${dateField.replace("_", " ").toUpperCase()}</th>
        <th>Monthly Subscription</th>
        <th>Members</th>
        <th>Status</th>
        <th>Chit Value</th>
      </tr>
    </thead>

    <tbody>
      ${rows}
    </tbody>

    <tfoot>
      <tr>
        <td colspan="6" style="text-align:right; padding:8px;">
          <strong>Total Members: ${totalMembers}</strong> &nbsp; | &nbsp;
          <strong>Total Value: ₹${currency(totalAmount)}</strong>
        </td>
      </tr>
    </tfoot>
  </table>
  `;
};
export default generateBudgetReport;
