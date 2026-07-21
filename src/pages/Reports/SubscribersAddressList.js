function generateSubscriberAddressList(data, formData) {
  let rows = "";

  data.forEach((item, index) => {
    const relation =
      item.marital_status === "married"
        ? `W/o ${item.spouse_name || ""}`
        : `S/o ${item.father_name || ""}`;

    const address = [
      item.address,
      item.city,
      item.state,
      item.country,
      item.pincode,
    ]
      .filter(Boolean)
      .join(", ");

    rows += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.full_name || "-"}</td>
        <td>${relation || "-"}</td>
        <td style="white-space:pre-line;">${address}</td>
        <td>${item.mobile_no || "-"}</td>
      </tr>
    `;
  });

  return `
<!DOCTYPE html>
<html>
<head>
  <title>Subscribers Address List</title>
  <style>
    body { font-family: Arial; margin: 40px 60px; font-size: 13px; }
    h2, p { text-align: center; margin: 4px 0; }
    table { width: 100%; border-collapse: collapse; margin-top: 15px; }
    th, td { border: 1px solid #000; padding: 6px; text-align: left; }
    th { background: #cfd8dc; }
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
  <h2>THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h2>
  <p>13 - A1, Cutchery Road, MAYILADUTURAI - 609 001</p>

  <p style="font-weight:bold; margin-top:15px;">
    LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982
  </p>

  <p><strong>Chit ID :</strong> ${formData.chit_id}</p>
  <p><strong>Total Members :</strong> ${data.length}</p>

  <h3 style="text-align:center; background:#eee; padding:6px;">
    Subscribers Address List
  </h3>

  <table>
    <thead>
      <tr>
        <th>S.No</th>
        <th>Full Name</th>
        <th>Father / Spouse</th>
        <th>Address</th>
        <th>Mobile No</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
</body>
</html>
`;
}
export default generateSubscriberAddressList;
