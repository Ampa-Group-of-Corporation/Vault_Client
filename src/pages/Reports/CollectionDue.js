import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";

export const generateCollectionDueTemplate = (rows, formData) => {
  const { fromDate = "-", toDate = "-" } = formData;

  const resolvedLogoUrl = logoImage;

  const fmt = (n) =>
    Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 0 });

  const formatDate = (date) => {
    if (!date) return "-";

    const d = new Date(date);
    if (isNaN(d.getTime())) return "-";

    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const getFinalSuretyComment = (row) => {
    const finalSuretyType = row?.final_surety_type;
    const suretyValue = row?.suretyDetails?.surety_value;

    if (!finalSuretyType || !suretyValue) return "-";

    // final_surety_type -> surety_value key
    const typeToKey = {
      property_security: "property_security_value",
      undertaking: "undertaking_values",
      personal_surety: "personal_surety_value",
      gold_guarantee: "gold_guarantee_value",
      sip_guarantee: "sip_guarantee_value",
      lic_policy: "lic_policy_value",
      bank_guarantee: "bank_guarantee_value",
      chit_undertaking: "chit_undertaking_value",
      full_settlement: "full_settlement_value",
      continuous_property: "continuous_property_value",
      final_settlement: "final_settlement_value",
    };

    const valueKey = typeToKey[finalSuretyType];

    if (!valueKey || !suretyValue[valueKey]) return "-";

    let data = suretyValue[valueKey];

    // JSON string -> object
    if (typeof data === "string") {
      try {
        data = JSON.parse(data);
      } catch {
        return "-";
      }
    }

    return data?.final_surety_comment || "-";
  };

  const getSuretyType = (row) => {
    return row?.suretyDetails?.final_surety_type || "";
  };

  const getPersonalSureties = (row) => {
    try {
      const suretyValue = row?.suretyDetails?.surety_value;

      if (!suretyValue) {
        return {
          surety1: "-",
          surety2: "-",
        };
      }

      let personalSuretyValue = suretyValue?.personal_surety_value;

      if (!personalSuretyValue) {
        return {
          surety1: "-",
          surety2: "-",
        };
      }

      // Convert JSON string to object
      if (typeof personalSuretyValue === "string") {
        personalSuretyValue = JSON.parse(personalSuretyValue);
      }

      const guaranteeValues = personalSuretyValue?.guarantee_values || [];

      const formatSurety = (surety) => {
        if (!surety) return "-";

        return `
        <div>
           ${surety.name || "-"}
           ${surety.phone_no || "-"}
        </div>
      `;
      };

      return {
        surety1: formatSurety(guaranteeValues[0]),
        surety2: formatSurety(guaranteeValues[1]),
      };
    } catch (error) {
      console.error("Error parsing personal surety:", error);

      return {
        surety1: "-",
        surety2: "-",
      };
    }
  };
  const getRowAmount = (row) => {
    if (Array.isArray(row.partial_payment) && row.partial_payment.length > 0) {
      return row.partial_payment.reduce(
        (sum, p) =>
          sum + Number(p.amount_paid || 0) + Number(p.excess_amount || 0),
        0,
      );
    }

    return Number(row.ins_due || 0) + Number(row.excess_amount || 0);
  };

  const text = (value) =>
    String(value ?? "-").replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );

  const formatText = (value) =>
    value
      ? value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
      : "-";

  const totalInsDue = rows.reduce(
    (sum, r) => sum + Number(r.total_due || 0),
    0,
  );

  const soretedRows = rows?.sort(
    (a, b) => moment(a.due_date).valueOf() - moment(b.due_date).valueOf(),
  );

  const tableRows = soretedRows
    .map((row, i) => {
      const suretyType = getSuretyType(row);
      const { surety1, surety2 } = getPersonalSureties(row);

      const formattedSuretyType = suretyType
        ? suretyType
            .replaceAll("_", " ")
            .replace(/\b\w/g, (char) => char.toUpperCase())
        : "-";

      return `
      <tr>
        <td class="center">${i + 1}</td>
        <td class="left">${row.branch || "-"}</td>
        <td class="center">${row.monthly_due || "-"}</td>
        <td class="left">${row.chit_id || "-"}</td>
        <td class="center">${row.lot_no || "-"}</td>
        <td class="left">${row.chit_value || "-"}</td>
        <td class="left">${row.full_name || "-"}</td>
        <td class="left">${formatDate(row.auction_date) || "-"}</td>
        <td class="left">${row.auction_no || "-"}</td>
        <td class="center">${row.total_ins || "-"}</td>
        <td class="right">${row.total_due ? fmt(row.total_due) : "0"}</td>
        <td class="center">${formatDate(row.due_date) || "-"}</td>
        <td class="left">${row.excutive_name || "-"}</td>
        <td class="left">${row.group_status || "-"}</td>
        <td class="left">${row.winning_auction_no || "-"}</td>
        <td class="left">${formatDate(row.cheque_issuded_date) || "-"}</td>
        <td class="center">
          ${row.is_auction_winner ? "Prized" : "Non Prized"}
        </td>

        <td class="left">${row.mobile_no || "-"}</td>
        <td class="left">${row.email || "-"}</td>
        <td class="left">${row.address || "-"}</td>

        <td class="left">${text(formattedSuretyType)}</td>

        ${
          suretyType === "personal_surety"
            ? `
            <td class="left">${surety1}</td>
            <td class="left">${surety2}</td>
          `
            : ""
        }
      </tr>
    `;
    })
    .join("");

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: Arial, Helvetica, sans-serif;
      background: #ffffff;
      color: #000000;
      font-size: 12px;
      line-height: 1.4;
    }

    .page {
      width: 210mm;
      margin: 0 auto;
      padding: 10mm 10mm;
      background: #ffffff;
    }

    /* ── HEADER — centered logo + company block, like the sample image ── */
    .header {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 18px;
      padding-bottom: 14px;
    }

    .logo-wrap img {
      width: 45px;
      height: 45px;
      border: 1px solid #c9c9c9;
      object-fit: contain;
    }

    .header-text { text-align: center; }

    .corp-name {
      font-size: 20px;
      font-weight: 800;
      color: #000000;
      margin-bottom: 4px;
    }

    .corp-detail {
      font-size: 12px;
      color: #000000;
    }

    /* ── TITLE BAND — grey banner like the sample image ── */
    .report-title-row {
      text-align: center;
      background: #f0f2f5;
      padding: 12px 0;
      margin-bottom: 14px;
    }

    .report-filters{
     display:flex;
     flex-direction:column;
     gap:8px;
    }

    .report-title {
      font-size: 18px;
      font-weight: 800;
      color: #000000;
    }

    /* ── FROM DATE / TO DATE ROW ── */
    .date-row {
      text-align: center;
      font-weight: 700;
      font-size: 12.5px;
      margin-bottom: 14px;
    }

    .date-row span { margin: 0 20px; }

    /* ── TABLE — bordered cells + light grey header ── */
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 11px;
      table-layout: fixed;
    }

    th, td {
      border: 1px solid #b9c0cc;
      padding: 8px 6px;
      vertical-align: middle;
      word-wrap: break-word;
      word-break: break-word;
      overflow-wrap: anywhere;
      white-space: normal;
    }

    thead th {
      background: #eef1f6;
      color: #000000;
      font-weight: 800;
      font-size: 10.5px;
      text-align: center;
    }

    tbody td {
      color: #000000;
    }

    .left { text-align: center; }
    .center { text-align: center; }
    .right { text-align: center; }

    tfoot td {
      background: #f7f8fb;
      font-weight: 800;
      font-size: 12px;
      color: #000000;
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
<div class="page">
  <div class="header">
    <div class="logo-wrap">
      <img src="${resolvedLogoUrl}" alt="MFC Logo" />
    </div>
    <div class="header-text">
      <div class="corp-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
      <div class="corp-detail">
        13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360
      </div>
    </div>
  </div>

  <div class="report-title-row">
    <div class="report-title">Collection Dues List</div>
  </div>

   <div class="report-filters">
   <p><strong>Branch:</strong> ${formData.branch}</p>
    <p><strong>To Date:</strong> ${formatDate(formData.date)}</p>
    </div>
  <table id = "collectionTable">
    <thead>
      <tr>
        <th style="width:6%">#</th>
        <th style="width:13%">Branch</th>
        <th style="width:17%">Monthly Subscription</th>
        <th style="width:15%">Chit ID</th>
        <th style="width:10%">Lot No</th>
        <th style="width:13%">Chit Value</th>
        <th style="width:17%">Full Name</th>
        <th style="width:15%">Auction Date</th>
        <th style="width:15%">Auction No</th>
        <th style="width:10%">No of Ins.Due</th>
        <th style="width:12%">Net Due</th>
        <th style="width:10%">Due Date</th>
        <th style="width:15%">Executive</th>
        <th style="width:15%">Group Status</th>
        <th style="width:9%">Winning Auction No</th>
        <th style="width:9%">Payment Date</th>
        <th style="width:9%">Winner</th>
        <th style="width:10%">Phone Number</th>
        <th style="width:10%">Email</th>
        <th style="width:15%">Address</th>
        <th style="width:15%">Surety</th>

        ${
          soretedRows.some(
            (row) =>
              row?.suretyDetails?.final_surety_type === "personal_surety",
          )
            ? `
              <th style="width:18%">Surety 1</th>
              <th style="width:18%">Surety 2</th>
            `
            : ""
        }
      </tr>
    </thead>
   <tbody>
${tableRows}

<tr style="font-weight:bold;background:#f7f8fb;">
  <td colspan="6" class="right" style="color:"#000;">Total</td>
  <td class="right" style="color:"#000;">${fmt(totalInsDue)}</td>
  <td colspan="5"></td>
</tr>

</tbody>
  </table>
</div>
</body>
</html>`;
};

export default generateCollectionDueTemplate;
