import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";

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
  if (!value && value !== 0) return "-";
  const num = Number(value);
  if (isNaN(num)) return value;
  return num.toLocaleString("en-IN");
};

export const generateTenderReceiveByLot = (data, formData) => {
  console.log("data..",data);
  
  // ✅ Extract main info
  const group = data?.group_details || {};
  const currentAuction = data?.current_auction || {};
  const winner = data?.winner_details || {};
  const nextAuction = data?.next_auction || {};
  const participants = data?.participants || [];
  const applicant = data?.applicant_details || {};
  const previousAuction = data?.previous_auction || {};
  const previousWinner = data?.previousWinner
  const nextInstalment = data?.next_installment_amount || 0;


  const chitId = formData?.chit_id || "-";
  const auctionNo = formData?.auction_no || "-";

  const auctionDate = formatDate(winner.auction_date);
  const nextAuctionDate = formatDate(nextAuction.auction_date);
  const commencementDate = formatDate(group.commencement_date);

  // ✅ Ordinal suffix (1st, 2nd, 3rd...)
  const getOrdinal = (n) => {
    const num = Number(n);
    if (!num) return "-";
    const s = ["th", "st", "nd", "rd"];
    const v = num % 100;
    return num + (s[(v - 20) % 10] || s[v] || s[0]);
  };

   const numberToWords = (num) => {
    const ones = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen",
    ];
    const tens = [
      "",
      "",
      "Twenty",
      "Thirty",
      "Forty",
      "Fifty",
      "Sixty",
      "Seventy",
      "Eighty",
      "Ninety",
    ];

    if (!num || num === 0) return "Zero";

    const n = Number(num);
    if (isNaN(n)) return "-";

    const convert = (n) => {
      if (n < 20) return ones[n];
      if (n < 100)
        return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
      if (n < 1000)
        return (
          ones[Math.floor(n / 100)] +
          " Hundred" +
          (n % 100 ? " " + convert(n % 100) : "")
        );
      if (n < 100000)
        return (
          convert(Math.floor(n / 1000)) +
          " Thousand" +
          (n % 1000 ? " " + convert(n % 1000) : "")
        );
      if (n < 10000000)
        return (
          convert(Math.floor(n / 100000)) +
          " Lakh" +
          (n % 100000 ? " " + convert(n % 100000) : "")
        );
      return (
        convert(Math.floor(n / 10000000)) +
        " Crore" +
        (n % 10000000 ? " " + convert(n % 10000000) : "")
      );
    };

    return "Rupees " + convert(n) + " Only";
  };


  const sorted = [...participants].sort((a, b) => {
    const aIsWinner = a.lot_no === winner.lot_no;
    const bIsWinner = b.lot_no === winner.lot_no;
    if (aIsWinner) return -1;
    if (bIsWinner) return 1;
    return (Number(b.bid_amount) || 0) - (Number(a.bid_amount) || 0);
  });

  // ✅ Render tenders rows
  const tenderRows = sorted
    .map(
      (t, i) => `
    <tr class="${i === 0 ? "winner-row" : ""}">
      <td>${i + 1}</td>
      <td>${i === 0 ? `<b>${t.chit_no || t.c_no || "-"}</b>` : t.chit_no || t.c_no || "-"}</td>
      <td>${i === 0 ? `<b>${t.subscriber_name || "-"}</b>` : t.subscriber_name || "-"}</td>
      <td>${i === 0 ? `<b>${t.branch || "-"}</b>` : t.branch || "-"}</td>
      <td style="text-align:right;">${i === 0 ? `<b>${formatAmount(t.discount)}</b>` : formatAmount(t.discount)}</td>
    </tr>
  `,
    )
    .join("");

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>Auction Proceedings Memo</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: Arial, sans-serif;
      font-size: 12px;
      color: #000;
      padding: 30px 50px;
      width: 794px;
      background: white;
    }

    /* ── Header ── */
    .header {
      display: flex;
      align-items: flex-start;
      margin-bottom: 10px;
    }
    .logo {
      width: 65px;
      height: 65px;
      margin-right: 15px;
    }
    .header-text { text-align: center; flex: 1; }
    .company-name {
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 3px;
    }
    .company-sub { font-size: 12px; margin-bottom: 2px; }

    /* ── Title ── */
    .report-title {
      text-align: center;
      font-size: 13px;
      font-weight: bold;
      margin: 10px 0 8px 0;
    }

    /* ── Auc line ── */
    .auc-line { font-size: 12px; margin-bottom: 10px; }

    /* ── Info table ── */
    .info-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 18px;
    }
    .info-table td { padding: 5px 8px; font-size: 12px; }
    .info-table .label { font-weight: bold; }
    .info-table .value { font-weight: bold; }

    /* ── Body text ── */
    .body-text {
      line-height: 1.7;
      margin-bottom: 12px;
      text-align: justify;
      font-size: 12px;
    }
    .note-text {
      font-weight: bold;
      line-height: 1.7;
      margin-bottom: 18px;
      font-size: 12px;
    }

    /* ── Tenders table ── */
    .section-title {
      text-align: center;
      font-size: 13px;
      font-weight: bold;
      text-decoration: underline;
      margin-bottom: 10px;
    }
    .tenders-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 18px;
    }
    .tenders-table th {
      font-size: 12px;
      font-weight: bold;
      padding: 5px 8px;
      border-bottom: 1px solid #000;
      text-align: left;
    }
    .tenders-table th:last-child { text-align: right; }
    .tenders-table td {
      font-size: 12px;
      padding: 5px 8px;
    }
    .tenders-table td:last-child { text-align: right; }
    .winner-row td { font-weight: bold; }

    /* ── SI.Nos lines ── */
    .si-line {
      font-size: 12px;
      margin-bottom: 6px;
      line-height: 1.8;
    }

    /* ── Dividend section ── */
    .dividend-title {
      text-align: center;
      font-size: 13px;
      font-weight: bold;
      text-decoration: underline;
      margin: 18px 0 12px 0;
    }
    /* ✅ Dividend table */
    .dividend-outer   { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
    .dividend-outer td { vertical-align: top; padding: 0; }
    .div-col-left     { width: 55%; }
    .div-col-right    { width: 45%; padding-left: 10px; }

    .div-row   { display: flex; align-items: flex-end; margin-bottom: 4px; font-size: 11px; }
    .div-label { font-weight: bold; flex: 0 0 110px; }
    .div-rs    { flex: 0 0 30px; font-size: 11px; }
    .div-val   { flex: 0 0 75px; text-align: right; font-size: 11px; }

    /* ✅ dashed underline - exact PDF match */
    .u1 { border-bottom: 1px dashed #000; padding-bottom: 1px; }
    .u2 { border-bottom: 3px double #000; padding-bottom: 1px; }


    /* ── Footer area ── */
    .footer-line {
      border-top: 1px solid #000;
      margin: 15px 0 8px 0;
    }
    .footer-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .next-auction-text {
      font-size: 12px;
      line-height: 1.7;
      flex: 1;
    }
    .next-auction-text b { font-weight: bold; }
    .authorised {
      font-size: 12px;
      font-weight: bold;
      text-align: right;
      padding-left: 20px;
      white-space: nowrap;
    }

    /* ── Page 2 ── */
    .page-break { page-break-before: always; padding-top: 30px; }
    .page2-text {
      font-size: 12px;
      line-height: 2;
      margin-bottom: 14px;
    }
    .page2-text b { font-weight: bold; }
    .underline-blank {
      display: inline-block;
      border-bottom: 1px solid #000;
      min-width: 80px;
    }
    .long-blank {
      display: inline-block;
      border-bottom: 1px solid #000;
      min-width: 180px;
    }

    .p2-text    { font-size: 11px; line-height: 1.9; }
    .p2-text b  { font-weight: bold; }
    .blank-s    { display: inline-block; border-bottom: 1px solid #000; min-width: 60px; }
    .blank-l    { display: inline-block; border-bottom: 1px solid #000; min-width: 140px; }


    @media print {
      body { padding: 20px 40px; }
      .page-break { page-break-before: always; }
    }
  </style>
</head>
<body>

  <!-- ══════════ PAGE 1 ══════════ -->

  <!-- Header -->
  <div class="header">
    <div class="header-text">
      <div class="company-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD</div>
      <div class="company-sub">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001</div>
      <div class="company-sub">Ph. 04364 - 223132, 223360 &nbsp;&nbsp; E-mail : auction@thinkmfc.com</div>
    </div>
  </div>

  <!-- Report Title -->
  <div class="report-title">AUCTION PROCEEDINGS MEMO</div>

  <!-- Auc Line -->
  <div class="auc-line">
    &nbsp;&nbsp;&nbsp;&nbsp;Auc.__________/__________/ ${auctionDate}
  </div>

  <!-- Info Table -->
  <table class="info-table">
    <tr>
      <td class="label">Monthly Rs.</td>
      <td class="label">Group No.</td>
      <td class="label">Chit No.</td>
      <td class="label">Auc No. / T. Inst</td>
      <td class="label">Chit Value Rs.</td>
    </tr>
    <tr>
      <td class="value">${formatAmount(group.monthly_due)}/-</td>
      <td class="value">${chitId || "-"}</td>
      <td class="value">${winner.lot_no || "-"}</td>
      <td class="value">${auctionNo} / ${group.duration || "-"}</td>
      <td class="value">${formatAmount(group.amount)}/-</td>
    </tr>
  </table>

 <!-- Prized Subscriber -->
  <p class="body-text">
    Sri. <b>${applicant.full_name || "-"}</b>,
    ${applicant.address ? applicant.address + "," : ""}
    ${applicant.city || ""} ${applicant.pincode ? "- " + applicant.pincode : ""}
    has been declared as prized subscriber for
    <b>Rs.${formatAmount(winner.prize_amount)}/-</b>
     (${numberToWords(winner.prize_amount)}) in the
    <b>${getOrdinal(auctionNo)}</b> auction held on
    <b>${auctionDate}</b> between 03:30 and 03:45 P.M at No.13-A1, Cutchery Road, Mayiladuturai.
  </p>

  <!-- Note -->
  <p class="note-text">
    Note : The Prized Subscriber is liable to pay CGST &amp; SGST as per Central Govt. Notification.
  </p>

  <!-- Tenders Received -->
  <div class="section-title">TENDERS RECEIVED</div>
  <table class="tenders-table">
    <thead>
      <tr>
        <th>S.No.</th>
        <th>C.No.</th>
        <th>Name of the Subscribers</th>
        <th>Branch</th>
        <th>Discount Rs.</th>
      </tr>
    </thead>
    <tbody>
      ${tenderRows || `<tr><td colspan="5" style="text-align:center;">No tenders</td></tr>`}
    </tbody>
  </table>

  <!-- SI.Nos lines -->
  <p class="si-line">
    <b>SI.Nos :______</b>are the same highest amount of discount, the successful bidder was decided <b>BY LOT.</b>
  </p>

  <!-- Dividend Assessment Memo -->
  <div class="dividend-title">DIVIDEND ASSESSMENT MEMO</div>

  <table class="dividend-outer">
    <tr>
      <!-- Left Column -->
      <td class="div-col-left">

        <!-- Prize Amount -->
        <div class="div-row">
          <span class="div-label">Prize Amount</span>
          <span class="div-rs"></span>
          <span class="div-rs"></span>
          <span class="div-rs" style="margin-left:55px">Rs.</span>
          <span class="div-val" style="margin-left:-10px">${formatAmount(winner.prize_amount)}</span>
        </div>

        <!-- Commission -->
        <div class="div-row">
          <span class="div-label">Commission</span>
          <span class="div-rs">Rs.</span>
          <span class="div-val">${formatAmount(winner.company_commission)}</span>
          <span class="div-rs"></span>
          <span class="div-val"></span>
        </div>

        <!-- Dividend -->
        <div class="div-row">
          <span class="div-label">Dividend</span>
          <span class="div-rs">Rs.</span>
          <span class="div-val u1">${formatAmount(winner.total_dividend)}</span>
          <span class="div-rs"></span>
          <span class="div-val"></span>
        </div>

        <!-- Round Off A/C -->
        <div class="div-row">
          <span class="div-label">Round Off A/C</span>
          <span class="div-rs">Rs.</span>
          <span class="div-val">0</span>
          <span class="div-rs"></span>
          <span class="div-val"></span>
        </div>

        <!-- Discount -->
        <div class="div-row">
          <span class="div-label">Discount</span>
          <span class="div-rs"></span>
          <span class="div-val"></span>
          <span class="div-rs">Rs.</span>
          <span class="div-val u1">${formatAmount(winner.bid_amount)}</span>
        </div>

        <!-- Auction Amount -->
        <div class="div-row">
          <span class="div-label">Auction Amount</span>
          <span class="div-rs"></span>
          <span class="div-val"></span>
          <span class="div-rs">Rs.</span>
          <span class="div-val u1">${formatAmount(group.amount)}</span>
        </div>

      </td>

      <!-- Right Column -->
      <td class="div-col-right">

        <!-- Dividend Distributable -->
        <div class="div-row">
          <span style="font-weight:bold;flex:0 0 130px;font-size:11px;">Dividend Distributable</span>
          <span style="flex:0 0 30px;font-size:11px;">Rs.</span>
          <span style="flex:0 0 75px;text-align:right;font-size:11px;">${formatAmount(winner.total_dividend)}</span>
        </div>

        <!-- Dividend for each Subscriber -->
        <div class="div-row" style="margin-top:10px;align-items:flex-start;">
          <span style="font-weight:bold;flex:0 0 130px;font-size:11px;">Dividend for each<br/>Subscriber</span>
          <span style="flex:0 0 30px;font-size:11px;padding-top:14px;">Rs.</span>
          <span style="flex:0 0 75px;text-align:right;font-size:11px;padding-top:14px;">${formatAmount(winner.dividend_per_person)}</span>
        </div>

      </td>
    </tr>
  </table>

     <div style="text-align:right;font-size:11px;font-weight:bold;margin-bottom:4px;margin-top:25px;">
        AUTHORISED OFFICER
     </div>
     
  <!-- Footer -->
  <div class="footer-line"></div>
  <div class="footer-row">
    <div class="next-auction-text">
      The next auction will be held on <b>${nextAuctionDate}</b> between
      <b>03:30</b> and <b>03:45 P.M.</b> at No.13-A1, Cutchery Road, Mayiladuturai.
    </div>
  </div>

  <!-- ══════════ PAGE 2 ══════════ -->
  <div class="page-break">
    <p class="page2-text">
      Therefore Subscribers are requested to remit the next instalment due
      <b>Rs.${formatAmount(nextInstalment)}/-</b> on or before
      <b>${nextAuctionDate}</b> and maintain the schedule amount.
      On failure of payment, the dividend will be penalised.
    </p>

    <p class="page2-text">
     ${
  auctionNo == 2
    ? `
    <p class="p2-text">
      The prize amount of
      <b>
        ${
          previousAuction.prize_amount
            ? "Rs." + formatAmount(previousAuction.prize_amount) + "/-"
            : '<span class="blank-s"></span>'
        }
      </b>

      in the auction No.<b>
        ${previousAuction.auction_no || '<span class="blank-s"></span>'}
      </b>

      held on <b>
        ${
          previousAuction.first_auction_date
            ? formatDate(previousAuction.first_auction_date)
            : '<span class="blank-s"></span>'
        }
      </b>

      was paid to the subscriber Sri
      <b>
        ${previousAuction.full_name || '<span class="blank-l"></span>'}
      </b>

      Chit No.<b>
        ${previousAuction.lot_no || '<span class="blank-s"></span>'}
      </b>

      of <b>
        ${
          previousAuction.branch
            ? previousAuction.branch.split(" ")[0]
            : '<span class="blank-s"></span>'
        }
      </b>

      on <b>_____________</b>
    </p>
  `
    : `
    <p class="p2-text">
      The prize amount of
      <b>
        ${
          previousAuction.prize_amount
            ? "Rs." + formatAmount(previousAuction.prize_amount) + "/-"
            : '<span class="blank-s"></span>'
        }
      </b>

      in the auction No.<b>
        ${previousAuction.auction_no || '<span class="blank-s"></span>'}
      </b>

      held on <b>
       ${
         previousAuction.auction_date
           ? formatDate(previousAuction.auction_date)
           : '<span class="blank-s"></span>'
       }
      </b>

      was paid to the subscriber Sri
      <b>
        ${previousAuction.full_name || '<span class="blank-l"></span>'}
      </b>

      Chit No.<b>
        ${previousAuction.lot_no || '<span class="blank-s"></span>'}
      </b>

      of <b>
        ${previousAuction.branch || '<span class="blank-s"></span>'}
      </b>

      on <b>_____________</b>
    </p>
  `
}
    </p>

  </div>

</body>
</html>
  `;
};
