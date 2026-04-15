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
  if (isNaN(num)) return String(value);
  return num.toLocaleString("en-IN");
};

const getOrdinal = (n) => {
  const num = Number(n);
  if (!num) return "-";
  const s = ["th", "st", "nd", "rd"];
  const v = num % 100;
  const suffix = s[(v - 20) % 10] || s[v] || s[0];
  return `${num}<sup>${suffix}</sup>`;
};

export const generateAuctionSpinnerSameBid = (data, formData) => {
  const winner = data?.winner_details || {};
  const currentAuction = data?.current_auction || {};
  const group = data?.group_details || {};
  const nextAuction = data?.next_auction || {};
  const applicant = data?.applicant_details || {};
  const participants = data?.participants || [];
  const nextInstalment = data?.next_installment_amount || 0;
  const previousAuction = data?.previousWinner || {};
  const chitId = formData?.chit_id || "-";
  const auctionNo = formData?.auction_no || "-";
  const bidRange = group.bid_range || "0-30";
  const minPercentage = Number(bidRange.split("-")[0]);
  const calculatedValue = Number(group.amount * minPercentage) / 100;
  const previousAuctionDate = moment(data?.current_auction?.auction_date)
    .subtract(30, "days")
    .format("DD-MM-YYYY");
  const getFormanLot = `MFC-${Number(group.duration)}`;
  const auctionDate = formatDate(winner.auction_date);
  const nextAuctionDate = formatDate(nextAuction.auction_date);
  const prevAuctionDate = formatDate(previousAuction.auction_date);

  // ✅ Sort - winner first, then by bid_amount descending
  const sorted = [...participants].sort((a, b) => {
    const aIsWinner = a.lot_no === winner.lot_no;
    const bIsWinner = b.lot_no === winner.lot_no;
    if (aIsWinner) return -1;
    if (bIsWinner) return 1;
    return (Number(b.bid_amount) || 0) - (Number(a.bid_amount) || 0);
  });

  const highestBidAmount = Math.max(
    ...participants.map((item) => Number(item.bid_amount)),
  );
  const highestBiders = participants.filter(
    (amt) => amt.bid_amount === highestBidAmount,
  );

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

  // ✅ Tender rows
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
            <td style="${fw}padding:3px 6px;">${p.branch || "-"}</td>
            <td style="${fw}text-align:right;padding:3px 6px;">${formatAmount(p.bid_amount)}</td>
          </tr>`;
          })
          .join("")
      : `<tr><td colspan="5" style="text-align:center;padding:8px;">No tenders found</td></tr>`;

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
      font-size: 11px;
      color: #000;
      width: 210mm;
      min-height: 297mm;
      padding: 12mm 14mm;
      background: white;
    }
    .header        { display: flex; text-align: center; margin-bottom: 3px; }
    .header-logo   { width: 85px; height: 66px; object-fit: contain; margin-left: 1rem; flex-shrink: 0; }
    .header-center { text-align: center; flex: 1; margin-left: -1rem;}
    .company-name  { font-size: 13px; font-weight: bold; margin-bottom: 2px; }
    .company-sub   { font-size: 11px; margin-bottom: 1px; }
    .report-title  { text-align: center; font-size: 12px; font-weight: bold; margin: 6px 0 4px 0; }
    .auc-line      { font-size: 11px; margin-bottom: 4px; text-align: center; }
    .info-table      { width: 100%; border-collapse: collapse; margin-bottom: 8px; }
    .info-table td   { padding: 2px 6px; font-size: 11px; }
    .info-table .lbl { font-weight: bold; }
    .info-table .val { font-weight: bold; }
    .body-text { font-size: 11px; line-height: 1.6; margin-bottom: 8px; text-align: justify; }
    .note-bold { font-size: 11px; font-weight: bold; line-height: 1.6; margin-bottom: 10px; }
    .section-title { text-align: center; font-size: 12px; font-weight: bold; text-decoration: underline; margin-bottom: 5px; }
    .tenders-table    { width: 100%; border-collapse: collapse; margin-bottom: 8px; }
    .tenders-table th {
      font-size: 11px; font-weight: bold;
      padding: 4px 6px;
      border-bottom: 1px solid #000;
      text-align: left;
    }
    .tenders-table th:first-child,
    .tenders-table th:nth-child(2) { text-align: center; }
    .tenders-table th:last-child   { text-align: right; }
    .tenders-table td { font-size: 11px; padding: 3px 6px; }

    /* ✅ Spinner Same Bid special line */
    .spinner-bid-line {
      font-size: 10px;
      font-weight: 700;
      line-height: 1.6;
      margin-bottom: 6px;
      text-align: justify;
      margin-top: 15px;
    }

    .si-line { font-size: 11px; margin-bottom: 8px; line-height: 1.6; }
    .dividend-title { text-align: center; font-size: 12px; font-weight: bold; text-decoration: underline; margin: 4px 0 8px 0; }
    .dividend-outer   { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
    .dividend-outer td { vertical-align: top; padding: 0; }
    .div-col-left     { width: 55%; }
    .div-col-right    { width: 45%; padding-left: 10px; }
    .div-row   { display: flex; align-items: flex-end; margin-bottom: 4px; font-size: 11px; }
    .div-label { font-weight: bold; flex: 0 0 110px; }
    .div-rs    { flex: 0 0 30px; font-size: 11px; }
    .div-val   { flex: 0 0 75px; text-align: right; font-size: 11px; }
    .u1 { border-bottom: 1px dashed #000; padding-bottom: 1px; }
    .u2 { border-bottom: 3px double #000; padding-bottom: 1px; }
    .footer-hr  { border: none; border-top: 1px solid #000; margin: 6px 0 5px 0; }
    .footer-row { display: flex; justify-content: space-between; align-items: flex-end; margin-top: "auto"; }
    .next-auc-txt   { font-size: 11px; line-height: 1.6; flex: 1; }
    .next-auc-txt b { font-weight: bold; }
    .auth { font-size: 11px; font-weight: bold; white-space: nowrap; text-align: right; padding-bottom: 2px; }
    .therefore-txt   { font-size: 11px; line-height: 1.6; margin-bottom: 6px; }
    .therefore-txt b { font-weight: bold; }
    .p2-text    { font-size: 11px; line-height: 1.9; }
    .p2-text b  { font-weight: bold; }
    .blank-s    { display: inline-block; border-bottom: 1px solid #000; min-width: 60px; }
    .blank-l    { display: inline-block; border-bottom: 1px solid #000; min-width: 140px; }
    @media print {
      body        { padding: 12mm 14mm; width: 210mm; }
      @page       { size: A4; margin: 0; }
    }
  </style>
</head>
<body>

  <!-- Header -->
  <div class="header">
    <img class="header-logo" src="${logoImage}" alt="MFC Logo"/>
    <div class="header-center" style="margin-left:-7rem;">
      <div class="company-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD</div>
      <div class="company-sub">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001</div>
      <div class="company-sub">Ph. 04364 - 223132, 223360 &nbsp;&nbsp;&nbsp; E-mail : auction@thinkmfc.com</div>
    </div>
  </div>

  <div class="report-title">AUCTION PROCEEDINGS MEMO</div>
  <div class="auc-line">Auc.__________/__________/ ${auctionDate}</div>

  <table class="info-table">
    <tr>
      <td class="lbl">Monthly Rs.</td>
      <td class="lbl">Group No.</td>
      <td class="lbl">Chit No.</td>
      <td class="lbl">Auc No / T.Inst</td>
      <td class="lbl">Chit Value Rs.</td>
    </tr>
    <tr>
      <td class="val">${formatAmount(group.monthly_due)}/-</td>
      <td class="val">${chitId}</td>
      <td class="val">${winner.lot_no || "-"}</td>
      <td class="val">${auctionNo} / ${group.duration || "-"}</td>
      <td class="val">${formatAmount(group.amount)}/-</td>
    </tr>
  </table>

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

  <p class="note-bold">
    Note : The Prized Subscriber is liable to pay CGST &amp; SGST as per Central Govt. Notification.
  </p>

  <div class="section-title">TENDERS RECEIVED</div>
  <table class="tenders-table">
    <thead>
      <tr>
        <th>S.No.</th>
        <th>C.No.</th>
        <th>Name of the Subscribers</th>
        <th>Branch</th>
        <th style="text-align:right;">Discount Rs.</th>
      </tr>
    </thead>
    <tbody>${tenderRows}</tbody>
  </table>

  ${
   highestBiders.length > 1
     ? (() => {
         const lotNos = highestBiders
           .map((p) => p.lot_no)
           .filter(Boolean)
           .sort((a, b) => Number(a) - Number(b));

         const allLots = lotNos.join(", ");

         return `
        <p class="spinner-bid-line">
          SI.NOS - ${allLots} - ARE THE SAME HIGHEST AMOUNT OF DISCOUNT 
          (Rs.${formatAmount(highestBidAmount)}/-) THE SUCCESSFUL BIDDER 
          WAS DECIDED "BY LOT"
        </p>`;
       })()
     : ""
 }

  <p class="si-line">
    <b>SI.Nos :______</b> are invalidated, as ___________________________________________________________________.
  </p>

  <div class="dividend-title">DIVIDEND ASSESSMENT MEMO</div>

  <table class="dividend-outer">
    <tr>
      <td class="div-col-left">
        <div class="div-row">
          <span class="div-label">Prize Amount</span>
          <span class="div-rs"></span>
          <span class="div-rs"></span>
          <span class="div-rs" style="margin-left:55px">Rs.</span>
          <span class="div-val" style="margin-left:-10px">${formatAmount(winner.prize_amount)}</span>
        </div>
        <div class="div-row">
          <span class="div-label">Commission</span>
          <span class="div-rs">Rs.</span>
          <span class="div-val">${formatAmount(winner.company_commission)}</span>
          <span class="div-rs"></span>
          <span class="div-val"></span>
        </div>
        <div class="div-row">
          <span class="div-label">Dividend</span>
          <span class="div-rs">Rs.</span>
          <span class="div-val u1">${formatAmount(winner.total_dividend)}</span>
          <span class="div-rs"></span>
          <span class="div-val"></span>
        </div>
        <div class="div-row">
          <span class="div-label">Round Off A/C</span>
          <span class="div-rs">Rs.</span>
          <span class="div-val">0</span>
          <span class="div-rs"></span>
          <span class="div-val"></span>
        </div>
        <div class="div-row">
          <span class="div-label">Discount</span>
          <span class="div-rs"></span>
          <span class="div-val"></span>
          <span class="div-rs">Rs.</span>
          <span class="div-val u1">${formatAmount(winner.bid_amount)}</span>
        </div>
        <div class="div-row">
          <span class="div-label">Auction Amount</span>
          <span class="div-rs"></span>
          <span class="div-val"></span>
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

  <div style="text-align:right;font-size:11px;font-weight:bold;margin-bottom:4px;margin-top:25px;">
    AUTHORISED OFFICER
  </div>
  <hr class="footer-hr"/>

  <div class="footer-row">
    <div class="next-auc-txt">
      The next auction will be held on <b>${nextAuctionDate}</b> between
      <b>03:30</b> and <b>03:45 P.M.</b> at No.13-A1, Cutchery Road, Mayiladuturai.
    </div>
  </div>

  <p class="therefore-txt">
    Therefore Subscribers are requested to remit the next instalment due
    <b>Rs.${formatAmount(nextInstalment)}/-</b>
    on or before <b>${nextAuctionDate}</b> and maintain the schedule amount.
    On failure of payment, the dividend will be penalised.
  </p>

  <div class="page-break">
  ${
    auctionNo == 2
      ? `<p class="p2-text">
    The prize amount of
    <b>Rs.${formatAmount(group.amount - calculatedValue)}/-</b>
    in the auction No.<b>1</b>
    held on <b>${previousAuctionDate}</b>
    was paid to the subscriber Sri
    <b>The Foreman and Managing Director</b>
    Chit No.<b>${getFormanLot}</b>
    of <b>Mayiladuturai</b>
    on <b>_____________</b>
  </p>`
      : `<p class="p2-text">
    The prize amount of
    <b>${previousAuction.prize_amount ? formatAmount(previousAuction.prize_amount) + "/-" : '<span class="blank-s">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>'}</b>
    in the auction No.<b>${previousAuction.auction_no || '<span class="blank-s">&nbsp;&nbsp;&nbsp;&nbsp;</span>'}</b>
    held on <b>${prevAuctionDate !== "-" ? prevAuctionDate : '<span class="blank-s">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>'}</b>
    was paid to the subscriber Sri
    <b>${previousAuction.full_name || '<span class="blank-l">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>'}</b>
    Chit No.<b>${previousAuction.lot_no || '<span class="blank-s">&nbsp;&nbsp;&nbsp;&nbsp;</span>'}</b>
    of <b>${previousAuction.branch || '<span class="blank-s">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>'}</b>
    on <b>_____________</b>
  </p>`
  }
  </div>

</body>
</html>
  `;
};
