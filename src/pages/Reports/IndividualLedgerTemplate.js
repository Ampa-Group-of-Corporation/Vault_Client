// export const generateIndividualLedgerTemplate = (
//   ledgerInfo,
//   subscriberInfo,
//   transactions
// ) => {
//   const formatDate = (d) => {
//     if (!d) return "-";
//     const date = new Date(d);
//     if (isNaN(date)) return d;
//     return `${String(date.getDate()).padStart(2, "0")}-${String(
//       date.getMonth() + 1
//     ).padStart(2, "0")}-${date.getFullYear()}`;
//   };

//   return `
// <!DOCTYPE html>
// <html>
// <head>
//   <meta charset="UTF-8" />
//   <style>
//     body {
//       margin: 0;
//       font-family: Helvetica, Arial, sans-serif;
//     }

//     .ledger-page {
//       width: 1836px;
//       height: 892px;
//       position: relative;
//       background-repeat: no-repeat;
//       background-size: 1836px 892px;
//       page-break-after: always;
//     }

//     .txt-sm { font-size: 13px; }
//     .txt-md { font-size: 14px; font-weight: bold; }
//     .txt-lg { font-size: 18px; font-weight: bold; }
//   </style>
// </head>

// <body>
//   <div id="ledger"></div>

//   <script>
//     const ledgerInfo = ${JSON.stringify(ledgerInfo)};
//     const subscriber = ${JSON.stringify(subscriberInfo)};
//     const rows = ${JSON.stringify(transactions)};

//     /* ================= HEADER PAGE ================= */
//     function headerPage() {
//       const page = document.createElement("div");
//       page.className = "ledger-page";
//       page.style.backgroundImage =
//         "url(https://res.cloudinary.com/YOUR_BG_1.png)";

//       page.innerHTML = \`
//         <p class="txt-lg" style="position:absolute;top:60px;left:450px">
//           THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED
//         </p>

//         <p class="txt-sm" style="position:absolute;top:95px;left:520px">
//           13 - A1, Cutchery Road, MAYILADUTURAI - 609 001
//         </p>

//         <p class="txt-md" style="position:absolute;top:160px;left:120px">
//           BRANCH :
//         </p>
//         <p class="txt-sm" style="position:absolute;top:160px;left:230px">
//           \${ledgerInfo.branch}
//         </p>

//         <p class="txt-md" style="position:absolute;top:190px;left:120px">
//           DATE OF COMMENCEMENT :
//         </p>
//         <p class="txt-sm" style="position:absolute;top:190px;left:360px">
//           ${formatDate(ledgerInfo.commencement)}
//         </p>

//         <p class="txt-md" style="position:absolute;top:220px;left:120px">
//           DATE OF TERMINATION :
//         </p>
//         <p class="txt-sm" style="position:absolute;top:220px;left:360px">
//           ${formatDate(ledgerInfo.termination)}
//         </p>

//         <p class="txt-md" style="position:absolute;top:260px;left:120px">
//           NAME OF SUBSCRIBER :
//         </p>
//         <p class="txt-sm" style="position:absolute;top:260px;left:360px">
//           \${subscriber.name}
//         </p>

//         <p class="txt-md" style="position:absolute;top:290px;left:120px">
//           SUBSCRIBER ADDRESS :
//         </p>
//         <p class="txt-sm" style="position:absolute;top:290px;left:360px;width:900px">
//           \${subscriber.address}
//         </p>
//       \`;

//       return page;
//     }

//     /* ================= TRANSACTION PAGES ================= */
//     function dataPage(chunk) {
//       const page = document.createElement("div");
//       page.className = "ledger-page";
//       page.style.backgroundImage =
//         "url(https://res.cloudinary.com/YOUR_BG_2.png)";

//       const START_Y = 130;
//       const GAP = 42;

//       chunk.forEach((r, i) => {
//         const top = START_Y + i * GAP;

