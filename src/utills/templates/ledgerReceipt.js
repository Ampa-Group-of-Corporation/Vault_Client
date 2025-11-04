// Import your local background image
import page1Background from "../../components/assets/letest.png";

// Helper function to convert local image to base64
export const imageToBase64 = (imagePath) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      try {
        const base64 = canvas.toDataURL("image/png");
        resolve(base64);
      } catch (error) {
        reject(error);
      }
    };

    img.onerror = () => {
      reject(new Error(`Failed to load image: ${imagePath}`));
    };

    img.src = imagePath;
  });
};

// Generate HTML content
const generateHTMLContent = (chitData, page1BgBase64) => {
  return `
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" lang="" xml:lang="">
  <head>
    <title>Chit Fund Statement</title>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <style type="text/css">
      body {
        margin: 0;
        padding: 0;
        background-color: white;
        font-family: Helvetica, Arial, sans-serif;
      }
      .chit-page {
        width: 1836px;
        height: 892px;
        position: relative;
        margin: 0;
        background-repeat: no-repeat;
        background-size: 1836px 892px;
        page-break-after: always;
      }
      p {
        margin: 0;
        padding: 0;
      }
      .ft10 {
        font-size: 13px;
        font-family: Helvetica;
        color: #000000;
      }
      .ft11 {
        font-size: 13px;
        font-family: Helvetica;
        color: #000000;
        font-weight: bold;
      }
      .ft12 {
        font-size: 13px;
        line-height: 17px;
        font-family: Helvetica;
        color: #000000;
      }
      .ft20 {
        font-size: 13px;
        font-family: Helvetica;
        color: #000000;
      }
      .ft21 {
        font-size: 13px;
        font-family: Helvetica;
        color: #000000;
        font-weight: bold;
      }
      .ft30 {
        font-size: 13px;
        font-family: Helvetica;
        color: #000000;
      }
      .ft31 {
        font-size: 13px;
        font-family: Helvetica;
        color: #000000;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div id="chit-document"></div>
    <script>
      const allTransactions = ${JSON.stringify(chitData?.transactions || [])};
      const chitInfo = ${JSON.stringify(chitData || {})};
      
      // Base64 images passed from parent
   
     
      
      function createPage1() {
        const page = document.createElement("div");
        page.className = "chit-page";
        page.style.backgroundImage = "url(https://res.cloudinary.com/djceg0ozc/image/upload/v1726732215/rwcvoqn9o77rjqyo8mfl.png)";
        
        const html = \`
    <p style="position:absolute;top:90px;left:760px;white-space:nowrap" class="ft10">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
    <p style="position:absolute;top:50px;left:752px;white-space:nowrap" class="ft11">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</p>
    <p style="position:absolute;top:159px;left:82px;white-space:nowrap" class="ft11">BRANCH</p>
    <p style="position:absolute;top:185px;left:82px;white-space:nowrap" class="ft11">DATE OF</p>
    <p style="position:absolute;top:206px;left:49px;white-space:nowrap" class="ft11">COMMENCEMENT</p>
    <p style="position:absolute;top:185px;left:242px;white-space:nowrap" class="ft11">DATE OF</p>
    <p style="position:absolute;top:206px;left:222px;white-space:nowrap" class="ft11">TERMINATION</p>
    <p style="position:absolute;top:185px;left:360px;white-space:nowrap" class="ft11">SUBSCRIPTION</p>
    <p style="position:absolute;top:206px;left:405px;white-space:nowrap" class="ft11">RS.</p>
    <p style="position:absolute;top:197px;left:624px;white-space:nowrap" class="ft11">GROUP NO</p>
    <p style="position:absolute;top:185px;left:860px;white-space:nowrap" class="ft11">DURATION</p>
    <p style="position:absolute;top:206px;left:858px;white-space:nowrap" class="ft11">( MONTHS )</p>
    <p style="position:absolute;top:185px;left:975px;white-space:nowrap" class="ft11">DATE OF</p>
    <p style="position:absolute;top:206px;left:974px;white-space:nowrap" class="ft11">AUCTION</p>
    <p style="position:absolute;top:234px;left:1002px;white-space:nowrap" class="ft11">\${chitInfo.date_auction || '-'}</p>
    <p style="position:absolute;top:185px;left:1092px;white-space:nowrap" class="ft11">NO OF</p>
    <p style="position:absolute;top:206px;left:1082px;white-space:nowrap" class="ft11">AUCTION</p>
    <p style="position:absolute;top:234px;left:1110px;white-space:nowrap" class="ft11">\${chitInfo.no_auction || '-'}</p>
    <p style="position:absolute;top:197px;left:1205px;white-space:nowrap" class="ft11">PRIZE AMOUNT RS.</p>
    <p style="position:absolute;top:234px;left:1250px;white-space:nowrap" class="ft10">\${chitInfo.prizeAmount || '50000'}</p>
    <p style="position:absolute;top:197px;left:1440px;white-space:nowrap" class="ft11">VOUCHER NO.</p>
    <p style="position:absolute;top:234px;left:1480px;white-space:nowrap" class="ft10">\${chitInfo.voucher_no || '-'}</p>
    <p style="position:absolute;top:197px;left:1632px;white-space:nowrap" class="ft11">DATE OF PAYMENT</p>
    <p style="position:absolute;top:234px;left:1672px;white-space:nowrap" class="ft10">\${chitInfo.date_payment || '-'}</p>
    <p style="position:absolute;top:159px;left:215px;white-space:nowrap" class="ft10">\${chitInfo.branch || 'Puducherry'}</p>
    <p style="position:absolute;top:309px;left:1268px;white-space:nowrap" class="ft10">\${chitInfo.subscriberNo || '33'}</p>
    <p style="position:absolute;top:234px;left:237px;white-space:nowrap" class="ft10">\${chitInfo.terminationDate || '18.02.2028'}</p>
    <p style="position:absolute;top:234px;left:392px;white-space:nowrap" class="ft10">\${chitInfo.subscription || '100000'}</p>
    <p style="position:absolute;top:234px;left:604px;white-space:nowrap" class="ft10">\${chitInfo.groupNo || 'MC50L/2023/0001'}</p>
    <p style="position:absolute;top:234px;left:892px;white-space:nowrap" class="ft10">\${chitInfo.duration || '50'}</p>
    <p style="position:absolute;top:260px;left:113px;white-space:nowrap" class="ft11">OFFICE WHERE THE CHIT AGREEMENT</p>
    <p style="position:absolute;top:281px;left:150px;white-space:nowrap" class="ft11">OF THE CHIT IS REGISTERED</p>
    <p style="position:absolute;top:260px;left:494px;white-space:nowrap" class="ft11">REGISTRATION NO. OF THE CHIT AGREEMENT</p>
    <p style="position:absolute;top:309px;left:500px;white-space:nowrap" class="ft11">AGGREMENT NO</p>
    <p style="position:absolute;top:309px;left:703px;white-space:nowrap" class="ft11">PSO NO</p>
    <p style="position:absolute;top:263px;left:966px;white-space:nowrap" class="ft11">SECTION - I</p>
    <p style="position:absolute;top:285px;left:908px;white-space:nowrap" class="ft11">RECEIPTS AND PAYMENTS</p>
    <p style="position:absolute;top:307px;left:899px;white-space:nowrap" class="ft11">IN RESPECT OF SUBSCRIBER</p>
    <p style="position:absolute;top:309px;left:30px;white-space:nowrap" class="ft10">\${chitInfo.registrationOffice || 'Deputy Registrar of Chits, Mayiladuturai'}</p>
    <p style="position:absolute;top:347px;left:503px;white-space:nowrap" class="ft10">\${chitInfo.registrationNo || '88/2023 - 18.12.2023'}</p>
    <p style="position:absolute;top:347px;left:682px;white-space:nowrap" class="ft10">\${chitInfo.psoNo || '88/2025 - 23.11.2025'}</p>
    <p style="position:absolute;top:234px;left:77px;white-space:nowrap" class="ft10">\${chitInfo.commencementDate || '18.12.2023'}</p>
    <p style="position:absolute;top:272px;left:1199px;white-space:nowrap" class="ft11">NO. OF SUBSCRIBER</p>
    <p style="position:absolute;top:272px;left:1405px;white-space:nowrap" class="ft11">NO. OF TICKETS TAKEN</p>
    <p style="position:absolute;top:272px;left:1637px;white-space:nowrap" class="ft11">CHIT AMOUNT RS.</p>
    <p style="position:absolute;top:309px;left:1488px;white-space:nowrap" class="ft10">\${chitInfo.ticketsTaken || '1'}</p>
    <p style="position:absolute;top:309px;left:1675px;white-space:nowrap" class="ft10">\${chitInfo.chitAmount || '5000000'}</p>
    <p style="position:absolute;top:384px;left:86px;white-space:nowrap" class="ft11">NAME OF THE SUBSCRIBER</p>
    <p style="position:absolute;top:421px;left:70px;white-space:nowrap" class="ft10">\${chitInfo.subscriberName || 'Mr.Thiyagu'}</p>
    <p style="position:absolute;top:384px;left:1185px;white-space:nowrap" class="ft11">NAME OF THE SURETY AND ADDRESS</p>
    <p style="position:absolute;top:384px;left:370px;white-space:nowrap" class="ft11">SUBSCRIBER ADRESS</p>
    <p style="position:absolute;top:421px;left:350px;white-space:nowrap" class="ft10">\${chitInfo.subscriberAddress || '13,Thirumurugan Street,Puducherry,Puducherry,Puducherry,605011'}</p>
    <p style="position:absolute;top:429px;left:865px;white-space:nowrap" class="ft10">-</p>
    <p style="position:absolute;top:472px;left:30px;white-space:nowrap" class="ft11">SECTION - II DEPOSIT AND WITHDRAWAL ACCOUNT OF THE FOREMAN</p>
    <p style="position:absolute;top:493px;left:30px;white-space:nowrap" class="ft11">NAME OF THE BANK IN WHICH MONEY IS DEPOSITED</p>
    <p style="position:absolute;top:472px;left:865px;white-space:nowrap" class="ft11">MODE OF</p>
    <p style="position:absolute;top:493px;left:862px;white-space:nowrap" class="ft11">SECURITY</p>
    <p style="position:absolute;top:484px;left:1540px;white-space:nowrap" class="ft11">STATUS : OPERATIVE</p>
    <p style="position:absolute;top:475px;left:965px;white-space:nowrap" class="ft12">Property Security<br/>House Property - Terraced</p>
    <p style="position:absolute;top:546px;left:50px;white-space:nowrap" class="ft11">DATE</p>
    <p style="position:absolute;top:600px;left:45px;white-space:nowrap" class="ft11">22-09-2025</p>
    <p style="position:absolute;top:522px;left:159px;white-space:nowrap" class="ft11">FOR WHAT PURPOSE</p>
    <p style="position:absolute;top:544px;left:132px;white-space:nowrap" class="ft11">DEPOSITED OR WITHDRAWN</p>
    <p style="position:absolute;top:534px;left:384px;white-space:nowrap" class="ft11">AMOUNT</p>
    <p style="position:absolute;top:555px;left:374px;white-space:nowrap" class="ft11">DEPOSITED</p>
    <p style="position:absolute;top:546px;left:495px;white-space:nowrap" class="ft11">INTEREST ACCRUING</p>
    <p style="position:absolute;top:534px;left:666px;white-space:nowrap" class="ft11">BALANCE AFTER EACH TRANSACTION</p>
    <p style="position:absolute;top:546px;left:979px;white-space:nowrap" class="ft11">AMOUNT WITHDRAWN</p>
    <p style="position:absolute;top:546px;left:1240px;white-space:nowrap" class="ft11">BALANCE</p>
    <p style="position:absolute;top:534px;left:1390px;white-space:nowrap" class="ft11">NUMBER IN THE DAY BOOK</p>
    <p style="position:absolute;top:546px;left:1711px;white-space:nowrap" class="ft11">REMARKS</p>
    <p style="position:absolute;top:522px;left:1603px;white-space:nowrap" class="ft11">SIGNATURE</p>
    <p style="position:absolute;top:544px;left:1620px;white-space:nowrap" class="ft11">OF THE</p>
    <p style="position:absolute;top:566px;left:1609px;white-space:nowrap" class="ft11">FOREMAN</p>
    <p style="position:absolute;top:702px;left:58px;white-space:nowrap" class="ft21">DATE</p>
    <p style="position:absolute;top:790px;left:40px;white-space:nowrap" class="ft11">22-09-2025</p>
    <p style="position:absolute;top:665px;left:131px;white-space:nowrap" class="ft21">NUMBER</p>
    <p style="position:absolute;top:686px;left:153px;white-space:nowrap" class="ft21">OF</p>
    <p style="position:absolute;top:707px;left:132px;white-space:nowrap" class="ft21">INSTALL</p>
    <p style="position:absolute;top:728px;left:142px;white-space:nowrap" class="ft21">MENT</p>
    <p style="position:absolute;top:790px;left:145px;white-space:nowrap" class="ft21">0</p>
    <p style="position:absolute;top:670px;left:224px;white-space:nowrap" class="ft21">ON WHAT A/C</p>
    <p style="position:absolute;top:691px;left:212px;white-space:nowrap" class="ft21">RECEIVED / PAID</p>
    <p style="position:absolute;top:712px;left:207px;white-space:nowrap" class="ft21">BY THE FOREMAN</p>
    <p style="position:absolute;top:790px;left:207px;white-space:nowrap" class="ft21">SUB</p>
    <p style="position:absolute;top:665px;left:372px;white-space:nowrap" class="ft21">AMOUNT OF</p>
    <p style="position:absolute;top:686px;left:360px;white-space:nowrap" class="ft21">SUBSCRIPTION</p>
    <p style="position:absolute;top:707px;left:378px;white-space:nowrap" class="ft21">FOR EACH</p>
    <p style="position:absolute;top:728px;left:364px;white-space:nowrap" class="ft21">INSTALLMENT</p>
     <p style="position:absolute;top:790px;left:364px;white-space:nowrap" class="ft21">0</p>
    <p style="position:absolute;top:665px;left:491px;white-space:nowrap" class="ft21">DIVIDEND DUE TO THE</p>
    <p style="position:absolute;top:686px;left:507px;white-space:nowrap" class="ft21">SUBSCRIBER FOR</p>
    <p style="position:absolute;top:707px;left:498px;white-space:nowrap" class="ft21">EACH INSTALLMENT</p>
    <p style="position:absolute;top:790px;left:498px;white-space:nowrap" class="ft21">0</p>
    <p style="position:absolute;top:686px;left:675px;white-space:nowrap" class="ft21">JOURNAL VOUCHER /</p>
    <p style="position:absolute;top:707px;left:707px;white-space:nowrap" class="ft21">RECEIPT NO.</p>
    <p style="position:absolute;top:790px;left:707px;white-space:nowrap" class="ft21">3742800</p>
    <p style="position:absolute;top:686px;left:867px;white-space:nowrap" class="ft21">DATE OF</p>
    <p style="position:absolute;top:707px;left:849px;white-space:nowrap" class="ft21">REALISATION</p>
    <p style="position:absolute;top:665px;left:997px;white-space:nowrap" class="ft21">AMOUNT PAID BY</p>
    <p style="position:absolute;top:686px;left:1012px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:710px;left:982px;white-space:nowrap" class="ft21">SHARE</p>
    <p style="position:absolute;top:732px;left:975px;white-space:nowrap" class="ft21">AMOUNT</p>
    <p style="position:absolute;top:790px;left:970px;white-space:nowrap" class="ft21">0</p>
    <p style="position:absolute;top:725px;left:1079px;white-space:nowrap" class="ft21">INTEREST</p>
    <p style="position:absolute;top:790px;left:1075px;white-space:nowrap" class="ft21">0</p>
    <p style="position:absolute;top:665px;left:1191px;white-space:nowrap" class="ft21">AMOUNT</p>
    <p style="position:absolute;top:686px;left:1186px;white-space:nowrap" class="ft21">RECEIVED</p>
    <p style="position:absolute;top:710px;left:1190px;white-space:nowrap" class="ft21">BACK BY</p>
    <p style="position:absolute;top:725px;left:1174px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:790px;left:1180px;white-space:nowrap" class="ft21">0</p>
    <p style="position:absolute;top:705px;left:1306px;white-space:nowrap" class="ft21">TOTAL</p>
    <p style="position:absolute;top:790px;left:1300px;white-space:nowrap" class="ft21">0</p>
    <p style="position:absolute;top:665px;left:1385px;white-space:nowrap" class="ft21">THE GENERAL</p>
    <p style="position:absolute;top:686px;left:1396px;white-space:nowrap" class="ft21">NUMBER IN</p>
    <p style="position:absolute;top:707px;left:1398px;white-space:nowrap" class="ft21">DAY BOOK</p>
    <p style="position:absolute;top:665px;left:1519px;white-space:nowrap" class="ft21">SIGNATURE OF THE</p>
    <p style="position:absolute;top:725px;left:1498px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:725px;left:1609px;white-space:nowrap" class="ft21">FOREMAN</p>
    <p style="position:absolute;top:705px;left:1711px;white-space:nowrap" class="ft21">REMARKS</p>
    
  \`;
        page.innerHTML = html;
        return page;
      }
      
      function createDataPage(transactions, pageIndex, lastPageIndex) {
        const page = document.createElement("div");
        page.className = "chit-page";
       page.style.backgroundImage =
           "url(https://res.cloudinary.com/djceg0ozc/image/upload/v1726732326/gbhpfnaew18drqqnno4j.png)";

        const headers = \`
    <p style="position:absolute;top:87px;left:982px;white-space:nowrap" class="ft21">SHARE</p>
    <p style="position:absolute;top:108px;left:975px;white-space:nowrap" class="ft21">AMOUNT</p>
    <p style="position:absolute;top:38px;left:131px;white-space:nowrap" class="ft21">NUMBER</p>
    <p style="position:absolute;top:61px;left:153px;white-space:nowrap" class="ft21">OF</p>
    <p style="position:absolute;top:83px;left:132px;white-space:nowrap" class="ft21">INSTALL</p>
    <p style="position:absolute;top:106px;left:142px;white-space:nowrap" class="ft21">MENT</p>
    <p style="position:absolute;top:38px;left:1191px;white-space:nowrap" class="ft21">AMOUNT</p>
    <p style="position:absolute;top:61px;left:1186px;white-space:nowrap" class="ft21">RECEIVED</p>
    <p style="position:absolute;top:83px;left:1190px;white-space:nowrap" class="ft21">BACK BY</p>
    <p style="position:absolute;top:106px;left:1174px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:99px;left:1498px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:38px;left:491px;white-space:nowrap" class="ft21">DIVIDEND DUE TO THE</p>
    <p style="position:absolute;top:61px;left:507px;white-space:nowrap" class="ft21">SUBSCRIBER FOR</p>
    <p style="position:absolute;top:83px;left:498px;white-space:nowrap" class="ft21">EACH INSTALLMENT</p>
    <p style="position:absolute;top:50px;left:867px;white-space:nowrap" class="ft21">DATE OF</p>
    <p style="position:absolute;top:72px;left:849px;white-space:nowrap" class="ft21">REALISATION</p>
    <p style="position:absolute;top:38px;left:1385px;white-space:nowrap" class="ft21">THE GENERAL</p>
    <p style="position:absolute;top:61px;left:1396px;white-space:nowrap" class="ft21">NUMBER IN</p>
    <p style="position:absolute;top:83px;left:1398px;white-space:nowrap" class="ft21">DAY BOOK</p>
    <p style="position:absolute;top:75px;left:1306px;white-space:nowrap" class="ft21">TOTAL</p>
    <p style="position:absolute;top:99px;left:1079px;white-space:nowrap" class="ft21">INTEREST</p>
    <p style="position:absolute;top:99px;left:1609px;white-space:nowrap" class="ft21">FOREMAN</p>
    <p style="position:absolute;top:75px;left:58px;white-space:nowrap" class="ft21">DATE</p>
    <p style="position:absolute;top:37px;left:997px;white-space:nowrap" class="ft21">AMOUNT PAID BY</p>
    <p style="position:absolute;top:58px;left:1012px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:38px;left:372px;white-space:nowrap" class="ft21">AMOUNT OF</p>
    <p style="position:absolute;top:61px;left:360px;white-space:nowrap" class="ft21">SUBSCRIPTION</p>
    <p style="position:absolute;top:83px;left:378px;white-space:nowrap" class="ft21">FOR EACH</p>
    <p style="position:absolute;top:106px;left:364px;white-space:nowrap" class="ft21">INSTALLMENT</p>
    <p style="position:absolute;top:75px;left:1711px;white-space:nowrap" class="ft21">REMARKS</p>
    <p style="position:absolute;top:62px;left:675px;white-space:nowrap" class="ft21">JOURNAL VOUCHER /</p>
    <p style="position:absolute;top:83px;left:707px;white-space:nowrap" class="ft21">RECEIPT NO.</p>
    <p style="position:absolute;top:49px;left:1519px;white-space:nowrap" class="ft21">SIGNATURE OF THE</p>
    <p style="position:absolute;top:50px;left:224px;white-space:nowrap" class="ft21">ON WHAT A/C</p>
    <p style="position:absolute;top:72px;left:212px;white-space:nowrap" class="ft21">RECEIVED / PAID</p>
    <p style="position:absolute;top:94px;left:207px;white-space:nowrap" class="ft21">BY THE FOREMAN</p>
  \`;
        page.innerHTML = headers;

        const START_TOP = 161;
        const ROW_SPACING = 72;
        transactions.forEach((txn, i) => {
          const top = START_TOP + i * ROW_SPACING;
          const accountLeft = (txn.account && txn.account.length > 6) ? "244px" : "259px";
          const ftClass = "ft20";
          page.innerHTML += \`
      <p style="position:absolute;top:\${top}px;left:32px;white-space:nowrap" class="\${ftClass}">\${txn.date || ''}</p>
      <p style="position:absolute;top:\${top}px;left:145px;white-space:nowrap" class="\${ftClass}">\${txn.no || ''}</p>
      <p style="position:absolute;top:\${top}px;left:\${accountLeft};white-space:nowrap" class="\${ftClass}">\${txn.account || ''}</p>
      <p style="position:absolute;top:\${top}px;left:425px;white-space:nowrap" class="\${ftClass}">\${txn.subscription || ''}</p>
      <p style="position:absolute;top:\${top}px;left:610px;white-space:nowrap" class="\${ftClass}">\${txn.dividend || ''}</p>
      <p style="position:absolute;top:\${top}px;left:1005px;white-space:nowrap" class="\${ftClass}">\${txn.interest || ''}</p>
      <p style="position:absolute;top:\${top}px;left:1143px;white-space:nowrap" class="\${ftClass}">\${txn.received || ''}</p>
      <p style="position:absolute;top:\${top}px;left:1254px;white-space:nowrap" class="\${ftClass}">\${txn.total || ''}</p>
      <p style="position:absolute;top:\${top}px;left:1317px;white-space:nowrap" class="\${ftClass}">\${txn.balance || ''}</p>
      <p style="position:absolute;top:\${top}px;left:703px;white-space:nowrap" class="\${ftClass}">\${txn.voucher || ''}</p>
    \`;
        });

        if (pageIndex === lastPageIndex) {
          let footerTop;
          if (transactions.length === 0) {
            footerTop = 200;
          } else {
            const lastRowTop = START_TOP + (transactions.length - 1) * ROW_SPACING;
            footerTop = lastRowTop + 70;
          }

          const footer = chitInfo.footer || {};
          page.innerHTML += \`
      <p style="position:absolute;top:\${footerTop}px;left:1085px;white-space:nowrap" class="ft31"><b>CLOSING BALANCE</b></p>
      <p style="position:absolute;top:\${footerTop}px;left:1316px;white-space:nowrap" class="ft30">\${footer.closingBalance || '925000'}</p>
      <p style="position:absolute;top:\${footerTop}px;left:1000px;white-space:nowrap" class="ft30">\${footer.totalInterest || '725000'}</p>
      <p style="position:absolute;top:\${footerTop}px;left:600px;white-space:nowrap" class="ft30">\${footer.totalDividend || '200000'}</p>
      <p style="position:absolute;top:\${footerTop}px;left:417px;white-space:nowrap" class="ft30">\${footer.totalSubscription || '725000'}</p>
      <p style="position:absolute;top:\${footerTop + 45}px;left:35px;white-space:nowrap" class="ft31"><b>EXCESS AMOUNT</b></p>
      <p style="position:absolute;top:\${footerTop + 45}px;left:327px;white-space:nowrap" class="ft30">\${footer.excessAmount || '0'}</p>
    \`;
        }

        return page;
      }

      function renderDocument() {
        const container = document.getElementById("chit-document");
        container.innerHTML = "";
        container.appendChild(createPage1());

        if (allTransactions.length === 0) {
          container.appendChild(createDataPage([], 0, 0));
          return;
        }

        const ROWS_PER_PAGE = 10;
        let chunks = [];

        for (let i = 0; i < allTransactions.length; i += ROWS_PER_PAGE) {
          chunks.push(allTransactions.slice(i, i + ROWS_PER_PAGE));
        }

        const lastIdx = chunks.length - 1;
        if (chunks[lastIdx].length === ROWS_PER_PAGE) {
          if (chunks.length > 1) {
            const movedRow = chunks[lastIdx].pop();
            chunks.push([movedRow]);
          } else {
            const movedRow = chunks[0].pop();
            chunks = [chunks[0], [movedRow]];
          }
        }

        const lastPageIndex = chunks.length - 1;
        chunks.forEach((chunk, i) => {
          container.appendChild(createDataPage(chunk, i, lastPageIndex));
        });
      }
      renderDocument();
    </script>
  </body>
</html>
    `;
};

