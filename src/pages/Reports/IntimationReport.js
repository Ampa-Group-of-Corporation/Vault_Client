const formatDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (isNaN(date.getTime())) return "-";
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
};

const formatAmount = (value) => {
  if (!value) return "-";
  const num = Number(value);
  if (isNaN(num)) return value;
  return "Rs." + num.toLocaleString("en-IN") + "/-";
};

const extractGroupData = (groupData) => {
  return {
    monthly_due: groupData.monthly_due || "-",
    chit_id: groupData.chit_id || "-",
    duration: groupData.duration || "-",
    amount: groupData.amount || "-",
    commencement_date: formatDate(groupData.commencement_date),
    auction_time: groupData.auction_time || "03:30 and 03:45 P.M.",
    next_auction_date: formatDate(groupData.next_auction_date),
    member: groupData.member || "-",
    branch: groupData.branch || "Mayiladuturai",
  };
};

export const generateIntimationHTML = (groupData) => {
  const data = extractGroupData(groupData);

  const nextInstalmentNo = groupData.auction_no
    ? Number(groupData.auction_no) + 1
    : 2;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Intimation Letter</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: Arial, sans-serif;
      font-size: 13px;
      color: #000;
      padding: 40px 60px;
      width: 794px;
      min-height: 1123px;
      background: white;
    }
    .header {
      display: flex;
      align-items: flex-start;
      margin-bottom: 20px;
    }
    .logo {
      width: 70px;
      height: 70px;
      margin-right: 20px;
    }
    .header-text {
      text-align: center;
      flex: 1;
    }
    .company-name {
      font-size: 15px;
      font-weight: bold;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .company-address {
      font-size: 12px;
      margin-bottom: 2px;
    }
    .auc-line {
      margin: 20px 0 10px 0;
      font-size: 13px;
      text-align: center;   
    }
    .title {
      text-align: center;
      font-size: 14px;
      font-weight: bold;
      text-decoration: underline;
      margin: 20px 0 25px 0;
      text-transform: uppercase;
    }
    .info-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 30px;
    }
    .info-table td {
      padding: 6px 10px;
      font-size: 13px;
    }
    .info-table td:first-child {
      font-weight: bold;
      width: 20%;
    }
    .info-table td:nth-child(2) {
      font-weight: bold;
      width: 25%;
    }
    .info-table td:nth-child(3) {
      font-weight: bold;
      width: 20%;
    }
    .info-table td:nth-child(4) {
      font-weight: bold;
      width: 20%;
    }
    .info-value {
      font-weight: bold !important;
    }
    .body-text {
      line-height: 1.8;
      margin-bottom: 16px;
      text-align: justify;
      font-size: 13px;
    }
    .body-text b {
      font-weight: bold;
    }
    .next-auction {
      font-weight: bold;
      line-height: 1.8;
      margin-bottom: 16px;
      text-align: justify;
    }
    .footer {
      margin-top: 80px;
      text-align: right;
      font-weight: bold;
      font-size: 13px;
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

  <!-- Header -->
  <div class="header">
    <div class="header-text">
      <div class="company-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD</div>
      <div class="company-address">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001</div>
      <div class="company-address">Ph. 04364 - 223132, 223360 &nbsp;&nbsp; E-mail : auction@thinkmfc.com</div>
    </div>
  </div>

  <!-- Auc Line -->
  <div class="auc-line">
    Auction No:01 / Commenced On: ${data.commencement_date}
  </div>

  <!-- Title -->
  <div class="title">INTIMATION TO THE SUBSCRIBERS</div>

  <!-- Info Table -->
  <table class="info-table">
    <tr>
      <td>Monthly Rs.</td>
      <td>Group No.</td>
      <td>Chit No.</td>
      <td>Chit Value Rs.</td>
    </tr>
    <tr>
      <td class="info-value">${formatAmount(data.monthly_due)}</td>
      <td class="info-value">${data.chit_id}</td>
      <td class="info-value">${data.duration}</td>
      <td class="info-value">${formatAmount(data.amount)}</td>
    </tr>
  </table>

  <!-- Body Paragraphs -->
  <p class="body-text">
    The above chit was commenced on <b>${data.commencement_date}</b> between
    <b>${data.auction_time}</b> P.M. at No. 13-A1, Cutchery Road, Mayiladuturai.
  </p>

  <p class="body-text">
    The Foreman being the subscriber to the above chit has appropriated the first instalment
    chit amount of <b>${formatAmount(data.amount)}</b> on <b>${data.commencement_date}</b>
    without deduction of discount Under Section 21(1) of the Central Chit Funds Act 40/82.
  </p>

  <p class="next-auction">
    The next auction will be held on ${data.next_auction_date} between
    ${data.auction_time} P.M. at No.13-A1, Cutchery Road, Mayiladuturai.
  </p>

  <p class="body-text">
    Therefore subscribers are requested to remit the ${nextInstalmentNo === 2 ? "second" : `${nextInstalmentNo}th`}
    instalment of <b>${formatAmount(data.monthly_due)}</b> on or before the auction date
    <b>${data.next_auction_date}</b> and can participate in the auction by offering their tender.
  </p>

  <!-- Footer -->
  <div class="footer">AUTHORISED OFFICER</div>

</body>
</html>
  `;
};

export const downloadIntimationPDF = (groupData) => {
  const htmlContent = generateIntimationHTML(groupData);
  const printWindow = window.open("", "_blank", "width=900,height=700");
  printWindow.document.write(htmlContent);
  printWindow.document.close();

  printWindow.onload = () => {
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };
};

export const downloadIntimationHTML = (groupData) => {
  const htmlContent = generateIntimationHTML(groupData);
  const blob = new Blob([htmlContent], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Intimation_Letter_${groupData.chit_id || "report"}.html`;
  a.click();
  URL.revokeObjectURL(url);
};
