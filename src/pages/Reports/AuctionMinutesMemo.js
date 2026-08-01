// generateAuctionMinutesMemo.js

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
  if (isNaN(num)) return String(value);
  return num.toLocaleString("en-IN");
};

const numberToWords = (num) => {
  const ones = ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten",
    "Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
  const tens = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
  if (!num || num === 0) return "Zero";
  const n = Number(num);
  if (isNaN(n)) return "-";
  const convert = (n) => {
    if (n < 20) return ones[n];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
    if (n < 1000) return ones[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + convert(n % 100) : "");
    if (n < 100000) return convert(Math.floor(n / 1000)) + " Thousand" + (n % 1000 ? " " + convert(n % 1000) : "");
    if (n < 10000000) return convert(Math.floor(n / 100000)) + " Lakh" + (n % 100000 ? " " + convert(n % 100000) : "");
    return convert(Math.floor(n / 10000000)) + " Crore" + (n % 10000000 ? " " + convert(n % 10000000) : "");
  };
  return "Rupees " + convert(n) + " Only";
};
                                                          																																										


export const generateAuctionMinutesMemo = (data, formData) => {
  const winner = data?.winner_details || {};
  const group = data?.group_details || {};
  const groupRoc = data?.group_roc_details || {};
  const nextAuction = data?.next_auction || {};
  const applicant = data?.applicant_details || {};
  const participants = data?.participants || [];
  const nextInstalment = data?.next_installment_amount || 0;
  const previousAuction = data?.previousWinner || {};
  const chitId = formData?.chit_id || "-";
  const auctionNo = formData?.auction_no || "-";

  const auctionDate = formatDate(winner.auction_date);
  const nextAuctionDate = formatDate(nextAuction.auction_date);

  // TODO: map these to your real API fields — placeholders based on screenshot
  const psoNumber = data?.pso_number || "-";
  const agreementNumber = data?.agreement_number || "-";
  const agreementDate = formatDate(data?.agreement_date);
  const overallAucSerial = data?.auction_serial_no || auctionNo; 
  const prevMinutesFiledDate = formatDate(data?.previous_minutes_filed_date);
  const bankDepositPrize = data?.bank_deposit_prize_amount || "-";
  const bankDepositMoney = data?.bank_deposit_money || "-";
  const bankWithdrawnName = data?.bank_withdrawn_name || "-";
  const bankWithdrawnPurpose = data?.bank_withdrawn_purpose || "-";
  const signaturePlace = data?.signature_place || "Mayiladuturai";
  const signatureDate = formatDate(data?.signature_date || new Date());

  const sorted = [...participants].sort((a, b) => {
    const aIsWinner = a.lot_no === winner.lot_no;
    const bIsWinner = b.lot_no === winner.lot_no;
    if (aIsWinner) return -1;
    if (bIsWinner) return 1;
    return (Number(b.bid_amount) || 0) - (Number(a.bid_amount) || 0);
  });

  const tenderRows =
    sorted.length > 0
      ? sorted
          .map((p, i) => {
            const isWinner = i === 0;
            const fw = isWinner ? "font-weight:bold;" : "";
            return `
          <tr>
            <td style="${fw}text-align:center;padding:3px 6px;">${i + 1}</td>
            <td style="${fw}text-align:center;padding:3px 6px;">${p.lot_no || "-"}</td>
            <td style="${fw}padding:3px 6px;">${p.full_name || "-"}</td>
            <td style="${fw}padding:3px 6px;">${formData?.branch || p.branch || "-"}</td>
            <td style="${fw}text-align:right;padding:3px 6px;">${formatAmount(p.bid_amount)}</td>
          </tr>
        `;
          })
          .join("")
      : `<tr><td colspan="5" style="text-align:center;padding:8px;">No tenders found</td></tr>`;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>Minutes of Auction Proceedings</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: Arial, sans-serif;
      font-size: 11px;
      color: #000;
      width: 210mm;
      min-height: 297mm;
      padding: 12mm 14mm;
      background: white;
    }

    .header        { text-align: center; margin-bottom: 4px; }
    .company-name  { font-size: 13px; font-weight: bold; margin-bottom: 2px; }
    .company-sub   { font-size: 11px; margin-bottom: 1px; }
    .report-title  { text-align: center; font-size: 12px; font-weight: bold; margin: 6px 0 2px 0; }
    .report-sub    { text-align: center; font-size: 10px; margin-bottom: 8px; }

    .sec-tag       { text-align: right; font-size: 11px; font-weight: bold; margin: 4px 0; }

    table.box-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
    }
    table.box-table th,
    table.box-table td {
      border: 1px solid #000;
      text-align: center;
      padding: 4px 6px;
      font-size: 11px;
    }
    table.box-table th { font-weight: bold; }

    .auc-box {
      border: 1px solid #000;
      text-align: center;
      font-weight: bold;
      padding: 4px 0;
      margin-bottom: 6px;
      font-size: 11px;
    }

    .info-table      { width: 100%; border-collapse: collapse; margin-bottom: 8px; border: 1px solid #000; }
    .info-table th, .info-table td { border: 1px solid #000; padding: 4px 6px; font-size: 11px; text-align: center; }
    .info-table th { font-weight: bold; }

    .body-text { font-size: 11px; line-height: 1.6; margin-bottom: 6px; text-align: justify; }

    .section-title { text-align: center; font-size: 12px; font-weight: bold; text-decoration: underline; margin-bottom: 5px; }

    .tenders-table    { width: 100%; border-collapse: collapse; margin-bottom: 8px; }
    .tenders-table th { font-size: 11px; font-weight: bold; padding: 4px 6px; border-bottom: 1px solid #000; text-align: left; }
    .tenders-table th:first-child,
    .tenders-table th:nth-child(2) { text-align: center; }
    .tenders-table th:last-child   { text-align: right; }
    .tenders-table td { font-size: 11px; padding: 3px 6px; }

    .dividend-title { text-align: center; font-size: 12px; font-weight: bold; text-decoration: underline; margin: 10px 0 8px 0; }

    .dividend-outer   { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
    .dividend-outer td { vertical-align: top; padding: 0; }
    .div-col-left     { width: 55%; }
    .div-col-right    { width: 45%; padding-left: 10px; }
    .div-row   { display: flex; align-items: flex-end; margin-bottom: 4px; font-size: 11px; }
    .div-label { font-weight: bold; flex: 0 0 110px; }
    .div-rs    { flex: 0 0 30px; font-size: 11px; }
    .div-val   { flex: 0 0 75px; text-align: right; font-size: 11px; }
    .u1 { border-bottom: 1px dashed #000; padding-bottom: 1px; }

    .footer-hr  { border: none; border-top: 1px solid #000; margin: 8px 0 8px 0; }
    .next-auc-txt   { font-size: 11px; line-height: 1.6; }
    .therefore-txt  { font-size: 11px; line-height: 1.6; margin-bottom: 8px; }

    .prev-paid-txt { font-size: 11px; line-height: 1.6; margin-bottom: 6px; }

    .minutes-filed { font-size: 11px; font-weight: bold; margin: 10px 0 8px 0; }
    .deposit-item  { font-size: 11px; line-height: 1.6; margin-bottom: 8px; display: flex; justify-content: space-between; }
    .deposit-label { max-width: 70%; }
    .deposit-value { text-align: right; min-width: 60px; }

    .sign-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
    .sign-table td { font-size: 11px; padding: 4px 6px; }

    .footer-sign { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 30px; }
    .footer-sign .left  { font-size: 11px; }
    .footer-sign .right { font-size: 11px; text-align: right; font-weight: bold; }

    @media print {
      body  { padding: 12mm 14mm; width: 210mm; }
      @page { size: A5; margin: 0; }
    }
  </style>
</head>
<body>

  <!-- Header -->
  <div class="header">
    <div class="company-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD</div>
    <div class="company-sub">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001</div>
    <div class="company-sub">Ph. 04364 - 223132, 223360 &nbsp;&nbsp;&nbsp; E-mail : auction@thinkmfc.com</div>
  </div>

  <div class="report-title">MINUTES OF AUCTION PROCEEDINGS</div>
  <div class="report-sub">to be filled u/s 18 of the Central Chit Funds Act. 40/ 1982</div>

  <!-- P.S.O / Agreement / Instalment -->
  <table class="box-table">
    <tr>
      <th>P. S. O Number</th>
      <th>Agreement Number/Date</th>
      <th>Instalment No / T.Inst</th>
    </tr>
    <tr>
      <td>${groupRoc.pso_no}</td>
      <td>${groupRoc.registration_no}/${groupRoc.registration_date}</td>
      <td>${auctionNo} / ${group.duration || "-"}</td>
    </tr>
  </table>

  <!-- Auc box -->
  <div class="auc-box">
    Auc. ${auctionNo} / ${overallAucSerial} / ${auctionDate}
  </div>

  <div class="sec-tag">Sec. 17 (2b)</div>

  <!-- Info Table -->
  <table class="info-table">
    <tr>
      <th>Monthly Rs.</th>
      <th>Group No.</th>
      <th>Chit No.</th>
      <th>Auc No / T.Inst</th>
      <th>Chit Value Rs.</th>
    </tr>
    <tr>
      <td>${formatAmount(group.monthly_due)}/-</td>
      <td>${chitId}</td>
      <td>${winner.lot_no || "-"}</td>
      <td>${auctionNo} / ${group.duration || "-"}</td>
      <td>${formatAmount(group.amount)}/-</td>
    </tr>
  </table>

  <!-- Prized subscriber -->
  <p class="body-text">
    Sri. <b>${applicant.full_name || "-"}</b>,
    No.${applicant.house_no || "-"}, ${applicant.address ? applicant.address + "," : ""}
    ${applicant.city || ""} ${applicant.pincode ? "- " + applicant.pincode : ""}
    has been declared as prized subscriber for
    <b>Rs.${formatAmount(winner.prize_amount)}/-</b>
    (${numberToWords(winner.prize_amount)}) in the
    <b>${auctionNo}th</b> auction held on
    <b>${auctionDate}</b> between 3:30 and 3:45 P.M at No.13-A1, Cutchery Road, Mayiladuturai..whose bid is the highest amount of discount.
  </p>

  <div class="sec-tag">Sec. 17 (2a, 2d)</div>

  <!-- Tenders Received -->
  <div class="section-title">TENDERS RECEIVED</div>
  <table class="tenders-table">
    <thead>
      <tr>
        <th>S.No.</th>
        <th>C.No.</th>
        <th>Name of the Subscribers</th>
        <th></th>
        <th style="text-align:right;">Discount Rs.</th>
      </tr>
    </thead>
    <tbody>
      ${tenderRows}
    </tbody>
  </table>

  <div class="sec-tag">Sec. 17 (2c)</div>

  <!-- ══════════ PAGE 2 ══════════ -->
  <div class="dividend-title">DIVIDEND ASSESSMENT MEMO</div>

  <table class="dividend-outer">
    <tr>
      <td class="div-col-left">
        <div class="div-row">
          <span class="div-label">Prize Amount</span>
          <span class="div-rs">Rs.</span>
          <span class="div-val">${formatAmount(winner.prize_amount)}</span>
        </div>
        <div class="div-row">
          <span class="div-label">Commission</span>
          <span class="div-rs">Rs.</span>
          <span class="div-val">${formatAmount(winner.company_commission)}</span>
        </div>
        <div class="div-row">
          <span class="div-label">Dividend</span>
          <span class="div-rs">Rs.</span>
          <span class="div-val u1">${formatAmount(winner.total_dividend)}</span>
        </div>
        <div class="div-row" style="margin-top:14px;">
          <span class="div-label">Discount</span>
          <span class="div-rs">Rs.</span>
          <span class="div-val u1">${formatAmount(winner.bid_amount)}</span>
        </div>
        <div class="div-row">
          <span class="div-label">Auction Amount</span>
          <span class="div-rs">Rs.</span>
          <span class="div-val u1">${formatAmount(group.amount)}</span>
        </div>
      </td>
      <td class="div-col-right">
        <div class="div-row">
          <span style="font-weight:bold;flex:0 0 130px;font-size:11px;">Dividend Distributable</span>
          <span style="flex:0 0 30px;font-size:11px;">Rs.</span>
          <span style="flex:0 0 75px;text-align:right;font-size:11px;">${formatAmount(winner.total_dividend)}</span>
        </div>
        <div class="div-row" style="margin-top:10px;align-items:flex-start;">
          <span style="font-weight:bold;flex:0 0 130px;font-size:11px;">Dividend for each<br/>Subscriber</span>
          <span style="flex:0 0 30px;font-size:11px;padding-top:14px;">Rs.</span>
          <span style="flex:0 0 75px;text-align:right;font-size:11px;padding-top:14px;">${formatAmount(winner.dividend_per_person)}</span>
        </div>
      </td>
    </tr>
  </table>

  <hr class="footer-hr"/>

  <p class="next-auc-txt">
    The next auction will be held on <b>${nextAuctionDate}</b> between <b>03:30</b> and <b>03:45 P.M.</b>
    at No.13-A1, Cutchery Road, Mayiladuturai.
  </p>

  <p class="therefore-txt" style="margin-top:6px;">
    Therefore Subscribers are requested to remit the next instalment due
    <b>Rs.${formatAmount(nextInstalment)}/-</b>
    on or before <b>${nextAuctionDate}</b> and maintain the schedule amount.
    On failure of payment, the dividend will be penalised.
  </p>

  <p class="prev-paid-txt">
    The prize amount of Rs.${formatAmount(previousAuction.prize_amount)}/- in the auction No.${previousAuction.auction_no || "-"}
    held on ${formatDate(previousAuction.auction_date || previousAuction.first_auction_date)} was paid to the subscriber
    <b>${previousAuction.full_name || "-"}</b> Chit No.${previousAuction.lot_no || "-"} of ${previousAuction.branch || "-"}
    on ${formatDate(previousAuction.paid_date)}.
  </p>

  <div class="sec-tag">Sec. 17 (2e, 2f)</div>

  <!-- ══════════ PAGE 3 ══════════ -->

  <div class="minutes-filed">
    The Auction Minutes of Previous Month was filed on ${prevMinutesFiledDate}
  </div>

  <div class="deposit-item">
    <span class="deposit-label">Particulars of deposit, if any of the prize<br/>Amount u/s/22(2) of the Central Chit Funds<br/>Act 40/1982 since the date of the Previous draw</span>
    <span class="deposit-value">${bankDepositPrize} &nbsp;&nbsp; ---</span>
  </div>

  <div class="deposit-item">
    <span class="deposit-label">Particulars of deposit, if any, money u/s/22(1)<br/>30(1) &amp; 33(4) of the Central Chit Funds<br/>Act 40/1982 Since the date of the previous draw</span>
    <span class="deposit-value">${bankDepositMoney} &nbsp;&nbsp; ---</span>
  </div>

  <p style="font-size:11px;font-weight:bold;margin-bottom:6px;">Amount withdrawn from the approved bank</p>

  <div class="deposit-item">
    <span class="deposit-label">1. The name of the Bank</span>
    <span class="deposit-value">${bankWithdrawnName} &nbsp;&nbsp; ---</span>
  </div>

  <div class="deposit-item">
    <span class="deposit-label">2. The purpose for which the amount was<br/>withdrawn since the date of the previous draw</span>
    <span class="deposit-value">${bankWithdrawnPurpose} &nbsp;&nbsp; ---</span>
  </div>

  <table class="sign-table">
    <tr>
      <td colspan="3" style="text-align:right;font-weight:bold;">
        Signature of the Subscribers present<br/>Chit Agreement number
      </td>
    </tr>
    <tr>
      <td style="width:20%;">S. No</td>
      <td style="width:20%;">C.NO</td>
      <td style="width:60%;text-align:right;">Sd . . .</td>
    </tr>
    <tr><td>1</td><td></td><td></td></tr>
    <tr><td>&nbsp;</td><td></td><td></td></tr>
    <tr><td>2</td><td></td><td style="text-align:right;">Sd ..</td></tr>
  </table>

  <div class="footer-sign">
    <div class="left">
      Place: ${signaturePlace} &nbsp;&nbsp;&nbsp; True Copy
    </div>
    <div class="right">
      For and behalf of Foreman<br/>
      AUTHORISED OFFICER
    </div>
  </div>
  <div style="font-size:11px;margin-top:4px;">Date: ${signatureDate}</div>

</body>
</html>
  `;
};

export default generateAuctionMinutesMemo;