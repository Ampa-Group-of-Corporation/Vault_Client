import logoImage from "../../components/assets/Images/xlsLogo.png";

const getLogoDataUrl = async (imgSrc) => {
  try {
    const response = await fetch(imgSrc);
    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (err) {
    console.error("Failed to convert logo to base64:", err);
    return "";
  }
};

export const generateCollectionPaidTemplate = async (rows, formData) => {
  const logoUrl = await getLogoDataUrl(logoImage);
  const { from_date: fromDate = "-", to_date: toDate = "-" } = formData;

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

  const fmt = (n) =>
    Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 0 });

  const money = (n) => (Number(n || 0) ? fmt(n) : "-");

  const formatText = (value) =>
    value
      ? value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
      : "-";

  const formatDate = (date) => {
    if (!date) return "-";
    const d = new Date(date);
    if (isNaN(d.getTime())) return "-";
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const fromDate1 = formatDate(formData?.from_date);
  const toDate1 = formatDate(formData?.to_date);

  let rowCounter = 0;

  const getSortDate = (row) => {
    // Normal payment date
    if (row.transaction_date) {
      return new Date(row.transaction_date).getTime();
    }

    // Partial payment date (take earliest if multiple)
    if (Array.isArray(row.partial_payment) && row.partial_payment.length > 0) {
      return Math.min(
        ...row.partial_payment
          .filter((p) => p.transaction_date)
          .map((p) => new Date(p.transaction_date).getTime()),
      );
    }

    return Number.MAX_SAFE_INTEGER;
  };

  const sortedRows = [...rows].sort((a, b) => getSortDate(a) - getSortDate(b));

  const tableRows = sortedRows
    .flatMap((row, i) => {
      const paymentRows =
        Array.isArray(row.partial_payment) && row.partial_payment.length > 0
          ? [...row.partial_payment].sort(
              (a, b) =>
                new Date(a.transaction_date).getTime() -
                new Date(b.transaction_date).getTime(),
            )
          : [null];

      return paymentRows.map((payment, index) => {
        const current = payment || row;

        return `
        <tr>
          <td class="center">${i + 1}</td>
 
          <td class="center">
            ${text(payment ? payment.receipt_no : row.receipt_no)}
          </td>

          <td class="left">
            ${text(row.branch || "-")}
          </td>
 
          <td class="center">
            ${text(
              formatDate(
                payment ? payment.transaction_date : row.transaction_date,
              ),
            )}
          </td>
 
          <td class="center">
            ${formatDate(text(row.performance_date))}
          </td>
 
          <td class="left">
            ${text(row.chit_id)}
          </td>
 
          <td class="center">
            ${text(row.lot_no)}
          </td>
 
          <td class="left">
            ${text(row.full_name)}
          </td>
 
          <td class="center">
            ${text(payment ? payment.mode_of_payment : row.mode_of_payment)}
          </td>
 
          <td class="left">
            ${text(formatText(payment ? payment.amount_type : row.amount_type))}
          </td>
            
          <td class="left">
            ${text(row.ins_no || "-")}
          </td>
          
          <td class="right">
            ${money(
              payment
                ? Number(payment.amount_paid || 0) +
                    Number(payment.excess_amount || 0)
                : Number(row.amount || 0) + Number(row.excess_amount || 0),
            )}
          </td>
 
          <td class="center">
            ${text(formatText(row.ins_status))}
          </td>
 
         <td class="center">
            ${
              payment
                ? payment.mode_of_payment === "Cheque" ||
                  payment.mode_of_payment === "NEFT"
                  ? text(payment.payment_type?.["cheque-trans_no"])
                  : "-"
                : row.mode_of_payment === "Cheque" ||
                    row.mode_of_payment === "NEFT"
                  ? text(row.payment_type?.["cheque-trans_no"])
                  : "-"
            }
          </td>
 
          <td class="center">
            ${
              payment
                ? payment.mode_of_payment === "Cheque" ||
                  payment.mode_of_payment === "NEFT"
                  ? text(
                      formatDate(payment.payment_type?.["cheque-trans_date"]),
                    )
                  : "-"
                : row.mode_of_payment === "Cheque" ||
                    row.mode_of_payment === "NEFT"
                  ? text(formatDate(row.payment_type?.["cheque-trans_date"]))
                  : "-"
            }
          </td>
 
          <td class="center">
            ${
              payment
                ? payment.mode_of_payment === "Cheque"
                  ? text(payment.payment_type?.cheque_status)
                  : payment.mode_of_payment === "NEFT"
                    ? text(payment.payment_type?.cheque_status)
                    : "-"
                : row.mode_of_payment === "Cheque"
                  ? text(row.payment_type?.cheque_status)
                  : row.mode_of_payment === "NEFT"
                    ? text(row.payment_type?.cheque_status)
                    : "-"
            }
          </td>
          <td class="left">
            ${
              payment
                ? payment.mode_of_payment === "Cheque"
                  ? text(payment.payment_type?.source_bank)
                  : payment.mode_of_payment === "NEFT"
                    ? text(payment.payment_type?.deposit_bank)
                    : "-"
                : row.mode_of_payment === "Cheque"
                  ? text(row.payment_type?.source_bank)
                  : row.mode_of_payment === "NEFT"
                    ? text(row.payment_type?.deposit_bank)
                    : "-"
            }
          </td>
         
          <td class="center">
            ${
              row.winner_status === true
                ? "Prized"
                : row.winner_status === false
                  ? "Non Prized"
                  : "-"
            }
          </td>
 
          <td class="left">
            ${text(row.cashier_executive)}
          </td>
 
          <td class="left">
            ${text(payment ? payment.cashier_comment : row.cashier_comment)}
          </td>
          <td class="left">
            ${text(row.group_status)}
          </td>
        </tr>
      `;
      });
    })
    .join("");

  const totalAmount = rows.reduce((sum, row) => {
    if (Array.isArray(row.partial_payment) && row.partial_payment.length > 0) {
      const partialSum = row.partial_payment.reduce(
        (s, p) => s + Number(p.amount_paid || 0) + Number(p.excess_amount || 0),
        0,
      );
      return sum + partialSum;
    }
    return sum + Number(row.amount || 0) + Number(row.excess_amount || 0);
  }, 0);

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8"/>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
    background: #ffffff;
    color: #1a1a1a;
    font-size: 11px;
  }

  .page {
    width: 100%;
    min-height: 210mm;
    margin: 0 auto;
    padding: 14mm 12mm;
    background: #ffffff;
  }

  /* ── Header: understated, left-aligned logo + right-aligned meta ── */
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 18px;
    border-bottom: 2px solid #1a1a1a;
    margin-bottom: 18px;
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .logo-wrap img {
    width: 52px;
    height: 52px;
    object-fit: contain;
  }

  .corp-name {
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.2px;
    color: #1a1a1a;
    margin-bottom: 3px;
  }

  .corp-detail {
    font-size: 9.5px;
    color: #6b6b6b;
  }

  .header-right {
    text-align: right;
  }

  .report-title {
    font-size: 16px;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 4px;
  }

  .date-range {
    font-size: 9.5px;
    color: #6b6b6b;
  }

  .date-range b { color: #1a1a1a; font-weight: 600; }

  /* ── Table: minimal borders, generous whitespace, horizontal rules only ── */
  table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
  }

  thead th {
    text-align: left;
    font-size: 8.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    color: #6b6b6b;
    padding: 7px 6px;
    border-bottom: 1.5px solid #1a1a1a;
    white-space: normal;
  }

  tbody td {
    padding: 7px 6px;
    font-size: 9.5px;
    color: #1a1a1a;
    border-bottom: 0.5px solid #e2e4e8;
    word-wrap: break-word;
    overflow-wrap: anywhere;
    vertical-align: middle;
  }

  tbody tr.alt-row td {
    background: #fafbfc;
  }

  .col-num { text-align: center; color: #9a9a9a; }
  .col-text { text-align: left; }
  .col-name { text-align: left; font-weight: 500; }
  .col-amount { text-align: right; font-weight: 600; font-variant-numeric: tabular-nums; }

  tfoot td {
    padding: 10px 6px;
    font-size: 10.5px;
    font-weight: 700;
    border-top: 2px solid #1a1a1a;
    border-bottom: 2px solid #1a1a1a;
    color: #1a1a1a;
    background: #f0f0f0;
  }

  tfoot .foot-label { text-align: right; }
  tfoot .foot-amount { text-align: right; font-size: 11px; }

  .footer-note {
    margin-top: 16px;
    font-size: 8.5px;
    color: #9a9a9a;
    text-align: right;
  }

  @page { size: A5 landscape; margin: 8mm; }
  @media print {
    body { background: #ffffff; }
    .page { padding: 0; }
    * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
</style>
</head>
<body>
<div class="page">

  <div class="header">
    <div class="header-left">
      <div class="logo-wrap">
        ${logoUrl ? `<img src="${logoUrl}" alt="MFC Logo" />` : ""}
      </div>
      <div>
        <div class="corp-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
        <div class="corp-detail">13 - A1, Cutchery Road, Mayiladuturai - 609 001, Tamil Nadu &nbsp;|&nbsp; Ph. 04364 - 223132, 223360</div>
      </div>
    </div>
    <div class="header-right">
      <div class="report-title">Collection Paid List</div>
      <div class="date-range"><b>From</b> ${fromDate1} &nbsp;&nbsp; <b>To</b> ${toDate1}</div>
    </div>
  </div>

  <table id="collectionTable">
    <thead>
      <tr>
        <th style="width:2.5%">S.No</th>
        <th style="width:6.5%">Receipt No</th>
        <th style="width:6%">Branch</th>
        <th style="width:6.5%">Transaction Date</th>
        <th style="width:6.5%">Performed Date</th>
        <th style="width:7%">Chit ID</th>
        <th style="width:5%">Lot No</th>
        <th style="width:9%">Full Name</th>
        <th style="width:6%">Mode Of Pay</th>
        <th style="width:8%">Amount Paid For</th>
        <th style="width:6.5%">Ins No</th>
        <th style="width:6%">Amount</th>
        <th style="width:7%">Ins Paid Status</th>
        <th style="width:6%">Cheque No</th>
        <th style="width:6.5%">Cheque Date</th>
        <th style="width:6%">Cheque Status</th>
        <th style="width:7%">Cheque Bank</th>
        <th style="width:5%">Winner Status</th>
        <th style="width:7%">Created By</th>
        <th style="width:9%">Comments</th>
        <th style="width:7%">Group Status</th>
      </tr>
    </thead>
    <tbody>
  ${tableRows}
  <tr>
    <td colspan="10" style="...background:#f0f0f0;">Total Amount</td>
    <td style="...background:#f0f0f0;">${fmt(totalAmount)}</td>
  </tr>
</tbody>
  </table>

  <div class="footer-note">Generated on ${text(formatDate(new Date()))}</div>

</div>
</body>
</html>`;
};

export default generateCollectionPaidTemplate;
