import logoImage from "../../components/assets/Images/xlsLogo.png";

export const generateCollectionPaid = (data = {}, formData = {}) => {
  const { rows = [] } = data;
  const logoUrl = data.logoUrl || logoImage; // handles null AND undefined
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

  const totalAmount = rows.reduce(
    (sum, row) => sum + Number(row.amount || 0),
    0,
  );

  const tableRows = rows
    .map((row, i) => {
      const isRealized =
        typeof row.ch_status === "string" &&
        row.ch_status.toLowerCase() === "realized";

      return [
        "<tr>",
        '<td class="center">' + (i + 1) + "</td>",
        '<td class="center">' + text(row.rec_no) + "</td>",
        '<td class="left">' + text(row.branch) + "</td>",
        '<td class="center">' + text(row.transaction_date) + "</td>",
        '<td class="center">' + text(row.performed_date) + "</td>",
        '<td class="left">' + text(row.chit_id) + "</td>",
        '<td class="center">' + text(row.tkt_no) + "</td>",
        '<td class="left">' + text(row.member_name) + "</td>",
        '<td class="center">' + text(row.mode_of_pay) + "</td>",
        '<td class="left">' + text(row.amount_paid_for) + "</td>",
        '<td class="right">' + money(row.amount) + "</td>",
        '<td class="center">' + text(row.ins_paid_status) + "</td>",
        '<td class="center">' + text(row.cheque_no) + "</td>",
        '<td class="center">' + text(row.cheque_date) + "</td>",
        '<td class="left">' + text(row.cheque_bank) + "</td>",
        '<td class="center">' + text(row.winner_status) + "</td>",
        '<td class="left">' + text(row.created_by) + "</td>",
        '<td class="left">' + text(row.comments) + "</td>",
        '<td class="center">' +
          (isRealized
            ? '<span class="realized-text">Realized</span>'
            : text(row.ch_status)) +
          "</td>",
        "</tr>",
      ].join("");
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
    ".realized-text { font-weight: 700; color: #1a7d3a; }",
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
      '<th style="width:5%">Rec.No</th>' +
      '<th style="width:3%">Branch</th>' +
      '<th style="width:5%">Transaction Date</th>' +
      '<th style="width:6%">Performed Date</th>' +
      '<th style="width:5%">Chit Id</th>' +
      '<th style="width:3%">Tkt.No</th>' +
      '<th style="width:6%">Member Name</th>' +
      '<th style="width:4%">Mode of pay</th>' +
      '<th style="width:4%">Amount Paid For</th>' +
      '<th style="width:4%">Amount</th>' +
      '<th style="width:5%">Ins.Paid Status</th>' +
      '<th style="width:5%">Cheque No</th>' +
      '<th style="width:5%">Cheque Date</th>' +
      '<th style="width:4%">Cheque Bank</th>' +
      '<th style="width:5%">Winner Status</th>' +
      '<th style="width:5%">Created By</th>' +
      '<th style="width:8%">Comments</th>' +
      '<th style="width:4%">Ch.status</th>' +
      "</tr></thead>",
    "<tbody>" + tableRows + "</tbody>",
    '<tfoot><tr><td colspan="10" class="right">Total</td><td class="right">' +
      fmt(totalAmount) +
      '</td><td colspan="8"></td></tr></tfoot>',
    "</table>",
    "</div>",
    "</body>",
    "</html>",
  ].join("");
};

export default generateCollectionPaid;
