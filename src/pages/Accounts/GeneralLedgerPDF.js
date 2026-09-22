// import moment from "moment";
// import logoImage from "../../components/assets/Images/xlsLogo.png";

// const BALANCE_FILL = "#E2EFDA";
// const BLACK = "#000000";
// const BORDER_GRAY = "#000000";

// const getLogoDataUrl = async (imgSrc) => {
//   try {
//     const response = await fetch(imgSrc);
//     if (!response.ok) {
//       throw new Error("Unable to load logo image");
//     }
//     const blob = await response.blob();
//     return await new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         resolve(reader.result);
//       };
//       reader.onerror = reject;
//       reader.readAsDataURL(blob);
//     });
//   } catch (err) {
//     console.error("Failed to convert logo to base64:", err);
//     return "";
//   }
// };

// const escapeHtml = (value) => {
//   if (value === null || value === undefined) {
//     return "";
//   }
//   return String(value)
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");
// };

// const fmtDate = (d) => {
//   if (!d) {
//     return "";
//   }
//   const date = new Date(d);
//   if (Number.isNaN(date.getTime())) {
//     return "";
//   }

//   const dd = String(date.getDate()).padStart(2, "0");
//   const mm = String(date.getMonth() + 1).padStart(2, "0");
//   const yyyy = date.getFullYear();

//   return `${dd}/${mm}/${yyyy}`;
// };

// const fmtNum = (n) =>
//   Number(n || 0).toLocaleString("en-IN", {
//     maximumFractionDigits: 0,
//   });

// export const generateGeneralLedgerHTML = async (data) => {
//   try {
//     const logoUrl = await getLogoDataUrl(logoImage);
//     const transactions = Array.isArray(data?.transactions)
//       ? data.transactions
//       : [];

//     const closingBalance =
//       data.total_credit + data.opening_balance - data.total_debit;

//     const debitClosingValue = closingBalance < 0 ? Math.abs(closingBalance) : 0;
//     const creditClosingValue = closingBalance > 0 ? closingBalance : 0;

//     const rowsHtml = transactions
//       .map(
//         (t) => `
//           <tr>
//             <td class="text-left">
//               ${escapeHtml(t?.trans_id)}
//             </td>
//             <td class="text-left">
//               ${escapeHtml(t?.trans_date)}
//             </td>
//             <td class="text-left">
//               ${escapeHtml(t?.ledger)}
//             </td>
//             <td class="text-center comment-cell">
//               ${escapeHtml(t?.comment)}
//             </td>
//             <td class="text-right">
//               ${t?.debit ? escapeHtml(fmtNum(t.debit)) : "0"}
//             </td>
//             <td class="text-right">
//               ${t?.credit ? escapeHtml(fmtNum(t.credit)) : "0"}
//             </td>
//             <td class="text-right balance-cell">
//               ${escapeHtml(fmtNum(t?.balance))}
//             </td>
//           </tr>
//         `,
//       )
//       .join("");

//     const totalRow = `
//       <tr class="footer-row">
//         <td></td>
//         <td></td>
//         <td></td>
//         <td class="total-label">
//           Total
//         </td>
//         <td class="text-right">
//           ${escapeHtml(fmtNum(data?.total_debit))}
//         </td>
//         <td class="text-right">
//           ${escapeHtml(fmtNum(data?.total_credit))}
//         </td>
//         <td class="balance-cell"></td>
//       </tr>
//     `;

//     const closingBalanceRow = `
//       <tr class="footer-row">
//         <td></td>
//         <td></td>
//         <td></td>
//         <td class="total-label">
//           Closing Balance
//         </td>
//         <td class="text-right">
//           ${escapeHtml(debitClosingValue)}
//         </td>
//         <td class="text-right">
//           ${escapeHtml(creditClosingValue)}
//         </td>
//         <td class="balance-cell"></td>
//       </tr>
//     `;

//     const noDataRow = `
//       <tr>
//         <td
//           colspan="7"
//           class="no-data"
//         >
//           No transactions found
//         </td>
//       </tr>
//     `;

