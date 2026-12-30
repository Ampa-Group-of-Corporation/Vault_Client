import logoImage from "../../components/assets/Images/xlsLogo.png";

export function generateGroupwiseReceiptSummary(data, formData) {
  const formatNumber = (num) => {
    if (num === null || num === undefined || num === "") return "0";
    const n = Number(num);
    if (isNaN(n)) return "0";
    return n.toLocaleString("en-IN");
  };

  const formatDate = (d) => {
    if (!d) return "";
    const date = new Date(d);
    if (isNaN(date.getTime())) return "";
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const rows = data
    .map(
      (item) => `
      <tr>
        <td class="c">${item.lot_no ?? "-"}</td>
        <td class="l">${item.branch ?? "-"}</td>
        <td class="l">${item.chit_id ?? "-"}</td>
        <td class="l">${item.full_name ?? "-"}</td>
        <td class="c">${item.auction_no ?? "-"}</td>
        <td class="r">${formatNumber(item.chit_value)}</td>
        <td class="r">${formatNumber(item.amount_payable)}</td>
        <td class="r">${formatNumber(item.closing_balance)}</td>
        <td class="c">${item.total_ins ?? "0"}</td>
        <td class="r">${formatNumber(item.prize_amount)}</td>
        <td class="c">${
          item.winner_status === true
            ? "Prized"
            : item.winner_status === false
              ? "Non Prized"
              : "-"
        }
        </td>
        <td class="r">${formatNumber(item.mc_collection)}</td>
        <td class="r">${formatNumber(item.future_due)}</td>
      </tr>
    `,
    )
    .join("");

  // Column totals
  const sumOf = (key) =>
    data.reduce((sum, item) => sum + (Number(item[key]) || 0), 0);

  return `
  <html>
    <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Groupwise Subcribers Receipt Summary</title>

    <style>
      body {
        font-family: Arial, sans-serif;
        background: #fff;
        margin: 0;
        padding: 10px 20px;
      }

      /* ── HEADER ── */
      .header-container {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-bottom: 10px;
        gap: 10px;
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
      .logo {
        width: 80px;
        height: 70px;
        object-fit: contain;
      }
      .header-container h2 {
        margin: 5px 0;
        font-size: 20px;
        font-weight: bold;
      }
      .header-container p {
        font-size: 13px;
        margin: 2px 0;
        text-align: center;
      }

      /* ── TITLE ── */
      .section-title {
        background-color: #eceff1;
        font-weight: bold;
        padding: 8px;
        text-align: center;
        margin-top: 10px;
        margin-bottom: 10px;
        font-size: 16px;
      }

      /* ── TABLE ── */
      .table-container {
        width: 100%;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        table-layout: fixed;
        font-size: 9px;
      }

      th, td {
        border: 1px solid #888;
        padding: 5px 3px;
        vertical-align: middle;
        white-space: normal;
        word-break: break-word;
        overflow-wrap: break-word;
        line-height: 1.3;
      }

      thead th {
        background-color: #d0d7db;
        text-align: center;
        font-size: 9px;
        font-weight: 800;
      }

      /* ✅ 13 column widths — match PDF proportions */
      th:nth-child(1),  td:nth-child(1)  { width: 45px;  } /* Ticket No. */
      th:nth-child(2),  td:nth-child(2)  { width: 65px;  } /* Branch */
      th:nth-child(3),  td:nth-child(3)  { width: 90px;  } /* Chit ID */
      th:nth-child(4),  td:nth-child(4)  { width: 100px; } /* Member Name */
      th:nth-child(5),  td:nth-child(5)  { width: 40px;  } /* Auc.No */
      th:nth-child(6),  td:nth-child(6)  { width: 70px;  } /* Chit Value */
      th:nth-child(7),  td:nth-child(7)  { width: 70px;  } /* Amount Payable */
      th:nth-child(8), td:nth-child(8) { width: 70px;  } /* Closing Balance */
      th:nth-child(9), td:nth-child(9) { width: 50px;  } /* Total No of Ins. */
      th:nth-child(10), td:nth-child(10) { width: 70px;  } /* Prized Amount */
      th:nth-child(11), td:nth-child(11) { width: 60px;  } /* Winner Status */
      th:nth-child(12), td:nth-child(12) { width: 60px;  } /* MC collection */
      th:nth-child(13), td:nth-child(13) { width: 60px;  } /* Future Due */

      /* ✅ Alignment */
      .l { text-align: left;   }
      .c { text-align: center; }
      .r { text-align: right;  }

      tbody tr:nth-child(even) { background: #f5f7ff; }
      tbody tr:nth-child(odd)  { background: #ffffff; }

      /* ── TOTAL ROW ── */
      tfoot td {
        font-weight: bold;
        background-color: #eceff1;
        font-size: 9px;
        padding: 6px 3px;
      }
      tfoot .r { text-align: right; }

      /* ── MOBILE ── */
      @media (max-width: 600px) {
        body { padding: 10px; }
        .header-container img { width: 65px; }
        .header-container h2  { font-size: 16px; }
        .header-container p   { font-size: 11px; }
        table  { font-size: 8px; }
        th, td { padding: 3px 2px; }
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
    <div class="header-container">
      <img src="${logoImage}" class="logo" />
      <div>
        <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
        <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360</p>
      </div>
    </div>
      <h2 class="section-title">Groupwise Subcribers Receipt Summary</h2>
      <div class="date-range">
      <div>Branch : ${formData?.branch}</div>
      <div>FROM DATE : ${formatDate(formData?.from_date)} &nbsp;&nbsp; TO DATE : ${formatDate(formData?.to_date)}</div>
    </div>
    <div class="table-container">
      <table id="collectionTable">
        <thead>
          <tr>
            <th>Lot No</th>
            <th>Branch</th>
            <th>Chit Id</th>
            <th>Full Name</th>
            <th>Auction No</th>
            <th>Chit Value</th>
            <th>Amount Payable</th>
            <th>Closing Balance</th>
            <th>Total Ins</th>
            <th>Prized Amount</th>
            <th>Winner Status</th>
            <th>MC Collection</th>
            <th>Future Due</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="5" class="r">Total :</td>
            <td class="r">${formatNumber(sumOf("chit_value"))}</td>
            <td class="r">${formatNumber(sumOf("amount_payable"))}</td>
            <td class="r">${formatNumber(sumOf("closing_balance"))}</td>
            <td></td>
            <td class="r">${formatNumber(sumOf("prize_amount"))}</td>
            <td></td>
            <td class="r">${formatNumber(sumOf("mc_collection"))}</td>
            <td class="r">${formatNumber(sumOf("future_due"))}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  </body>
  </html>
  `;
}