// ============================================
// MAIN FUNCTION: Download PDF
// ============================================
export const ledgerReceiptPDF = async (chitData) => {
  try {
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src.trim()}"]`)) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.src = src.trim();
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    await loadScript(
      "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"
    );
    await loadScript(
      "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
    );
    await new Promise((resolve) => setTimeout(resolve, 200));

    if (!window.html2canvas || !window.jspdf) {
      throw new Error("Required libraries failed to load");
    }

    // Option 1: Use Cloudinary (recommended for faster loading)
    const page1Bg =
      "https://res.cloudinary.com/djceg0ozc/image/upload/v1726732215/rwcvoqn9o77rjqyo8mfl.png";

    // Option 2: Use local image (uncomment if needed)
    // const page1Bg = await imageToBase64(page1Background);

    const iframe = document.createElement("iframe");
    iframe.style.position = "absolute";
    iframe.style.left = "-9999px";
    iframe.style.top = "-9999px";
    iframe.style.width = "1836px";
    iframe.style.height = "892px";
    document.body.appendChild(iframe);

    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

    // Build HTML with base64 backgrounds
    const htmlContent = generateHTMLContent(chitData, page1Bg);

    iframeDoc.open();
    iframeDoc.write(htmlContent);
    iframeDoc.close();

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const pages = iframeDoc.querySelectorAll(".chit-page");

    if (pages.length === 0) {
      throw new Error("No pages generated");
    }

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: [1836, 892],
    });

    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];

      const canvas = await window.html2canvas(page, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        width: 1836,
        height: 892,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");

      if (i > 0) {
        pdf.addPage([1836, 892], "landscape");
      }

      pdf.addImage(imgData, "PNG", 0, 0, 1836, 892);
    }

    document.body.removeChild(iframe);

    const filename = `ChitStatement_${
      chitData?.groupNo || "Statement"
    }_${new Date().toLocaleDateString("en-IN").replace(/\//g, "-")}.pdf`;
    pdf.save(filename);

    return { success: true, filename, pages: pages.length };
  } catch (error) {
    console.error("Error generating PDF:", error);
    return { success: false, error: error.message };
  }
};