//     return `
// <!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8" />
//   <meta
//     name="viewport"
//     content="width=device-width, initial-scale=1.0"
//   />
//   <title>
//     ${escapeHtml(data?.branch || "Ledger")}
//     -
//     ${escapeHtml(data?.ledger_name || "General")}
//     Ledger
//   </title>
//   <style>
//     * {
//       box-sizing: border-box;
//     }

//     html,
//     body {
//       margin: 0;
//       padding: 0;
//       background: #ffffff;
//       color: ${BLACK};
//       font-family: Arial, Helvetica, sans-serif;
//     }
//     body {
//       padding: 20px 30px;
//     }
//     .company-header {
//       width: 100%;
//       text-align: center;
//     }
//     .header-left {
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             gap: 14px;
//         }

//         .logo-wrap img {
//             width: 72px;
//             height: 62px;
//             object-fit: contain;
//         }

//     .corp-name {
//         font-size: 15px;
//         font-weight: 700;
//         letter-spacing: 0.2px;
//         color: #1a1a1a;
//         margin-bottom: 3px;
//     }

//     .corp-detail {
//         font-size: 9.5px;
//         color: #6b6b6b;
//     }

//     .company-name {
//       margin: 0;
//       font-size: 18px;
//       font-weight: bold;
//       line-height: 1.3;
//     }
//     .company-address {
//       margin-top: 4px;
//       font-size: 13px;
//       line-height: 1.3;
//     }
//     .company-phone {
//       margin-top: 3px;
//       font-size: 13px;
//       line-height: 1.3;
//     }
//     .header-line {
//       width: 100%;
//       border-top: 1px solid ${BORDER_GRAY};
//       margin-top: 10px;
//       margin-bottom: 14px;
//     }

//      .details-container {
//         width: 100%;
//         margin-top: 5px;
//         margin-bottom: 12px;
//         }

//      .details-row {
//         display: flex;
//         align-items: center;
//         margin-bottom: 6px;
//         font-size: 12px;
//         line-height: 1.4;
//      }

//     .details-label {
//         width: 110px;
//         font-weight: bold;
//         color: #000000;
//     }

//     .details-value {
//         font-weight: normal;
//         color: #000000;
//     }
//     .opening-balance-wrapper {
//       display: flex;
//       justify-content: flex-end;
//       align-items: center;
//       gap: 7px;
//       width: 100%;
//       margin-top: 8px;
//       margin-bottom: 12px;
//     }

//     .opening-balance-label {
//       font-size: 12px;
//       font-weight: bold;
//     }

//     .opening-balance-value {
//       min-width: 90px;
//       padding: 5px 7px;
//       text-align: right;
//       font-size: 12px;
//       font-weight: normal;
//     }

//     .ledger-table {
//       width: 100%;
//       border-collapse: collapse;
//       table-layout: fixed;
//       font-size: 10px;
//     }

//     .ledger-table th,
//     .ledger-table td {
//       border: 1px solid ${BORDER_GRAY};
//       padding: 5px 6px;
//       vertical-align: middle;
//       line-height: 1.3;
//       text-align: center;
//     }

//     .ledger-table th {
//       font-weight: bold;
//       background: #ffffff;
//       text-align: center;
//     }

//     .col-trans-id {
//       width: 7%;
//     }

//     .col-date {
//       width: 7%;
//     }

//     .col-ledger {
//       width: 14%;
//     }

//     .col-comment {
//       width: 42%;
//     }

//     .col-debit {
//       width: 8%;
//     }

//     .col-credit {
//       width: 8%;
//     }

//     .col-balance {
//       width: 8%;
//     }

//     .text-left {
//       text-align: left !important;
//     }

//     .text-center {
//       text-align: center !important;
//     }

//     .text-right {
//       text-align: right !important;
//     }

//     .comment-cell {
//       word-break: break-word;

//       white-space: normal;
//     }

//     .balance-cell {
//       background: ${BALANCE_FILL} !important;
//       font-family:
//         "Times New Roman",
//         Times,
//         serif;
//       font-weight: bold;
//     }

//     .footer-row td {
//       font-weight: bold;
//     }

