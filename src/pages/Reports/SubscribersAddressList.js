import logoImage from "../../components/assets/Images/xlsLogo.png";

const capitalizeWord = (w) =>
  w ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : "";

const buildEntryLines = (item, index) => {
  const salutation = item.salutation
    ? `${capitalizeWord(item.salutation)}. `
    : "";

  const isMarried = item.marital_status === "married";
  const relationLabel =
    item.salutation === "mrs"
      ? "W/o"
      : item.salutation === "mr"
        ? "S/o"
        : item.salutation === "miss"
          ? "D/o"
          : "";

  const relatedName = isMarried
    ? item.spouse_name || "-"
    : item.father_name || "-";

  const cityState = [item.city, item.state].filter(Boolean).join(", ");
  const cityLine = [cityState, item.pincode].filter(Boolean).join(" - ");

  return [
    `${item.lot_no} . ${salutation}${item.full_name || "-"} ,`,
    `${relationLabel} ${relatedName},`,
    item.address ? `${item.address},` : null,
    cityLine ? `${cityLine}.` : null,
    item.mobile_no || "-",
  ].filter(Boolean);
};

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function generateSubscriberAddressList(data, formData) {
  const records = Array.isArray(data) ? data : [];

  const cardsHtml = [...records]
    .sort((a, b) => {
      const lotA = parseInt((a.lot_no || "").match(/\d+$/)?.[0] || 0, 10);
      const lotB = parseInt((b.lot_no || "").match(/\d+$/)?.[0] || 0, 10);

      return lotA - lotB;
    })
    .map((item, index) => {
      const lines = buildEntryLines(item, index)
        .map((line) => escapeHtml(line))
        .join("<br/>");

      return `<div class="card">${lines}</div>`;
    })
    .join("");

  const bodyHtml = records.length
    ? `<div class="cards-grid">${cardsHtml}</div>`
    : `<p style="text-align:center; font-style:italic;">No records found.</p>`;

  return `
<!DOCTYPE html>
<html>
<head>
  <title>Subscribers Address List</title>
  <style>
    body {
      font-family: 'Calibri Light', Arial, sans-serif;
      margin: 30px 40px;
      font-size: 13px;
      color: #000;
      background: #fff;
    }
    h1, h2, p { text-align: center; margin: 4px 0; }
    .company-name { font-size: 18px; font-weight: bold; }
    .header-flex {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 10px;
      }

      .logo {
        width: 80px;
        height: 80px;
        object-fit: contain;
      }

      .header-text {
        flex: 1;
        text-align: center;
      }

      .header-text h2 {
        margin: 5px 0;
        font-size: 20px;
        font-weight: bold;
      }

      .header-text p {
        font-size: 13px;
        margin: 2px 0;
      }
    .company-address { font-size: 14px; font-weight: bold; }
    .list-title { font-size: 16px; font-weight: bold; margin-top: 14px; }
    .group-id { font-size: 14px; font-weight: bold; margin-bottom: 14px; }

    /* Two subscriber "cards" per row, same pairing as the xlsx A/B columns */
    .cards-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 10px;
    }
    .card {
      border: 1px solid #444;
      padding: 10px 12px;
      font-weight: bold;
      font-size: 13px;
      line-height: 1.6;
      /* keep a whole entry from being split across a page break */
      break-inside: avoid;
      page-break-inside: avoid;
    }

    @media print {
      body { background: #ffffff; }
      .page { padding: 10mm; }
      @page { size: A4 portrait; margin: 10mm; }
      * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>

<body>
   <div class="header-flex">
      <img src="${logoImage}" class="logo" />
      <div class="header-text">
        <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
        <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
      </div>
    </div>

  <p class="list-title">Subscribers Address List</p>
  ${formData?.chit_id ? `<p class="group-id">Group ID : ${escapeHtml(formData.chit_id)}</p>` : ""}

  ${bodyHtml}
</body>
</html>
`;
}

export default generateSubscriberAddressList;
