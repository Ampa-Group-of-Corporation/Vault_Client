import logoImage from "../../components/assets/Images/xlsLogo.png";

export function generateGroupwisePaymentSummaryTemplate(data, formData, type) {
  const formatDate = (d) => {
    if (!d) return d;
    const date = new Date(d);
    if (isNaN(date.getTime())) return d;
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const formatSuretyType = (val) =>
    val ? val.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "";

  const insertLineBreaks = (text, maxLen = 100) => {
    if (!text) return text;

    const words = text.split(" ");
    const lines = [];
    let currentLine = "";

    words.forEach((word) => {
      const candidate = currentLine ? `${currentLine} ${word}` : word;

      if (candidate.length > maxLen && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = candidate;
      }
    });

    if (currentLine) lines.push(currentLine);

    return lines.join("<br/>");
  };

  const titleHeading =
    type === "pending_payment_summery"
      ? "Groupwise Subscribers Pending Payments Summary Report"
      : "Groupwise Subscribers Payments Summary Report";

  const isPending = type === "pending_payment_summery" ? true : false;

  const rows = data
    .flatMap((item, index) => {
      const winner = item.winner_details || {};
      const cheques =
        Array.isArray(item.trans_details) && item.trans_details.length > 0
          ? item.trans_details
          : [null];

      const suretyRaw =
        [formatSuretyType(item.final_surety_comment)]
          .filter(Boolean)
          .join(" — ") || "-";

      const suretyText = insertLineBreaks(suretyRaw, 100);
      const statusText = isPending ? "Pending Withdrawal" : "Paid";

      return cheques.map(
        (cheque) => `
      <tr>
        <td>${index + 1}</td>
        <td>${item.branch || "-"}</td>
        <td>${winner.winner_name || "-"}</td>
        <td>${item.chit_id || "-"} -<br/>(${item.lot_no || "-"})</td>
        <td>${winner.auction_no ?? "-"}</td>
        <td>${formatDate(winner.auction_date || "-")}</td>
        <td>${winner.prize_amount || "0"}</td>
        <td>${cheque?.cheque_amount || "0"}</td>
        <td>${cheque?.cheque_no || "-"}</td>
        <td>${formatDate(cheque?.cheque_date || "-")}</td>
        <td class="surety-col">${suretyText}</td>
        <td>${item?.cheque_issued_date ? formatDate(item.cheque_issued_date) : "-"}</td>
         ${isPending ? `<td>${cheque?.withdrawan_date ? formatDate(cheque.withdrawan_date) : "-"}</td>` : ""}
        <td>${statusText}</td>
      </tr>
    `,
      );
    })
    .join("");

  return `
  <html>
    <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${titleHeading}</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background: #fff;
        margin: 0;
        padding: 10px 20px;
      }
      .header-container {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-bottom: 10px;
        gap: 10px;
      }
      .logo { width: 80px; height: 70px; object-fit: contain; }
      .header-container img { width: 90px; max-width: 100%; }
      .header-container h2 { margin: 5px 0; font-size: 20px; font-weight: bold; }
      .header-container p { font-size: 13px; margin: 2px 0; text-align: center; }
      .section-title {
        background-color: #eceff1;
        font-weight: bold;
        padding: 8px;
        text-align: center;
        margin-top: 10px;
        font-size: 18px;
      }
      .date-range {
        display:flex;
        flex-direction:column;
        gap:4px;
        text-align: center;
        font-size: 12px;
        font-weight: bold;
        margin: 6px 0 10px 0;
      }
      .table-container {
        width: 100%;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12px;
        table-layout: fixed;
      }
      tr {
        page-break-inside: avoid !important;
        break-inside: avoid !important;
      }

      thead {
        display: table-header-group;
      }

      tfoot {
        display: table-footer-group;
      }

      th, td {
        border: 1px solid #888;
        padding: 8px;
        vertical-align: top;
        text-align: center;
        word-break: keep-all;
        overflow-wrap: break-word;
        white-space: normal;
        }

      /* Fixed-width narrow columns */
      th:nth-child(1), td:nth-child(1) { width: 3%; }
      th:nth-child(2), td:nth-child(2) { width: 8%; }
      th:nth-child(3), td:nth-child(3) { width: 10%; }
      th:nth-child(4), td:nth-child(4) { width: 11%; }
      th:nth-child(5), td:nth-child(5) { width: 8%; }
      th:nth-child(6), td:nth-child(6) { width: 10%; }
      th:nth-child(7), td:nth-child(7) { width: 11%; }
      th:nth-child(8), td:nth-child(8) { width: 7%; }
      th:nth-child(9), td:nth-child(9) { width: 7%; }
      th:nth-child(10), td:nth-child(10) { width: 4%; }
      th:nth-child(11), td:nth-child(11) { width: 8%; }

      /* Surety — fills remaining space, wraps only at word boundaries */
      .surety-col {
        text-align: left;
        min-width: 250px;
        width: 21%;
        word-break: normal;
        overflow-wrap: break-word;
        white-space: normal;
        line-height: 1.35;
      }

      th { background-color: #d0d7db; }

      @media (max-width: 600px) {
        body { padding: 10px; }
        .header-container img { width: 65px; }
        .header-container h2 { font-size: 16px; }
        .header-container p { font-size: 11px; }
        table { font-size: 11px; }
        th, td { padding: 5px; }
      }
    </style>
    </head>
    <body>
    <div class="page">
    <div class="header-container">
      <img src="${logoImage}" class="logo" />
      <div>
        <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
        <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360</p>
      </div>
    </div>

    <h2 class="section-title">${titleHeading}</h2>
    <div class="date-range">
      <div>Branch : ${formData?.branch}</div>
      <div>FROM DATE : ${formatDate(formData?.from_date)} &nbsp;&nbsp; TO DATE : ${formatDate(formData?.to_date)}</div>
    </div>
    <div class="table-container">
<table id="collectionTable">
  <thead>
    <tr>
      <th>S.No</th>
      <th>Branch Name</th>
      <th>Winner Name</th>
      <th>Chit ID / Tck.No</th>
      <th>Auc. No</th>
      <th>Auc. Date</th>
      <th>Prized Amount</th>
      <th>Cheque Amount</th>
      <th>Cheque No/NEFT No.</th>
      <th>Cheque Date</th>
      <th>Surety Comment</th>
      <th>Payment Date</th>
      ${isPending ? "<th>Withdrawal Date</th>" : ""}
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    ${rows}
  </tbody>
</table>
    </div>
    </div>
    </body>
  </html>
  `;
}

export default generateGroupwisePaymentSummaryTemplate;