//     .total-label {
//       text-align: right !important;

//       font-weight: bold;
//     }

//     .no-data {
//       text-align: center !important;

//       padding: 15px !important;

//       font-weight: bold;
//     }

//     @page {
//       size: A4 landscape;

//       margin: 15mm;
//     }

//     @media print {
//       html,
//       body {
//         width: 100%;
//         margin: 0;
//         padding: 0;
//       }

//       body {
//         -webkit-print-color-adjust: exact !important;
//         print-color-adjust: exact !important;
//       }

//       .no-print {
//         display: none !important;
//       }

//       .ledger-table {
//         page-break-inside: auto;
//       }

//       .ledger-table tr {
//         page-break-inside: avoid;
//         page-break-after: auto;
//       }

//       .ledger-table thead {
//         display: table-header-group;
//       }

//       .ledger-table tfoot {
//         display: table-footer-group;
//       }

//     }

//   </style>

// </head>

// <body>
//    <div class="header-left">
//       <div class="logo-wrap">
//         ${logoUrl ? `<img src="${logoUrl}" alt="MFC Logo" />` : ""}
//     </div>
//       <div>
//     <div class="corp-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
//     <div class="corp-detail">13 - A1, Cutchery Road, Mayiladuturai - 609 001, Tamil Nadu &nbsp;|&nbsp; Ph. 04364 - 223132, 223360</div>
//     </div>
//   </div>

//   <div class="header-line"></div>
//   <div class="details-container">

//   <div class="details-row">
//     <span class="details-label">
//       FROM DATE :
//     </span>

//     <span class="details-value">
//       ${escapeHtml(data?.from_date)}
//     </span>
//   </div>


//   <div class="details-row">
//     <span class="details-label">
//       TO DATE :
//     </span>

//     <span class="details-value">
//       ${escapeHtml(data?.to_date)}
//     </span>
//   </div>


//   <div class="details-row">
//     <span class="details-label">
//       Branch Name :
//     </span>

//     <span class="details-value">
//       ${escapeHtml(data?.branch)}
//     </span>
//   </div>


//   <div class="details-row">
//     <span class="details-label">
//       Ledger :
//     </span>

//     <span class="details-value">
//       ${escapeHtml(data?.ledger_name)}
//     </span>
//   </div>

// </div>

//   <div class="opening-balance-wrapper">
//     <span class="opening-balance-label">
//       Opening Balance:
//     </span>

//     <span class="opening-balance-value">
//       ${escapeHtml(fmtNum(data?.opening_balance))}
//     </span>
//   </div>

//   <table class="ledger-table">
//     <colgroup>
//       <col class="col-trans-id" />
//       <col class="col-date" />
//       <col class="col-ledger" />
//       <col class="col-comment" />
//       <col class="col-debit" />
//       <col class="col-credit" />
//       <col class="col-balance" />
//     </colgroup>

//     <thead>
//       <tr>
//         <th>Trans Id</th>
//         <th>Trans Date</th>
//         <th>From Or To Ledger</th>
//         <th>Comments</th>
//         <th>Debit</th>
//         <th>Credit</th>
//         <th class="balance-cell">Balance</th>
//       </tr>

//     </thead>
//     <tbody>
//       ${rowsHtml || noDataRow}
//     </tbody>

//     <tfoot>
//       ${totalRow}
//       ${closingBalanceRow}
//     </tfoot>
//   </table>
// </body>

// </html>
//     `;
//   } catch (error) {
//     console.error("Error generating General Ledger HTML:", error);

//     throw error;
//   }
// };

// export const generateGeneralLedgerPDF = async (data, returnBlob = false) => {
//   try {
//     const html = await generateGeneralLedgerHTML(data);
//     if (returnBlob) {
//       const blob = new Blob([html], {
//         type: "text/html;charset=utf-8",
//       });

//       const filename = `general_ledger_${new Date()
//         .toLocaleDateString("en-IN")
//         .replace(/\//g, "-")}.html`;

