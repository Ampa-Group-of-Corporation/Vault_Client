import moment from "moment";
import logoImage from "../../components/assets/Images/xlsLogo.png";

const getBase64FromUrl = (url) =>
  new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext("2d").drawImage(img, 0, 0);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => resolve("");
    img.src = url;
  });
export const generateIndividualCanvasserReport = async (
  dataObj = {},
  formData = {},
) => {
  const logoBase64 = await getBase64FromUrl(logoImage);
  const data = Array.isArray(dataObj.data) ? dataObj.data : [];

  const fmtDate = (d) => {
    if (!d) return "-";
    try {
      const dt = new Date(d);
      if (isNaN(dt)) return d;
      return dt.toLocaleDateString("en-GB");
    } catch {
      return d;
    }
  };

  // -----------------------------
  // TABLE ROWS
  // -----------------------------
  const rows = data.length
    ? data
        .map((item, index) => {
          return `
            <tr>
              <td>${index + 1}</td>
              <td>${item.branch || "-"}</td>
              <td>${item.canvasser_name || "-"}</td>
              <td>${item.chit_id || "-"}</td>
              <td>${item.amount || "-"}</td>
              <td>${item.duration || "-"}</td>
              <td>${item.lot_no || "-"}</td>
              <td>${item.full_name || "-"}</td>
              <td>${item.is_auction_winner ? "Winner" : "Non-Winner"}</td>
              <td>${item.surety_type || "-"}</td>
              <td>${item.app_status || "-"}</td>
              <td>${item.applicant_status || "-"}</td>
              <td>${item.mobile_no || "-"}</td>
              <td>${item.group_status || "-"}</td>
              <td>${moment(item.createdAt).format("DD-MM-YYYY") || "-"}</td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="8">No records found.</td></tr>`;

  // -----------------------------

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Individual Canvasser Report</title>

<style>
  body { font-family: Arial, Helvetica, sans-serif; margin: 10px 20px; color:#000; background: #fff; width:100%; }
  .header-row { display:flex; align-items:center; justify-content:center; gap:16px; flex-wrap:wrap; margin-bottom:6px; }
  .logo {
        width: 60px;
        height: 60px;
        object-fit: contain;
   }
  .title-wrap { text-align:center; flex:1; min-width:200px; }
  .title-wrap h2 { margin:0; font-size:18px; }
  .title-wrap p { margin:4px 0 0; font-size:13px; color:#222; }
  .rule { text-align:center; font-size:11px; font-weight:bold; margin:8px 0 12px; }
  .meta { font-size:13px; margin:6px 0; }
  table { width:100%; border-collapse:collapse; margin-top:8px; table-layout:fixed; }
  th, td { border: 1px solid #444; padding:8px; text-align:center; font-size:12px; word-break:break-word; }
  th { background:#cfd8dc; font-weight:700; }

  /* thead repeats on every printed page — that's correct/desired */
  thead { display: table-header-group; }

  /* ✅ prevent a single row's content splitting across a page break —
     this is what was making rows look visually "cut in half" */
  tr { page-break-inside: avoid; break-inside: avoid; }

  .total-row td { background:#eef6ee; font-weight:700; }

  .section-title { background:#eceff1; padding:8px; text-align:center; font-weight:bold; margin-top:12px; }

  @media print {
      body { background: #ffffff; }
      .page {
        padding: 10mm;
      }
      /* ✅ A5 was too small for 8 columns of data and forced pagination
         very quickly. A4 landscape gives much more room per page. */
      @page { size: A4 landscape; margin: 8mm; }
      * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
</style>

</head>

<body>

  <div class="header-row">
  <img src="${logoBase64}" class="logo" />
    <div class="title-wrap">
      <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
      <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
    </div>
  </div>

  <div class="rule">
    LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82)
    AND RULE 25 OF THE TAMILNADU CHIT FUNDS RULES 1984
  </div>

  <div class="meta">
    <p><strong>Branch:</strong> ${
      formData.branch || dataObj.branch || "Head Office"
    }</p>
    <p><strong>From Date:</strong> ${fmtDate(formData.from_date)}</p>
    <p><strong>To Date:</strong> ${fmtDate(formData.to_date)}</p>
    <p><strong>Reference Code:</strong> ${formData.ref_code || "-"}</p>
  </div>

  <h4 class="section-title">INDIVIDUAL CANVASSER REPORT</h4>

  <table id = "collectionTable">
    <thead>
      <tr>
        <th>S.No</th>
        <th>Branch</th>
        <th>Canvasser Name</th>
        <th>Chit ID</th>
        <th>Chit Value</th>
        <th>Total Months</th>
        <th>Lot No</th>
        <th>Subscriber Name</th>
        <th>Prized</th>
        <th>Surety Type</th>
        <th>Status</th>
        <th>Applicant Status</th>
        <th>Phone Number</th>
        <th>Group Status</th>
        <th>Date of joining</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>

</body>
</html>`;
};

export default generateIndividualCanvasserReport;
