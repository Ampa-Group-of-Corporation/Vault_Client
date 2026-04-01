// import moment from "moment";
// import Helpers from "../Helpers";

// export const collectionReceiptPDF = async (sampleData, option = {}) => {
//   const { type, roc_no } = option;
//   const chargeAmt = JSON.parse(sampleData?.charge_values || "{}");
//   const advocateFees =
//     chargeAmt?.arbitration_fee +
//     chargeAmt?.advocate_fee +
//     chargeAmt?.paper_publication_fee?.total_amt;
//   const charges =
//     sampleData?.charge_type === "Incidental Charges"
//       ? chargeAmt?.basic_amt + chargeAmt?.gst_amt
//       : sampleData?.charge_type === "Suit Charge"
//       ? advocateFees
//       : chargeAmt?.total_amt;
//   const { min, max } = sampleData?.installment_range || {};
//   const insNo =
//     type === "partcial_installment"
//       ? sampleData?.ins_no
//       : min === max
//       ? min
//       : [min, max];

//   const amount =
//     type === "installment"
//       ? sampleData?.total_ins_due
//       : type === "brs charge"
//       ? sampleData?.payment_type?.brs_charge
//       : type === "payment charge"
//       ? charges
//       : type === "partcial_installment"
//       ? sampleData?.ins_actual_due
//       : 0;

//   const subAmount =
//     type === "partcial_installment"
//       ? sampleData?.partial_payment?.reduce(
//           (total, item) => total + (item.amount_paid || 0),
//           0
//         )
//       : 0;

//   const lastPayment = sampleData?.partial_payment?.at(-1);
//   const formatDate = (dateStr) => {
//     if (!dateStr) return "";
//     return moment(dateStr).format("DD-MMM-YYYY");
//   };

//   try {
//     // Load required libraries
//     const loadScript = (src) => {
//       return new Promise((resolve, reject) => {
//         if (document.querySelector(`script[src="${src}"]`)) {
//           resolve();
//           return;
//         }
//         const script = document.createElement("script");
//         script.src = src;
//         script.onload = resolve;
//         script.onerror = reject;
//         document.head.appendChild(script);
//       });
//     };

//     await loadScript(
//       "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"
//     );
//     await loadScript(
//       "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
//     );
//     await new Promise((resolve) => setTimeout(resolve, 200));

//     if (!window.html2canvas || !window.jspdf) {
//       throw new Error("Required libraries failed to load");
//     }

//     // Create an iframe to load the HTML template
//     const iframe = document.createElement("iframe");
//     iframe.style.position = "absolute";
//     iframe.style.left = "-9999px";
//     iframe.style.top = "-9999px";
//     iframe.style.width = "800px";
//     iframe.style.height = "600px";
//     iframe.src = "/individualRecipt-template.html";

//     document.body.appendChild(iframe);

//     // Wait for iframe to load
//     await new Promise((resolve) => {
//       iframe.onload = resolve;
//     });

//     // Get iframe document
//     const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

//     // Replace placeholders with actual data
//     const replacePlaceholders = (doc) => {
//       const placeholders = {
//         "{{reciver_name}}":
//           lastPayment?.cashier_executive ||
//           sampleData?.cashier_executive ||
//           "-",
//         "{{full_name}}": sampleData?.full_name || "-",
//         "{{roc_no}}":roc_no || "-",
//         "{{charge_amount}}": amount,
//         "{{charge_type}}": sampleData?.amount_type || "-",
//         "{{receipt_no}}":
//           lastPayment?.receipt_no || sampleData?.receipt_no || "-",
//         "{{charge_paid_date}}":
//           type === "installment"
//             ? formatDate(sampleData?.collected_on)
//             : type === "partcial_installment"
//             ? formatDate(lastPayment?.ins_paid_date)
//             : formatDate(sampleData?.charge_paid_date),
//         "{{charge_amount_fixed}}": Number(amount).toFixed(2),
//         "{{mode_of_payment}}":
//           (type === "partcial_installment"
//             ? lastPayment?.mode_of_payment
//             : sampleData?.mode_of_payment) || "-",
//         "{{branch}}": sampleData?.branch || "-",
//         "{{ticket_no}}": sampleData?.lot_no || "-",
//         "{{chit_id}}": sampleData?.chit_id || "-",
//         "{{installment_no}}": insNo || "-",
//         "{{amount_in_words}}": Helpers.numberToWords(amount - subAmount),
//         "{{remarks}}": sampleData?.cashier_comment || "-",
//         "{{cheque_trans_date}}":
//           (type === "partcial_installment"
//             ? formatDate(lastPayment?.payment_type?.["cheque-trans_date"])
//             : formatDate(sampleData?.payment_type?.["cheque-trans_date"])) ||
//           "-",
//         "{{cheque_trans_no}}":
//           (type === "partcial_installment"
//             ? lastPayment?.payment_type?.["cheque-trans_no"]
//             : sampleData?.payment_type?.["cheque-trans_no"]) || "-",
//         "{{deposit_bank}}":
//           (type === "partcial_installment"
//             ? lastPayment?.payment_type?.deposit_bank
//             : sampleData?.payment_type?.deposit_bank) || "-",
//         "{{currents_due}}": sampleData?.ins_due || "0",
//         "{{sub_amount_paid}}": amount - subAmount || "0",
//       };
//       let htmlContent = doc.body.innerHTML;
//       for (const [placeholder, value] of Object.entries(placeholders)) {
//         htmlContent = htmlContent.replace(new RegExp(placeholder, "g"), value);
//       }
//       doc.body.innerHTML = htmlContent;
//     };