//       return {
//         success: true,
//         data: {
//           blob,
//           filename,
//           html,
//         },
//       };
//     }
//     const printWindow = window.open("", "_blank");
//     if (!printWindow) {
//       throw new Error(
//         "Unable to open print window. Please allow pop-ups for this site.",
//       );
//     }
//     // Write HTML
//     printWindow.document.open();
//     printWindow.document.write(html);
//     printWindow.document.close();
//     setTimeout(() => {
//       printWindow.focus();
//       printWindow.print();
//     }, 700);

//     return {
//       success: true,
//     };
//   } catch (error) {
//     console.error("Error generating General Ledger HTML:", error);
//     return {
//       success: false,
//       error: error?.message || "Unable to generate ledger",
//     };
//   }
// };

// // export const downloadGeneralLedgerHTML = async (data) => {
// //   try {
// //     const html = await generateGeneralLedgerHTML(data);
// //     const blob = new Blob([html], {
// //       type: "text/html;charset=utf-8",
// //     });
// //     const url = URL.createObjectURL(blob);
// //     const link = document.createElement("a");
// //     link.href = url;
// //     link.download = `general_ledger_${new Date().toLocaleDateString("en-IN").replace(/\//g, "-")}.html`;
// //     document.body.appendChild(link);
// //     link.click();
// //     document.body.removeChild(link);
// //     URL.revokeObjectURL(url);

// //     return {
// //       success: true,
// //     };
// //   } catch (error) {
// //     console.error("Error downloading General Ledger HTML:", error);
// //     return {
// //       success: false,
// //       error: error?.message || "Unable to download HTML",
// //     };
// //   }
// // };
// export default generateGeneralLedgerPDF;


import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";

const BALANCE_FILL = "#E2EFDA";
const BLACK = "#000000";
const BORDER_GRAY = "#000000";