//         page.innerHTML += \`
//           <p class="txt-sm" style="position:absolute;top:\${top}px;left:120px">\${r.date}</p>
//           <p class="txt-sm" style="position:absolute;top:\${top}px;left:300px">\${r.installment}</p>
//           <p class="txt-sm" style="position:absolute;top:\${top}px;left:420px">\${r.amount_paid}</p>
//           <p class="txt-sm" style="position:absolute;top:\${top}px;left:580px">\${r.dividend}</p>
//           <p class="txt-sm" style="position:absolute;top:\${top}px;left:760px">\${r.balance}</p>
//           <p class="txt-sm" style="position:absolute;top:\${top}px;left:960px">\${r.receipt_no}</p>
//         \`;
//       });

//       return page;
//     }

//     /* ================= RENDER ================= */
//     function render() {
//       const container = document.getElementById("ledger");
//       container.appendChild(headerPage());

//       const ROWS_PER_PAGE = 14;
//       for (let i = 0; i < rows.length; i += ROWS_PER_PAGE) {
//         container.appendChild(dataPage(rows.slice(i, i + ROWS_PER_PAGE)));
//       }
//     }

//     render();
//   </script>
// </body>
// </html>
// `;
// };

// export default generateIndividualLedgerTemplate;

// generateIndividualLedgerTemplate.js
// generateIndividualLedgerTemplate.js

export const generateIndividualLedgerTemplate = (chitData) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Individual Ledger</title>

  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: white;
      font-family: Helvetica, Arial, sans-serif;
    }

    .ledger-page {
      width: 1836px;
      height: 892px;
      position: relative;
      background-repeat: no-repeat;
      background-size: 1836px 892px;
      page-break-after: always;
    }

    p {
      margin: 0;
      padding: 0;
      white-space: nowrap;
    }

    .ft10 { font-size: 11px; }
    .ft11 { font-size: 11px; font-weight: bold; }
    .ft20 { font-size: 10px; }
    .ft21 { font-size: 10px; font-weight: bold; }
  </style>
</head>