// ============================================
// PREVIEW FUNCTION: Generate preview pages
// ============================================
export const generatePreviewPages = async (chitData) => {
  try {
    // Convert image to base64 (or use Cloudinary)
    const page1Bg =
      "https://res.cloudinary.com/djceg0ozc/image/upload/cors/v1726732215/rwcvoqn9o77rjqyo8mfl.png"; // If using local:
    // const page1Bg = await imageToBase64(page1Background);

    const iframe = document.createElement("iframe");
    iframe.style.position = "absolute";
    iframe.style.left = "-9999px";
    iframe.style.width = "1836px";
    iframe.style.height = "892px";
    document.body.appendChild(iframe);

    const iframeDoc = iframe.contentDocument;
    const htmlContent = generateHTMLContent(chitData, page1Bg);

    iframeDoc.open();
    iframeDoc.write(htmlContent);
    iframeDoc.close();

    await new Promise((resolve) => setTimeout(resolve, 500));

    const pages = Array.from(iframeDoc.querySelectorAll(".chit-page"));
    const pageHTMLs = pages.map((page) => page.outerHTML);

    document.body.removeChild(iframe);

    return { success: true, pages: pageHTMLs };
  } catch (error) {
    console.error("Error generating preview:", error);
    return { success: false, error: error.message };
  }
};
