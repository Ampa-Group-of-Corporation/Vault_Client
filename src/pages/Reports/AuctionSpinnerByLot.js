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

export const generateAuctionSpinnerByLot = (data, formData) => {
  // ✅ Extract main info
  const group = data?.group || {};
  const auction = data?.auction || {};
  const tenders = data?.tenders || [];
  const dividend = data?.dividend || {};
  const prizedSubscriber = data?.prized_subscriber || {};
  const previousAuction = data?.previous_auction || {};

  const auctionDate = formatDate(
    auction.auction_date || formData?.auction_date,
  );
  const nextAuctionDate = formatDate(auction.next_auction_date);
  const commencementDate = formatDate(group.commencement_date);

  // ✅ Ordinal suffix (1st, 2nd, 3rd...)
  const getOrdinal = (n) => {
    const num = Number(n);
    if (!num) return "-";
    const s = ["th", "st", "nd", "rd"];
    const v = num % 100;
    return num + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  // ✅ Render tenders rows
  const tenderRows = tenders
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
    .dividend-grid {
      display: flex;
      justify-content: space-between;
      margin-bottom: 20px;
    }
    .dividend-left { width: 48%; }
    .dividend-right { width: 48%; }
    .dividend-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 6px;
      font-size: 12px;
    }
    .dividend-row .dlabel { font-weight: bold; min-width: 120px; }
    .dividend-row .drs { width: 30px; }
    .dividend-row .dval { text-align: right; min-width: 80px; }
    .dividend-row .dval.underline {
      border-bottom: 1px solid #000;
      padding-bottom: 2px;
    }
    .dividend-row .dval.double-underline {
      border-bottom: 3px double #000;
      padding-bottom: 2px;
    }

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
      <td class="value">${group.chit_id || "-"}</td>
      <td class="value">${group.member || auction.chit_no || "-"}</td>
      <td class="value">${auction.auction_no || "-"} / ${group.duration || "-"}</td>
      <td class="value">${formatAmount(group.amount)}/-</td>
    </tr>
  </table>

  <!-- Prized Subscriber Paragraph -->
  <p class="body-text">
    Sri. <b>${prizedSubscriber.full_name || "-"}</b>, ${prizedSubscriber.address || "-"} has been
    declared as prized subscriber for <b>Rs.${formatAmount(auction.prize_amount)}/-</b>
    (${auction.prize_amount_words || "Rupees _____ Only"}) in the
    <b>${getOrdinal(auction.auction_no)}</b> auction held on
    <b>${auctionDate}</b> between <b>03:30</b> and <b>03:45</b> P.M at No.13-A1, Cutchery Road, Mayiladuturai.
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
  <p class="si-line">
    <b>SI.Nos :______</b>are invalidated, as ___________________________________________________________________.
  </p>

  <!-- Dividend Assessment Memo -->
  <div class="dividend-title">DIVIDEND ASSESSMENT MEMO</div>

  <div class="dividend-grid">
    <!-- Left column -->
    <div class="dividend-left">
      <div class="dividend-row">
        <span class="dlabel">Prize Amount</span>
        <span class="drs">Rs.</span>
        <span class="dval">${formatAmount(auction.prize_amount)}</span>
      </div>
      <div class="dividend-row">
        <span class="dlabel">Commission</span>
        <span class="drs">Rs.</span>
        <span class="dval">${formatAmount(dividend.commission)}</span>
      </div>
      <div class="dividend-row">
        <span class="dlabel">Dividend</span>
        <span class="drs">Rs.</span>
        <span class="dval underline">${formatAmount(dividend.dividend)}</span>
      </div>
      <div class="dividend-row">
        <span class="dlabel">Round Off A/C</span>
        <span class="drs">Rs.</span>
        <span class="dval">${formatAmount(dividend.round_off) || "0"}</span>
      </div>
      <div class="dividend-row">
        <span class="dlabel">Discount</span>
        <span class="drs">Rs.</span>
        <span class="dval underline">${formatAmount(auction.discount)}</span>
      </div>
      <div class="dividend-row">
        <span class="dlabel">Auction Amount</span>
        <span class="drs">Rs.</span>
        <span class="dval double-underline">${formatAmount(group.amount)}</span>
      </div>
    </div>

    <!-- Right column -->
    <div class="dividend-right">
      <div class="dividend-row">
        <span class="dlabel">Dividend Distributable</span>
        <span class="drs">Rs.</span>
        <span class="dval">${formatAmount(dividend.dividend_distributable)}</span>
      </div>
      <div class="dividend-row" style="margin-top:10px;">
        <span class="dlabel">Dividend for each Subscriber</span>
        <span class="drs">Rs.</span>
        <span class="dval">${formatAmount(dividend.dividend_per_subscriber)}</span>
      </div>
    </div>
  </div>

  <!-- Footer -->
  <div class="footer-line"></div>
  <div class="footer-row">
    <div class="next-auction-text">
      The next auction will be held on <b>${nextAuctionDate}</b> between
      <b>03:30</b> and <b>03:45 P.M.</b> at No.13-A1, Cutchery Road, Mayiladuturai.
    </div>
    <div class="authorised">AUTHORISED OFFICER</div>
  </div>

  <!-- ══════════ PAGE 2 ══════════ -->
  <div class="page-break">
    <p class="page2-text">
      Therefore Subscribers are requested to remit the next instalment due
      <b>Rs.${formatAmount(group.monthly_due)}/-</b> on or before
      <b>${nextAuctionDate}</b> and maintain the schedule amount.
      On failure of payment, the dividend will be penalised.
    </p>

    <p class="page2-text">
      The prize amount of <b>Rs.${formatAmount(previousAuction.prize_amount) || "____________"}/-</b>
      in the auction No.<b>${previousAuction.auction_no || "___"}</b>
      held on <b>${formatDate(previousAuction.auction_date) || "__________"}</b>
      was paid to the subscriber Sri <b>${previousAuction.subscriber_name || "____________________"}</b>
      Chit No.<b>${previousAuction.chit_no || "___"}</b>
      of <b>${previousAuction.branch || "__________"}</b>
      on <span class="underline-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>.
    </p>

    <p class="page2-text">
      The prize amount of Rs.<span class="underline-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
      in the auction No.<span class="underline-blank">&nbsp;&nbsp;&nbsp;&nbsp;</span>
      held on <span class="underline-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
      was deposited on <span class="underline-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span> in the
      <span class="long-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
      Bank Ltd., at <span class="underline-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
      for the subscriber
      <span class="long-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
      Chit No.<span class="underline-blank">&nbsp;&nbsp;&nbsp;&nbsp;</span>
      of <span class="underline-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>.
    </p>
  </div>

</body>
</html>
  `;
};
