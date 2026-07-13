import logoImage from "../../components/assets/Images/xlsLogo.png";

export const generateCollectionPaidTemplate = (rows, formData) => {
  const logoUrl = logoImage;
  const { fromDate = "-", toDate = "-" } = formData;

  const text = (value) =>
    String(value ?? "-").replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );

  const fmt = (n) =>
    Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 0 });

  const money = (n) => (Number(n || 0) ? "" + fmt(n) : "-");

  const totalAmount = rows.reduce((sum, row) => {
    if (Array.isArray(row.partial_payment) && row.partial_payment.length > 0) {
      return (
        sum +
        row.partial_payment.reduce(
          (s, p) =>
            s + Number(p.amount_paid || 0) + Number(p.excess_amount || 0),
          0,
        )
      );
    }

    return sum + Number(row.ins_due || 0) + Number(row.excess_amount || 0);
  }, 0);

  const formatText = (value) =>
    value
      ? value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
      : "-";

  const formatDate = (date) => {
    if (!date) return "-";

    const d = new Date(date);
    if (isNaN(d.getTime())) return "-";

    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();

    return `${day}-${month}-${year}`;
  };

  // const sortedRows = [...rows].sort((a, b) => {
  //   return new Date(a.ins_paid_date) - new Date(b.ins_paid_date);
  // });

  const getSortDate = (row) => {
    // Normal payment date
    if (row.ins_paid_date) {
      return new Date(row.ins_paid_date).getTime();
    }

    // Partial payment date (take earliest if multiple)
    if (Array.isArray(row.partial_payment) && row.partial_payment.length > 0) {
      return Math.min(
        ...row.partial_payment
          .filter((p) => p.ins_paid_date)
          .map((p) => new Date(p.ins_paid_date).getTime()),
      );
    }

    return Number.MAX_SAFE_INTEGER;
  };

  const sortedRows = [...rows].sort((a, b) => getSortDate(a) - getSortDate(b));

  const tableRows = sortedRows
    .flatMap((row, i) => {
      // const paymentRows =
      //   Array.isArray(row.partial_payment) && row.partial_payment.length > 0
      //     ? [...row.partial_payment].sort(
      //         (a, b) => new Date(a.ins_paid_date) - new Date(b.ins_paid_date),
      //       )
      //     : [null];

      const paymentRows =
        Array.isArray(row.partial_payment) && row.partial_payment.length > 0
          ? [...row.partial_payment].sort(
              (a, b) =>
                new Date(a.ins_paid_date).getTime() -
                new Date(b.ins_paid_date).getTime(),
            )
          : [null];

      return paymentRows.map((payment, index) => {
        const current = payment || row;

        return `
        <tr>
          <td class="center">${i + 1}</td>

          <td class="center">
            ${text(payment ? payment.receipt_no : row.receipt_no)}
          </td>

          <td class="left">
            ${text(row.branch)}
          </td>

          <td class="center">
            ${text(
              formatDate(payment ? payment.ins_paid_date : row.ins_paid_date),
            )}
          </td>

          <td class="center">
            ${text(row.performed_date)}
          </td>

          <td class="left">
            ${text(row.chit_id)}
          </td>

          <td class="center">
            ${text(row.lot_no)}
          </td>

          <td class="left">
            ${text(row.full_name)}
          </td>

          <td class="center">
            ${text(payment ? payment.mode_of_payment : row.mode_of_payment)}
          </td>

          <td class="left">
            ${text(formatText(payment ? payment.amount_type : row.amount_type))}
          </td>

          <td class="right">
            ${money(
              payment
                ? Number(payment.amount_paid || 0) +
                    Number(payment.excess_amount || 0)
                : Number(row.ins_due || 0) + Number(row.excess_amount || 0),
            )}
          </td>

          <td class="center">
            ${text(formatText(row.ins_approval_status))}
          </td>

         <td class="center">
            ${
              payment
                ? payment.mode_of_payment === "Cheque" ||
                  payment.mode_of_payment === "NEFT"
                  ? text(payment.payment_type?.["cheque-trans_no"])
                  : "-"
                : row.mode_of_payment === "Cheque" ||
                    row.mode_of_payment === "NEFT"
                  ? text(row.payment_type?.["cheque-trans_no"])
                  : "-"
            }
          </td>

          <td class="center">
            ${
              payment
                ? payment.mode_of_payment === "Cheque" ||
                  payment.mode_of_payment === "NEFT"
                  ? text(
                      formatDate(payment.payment_type?.["cheque-trans_date"]),
                    )
                  : "-"
                : row.mode_of_payment === "Cheque" ||
                    row.mode_of_payment === "NEFT"
                  ? text(formatDate(row.payment_type?.["cheque-trans_date"]))
                  : "-"
            }
          </td>

          <td class="center">
            ${
              payment
                ? payment.mode_of_payment === "Cheque"
                  ? text(payment.payment_type?.cheque_status)
                  : payment.mode_of_payment === "NEFT"
                    ? text(payment.payment_type?.cheque_status)
                    : "-"
                : row.mode_of_payment === "Cheque"
                  ? text(row.payment_type?.cheque_status)
                  : row.mode_of_payment === "NEFT"
                    ? text(row.payment_type?.cheque_status)
                    : "-"
            }
          </td>
          <td class="left">
            ${
              payment
                ? payment.mode_of_payment === "Cheque"
                  ? text(payment.payment_type?.source_bank)
                  : payment.mode_of_payment === "NEFT"
                    ? text(payment.payment_type?.deposit_bank)
                    : "-"
                : row.mode_of_payment === "Cheque"
                  ? text(row.payment_type?.source_bank)
                  : row.mode_of_payment === "NEFT"
                    ? text(row.payment_type?.deposit_bank)
                    : "-"
            }
          </td>
          
          <td class="center">
            ${
              row.applicantDetial?.is_auction_winner === true
                ? "Prized"
                : row.applicantDetial?.is_auction_winner === false
                  ? "Non Prized"
                  : "-"
            }
          </td>

          <td class="left">
            ${text(row.applicantDetial?.employee_name)}
          </td>

          <td class="left">
            ${text(payment ? payment.cashier_comment : row.cashier_comment)}
          </td>
        </tr>
      `;
      });
    })
    .join("");

  return [
    "<!DOCTYPE html>",
    "<html>",
    "<head>",
    '<meta charset="UTF-8"/>',
    "<style>",
    "* { margin: 0; padding: 0; box-sizing: border-box; }",
    "body { font-family: Arial, Helvetica, sans-serif; background: #ffffff; color: #000000; font-size: 11px; line-height: 1.4; }",
    ".page { width: 100%; min-height: 210mm; margin: 0 auto; padding: 8mm; background: #ffffff; }",

    ".header { display: flex; align-items: center; justify-content: center; gap: 18px; padding-bottom: 14px; }",
    ".logo-wrap img { width: 64px; height: 64px; border: 1px solid #c9c9c9; object-fit: contain; }",
    ".header-text { text-align: center; }",
    ".corp-name { font-size: 20px; font-weight: 800; color: #000000; margin-bottom: 4px; }",
    ".corp-detail { font-size: 12px; color: #000000; }",

    ".report-title-row { text-align: center; background: #f0f2f5; padding: 12px 0; margin-bottom: 14px; }",
    ".report-title { font-size: 18px; font-weight: 800; color: #000000; }",

    ".date-row { text-align: center; font-weight: 700; font-size: 12.5px; margin-bottom: 14px; }",
    ".date-row span { margin: 0 20px; }",

    "table { width: 100%; border-collapse: collapse; font-size: 7.3px; table-layout: fixed; }",
    "th, td { border: 1px solid #b9c0cc; padding: 5px 3px; vertical-align: middle; word-wrap: break-word; word-break: break-word; overflow-wrap: anywhere; white-space: normal;}",
    "thead th { background: #eef1f6; color: #000000; font-weight: 800; font-size: 10px; text-align: center; line-height: 1.2; }",
    "tbody td { color: #000000; font-size: 12px;}",
    ".left { text-align: center; } .center { text-align: center; } .right { text-align: center; }",
    "tfoot td { background: #f7f8fb; font-weight: 800; font-size: 9.5px; color: #000000; padding: 8px 4px; }",

    "@page { size: A3 landscape; margin: 6mm; }",
    "@media print { body { background: #ffffff; } .page { padding: 0; } * { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }",
    "</style>",
    "</head>",
    "<body>",
    '<div class="page">',
    '<div class="header">',
    '<div class="logo-wrap">',
    '<img src="' + logoUrl + '" alt="MFC Logo" />',
    "</div>",
    '<div class="header-text">',
    '<div class="corp-name">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>',
    '<div class="corp-detail">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu Ph. 04364 - 223132, 223360</div>',
    "</div>",
    "</div>",
    '<div class="report-title-row"><div class="report-title">Collection Paid List</div></div>',
    "<table>",
    "<thead><tr>" +
      '<th style="width:2.5%">#</th>' +
      '<th style="width:13%">Receipt.No</th>' +
      '<th style="width:13%">Branch</th>' +
      '<th style="width:15%">Transaction Date</th>' +
      '<th style="width:15%">Performed Date</th>' +
      '<th style="width:16%">Chit Id</th>' +
      '<th style="width:10%">Lot No</th>' +
      '<th style="width:10%">Full Name</th>' +
      '<th style="width:8%">Mode of pay</th>' +
      '<th style="width:15%">Amount Paid For</th>' +
      '<th style="width:10%">Amount</th>' +
      '<th style="width:15%">Ins.Paid Status</th>' +
      '<th style="width:8%">Cheque No</th>' +
      '<th style="width:10%">Cheque Date</th>' +
      '<th style="width:10%">Cheque Status</th>' +
      '<th style="width:15%">Cheque Bank</th>' +
      '<th style="width:7%">Winner Status</th>' +
      '<th style="width:12%">Created By</th>' +
      '<th style="width:20%">Comments</th>' +
      "</tr></thead>",
    "<tbody>" + tableRows + "</tbody>",
    '<tfoot><tr><td colspan="10" class="right">Total</td><td class="right">' +
      fmt(totalAmount) +
      '</td><td colspan="10"></td></tr></tfoot>',
    "</table>",
    "</div>",
    "</body>",
    "</html>",
  ].join("");
};

export default generateCollectionPaidTemplate;