//     replacePlaceholders(iframeDoc);

//     // Wait for content to render
//     await new Promise((resolve) => setTimeout(resolve, 300));

//     // Generate canvas from iframe content
//     const canvas = await window.html2canvas(iframeDoc.body, {
//       scale: 2,
//       useCORS: true,
//       allowTaint: true,
//       backgroundColor: "#ffffff",
//       width: 800,
//       logging: false,
//     });

//     // Remove iframe
//     document.body.removeChild(iframe);

//     const imgData = canvas.toDataURL("image/png");

//     // Create PDF
//     const imgWidth = 210;
//     const imgHeight = (canvas.height * imgWidth) / canvas.width;
//     const { jsPDF } = window.jspdf;
//     const pdf = new jsPDF("p", "mm", "a4");

//     pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

//     const filename = `Receipt_${sampleData.receipt_no}_${
//       new Date().toISOString().split("T")[0]
//     }.pdf`;
//     pdf.save(filename);

//     return { success: true, filename };
//   } catch (error) {
//     console.error("Error generating PDF:", error);
//     return { success: false, error: error.message };
//   }
// };

import moment from "moment";
import Helpers from "../Helpers";

export const collectionReceiptPDF = async (sampleData, option = {}) => {
  const { type, roc_no } = option;

  const safeNum = (val) => {
    const n = Number(val);
    return isNaN(n) ? 0 : n;
  };

  const chargeAmt = JSON.parse(sampleData?.charge_values || "{}");

  const advocateFees =
    safeNum(chargeAmt?.arbitration_fee) +
    safeNum(chargeAmt?.advocate_fee) +
    safeNum(chargeAmt?.paper_publication_fee?.total_amt);

  const charges =
    sampleData?.charge_type === "Incidental Charges"
      ? safeNum(chargeAmt?.basic_amt) + safeNum(chargeAmt?.gst_amt)
      : sampleData?.charge_type === "Suit Charge"
        ? advocateFees
        : safeNum(chargeAmt?.total_amt);

  const { min, max } = sampleData?.installment_range || {};
  const insNo =
    type === "partcial_installment"
      ? sampleData?.ins_no
      : min === max
        ? min
        : [min, max];

  const amount = safeNum(
    type === "installment"
      ? sampleData?.total_ins_due
      : type === "brs charge"
        ? sampleData?.payment_type?.brs_charge
        : type === "payment charge"
          ? charges
          : type === "partcial_installment"
            ? sampleData?.ins_actual_due
            : 0,
  );

  const subAmount =
    type === "partcial_installment"
      ? safeNum(
          sampleData?.partial_payment?.reduce(
            (total, item) => total + safeNum(item?.amount_paid),
            0,
          ),
        )
      : 0;

  const netAmount = safeNum(amount - subAmount);

  const safeWordAmount = Math.round(netAmount) > 0 ? Math.round(netAmount) : 0;
  const amountInWords =
    safeWordAmount > 0 ? Helpers.numberToWords(safeWordAmount) : "Zero";

  const lastPayment = sampleData?.partial_payment?.at(-1);

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const m = moment(dateStr);
    return m.isValid() ? m.format("DD-MMM-YYYY") : "-";
  };

  const placeholders = {
    "{{reciver_name}}":
      lastPayment?.cashier_executive || sampleData?.cashier_executive || "-",

    "{{full_name}}": sampleData?.full_name || sampleData?.subscriberName || "-",

    "{{roc_no}}": roc_no || sampleData?.registrationNo || "-",

    "{{charge_amount}}": amount,

    "{{charge_type}}": sampleData?.amount_type || "-",

    "{{receipt_no}}": lastPayment?.receipt_no || sampleData?.receipt_no || "-",

    "{{charge_paid_date}}":
      type === "installment"
        ? formatDate(sampleData?.collected_on)
        : type === "partcial_installment"
          ? formatDate(lastPayment?.ins_paid_date)
          : formatDate(sampleData?.charge_paid_date),

    "{{charge_amount_fixed}}": amount.toFixed(2),

    "{{mode_of_payment}}":
      (type === "partcial_installment"
        ? lastPayment?.mode_of_payment
        : sampleData?.mode_of_payment) || "-",

    "{{branch}}": sampleData?.branch || "-",

    "{{ticket_no}}": sampleData?.lot_no || sampleData?.subscriberNo || "-",

    "{{chit_id}}": sampleData?.chit_id || sampleData?.groupNo || "-",

    "{{installment_no}}": insNo ?? "-",

    "{{amount_in_words}}": amountInWords,

    "{{remarks}}": sampleData?.cashier_comment || "-",

    "{{cheque_trans_date}}":
      (type === "partcial_installment"
        ? formatDate(lastPayment?.payment_type?.["cheque-trans_date"])
        : formatDate(sampleData?.payment_type?.["cheque-trans_date"])) || "-",

    "{{cheque_trans_no}}":
      (type === "partcial_installment"
        ? lastPayment?.payment_type?.["cheque-trans_no"]
        : sampleData?.payment_type?.["cheque-trans_no"]) || "-",

    "{{deposit_bank}}":
      (type === "partcial_installment"
        ? lastPayment?.payment_type?.deposit_bank
        : sampleData?.payment_type?.deposit_bank) || "-",

    "{{currents_due}}":
      safeNum(sampleData?.ins_due) || safeNum(sampleData?.subscription) || 0,

    "{{sub_amount_paid}}": netAmount,
  };

  // ── Embedded HTML template ───────────────────────────────────────────────
  const getReceiptHTML = () => {
    let html = `
      <div style="
        font-family: Arial, sans-serif;
        background-color: white;
        padding: 32px;
        width: 800px;
        box-sizing: border-box;
      ">
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 24px">
          <p style="font-size: 14px; color: #000000; margin: 0; line-height: 32px">
            <b>THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD</b>

            13 - A1, Cutchery Road, MAYILADUTURAI - 609 001
          </p>
          <p style="color: #000000; font-size: 14px; font-weight: bold">RECEIPT</p>
        </div>

        <!-- Receipt Title -->
        <div style="display: flex; justify-content: space-between; align-items: center">
          <div style="display: flex; flex-direction: column; gap: 8px">
            <p style="font-size: 14px; font-weight: bold; margin: 0">FORM No. IX/XVI</p>
            <p style="font-size: 14px; font-weight: bold; margin: 0">TN GST No : 33AAACT2594F1ZH</p>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px">
            <p style="font-size: 14px; font-weight: bold; margin: 0">CIN : U65991TN1947PLC001646</p>
            <p style="font-size: 14px; font-weight: bold; margin: 0">PDY GST No : 34AAACT2594F1ZF</p>
          </div>
        </div>

        <!-- Main Content -->
        <div style="margin-top: 12px; padding-left: 21px">
          <p style="font-size: 14px; color: #000000; margin: 0; line-height: 28px">
            Receipt Book to be maintained under Sec. 23 of the Central Chit Funds Act 40 of 1982
            Sec. 15 of the Pondicherry Chit Funds Act 18 of 1966 (See Rule 25 of the Tamil Nadu
            Chit Funds Rules, 1984 / Rule 25 of the Pondicherry Chit Funds Rules 1986 and Rule 23
            of the Pondicherry Chit Funds Rules 1967)
          </p>

          <div style="display: flex; gap: 40px; margin-block: 24px; margin-left: -21px">
            <!-- Left Column -->
            <div style="flex: 1">
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Chit Agreement No</span>
                <span style="flex: 1; font-size: 14px">{{roc_no}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Received From</span>
                <span style="flex: 1; font-size: 14px">{{full_name}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Installment Number</span>
                <span style="flex: 1; font-size: 14px">{{installment_no}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Chit ID</span>
                <span style="flex: 1; font-size: 14px">{{chit_id}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Ticket Number</span>
                <span style="flex: 1; font-size: 14px">{{ticket_no}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Mode of Pay</span>
                <span style="flex: 1; font-size: 14px">{{mode_of_payment}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Cheque Number</span>
                <span style="flex: 1; font-size: 14px">{{cheque_trans_no}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Date on Cheque</span>
                <span style="flex: 1; font-size: 14px">{{cheque_trans_date}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Bank Name</span>
                <span style="flex: 1; font-size: 14px">{{deposit_bank}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Received By</span>
                <span style="flex: 1; font-size: 14px">{{reciver_name}}</span>
              </div>
              <p style="font-size: 14px">(Cheques are subject to realization)</p>
            </div>

            <!-- Divider -->
            <div style="width: 2px; background-color: #000"></div>

            <!-- Right Column -->
            <div style="flex: 1; font-size: 14px">
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Receipt Number</span>
                <span style="flex: 1; font-size: 14px">{{receipt_no}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Branch</span>
                <span style="flex: 1; font-size: 14px">{{branch}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Transaction Date</span>
                <span style="flex: 1; font-size: 14px">{{charge_paid_date}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Current Sub. Due</span>
                <span style="flex: 1; font-size: 14px">{{currents_due}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Total Due</span>
                <span style="flex: 1; font-size: 14px">{{charge_amount}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Sub. Amount Paid</span>
                <span style="flex: 1; font-size: 14px">{{sub_amount_paid}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Amount in Words</span>
                <span style="flex: 1; font-size: 14px">{{amount_in_words}}</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Other Payments</span>
                <span style="flex: 1; font-size: 14px">0</span>
              </div>
              <div style="margin-bottom: 15px; display: flex">
                <span style="font-weight: bold; font-size: 14px; min-width: 180px">Remarks</span>
                <span style="flex: 1; font-size: 14px">{{remarks}}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div style="display: flex; flex-direction: column; gap: 8px; padding-top: 8px">
          <p style="font-size: 14px; color: #000000; margin: 0; line-height: 28px">
            * This is a MFC system generated receipt and hence does not require signature or seal.
          </p>
          <p style="font-size: 14px; color: #000000; margin: 0; line-height: 28px">
            Note : <b>1.</b> This receipt is given without prejudice to the rights and claims of
            the Corporation. <b>2.</b> If the amount is paid by the subscriber towards respective
            chit group after the auction date, the Corporation will not be liable to pay the
            dividend to such defaulted payment. <b>3.</b> No dividend shall be credited to those
            whose instrument are realised after due date, since the date of realization of
            instruments is the date of payment, under the provision of Chit Agreement.
          </p>
        </div>
      </div>
    `;

    // Replace all placeholders with escaped regex
    for (const [key, value] of Object.entries(placeholders)) {
      html = html.replace(
        new RegExp(key.replace(/[{}]/g, "\\$&"), "g"),
        String(value ?? "-"),
      );
    }

    return html;
  };

  try {
    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });

    await loadScript(
      "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
    );
    await loadScript(
      "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
    );
    await new Promise((resolve) => setTimeout(resolve, 200));

    if (!window.html2canvas || !window.jspdf) {
      throw new Error("Required libraries failed to load");
    }

    // ── Create off-screen container ──────────────────────────────────────────
    const container = document.createElement("div");
    container.style.position = "absolute";
    container.style.left = "-9999px";
    container.style.top = "-9999px";
    container.style.width = "800px";
    container.style.backgroundColor = "#ffffff";
    container.innerHTML = getReceiptHTML();
    document.body.appendChild(container);

    // Wait for content to paint
    await new Promise((resolve) => setTimeout(resolve, 300));

    const canvas = await window.html2canvas(container, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      width: 800,
      logging: false,
    });

    document.body.removeChild(container);

    const imgData = canvas.toDataURL("image/jpeg", 0.95);

    // ── Build PDF ────────────────────────────────────────────────────────────
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");
    pdf.addImage(imgData, "JPEG", 0, 0, imgWidth, imgHeight);

    const filename = `Collection_${sampleData?.receipt_no ?? "Receipt"}.pdf`;
    pdf.save(filename);

    return { success: true, filename };
  } catch (error) {
    console.error("Error generating PDF:", error);
    return { success: false, error: error.message };
  }
};