<body>
  <div id="ledger-root"></div>

  <script>
    const chitInfo = ${JSON.stringify(chitData)};
    const transactions = chitInfo.transactions || [];

    /* ================= HEADER PAGE ================= */
    function createHeaderPage() {
      const page = document.createElement("div");
      page.className = "ledger-page";
      page.style.backgroundImage =
        "url(https://res.cloudinary.com/djceg0ozc/image/upload/v1726732215/rwcvoqn9o77rjqyo8mfl.png)";

      page.innerHTML = \`
        <p style="top:30px;left:650px;position:absolute;text-align:center" class="ft11">
          THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED
        </p>
        <p style="top:50px;left:650px;position:absolute;text-align:center" class="ft10">
          13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu
        </p>

        <p style="top:80px;left:50px;position:absolute" class="ft11">BRANCH:</p>
        <p style="top:80px;left:150px;position:absolute" class="ft10">\${chitInfo.branch || "-"}</p>

        <p style="top:100px;left:50px;position:absolute" class="ft11">OFFICE WHERE THE CHIT AGREEMENT IS REGISTERED:</p>
        <p style="top:100px;left:450px;position:absolute" class="ft10">Deputy Registrar of Chits, Mayiladuturai</p>

        <p style="top:120px;left:50px;position:absolute" class="ft11">REGISTRATION NO. OF THE CHIT AGREEMENT:</p>
        <p style="top:120px;left:400px;position:absolute" class="ft10">\${chitInfo.registrationNo || "17/2023 - 16.03.2023"}</p>

        <p style="top:140px;left:50px;position:absolute" class="ft11">AGREEMENT NO:</p>
        <p style="top:140px;left:200px;position:absolute" class="ft10">\${chitInfo.agreementNo || "16/2023 - 10.03.2023"}</p>
        <p style="top:140px;left:400px;position:absolute" class="ft11">PSO NO:</p>
        <p style="top:140px;left:480px;position:absolute" class="ft10">\${chitInfo.psoNo || "-"}</p>

        <p style="top:160px;left:50px;position:absolute" class="ft11">DATE OF COMMENCEMENT:</p>
        <p style="top:160px;left:250px;position:absolute" class="ft10">\${chitInfo.commencementDate || "18.03.2023"}</p>

        <p style="top:160px;left:400px;position:absolute" class="ft11">DATE OF TERMINATION:</p>
        <p style="top:160px;left:600px;position:absolute" class="ft10">\${chitInfo.terminationDate || "18.05.2027"}</p>

        <p style="top:180px;left:50px;position:absolute" class="ft11">GROUP NO:</p>
        <p style="top:180px;left:150px;position:absolute" class="ft10">\${chitInfo.groupNo || "MC6L/2022/0003"}</p>

        <p style="top:180px;left:300px;position:absolute" class="ft11">DURATION (MONTHS):</p>
        <p style="top:180px;left:470px;position:absolute" class="ft10">\${chitInfo.duration || "50"}</p>

        <p style="top:180px;left:550px;position:absolute" class="ft11">SUBSCRIPTION RS:</p>
        <p style="top:180px;left:700px;position:absolute" class="ft10">\${chitInfo.subscription || "12000"}</p>

        <p style="top:200px;left:50px;position:absolute" class="ft11">NO. OF SUBSCRIBER:</p>
        <p style="top:200px;left:220px;position:absolute" class="ft10">\${chitInfo.subscriberNo || "23"}</p>

        <p style="top:200px;left:300px;position:absolute" class="ft11">NO. OF TICKETS TAKEN:</p>
        <p style="top:200px;left:500px;position:absolute" class="ft10">\${chitInfo.ticketsTaken || "1"}</p>

        <p style="top:200px;left:600px;position:absolute" class="ft11">CHIT AMOUNT RS:</p>
        <p style="top:200px;left:750px;position:absolute" class="ft10">\${chitInfo.chitAmount || "600000"}</p>

        <p style="top:220px;left:50px;position:absolute" class="ft11">NAME OF THE SUBSCRIBER:</p>
        <p style="top:220px;left:280px;position:absolute" class="ft10">\${chitInfo.subscriberName || "Mrs.Saraswathi.K"}</p>

        <p style="top:240px;left:50px;position:absolute" class="ft11">SUBSCRIBER ADDRESS:</p>
        <p style="top:240px;left:250px;position:absolute" class="ft10">\${chitInfo.subscriberAddress || "28,V.K.A. Nagar,Ice Factory Opposite,Chidambaram,Tamilnadu,608401"}</p>

        <p style="top:260px;left:50px;position:absolute" class="ft11">NAME OF THE SURETY AND ADDRESS:</p>
        <p style="top:260px;left:350px;position:absolute" class="ft10">\${chitInfo.suretyName || "-"}</p>

        <p style="top:280px;left:50px;position:absolute" class="ft11">MODE OF SECURITY:</p>
        <p style="top:280px;left:220px;position:absolute" class="ft10">\${chitInfo.modeOfSecurity || "-"}</p>

        <p style="top:280px;left:400px;position:absolute" class="ft11">STATUS:</p>
        <p style="top:280px;left:470px;position:absolute" class="ft10">\${chitInfo.status || "OPERATIVE"}</p>

        <p style="top:310px;left:50px;position:absolute" class="ft11">SECTION - I: RECEIPTS AND PAYMENTS IN RESPECT OF SUBSCRIBER</p>
      \`;

      // Add column headers
      renderColumnHeaders(page, 340);

      return page;
    }

    /* ================= COLUMN HEADERS ================= */
    function renderColumnHeaders(page, topPosition = 80) {
      page.innerHTML += \`
        <p style="top:\${topPosition}px;left:30px;position:absolute" class="ft21">DATE</p>
        <p style="top:\${topPosition}px;left:110px;position:absolute" class="ft21">NUMBER OF<br/>INSTALLMENT</p>
        <p style="top:\${topPosition}px;left:210px;position:absolute" class="ft21">ON WHAT A/C<br/>RECEIVED/PAID</p>
        <p style="top:\${topPosition}px;left:310px;position:absolute" class="ft21">AMOUNT PAID<br/>BY SUBSCRIBER</p>
        <p style="top:\${topPosition}px;left:420px;position:absolute" class="ft21">AMOUNT OF<br/>SUBSCRIPTION</p>
        <p style="top:\${topPosition}px;left:540px;position:absolute" class="ft21">DIVIDEND DUE</p>
        <p style="top:\${topPosition}px;left:630px;position:absolute" class="ft21">AMOUNT<br/>RECEIVED BACK</p>
        <p style="top:\${topPosition}px;left:750px;position:absolute" class="ft21">TOTAL</p>
        <p style="top:\${topPosition}px;left:830px;position:absolute" class="ft21">JOURNAL<br/>VOUCHER/RECEIPT</p>
        <p style="top:\${topPosition}px;left:970px;position:absolute" class="ft21">DATE OF<br/>REALISATION</p>
        <p style="top:\${topPosition}px;left:1090px;position:absolute" class="ft21">NUMBER IN<br/>DAY BOOK</p>
        <p style="top:\${topPosition}px;left:1200px;position:absolute" class="ft21">REMARKS</p>
      \`;
    }

    /* ================= TRANSACTION PAGE ================= */
    function createTransactionPage(rows, isFirstPage = false) {
      const page = document.createElement("div");
      page.className = "ledger-page";
      page.style.backgroundImage =
        "url(https://res.cloudinary.com/djceg0ozc/image/upload/v1726732326/gbhpfnaew18drqqnno4j.png)";

      // Column headers at top
      renderColumnHeaders(page, 80);

      const START_TOP = isFirstPage ? 380 : 120;
      const ROW_GAP = 30;

      rows.forEach((txn, i) => {
        const top = START_TOP + i * ROW_GAP;

        page.innerHTML += \`
          <p style="top:\${top}px;left:32px;position:absolute" class="ft20">
            \${txn.date || ""}
          </p>
          <p style="top:\${top}px;left:120px;position:absolute" class="ft20">
            \${txn.installmentNo || ""}
          </p>
          <p style="top:\${top}px;left:225px;position:absolute" class="ft20">
            \${txn.account || ""}
          </p>
          <p style="top:\${top}px;left:320px;position:absolute" class="ft20">
            \${txn.amountPaid || ""}
          </p>
          <p style="top:\${top}px;left:435px;position:absolute" class="ft20">
            \${txn.subscriptionAmount || ""}
          </p>
          <p style="top:\${top}px;left:550px;position:absolute" class="ft20">
            \${txn.dividendDue || ""}
          </p>
          <p style="top:\${top}px;left:645px;position:absolute" class="ft20">
            \${txn.amountReceivedBack || ""}
          </p>
          <p style="top:\${top}px;left:760px;position:absolute" class="ft20">
            \${txn.total || ""}
          </p>
          <p style="top:\${top}px;left:845px;position:absolute" class="ft20">
            \${txn.receiptNo || ""}
          </p>
          <p style="top:\${top}px;left:980px;position:absolute" class="ft20">
            \${txn.dateOfRealisation || ""}
          </p>
          <p style="top:\${top}px;left:1100px;position:absolute" class="ft20">
            \${txn.dayBookNo || ""}
          </p>
          <p style="top:\${top}px;left:1210px;position:absolute" class="ft20">
            \${txn.remarks || ""}
          </p>
        \`;
      });

      return page;
    }

    /* ================= RENDER ================= */
    function renderLedger() {
      const root = document.getElementById("ledger-root");

      // First page with header
      root.appendChild(createHeaderPage());

      // Transaction pages
      const ROWS_PER_PAGE = 22;
      for (let i = 0; i < transactions.length; i += ROWS_PER_PAGE) {
        root.appendChild(
          createTransactionPage(
            transactions.slice(i, i + ROWS_PER_PAGE),
            i === 0
          )
        );
      }
    }

    renderLedger();
  </script>
</body>
</html>
`;
};

export default generateIndividualLedgerTemplate;
