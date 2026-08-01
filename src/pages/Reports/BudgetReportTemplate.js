import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";

const currency = (num) => new Intl.NumberFormat("en-IN").format(num || 0);

const formatDate = (str) => {
  if (!str) return "-";
  const date = new Date(str);
  if (isNaN(date)) return "-";
  return date.toLocaleDateString("en-GB");
};

const monthlySubscription = (item) => {
  const chitValue = Number(item.amount || 0);
  const members = Number(item.members || item.member || 0);
  return item.monthly_due || (members ? chitValue / members : 0);
};

export const generateBudgetReport = (data, formData) => {
  const terminationGroup = data?.terminationGroup
    ?.sort(
      (a, b) =>
        moment(a.termination_date).valueOf() -
        moment(b.termination_date).valueOf(),
    )
    .map((item) => ({
      ...item,
      active_status: "Closed",
      termination_date: moment(item.termination_date)
        .subtract(30, "days")
        .format("YYYY-MM-DD"),
    }));

  const proposedGroup = data.proposedGroup?.sort(
    (a, b) =>
      moment(a.proposed_date).valueOf() -
      moment(b.proposed_date).valueOf(),
  );
  const commencementGroup = data.commencementGroup?.sort(
    (a, b) =>
      moment(a.commencement_date).valueOf() -
      moment(b.commencement_date).valueOf(),
  );
  const closedColumns = [
    {
      header: "Termination Date",
      getValue: (item) => formatDate(item.termination_date),
    },
    { header: "Status", getValue: (item) => item.active_status || "Closed" },
    { header: "Group / Chit ID", getValue: (item) => item.chit_id || "-" },
    {
      header: "Monthly Subscription",
      getValue: (item) => currency(monthlySubscription(item)),
    },
    { header: "Members", getValue: (item) => item.members || item.member || 0 },
    { header: "Chit Value", getValue: (item) => currency(item.amount) },
  ];

  const proposedColumns = [
    {
      header: "Proposed Date",
      getValue: (item) => formatDate(item.proposed_date),
    },
    { header: "Status", getValue: (item) => "Proposed" || "-" },
    {
      header: "Monthly Subscription",
      getValue: (item) => currency(monthlySubscription(item)),
    },
    { header: "Members", getValue: (item) => item.members || item.member || 0 },
    { header: "Chit Value", getValue: (item) => currency(item.amount) },
  ];

  const commencedColumns = [
    {
      header: "Commencement Date",
      getValue: (item) => formatDate(item.commencement_date),
    },
    { header: "Status", getValue: (item) => item.active_status || "Started" },
    { header: "Group / Chit ID", getValue: (item) => item.chit_id || "-" },
    {
      header: "Monthly Subscription",
      getValue: (item) => currency(monthlySubscription(item)),
    },
    { header: "Members", getValue: (item) => item.members || item.member || 0 },
    { header: "Chit Value", getValue: (item) => currency(item.amount) },
  ];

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

      .totals-row td {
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

      thead { display: table-header-group; }

      tr { page-break-inside: avoid; break-inside: avoid; }

      tr.keep-with-next { page-break-after: avoid; break-after: avoid; }
      tr.keep-with-prev { page-break-before: avoid; break-before: avoid; }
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
    ${generateTable(terminationGroup, closedColumns)}

    <!-- PROPOSED GROUPS -->
    <h4 class="section-title">Proposed Groups Report</h4>
    ${generateTable(proposedGroup, proposedColumns)}

    <!-- COMMENCED GROUPS -->
    <h4 class="section-title">Commenced Groups Report</h4>
    ${generateTable(commencementGroup, commencedColumns)}

  </body>
</html>
`;
};

export const generateTable = (records = [], columns) => {
  const colCount = columns.length;

  if (!records || records.length === 0) {
    return `
      <table>
        <thead>
          <tr>${columns.map((c) => `<th>${c.header}</th>`).join("")}</tr>
        </thead>
        <tbody>
          <tr><td colspan="${colCount}">No records available.</td></tr>
        </tbody>
      </table>`;
  }

  let totalMembers = 0;
  let totalAmount = 0;

  const dataRowsHtml = records
    .map((item, idx) => {
      totalMembers += Number(item.members || item.member || 0);
      totalAmount += Number(item.amount || 0);

      const cells = columns
        .map((c) => `<td>${c.getValue(item) ?? "-"}</td>`)
        .join("");

      const isLastDataRow = idx === records.length - 1;
      const rowClass = isLastDataRow ? ' class="keep-with-next"' : "";

      return `<tr${rowClass}>${cells}</tr>`;
    })
    .join("");

  const totalsRowHtml = `
    <tr class="totals-row keep-with-prev">
      <td colspan="${colCount}" style="text-align:right; padding:8px;">
        <strong>Total Members: ${totalMembers}</strong> &nbsp; | &nbsp;
        <strong>Total Value: ₹${currency(totalAmount)}</strong>
      </td>
    </tr>`;

  return `
  <table>
    <thead>
      <tr>${columns.map((c) => `<th>${c.header}</th>`).join("")}</tr>
    </thead>

    <tbody>
      ${dataRowsHtml}
      ${totalsRowHtml}
    </tbody>
  </table>
  `;
};
export default generateBudgetReport;