const getLogoDataUrl = async (imgSrc) => {
  try {
    const response = await fetch(imgSrc);
    if (!response.ok) {
      throw new Error("Unable to load logo image");
    }
    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (err) {
    console.error("Failed to convert logo to base64:", err);
    return "";
  }
};

const escapeHtml = (value) => {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

const fmtDate = (d) => {
  if (!d) {
    return "";
  }
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();

  return `${dd}/${mm}/${yyyy}`;
};

const fmtNum = (n) =>
  Number(n || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  });

export const generateGeneralLedgerHTML = async (data) => {
  try {
    const logoUrl = await getLogoDataUrl(logoImage);
    const transactions = Array.isArray(data?.transactions)
      ? data.transactions
      : [];

    const closingBalance =
      data.total_credit + data.opening_balance - data.total_debit;

    const debitClosingValue = closingBalance < 0 ? Math.abs(closingBalance) : 0;
    const creditClosingValue = closingBalance > 0 ? closingBalance : 0;

    const rowsHtml = transactions
      .map(
        (t) => `
          <tr>
            <td class="text-left">
              ${escapeHtml(t?.trans_id)}
            </td>
            <td class="text-left">
              ${escapeHtml(t?.trans_date)}
            </td>
            <td class="text-left">
              ${escapeHtml(t?.ledger)}
            </td>
            <td class="text-center comment-cell">
              ${escapeHtml(t?.comment)}
            </td>
            <td class="text-right">
              ${t?.debit ? escapeHtml(fmtNum(t.debit)) : "0"}
            </td>
            <td class="text-right">
              ${t?.credit ? escapeHtml(fmtNum(t.credit)) : "0"}
            </td>
            <td class="text-right balance-cell">
              ${escapeHtml(fmtNum(t?.balance))}
            </td>
          </tr>
        `,
      )
      .join("");

    const noDataRow = `
      <tr>
        <td
          colspan="7"
          class="no-data"
        >
          No transactions found
        </td>
      </tr>
    `;

    // NOTE: Total / Closing Balance rows are rendered as normal <tbody>
    // rows (appended right after the transaction rows) instead of a
    // <tfoot>. Chrome does NOT reliably repeat <tfoot
    // display:table-footer-group> on every page anyway, so using <tfoot>
    // buys nothing — and in some cases it can get pushed/cut oddly at the
    // page boundary. By making it a plain tbody row with
    // page-break-inside: avoid, it simply flows after the last transaction
    // row and lands wherever that naturally is (page 4 in a 4-page
    // report), printed once, cleanly, without being split across a page
    // break.
    const totalRow = `
      <tr class="footer-row">
        <td></td>
        <td></td>
        <td></td>
        <td class="total-label">
          Total
        </td>
        <td class="text-right">
          ${escapeHtml(fmtNum(data?.total_debit))}
        </td>
        <td class="text-right">
          ${escapeHtml(fmtNum(data?.total_credit))}
        </td>
        <td class="balance-cell"></td>
      </tr>
    `;

    const closingBalanceRow = `
      <tr class="footer-row">
        <td></td>
        <td></td>
        <td></td>
        <td class="total-label">
          Closing Balance
        </td>
        <td class="text-right">
          ${escapeHtml(fmtNum(debitClosingValue))}
        </td>
        <td class="text-right">
          ${escapeHtml(fmtNum(creditClosingValue))}
        </td>
        <td class="balance-cell"></td>
      </tr>
    `;

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />
  <title>
    ${escapeHtml(data?.branch || "Ledger")}
    -
    ${escapeHtml(data?.ledger_name || "General")}
    Ledger
  </title>
  <style>
    * {
      box-sizing: border-box;
    }

    html,
    body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: ${BLACK};
      font-family: Arial, Helvetica, sans-serif;
    }
    body {
      padding: 20px 30px;
    }
    .company-header {
      width: 100%;
      text-align: center;
    }
    .header-left {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 14px;
        }

        .logo-wrap img {
            width: 72px;
            height: 62px;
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

    .company-name {
      margin: 0;
      font-size: 18px;
      font-weight: bold;
      line-height: 1.3;
    }
    .company-address {
      margin-top: 4px;
      font-size: 13px;
      line-height: 1.3;
    }
    .company-phone {
      margin-top: 3px;
      font-size: 13px;
      line-height: 1.3;
    }
    .header-line {
      width: 100%;
      border-top: 1px solid ${BORDER_GRAY};
      margin-top: 10px;
      margin-bottom: 14px;
    }

     .details-container {
        width: 100%;
        margin-top: 5px;
        margin-bottom: 12px;
        }

     .details-row {
        display: flex;
        align-items: center;
        margin-bottom: 6px;
        font-size: 12px;
        line-height: 1.4;
     }

    .details-label {
        width: 110px;
        font-weight: bold;
        color: #000000;
    }

    .details-value {
        font-weight: normal;
        color: #000000;
    }
    .opening-balance-wrapper {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 7px;
      width: 100%;
      margin-top: 8px;
      margin-bottom: 12px;
    }

    .opening-balance-label {
      font-size: 12px;
      font-weight: bold;
    }

    .opening-balance-value {
      min-width: 90px;
      padding: 5px 7px;
      text-align: right;
      font-size: 12px;
      font-weight: normal;
    }

    .ledger-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      font-size: 10px;
    }

    .ledger-table th,
    .ledger-table td {
      border: 1px solid ${BORDER_GRAY};
      padding: 5px 6px;
      vertical-align: middle;
      line-height: 1.3;
      text-align: center;
    }

    .ledger-table th {
      font-weight: bold;
      background: #ffffff;
      text-align: center;
    }

    .col-trans-id {
      width: 7%;
    }

    .col-date {
      width: 7%;
    }

    .col-ledger {
      width: 14%;
    }

    .col-comment {
      width: 42%;
    }

    .col-debit {
      width: 8%;
    }

    .col-credit {
      width: 8%;
    }

    .col-balance {
      width: 8%;
    }

    .text-left {
      text-align: left !important;
    }

    .text-center {
      text-align: center !important;
    }

    .text-right {
      text-align: right !important;
    }

    .comment-cell {
      word-break: break-word;
      white-space: normal;
    }

    .balance-cell {
      background: ${BALANCE_FILL} !important;
      font-family:
        "Times New Roman",
        Times,
        serif;
      font-weight: bold;
    }

    .footer-row td {
      font-weight: bold;
    }

    .total-label {
      text-align: right !important;
      font-weight: bold;
    }

    .no-data {
      text-align: center !important;
      padding: 15px !important;
      font-weight: bold;
    }

    @page {
      size: A4 landscape;
      margin: 15mm;
    }

    @media print {
      html,
      body {
        width: 100%;
        margin: 0;
        padding: 0;
      }

      body {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }

      .no-print {
        display: none !important;
      }

      .ledger-table {
        page-break-inside: auto;
      }

      .ledger-table tr {
        page-break-inside: avoid;
        page-break-after: auto;
      }

      .ledger-table thead {
        display: table-header-group;
      }

      /* Keep Total + Closing Balance rows glued together so they can't
         be split across a page break; they'll simply flow to whichever
         page the last transaction row lands on. */
      .footer-row {
        page-break-inside: avoid;
        break-inside: avoid;
      }
    }

  </style>

</head>

<body>
   <div class="header-left">
      <div class="logo-wrap">
        ${logoUrl ? `<img src="${logoUrl}" alt="MFC Logo" />` : ""}
    </div>
      <div>
    <div class="corp-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
    <div class="corp-detail">13 - A1, Cutchery Road, Mayiladuturai - 609 001, Tamil Nadu &nbsp;|&nbsp; Ph. 04364 - 223132, 223360</div>
    </div>
  </div>

  <div class="header-line"></div>
  <div class="details-container">

  <div class="details-row">
    <span class="details-label">
      FROM DATE :
    </span>

    <span class="details-value">
      ${escapeHtml(data?.from_date)}
    </span>
  </div>


  <div class="details-row">
    <span class="details-label">
      TO DATE :
    </span>

    <span class="details-value">
      ${escapeHtml(data?.to_date)}
    </span>
  </div>


  <div class="details-row">
    <span class="details-label">
      Branch Name :
    </span>

    <span class="details-value">
      ${escapeHtml(data?.branch)}
    </span>
  </div>


  <div class="details-row">
    <span class="details-label">
      Ledger :
    </span>

    <span class="details-value">
      ${escapeHtml(data?.ledger_name)}
    </span>
  </div>

</div>

  <div class="opening-balance-wrapper">
    <span class="opening-balance-label">
      Opening Balance:
    </span>

    <span class="opening-balance-value">
      ${escapeHtml(fmtNum(data?.opening_balance))}
    </span>
  </div>

  <table class="ledger-table">
    <colgroup>
      <col class="col-trans-id" />
      <col class="col-date" />
      <col class="col-ledger" />
      <col class="col-comment" />
      <col class="col-debit" />
      <col class="col-credit" />
      <col class="col-balance" />
    </colgroup>

    <thead>
      <tr>
        <th>Trans Id</th>
        <th>Trans Date</th>
        <th>From Or To Ledger</th>
        <th>Comments</th>
        <th>Debit</th>
        <th>Credit</th>
        <th class="balance-cell">Balance</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml || noDataRow}
      ${transactions.length ? totalRow : ""}
      ${transactions.length ? closingBalanceRow : ""}
    </tbody>
  </table>
</body>

</html>
    `;
  } catch (error) {
    console.error("Error generating General Ledger HTML:", error);

    throw error;
  }
};

export const generateGeneralLedgerPDF = async (data, returnBlob = false) => {
  try {
    const html = await generateGeneralLedgerHTML(data);
    if (returnBlob) {
      const blob = new Blob([html], {
        type: "text/html;charset=utf-8",
      });

      const filename = `general_ledger_${new Date()
        .toLocaleDateString("en-IN")
        .replace(/\//g, "-")}.html`;

      return {
        success: true,
        data: {
          blob,
          filename,
          html,
        },
      };
    }
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      throw new Error(
        "Unable to open print window. Please allow pop-ups for this site.",
      );
    }
    // Write HTML
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
    }, 700);

    return {
      success: true,
    };
  } catch (error) {
    console.error("Error generating General Ledger HTML:", error);
    return {
      success: false,
      error: error?.message || "Unable to generate ledger",
    };
  }
};

export default generateGeneralLedgerPDF;