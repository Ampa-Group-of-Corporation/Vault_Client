import moment from "moment";
import Helpers from "../Helpers";
import instance from "../instance";
import { getApiBaseUrl } from "../apiConfig";
import logoImg from "../../components/assets/Images/receipt-logo.png";
import rupeeImg from "../../components/assets/Images/img1.png";

export const collectionReceiptPDF = async (sampleData, option = {}) => {
  console.log("sampleData..", sampleData);

  const {
    type,
    roc_no,
    branch,
    receipt_no,
    amount_type = "charges",
    collect = false,
    is_partial,
    bulk_ins_no,
    bulk_amount_paid,
    bulk_excess,
    bulk_receipt_no,
    bulk_cashier_comment,
    is_bulk,
    multiple = false,
    isSubstitute,
    isSubInsNo,
  } = option;

  const uploadSampleData = is_partial
    ? sampleData
    : (sampleData?.installments?.[0] ?? sampleData);

  const isPartialPayment = is_partial
    ? uploadSampleData?.partial_payment?.length > 1
      ? uploadSampleData?.partial_payment?.at(-1)
      : uploadSampleData?.partial_payment?.[0]
    : uploadSampleData;

  const safeNum = (val) => {
    const n = Number(val);
    return isNaN(n) ? 0 : n;
  };

  const partialPayments = sampleData?.partial_payment || [];

  const currentPayment =
    partialPayments.length > 1 ? partialPayments.at(-1) : partialPayments[0];

  const previousPayment =
    partialPayments.length > 1
      ? partialPayments[partialPayments.length - 2]
      : null;

  const currentDues = (() => {
    if (!currentPayment) {
      return Number(sampleData?.ins_actual_due || sampleData?.ins_due || 0);
    }

    // First Partial
    if (!previousPayment) {
      return (
        Number(currentPayment.amount_paid || 0) +
        Number(currentPayment.balance_due || 0)
      );
    }

    // Next Partial
    return Number(previousPayment.balance_due || 0);
  })();

  const totalDues = (() => {
    // Monthly Subscription -> Total Due hide
    if (amount_type === "monthly_subscription") {
      return null;
    }

    if (currentPayment) {
      return Number(currentPayment.balance_due || 0);
    }

    return Number(sampleData?.ins_due || 0);
  })();
  // const subAmountPaid = currentPayment
  //   ? Number(currentPayment.amount_paid || 0)
  //   : 0;

  // const currentDues =
  //   amount_type === "monthly_subscription" && type === "installment"
  //     ? Number(sampleData?.installments?.[0]?.ins_due || 0)
  //     : sampleData?.partial_payment?.at(-1)?.amount_type ===
  //           "monthly_subscription" && type === "partcial_installment"
  //       ? (sampleData?.partial_payment || []).reduce(
  //           (total, item) => total + Number(item?.amount_paid || 0),
  //           0,
  //         ) + Number(sampleData?.ins_due)
  //       : amount_type === "charges" && type === "partcial_installment"
  //         ? Number(sampleData?.ins_actual_due || 0)
  //         : type === "upload_installment" && !is_partial
  //           ? Number(uploadSampleData?.ins_due || 0)
  //           : type === "upload_installment" && is_partial
  //             ? (() => {
  //                 const totalPaid = (
  //                   uploadSampleData?.partial_payment || []
  //                 ).reduce(
  //                   (total, item) => total + safeNum(item?.amount_paid),
  //                   0,
  //                 );
  //                 const insDue = safeNum(uploadSampleData?.ins_due);
  //                 return totalPaid === insDue ? insDue : totalPaid + insDue;
  //               })()
  //             : 0;

  const hasPartial =
    Array.isArray(sampleData?.partial_payment) &&
    sampleData.partial_payment.length > 0;

  const lastPayment = sampleData?.partial_payment?.at(-1);

  // const currentDues = (() => {
  //   if (hasPartial && lastPayment) {
  //     return (
  //       Number(lastPayment?.amount_paid || 0) +
  //       Number(lastPayment?.balance_due || 0)
  //     );
  //   }
  //   if (amount_type === "charges") {
  //     return Number(sampleData?.ins_due || 0);
  //   }
  //   if (amount_type === "monthly_subscription") {
  //     return Number(
  //       sampleData?.ins_due || sampleData?.installments?.[0]?.ins_due || 0,
  //     );
  //   }
  //   return 0;
  // })();
  // const totalDues =
  //   amount_type === "charges" && type === "partcial_installment"
  //     ? sampleData?.ins_due
  //     : sampleData?.partial_payment?.at(-1)?.amount_type ===
  //           "monthly_subscription" && type === "partcial_installment"
  //       ? Number(sampleData?.ins_due)
  //       : is_partial
  //         ? Number(sampleData?.ins_due) === Number(sampleData?.ins_actual_due)
  //           ? 0
  //           : Number(sampleData?.ins_due)
  //         : 0;

  // const totalDues = (() => {
  //   if (amount_type === "charges" || amount_type === "monthly_subscription") {
  //     return null;
  //   }
  //   if (hasPartial) {
  //     return Number(sampleData?.ins_due || 0);
  //   }

  //   return 0;
  // })();

  const parseChargeValues = (val) => {
    if (!val) return {};
    if (typeof val === "object") return val;
    try {
      return JSON.parse(val);
    } catch {
      return {};
    }
  };

  const chargeAmt =
    sampleData?.charge_type === "Incidental Charges"
      ? parseChargeValues(sampleData?.incidental_charge_value)
      : sampleData?.charge_type === "Property Advocate Charges"
        ? parseChargeValues(sampleData?.property_advocate_charge_value)
        : parseChargeValues(sampleData?.charge_values || "{}");

  const advocateFees =
    safeNum(chargeAmt?.arbitration_fee) +
    safeNum(chargeAmt?.advocate_fee) +
    safeNum(chargeAmt?.paper_publication_fee?.total_amt);

  const charges =
    sampleData?.charge_type === "Incidental Charges"
      ? safeNum(chargeAmt?.basic_amt) + safeNum(chargeAmt?.gst_amt)
      : sampleData?.charge_type === "Property Advocate Charges"
        ? safeNum(chargeAmt?.total_amt)
        : sampleData?.charge_type === "Suit Charge"
          ? advocateFees
          : safeNum(chargeAmt?.total_amt);

  const { min, max } = sampleData?.installment_range || {};
  const insNo = isSubstitute
    ? isSubInsNo
    : type === "upload_installment" && !is_bulk
      ? uploadSampleData?.ins_no
      : type === "upload_installment" && is_bulk
        ? bulk_ins_no
        : type === "partcial_installment"
          ? sampleData?.ins_no
          : sampleData?.ins_no != null
            ? String(sampleData?.ins_no)
            : min != null && max != null && min === max
              ? String(min)
              : min != null && max != null
                ? `${min} - ${max}`
                : "-";

  const amount = safeNum(
    amount_type === "monthly_subscription"
      ? type === "installment"
        ? Number(sampleData?.total_ins_due)
        : type === "partcial_installment"
          ? Number(currentDues)
          : type === "upload_installment" && !is_bulk
            ? Number(currentDues)
            : type === "upload_installment" && is_bulk
              ? Number(bulk_amount_paid)
              : 0
      : 0,
  );
  const getcharges = safeNum(
    amount_type === "charges"
      ? type === "brs charge"
        ? sampleData?.brs_charge
        : type === "installment"
          ? sampleData?.total_ins_due
          : type === "payment charge"
            ? charges
            : type === "upload_installment" && amount_type === "charges"
              ? uploadSampleData?.ins_due
              : 0
      : 0,
  );

  const subAmount =
    type === "partcial_installment" && sampleData?.partial_payment
      ? safeNum(
          sampleData.partial_payment.reduce(
            (total, item) => total + safeNum(item?.amount_paid),
            0,
          ),
        ) + sampleData.partial_payment?.at(-1).excess_amount
      : type === "upload_installment" && is_partial
        ? safeNum(
            uploadSampleData.partial_payment.reduce(
              (total, item) => total + safeNum(item?.amount_paid),
              0,
            ),
          ) + sampleData.partial_payment?.at(-1).excess_amount
        : 0;

  console.log("subAmount..", subAmount);

  const netAmount = safeNum(Math.abs(amount - subAmount));

  // const subAmountPaid =
  //   sampleData?.partial_payment?.at(-1)?.amount_type ===
  //     "monthly_subscription" && type === "partcial_installment"
  //     ? Number(sampleData?.partial_payment?.at(-1)?.amount_paid || 0) +
  //       Number(sampleData?.partial_payment?.at(-1)?.excess_amount || 0)
  //     : amount_type === "monthly_subscription" &&
  //         type === "installment" &&
  //         sampleData?.partial_payment
  //       ? Number(sampleData?.partial_payment?.at(-1)?.amount_paid || 0) +
  //         Number(sampleData?.partial_payment?.at(-1)?.excess_amount || 0)
  //       : amount_type === "monthly_subscription" && type === "installment"
  //         ? Number(sampleData?.total_ins_due || 0) +
  //           Number(sampleData?.excess_amount || 0)
  //         : amount_type === "charges"
  //           ? Number(getcharges || 0)
  //           : type === "upload_installment" && is_partial
  //             ? Number(sampleData?.partial_payment?.at(-1)?.amount_paid || 0)
  //             : type === "upload_installment" && is_bulk
  //               ? Number(bulk_amount_paid || 0) + Number(bulk_excess || 0)
  //               : type === "upload_installment"
  //                 ? Number(uploadSampleData?.ins_due || 0) +
  //                   Number(uploadSampleData?.excess_amount || 0)
  //                 : 0;

  const subAmountPaid = (() => {
    if (hasPartial && lastPayment) {
      return Number(lastPayment?.amount_paid || 0);
    }
    if (amount_type === "charges") {
      return Number(sampleData?.charge_amount || sampleData?.ins_due || 0);
    }
    if (amount_type === "monthly_subscription") {
      return Number(sampleData?.ins_due || 0);
    }
    return 0;
  })();
  console.log("subAmountPaid..", subAmountPaid);

  const amountInWords =
    subAmountPaid > 0 ? Helpers.numberToWords(subAmountPaid) : "Zero";

  const isPartialPaymentData = sampleData?.partial_payment?.length > 0;

  const wordAmount = isPartialPaymentData
    ? (lastPayment?.balance_due ?? subAmountPaid)
    : subAmountPaid;

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";

    const m = moment.utc(dateStr).local();

    if (!m.isValid()) return "-";

    return m.format("DD-MMM-YYYY").toLowerCase();
  };

  const placeholders = {
    "{{reciver_name}}":
      lastPayment?.cashier_executive ||
      chargeAmt?.cashier_executive ||
      sampleData?.cashier_executive ||
      uploadSampleData?.cashier_executive ||
      "-",
    "{{full_name}}":
      sampleData?.full_name ||
      sampleData?.subscriberName ||
      uploadSampleData?.full_name ||
      "-",
    "{{roc_no}}": roc_no || sampleData?.registrationNo || "-",
    // "{{amount}}": totalDues,
    "{{amount}}": isNaN(totalDues) ? 0 : (totalDues ?? 0),
    // "{{charge_amount}}": getcharges || "0",
    "{{charge_amount}}":
      sampleData?.amount_type === "charges"
        ? Number(sampleData?.ins_due || 0)
        : getcharges || "0",
    "{{charge_type}}":
      sampleData?.amount_type || sampleData?.charge_type || "-",
    "{{receipt_no}}":
      lastPayment?.receipt_no ||
      chargeAmt?.receipt_no ||
      (Array.isArray(sampleData?.receipt_no)
        ? sampleData?.receipt_no?.at(-1)
        : sampleData?.receipt_no) ||
      "-",
    "{{charge_paid_date}}":
      type === "installment"
        ? formatDate(sampleData?.collected_on || sampleData?.ins_due_date)
        : type === "upload_installment" && !is_partial
          ? formatDate(uploadSampleData?.ins_paid_date)
          : type === "upload_installment" && is_partial
            ? formatDate(isPartialPayment?.ins_paid_date)
            : type === "partcial_installment"
              ? formatDate(lastPayment?.ins_paid_date)
              : type === "brs charge"
                ? formatDate(sampleData?.collected_date)
                : formatDate(
                    chargeAmt?.charge_paid_date || sampleData?.charge_paid_date,
                  ),
    "{{charge_amount_fixed}}": amount.toFixed(2),
    "{{mode_of_payment}}":
      (type === "partcial_installment"
        ? lastPayment?.mode_of_payment
        : type === "brs charge"
          ? sampleData?.payment_mode
          : chargeAmt?.mode_of_payment || sampleData?.mode_of_payment) ||
      isPartialPayment?.mode_of_payment ||
      uploadSampleData?.mode_of_payment ||
      "-",

    "{{branch}}": branch || "-",

    "{{ticket_no}}":
      sampleData?.lot_no ||
      sampleData?.subscriberNo ||
      uploadSampleData?.lot_no ||
      "-",

    "{{chit_id}}":
      sampleData?.chit_id ||
      sampleData?.groupNo ||
      uploadSampleData?.chit_id ||
      "-",

    "{{installment_no}}":
      amount_type === "charges" &&
      (type === "upload_installment" || (min === 0 && max === 0))
        ? 0
        : insNo || sampleData?.ins_no || "-",

    "{{amount_in_words}}": amountInWords,

    // "{{amount_recived}}": subAmountPaid,

    // "{{amount_recived}}":
    //   type === "partcial_installment" && lastPayment
    //     ? Number(lastPayment?.amount_paid || 0)
    //     : subAmountPaid,

    "{{amount_recived}}": isNaN(subAmountPaid) ? 0 : subAmountPaid,

    "{{remarks}}":
      type === "upload_installment" && is_bulk
        ? bulk_cashier_comment
        : sampleData?.cashier_comment ||
          uploadSampleData?.cashier_comment ||
          "-",

    "{{cheque_trans_date}}":
      (type === "partcial_installment"
        ? formatDate(lastPayment?.payment_type?.["cheque-trans_date"])
        : formatDate(
            chargeAmt?.payment_type?.["cheque-trans_date"] ||
              sampleData?.payment_type?.["cheque-trans_date"] ||
              isPartialPayment?.payment_type?.["cheque-trans_date"],
          )) || "-",
    "{{cheque_trans_no}}":
      (type === "partcial_installment"
        ? lastPayment?.payment_type?.["cheque-trans_no"]
        : type === "brs charge"
          ? sampleData?.payment_details?.["cheque-trans_no"]
          : chargeAmt?.payment_type?.["cheque-trans_no"] ||
            sampleData?.payment_type?.["cheque-trans_no"]) ||
      isPartialPayment?.payment_type?.["cheque-trans_no"] ||
      "-",

    "{{deposit_bank}}":
      (type === "partcial_installment"
        ? lastPayment?.payment_type?.deposit_bank
        : type === "brs charge"
          ? sampleData?.payment_details?.deposit_bank
          : chargeAmt?.payment_type?.deposit_bank ||
            sampleData?.payment_type?.deposit_bank) ||
      isPartialPayment?.payment_type?.deposit_bank ||
      "-",

    // "{{currents_due}}":
    //   amount_type === "monthly_subscription" && is_partial
    //     ? currentDues
    //     : amount_type === "monthly_subscription" && !is_partial
    //       ? safeNum(sampleData?.installments?.[0]?.ins_due) ||
    //         safeNum(sampleData?.ins_due || sampleData?.subscription)
    //       : amount_type === "charges" && type === "partcial_installment"
    //         ? sampleData?.ins_actual_due
    //         : 0,

    // "{{currents_due}}": currentDues,

    "{{currents_due}}": isNaN(currentDues) ? 0 : (currentDues ?? 0),

    // "{{sub_amount_paid}}": amount_type === "charges" ? 0 : subAmountPaid,
    "{{sub_amount_paid}}":
      amount_type === "charges"
        ? Number(sampleData?.ins_due || 0)
        : subAmountPaid,
    //  isSubamount + (sampleData?.excess_amount || 0)
  };

  const isChargeTypeView = [
    "Incidental Charges",
    "Property Advocate Charges",
  ].includes(sampleData?.charge_type);

  const isChargeType = ["Notice Charge", "Suit Charge"].includes(
    sampleData?.charge_type,
  );

  const isAmountType = ["charges"].includes(sampleData?.amount_type);

  const chargeValues =
    typeof sampleData?.charge_values === "string"
      ? JSON.parse(sampleData.charge_values)
      : sampleData?.charge_values || {};

  let chargeData = {};

  const totalAmount = Number(sampleData?.ins_due || 0);

  if (sampleData?.charge_type === "Application Fees") {
    const basicAmt = totalAmount / 1.18;
    const gstAmt = totalAmount - basicAmt;

    chargeData = {
      basic_amt: basicAmt.toFixed(2),
      cgst_amt: (gstAmt / 2).toFixed(2),
      sgst_amt: (gstAmt / 2).toFixed(2),
      igst_amt: "0.00",
    };
  } else if (sampleData?.charge_type === "Notice Charge") {
    chargeData = chargeValues;
  } else if (sampleData?.charge_type === "Suit Charge") {
    chargeData = chargeValues?.paper_publication_fee || {};
  } else if (sampleData?.charge_type === "Incidental Charges") {
    chargeData = sampleData?.incidental_charge_value || {};
  } else if (sampleData?.charge_type === "Property Advocate Charges") {
    chargeData = sampleData?.property_advocate_charge_value || {};
  }

  const getReceiptHTML = () => {
    let html = `
<!DOCTYPE html>
<html>
<head>
<link
rel="stylesheet"
href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
/>
  <meta charset="UTF-8" />
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      width: 1300px;
      padding: 16px;
    }

    .receipt-wrapper {
      border: 1.5px solid #c8ccd8;
      border-radius: 14px;
      overflow: hidden;
      background: #ffffff;
      box-shadow: 0 4px 20px rgba(26,46,90,0.12);
    }

    /* ── HEADER ── */
    .header {
      padding: 18px 28px 14px 28px;
      display: flex;
      align-items: center;
      gap: 18px;
      background: #ffffff;
    }

    .logo-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;
    }

    .logo-circle {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #fff;
      position: relative;
      left: 1rem;
      top: -0.5rem;
    }

    .logo-circle img {
      width: 100px;
      height: 90px;
      object-fit: contain;
      color: #1a2e5a;
      margin-top: 18px;
    }

    .header-info {
      flex: 1;
      text-align: center;
      position: relative;
      right: 4rem;
    }

    .header-info h1 {
      font-size: 21px;
      font-weight: 600;
      color: #1a2e5a;
      letter-spacing: 0.2px;
      line-height: 1.2;
    }

    .header-info .address {
      display: flex;
      justify-content: center;
      margin-top: 7px;
      font-size: 12.5px;
      color: #1a2e5a;
      margin-top: 5px;
      font-weight: 500;
    }

    .header-divider {
      font-size: 13px;
      color: #1a2e5a;
      letter-spacing: 5px;
      margin-top: 7px;
    }

    /* ── RECEIPT BANNER ── */
    .receipt-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #ffffff;
      margin-top: -35px;
      margin-left: 4rem;
    }

    .banner-left { width: 130px; }

    .receipt-badge {
      background: #1a2e5a;
      color: #ffffff;
      font-size: 17px;
      font-weight: 600;
      letter-spacing: 4px;
      padding: 6px 8px 10px 15px;
      border-radius: 30px;
      margin-left: 5px;
    }

    .receipt-no-box {
      display: flex;
      align-items: center;
      margin-right: 0.1rem;
    }

    .receipt-no-box .label {
      font-size: 13px;
      font-weight: 700;
      color: #1a2e5a;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-top: 3px;
    }

    .receipt-no-box .number {
      font-size: 16px;
      font-weight: 600;
      color: #1a2e5a;
      margin-left: 2px;
    }

    /* ── FORM INFO — white bg with border boxes (exact image match) ── */
    .form-info {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 10px 28px;
      background: #ffffff;
    }

    .form-info-box {
      border: 1px solid #c8ccd8;
      border-radius: 6px;
      background: #edf1f8;
      padding: 8px 14px;
      display: inline-flex;
      flex-direction: column;
      gap: 5px;
      width: 320px;
    }

    .form-info-row {
      display: flex;
      gap: 8px;
      align-items: center;
      white-space: nowrap;
    }

    .form-info-row .key {
      font-size: 11.5px;
      font-weight: 700;
      color: #1a2e5a;
      min-width: 72px;
    }

    .form-info-row .val {
      font-size: 10.5px;
      color: #1a2e5a;
      font-weight: 500;
    }

    /* ── LEGAL TEXT ── */
    .legal-text {
      padding: 6px 6px;
      font-size: 12px;
      color: #000;
      line-height: 1.3;
      text-align: center;
      background: #fff;
      letter-spacing: 0.5px;
    }

    /* ── MAIN DATA SECTION ── */
    .data-section {
      display: flex;
      margin: 16px 24px 0 24px;
      border: 1.5px solid #d0d4e4;
      border-radius: 10px;
      overflow: hidden;
      background: #fff;
    }

    .data-col {
      flex: 1;
      padding: 2px 0;
    }

    .data-col-divider {
      width: 1.5px;
      background: #d0d4e4;
    }

    .data-row {
      display: flex;
      align-items: center;
      padding: 9px 16px;
      border-bottom: 1px solid #eef0f8;
      gap: 10px;
    }

    .data-row:last-child {
      border-bottom: none;
    }

    .data-icon{
      width:40px;
      height:40px;
      border-radius:10px;
      background:#1a2e5a;
      display:flex;
      align-items:center;
      justify-content:center;
      color:#fff;
      font-size:16px;
    }
    .data-icon i{
        color:#fff;
    }

    .data-key {
      font-size: 12px;
      font-weight: 700;
      color: #1a2e5a;
      min-width: 150px;
      flex-shrink: 0;
    }

    .data-val {
      font-size: 12px;
      color: #333;
      font-weight: 500;
      flex: 1;
    }

    /* ── CHEQUE NOTE ── */
    .cheque-note {
      text-align: center;
      padding: 5px 5px;
    }

    .cheque-note-inner {
      border: 1px solid #c8ccd8;
      border-radius: 15px;
      padding: 2px 12px 2px 12px;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 12px;
      color: #444;
      font-weight: 600;
    }
    .cheque-note-icon {
      background: #ffff;
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      flex-shrink: 0;
      margin-top: 4px;
    }
    .cheque-note-text {
      color: #1a2e5a;
      font-size: 12px;
      margin-left: -8px;
    }

    /* ── AMOUNT BAR ── */
    .amount-bar {
      display: flex;
      align-items: stretch;
      margin: 4px 24px 12px 24px;
      border-radius: 10px;
      overflow: hidden;
      border: 1.5px solid #d0d4e4;
      height: 50px;
    }

    .amount-label {
      background: #1a2e5a;
      color: #ffffff;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 2px;
      padding: 0 20px;
      min-width: 175px;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      text-transform: uppercase;
    }

    .amount-value {
      flex: 1;
      background: #f7f8fc;
      font-size: 30px;
      font-weight: 600;
      color: #1a2e5a;
      text-align: center;
      padding: 15px 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .amount-thanks {
      background: #f7f8fc;
      border-left: 1.5px solid #d0d4e4;
      padding: 14px 20px;
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 175px;
    }

    /* Laurel wreath ₹ circle — matches image exactly */
    .rupee-wreath {
      width: 48px;
      height: 48px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .rupee-wreath svg {
      position: absolute;
      top: 0;
      left: 0;
      width: 48px;
      height: 48px;
    }

    .rupee-inner {
      font-size: 18px;
      font-weight: 900;
      color: #1a2e5a;
      z-index: 1;
      position: relative;
    }

    .thanks-text {
      font-size: 14px;
      font-weight: 800;
      color: #1a2e5a;
      line-height: 1.3;
    }

    .thanks-sub {
      font-size: 11px;
      color: #1a2e5a;
      font-weight: 400;
    }

    /* ── NOTES ── */
    .notes-section {
      margin: 0 24px 16px 24px;
      border: 1.5px solid #d0d4e4;
      border-radius: 10px;
      padding: 14px 18px;
      background: #fafbfd;
    }

    .notes-system {
      font-size: 11.5px;
      color: #000;
      margin-bottom: 10px;
      font-style: italic;
    }

    .notes-title {
      font-size: 12.5px;
      font-weight: 800;
      color: #1a2e5a;
      margin-bottom: 9px;
    }

    .note-item {
      display: flex;
      gap: 10px;
      margin-bottom: 8px;
      align-items: flex-start;
    }

    .note-item:last-child { margin-bottom: 0; }

    .note-num {
      background: #1a2e5a;
      color: #fff;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 700;
      flex-shrink: 0;
      margin-top: 1px;
    }

    .note-text {
      font-size: 11.5px;
      color: #000;
      line-height: 1.55;
    }

    /* ── FOOTER ── */
    .footer {
      border-top: 2.5px solid #1a2e5a;
      padding: 10px 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      background: #fff;
    }

    .footer-line {
      flex: 1;
      height: 1px;
      background: #1a2e5a;
      opacity: 0.25;
    }

    .footer-text {
      font-size: 12px;
      font-weight: 800;
      color: #1a2e5a;
      letter-spacing: 2px;
      text-transform: uppercase;
    }

    .footer-deco {
      display: flex;
      align-items: center;
      gap: 2px;
      color: #1a2e5a;
      font-size: 10px;
      margin-top: -4px;
    }
  </style>
</head>
<body>
  <div class="receipt-wrapper">

  <!-- HEADER -->
  <div class="header">
    <div class="logo-wrap">
      <div class="logo-circle">
        <img src="${logoImg}"/>
      </div>
    </div>
    <div class="header-info">
      <h1>THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD</h1>
      <div class="address">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001</div>
      <div class="header-divider">
      <svg width="320" height="16" viewBox="0 0 320 16" xmlns="http://www.w3.org/2000/svg">
        <!-- left line -->
        <line x1="0" y1="8" x2="145" y2="8" stroke="#1a2e5a" stroke-width="0.8"/>
        <!-- 3 dots -->
        <circle cx="152" cy="8" r="2.5" fill="#1a2e5a"/>
        <circle cx="160" cy="8" r="2.5" fill="#1a2e5a"/>
        <circle cx="168" cy="8" r="2.5" fill="#1a2e5a"/>
        <!-- right line -->
        <line x1="175" y1="8" x2="320" y2="8" stroke="#1a2e5a" stroke-width="0.8"/>
      </svg>
      </div>
    </div>
  </div>

  <!-- RECEIPT BANNER -->
  <div class="receipt-banner">
    <div class="banner-left"></div>
    <div class="receipt-badge">RECEIPT</div>
    <div class="receipt-no-box">
      <div class="label">Receipt No:</div>
      <div class="number">{{receipt_no}}</div>
    </div>
  </div>

  <!-- FORM INFO — white bordered boxes (exact match to image) -->
  <div class="form-info">
    <div class="form-info-box">
      <div class="form-info-row">
        <span class="key">FORM No.</span>
        <span class="val">IX/XVI</span>
      </div>
      <div class="form-info-row">
        <span class="key">TN GST No</span>
        <span class="val">33AAACT2594F1ZH</span>
      </div>
    </div>
    <div style="flex:1;"></div>
    <div class="form-info-box">
      <div class="form-info-row">
        <span class="key">CIN</span>
        <span class="val">U65991TN1947PLC001646</span>
      </div>
      <div class="form-info-row">
        <span class="key">PDY GST No</span>
        <span class="val">34AAACT2594F1ZF</span>
      </div>
    </div>
  </div>

  <!-- LEGAL TEXT -->
  <div class="legal-text">
    Receipt Book to be maintained under Sec. 23 of the Central Chit Funds Act 40 of 1982
    Sec. 15 of the Pondicherry </br> Chit Funds Act 18 of 1966 (See Rule 25 of the Tamil Nadu
    Chit Funds Rules, 1984 / Rule 25 of the Pondicherry </br> Chit Funds Rules 1986 and Rule 23
    of the Pondicherry Chit Funds Rules 1967).
  </div>

  <!-- MAIN DATA SECTION -->
  <div class="data-section">

  <!-- Left Column -->
  <div class="data-col">
    <div class="data-row">
      <div class="data-icon"><i class="fa-solid fa-file-lines"></i></div>
      <span class="data-key">Chit Agreement No</span>
      <span class="data-val">{{roc_no}}</span>
    </div>
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-user"></i></div>
      <span class="data-key">Received From</span>
      <span class="data-val">{{full_name}}</span>
    </div>
    
    ${
      !(isChargeTypeView || isChargeType)
        ? `
      <div class="data-row">
        <div class="data-icon">
          <i class="fa-solid fa-table-cells-large"></i>
        </div>
        <span class="data-key">Installment Number</span>
        <span class="data-val">{{installment_no}}</span>
      </div>
    `
        : ""
    }
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-building"></i></div>
      <span class="data-key">Chit ID</span>
      <span class="data-val">{{chit_id}}</span>
    </div>
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-image"></i></div>
      <span class="data-key">Ticket Number</span>
      <span class="data-val">{{ticket_no}}</span>
    </div>
    <div class="data-row">
      <div class="data-icon"><i class="fa-solid fa-indian-rupee-sign"></i></div>
      <span class="data-key">Mode of Pay</span>
      <span class="data-val">{{mode_of_payment}}</span>
    </div>
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-calendar"></i></div>
      <span class="data-key">Cheque Number</span>
      <span class="data-val">{{cheque_trans_no}}</span>
    </div>
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-calendar-days"></i></div>
      <span class="data-key">Date on Cheque</span>
      <span class="data-val">{{cheque_trans_date}}</span>
    </div>
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-credit-card"></i></div>
      <span class="data-key">Bank Name</span>
      <span class="data-val">{{deposit_bank}}</span>
    </div>
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-user"></i></div>
      <span class="data-key">Received By</span>
      <span class="data-val">{{reciver_name}}</span>
    </div>
  </div>

  <!-- Divider -->
  <div class="data-col-divider"></div>

  <!-- Right Column -->
  <div class="data-col">
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-rectangle-list"></i></div>
      <span class="data-key">Transaction Date</span>
      <span class="data-val">{{charge_paid_date}}</span>
    </div>
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-house"></i></div>
      <span class="data-key">Branch</span>
      <span class="data-val">{{branch}}</span>
    </div>

    ${
      isChargeTypeView || isChargeType || isAmountType
        ? `
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
          <span class="data-key">Charges</span>
          <span class="data-val">${sampleData?.charge_type || "-"}</span>
        </div>
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
          <span class="data-key">Basic Amount</span>
          <span class="data-val">
          ${chargeData?.basic_amt ?? "0"}
          </span>
        </div>
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
          <span class="data-key">CGST Amount</span>
          <span class="data-val">
          ${chargeData?.cgst_amt ?? "0"}
          </span>
        </div>
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
          <span class="data-key">SGST Amount</span>
          <span class="data-val">
        ${chargeData?.sgst_amt ?? "0"}
          </span>
        </div>
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
          <span class="data-key">IGST Amount</span>
          <span class="data-val">
          ${chargeData?.igst_amt ?? "0"}
          </span>
        </div>
      `
        : `
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-indian-rupee-sign"></i></div>
          <span class="data-key">Current Sub. Due</span>
          <span class="data-val">{{currents_due}}</span>
        </div>
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-indian-rupee-sign"></i></div>
          <span class="data-key">Total Due</span>
          <span class="data-val">{{amount}}</span>
        </div>
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-indian-rupee-sign"></i></div>
          <span class="data-key">Sub. Amount Paid</span>
          <span class="data-val">{{sub_amount_paid}}</span>
        </div>
      `
    }

   
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-credit-card"></i></div>
      <span class="data-key">Other Payments</span>
      <span class="data-val">{{charge_amount}}</span>
    </div>
    <div class="data-row">
      <div class="data-icon"><i class="fa-solid fa-a"></i></div>
      <span class="data-key">Amount in Words</span>
      <span class="data-val">{{amount_in_words}}</span>
    </div>
    <div class="data-row">
      <div class="data-icon"><i class="fa-solid fa-pen"></i></div>
      <span class="data-key">Remarks</span>
      <span class="data-val">{{remarks}}</span>
    </div>
  </div>

</div>
  <!-- CHEQUE NOTE -->
   <div class="cheque-note">
    <div class="cheque-note-inner">
      <span class="cheque-note-icon">
        <i class="fa-solid fa-lock" style="color: #1a2e5a;font-size: 15px; margin-bottom: 5px;"></i>
      </span>
      <span class="cheque-note-text">(Cheques are subject to realization)</span>
    </div>
  </div>

  <!-- AMOUNT RECEIVED BAR -->
  <div class="amount-bar">
    <div class="amount-label">AMOUNT RECEIVED</div>
    <div class="amount-value">₹ {{amount_recived}} /-</div>
    <div class="amount-thanks">
      <!-- Laurel wreath SVG around rupee symbol — exact to image -->
      <div class="rupee-wreath">
      <img style="width:50px;height:50px;" src="${rupeeImg}"/>
      </div>
      <div>
        <div class="thanks-text">Thank You!</div>
        <div class="thanks-sub">For your continued trust</div>
      </div>
    </div>
  </div>

  <!-- NOTES SECTION -->
  <div class="notes-section">
    <div class="notes-system">
      * This is a MFC system generated receipt and hence does not require signature or seal.
    </div>
    <div class="notes-title">Note :</div>
    <div class="note-item">
      <div class="note-num">1</div>
      <div class="note-text">
        This receipt is given without prejudice to the rights and claims of the Corporation.
      </div>
    </div>
    <div class="note-item">
      <div class="note-num">2</div>
      <div class="note-text">
        If the amount is paid by the subscriber towards respective chit group after the auction date,
        the Corporation will not be liable to pay the dividend to such defaulted payment.
      </div>
    </div>
    <div class="note-item">
      <div class="note-num">3</div>
      <div class="note-text">
        No dividend shall be credited to those whose instrument are realised after due date,
        since the date of realization of instruments is the date of payment, under the provision of Chit Agreement.
      </div>
    </div>
  </div>

  <!-- FOOTER -->
  <div class="footer">
    <div class="footer-line"></div>
    <div class="footer-text">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
    <div class="footer-line"></div>
  </div>

  </div><!-- end receipt-wrapper -->
</body>
</html>
    `;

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

    const container = document.createElement("div");
    container.style.position = "absolute";
    container.style.left = "-9999px";
    container.style.top = "-9999px";
    container.style.width = "892px";
    container.style.backgroundColor = "#ffffff";
    container.innerHTML = getReceiptHTML();
    document.body.appendChild(container);

    await new Promise((resolve) => setTimeout(resolve, 500));

    const canvas = await window.html2canvas(container, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      width: 892,
      logging: false,
    });

    document.body.removeChild(container);

    const imgData = canvas.toDataURL("image/jpeg", 0.95);

    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");
    pdf.addImage(imgData, "JPEG", 0, 0, imgWidth, imgHeight);

    // const filename = `Collection_Receipt.pdf`;
    // pdf.save(filename);

    const filename = collect
      ? `${receipt_no}.pdf`
      : sampleData?.incidental_charge_value
        ? `${sampleData?.incidental_charge_value?.receipt_no}.pdf`
        : sampleData?.property_advocate_charge_value
          ? `${sampleData?.property_advocate_charge_value?.receipt_no}.pdf`
          : amount_type === "charges" && sampleData?.indiv_charge_status
            ? `${sampleData?.receipt_no?.at(-1)}.pdf`
            : amount_type === "charges" && sampleData?.brs_id
              ? `${sampleData?.receipt_no}.pdf`
              : amount_type === "charges" && min == 0 && max == 0
                ? `${sampleData?.receipt_no?.at(-1)}.pdf`
                : is_bulk
                  ? bulk_receipt_no
                  : amount_type === "charges" ||
                      (sampleData?.partial_payment?.at(-1)?.amount_type ===
                        "monthly_subscription" &&
                        type === "partcial_installment")
                    ? `${lastPayment?.receipt_no}.pdf`
                    : `${sampleData?.receipt_no}.pdf`;

    const pdfBlob = pdf.output("blob");

    if (collect) {
      const formData = new FormData();
      formData.append("receipt_file", pdfBlob, filename);
      const response = await instance.post("/uploadReceipt", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return {
        success: true,
        uploaded: true,
        response: response.data,
      };
    } else {
      if (option?.returnBlob) {
        const blob = pdf.output("blob");
        return { success: true, blob, filename };
      }

      pdf.save(filename);
      return {
        success: true,
        downloaded: true,
        filename,
      };
    }
    // return { success: true, filename };
  } catch (error) {
    console.error("Error generating PDF:", error);
    return { success: false, error: error.message };
  }
};

// import moment from "moment";
// import Helpers from "../Helpers";
// import instance from "../instance";
// import logoImg from "../../components/assets/Images/receipt-logo.png";
// import rupeeImg from "../../components/assets/Images/img1.png";

// export const showReceiptViewerModal = (htmlPages) => {
//   const existing = document.getElementById("__receipt_modal__");
//   if (existing) existing.remove();

//   let currentIndex = 0;
//   const total = htmlPages.length;

//   const modal = document.createElement("div");
//   modal.id = "__receipt_modal__";
//   modal.style.cssText = `
//     position: fixed; inset: 0; z-index: 99999;
//     background: rgba(10,18,40,0.72);
//     display: flex; flex-direction: column;
//     align-items: center; justify-content: center;
//     font-family: 'Segoe UI', Arial, sans-serif;
//   `;

//   modal.innerHTML = `
//     <div style="
//       width: 96vw; max-width: 960px;
//       background: #f4f6fb;
//       border-radius: 16px;
//       box-shadow: 0 24px 64px rgba(10,18,40,0.45);
//       display: flex; flex-direction: column;
//       max-height: 94vh;
//       overflow: hidden;
//     ">
//       <!-- Top bar -->
//       <div style="
//         display: flex; align-items: center; justify-content: space-between;
//         padding: 14px 20px;
//         background: #1a2e5a;
//         border-radius: 16px 16px 0 0;
//         flex-shrink: 0;
//       ">
//         <span style="color:#fff; font-size:15px; font-weight:700; letter-spacing:0.5px;">
//           Collection Receipts
//         </span>
//         <div style="display:flex; align-items:center; gap:12px;">
//           <!-- Download current -->
//           <button id="__btn_download__" style="
//             background:#fff; color:#1a2e5a;
//             border:none; border-radius:8px;
//             padding:7px 16px; font-size:13px; font-weight:700;
//             cursor:pointer; display:flex; align-items:center; gap:6px;
//           ">
//             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a2e5a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
//               <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
//               <polyline points="7 10 12 15 17 10"/>
//               <line x1="12" y1="15" x2="12" y2="3"/>
//             </svg>
//             Download
//           </button>
//           <!-- Download all -->
//           <button id="__btn_download_all__" style="
//             background:rgba(255,255,255,0.15); color:#fff;
//             border: 1.5px solid rgba(255,255,255,0.35); border-radius:8px;
//             padding:7px 16px; font-size:13px; font-weight:700;
//             cursor:pointer;
//           ">
//             Download All
//           </button>
//           <!-- Close -->
//           <button id="__btn_close__" style="
//             background:rgba(255,255,255,0.12); color:#fff;
//             border:none; border-radius:8px;
//             width:34px; height:34px; font-size:18px;
//             cursor:pointer; display:flex; align-items:center; justify-content:center;
//           ">✕</button>
//         </div>
//       </div>

//       <!-- Navigation bar -->
//       <div style="
//         display:flex; align-items:center; justify-content:space-between; gap:14px;
//         padding: 12px 20px;
//         background: #fff;
//         border-bottom: 1.5px solid #e2e6f0;
//         flex-shrink: 0;
//       ">
//         <button id="__btn_prev__" style="
//           background:#1a2e5a; color:#fff;
//           border:none; border-radius:8px;
//           padding: 8px 20px; font-size:13px; font-weight:700;
//           cursor:pointer; display:flex; align-items:center; gap:6px;
//           opacity: 0.4;
//         " disabled>
//           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
//             <polyline points="15 18 9 12 15 6"/>
//           </svg>
//           Prev
//         </button>

//         <!-- Page dots -->
//         <div id="__page_dots__" style="display:flex; align-items:center; gap:7px;">
//         </div>

//         <button id="__btn_next__" style="
//           background:#1a2e5a; color:#fff;
//           border:none; border-radius:8px;
//           padding: 8px 20px; font-size:13px; font-weight:700;
//           cursor:pointer; display:flex; align-items:center; gap:6px;
//         ">
//           Next
//           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
//             <polyline points="9 18 15 12 9 6"/>
//           </svg>
//         </button>
//       </div>

//       <!-- Receipt iframe -->
//       <div style="flex:1; overflow-y:auto; padding:16px; background:#e8ecf4;scrollbar-width:none">
//         <iframe
//           id="__receipt_iframe__"
//           style="
//             width:100%; min-height:700px; border:none;
//             border-radius:10px;
//             box-shadow: 0 4px 24px rgba(26,46,90,0.13);
//             background:#fff;
//             display:block;
//           "
//         ></iframe>
//       </div>

//       <!-- Bottom info bar -->
//       <div style="
//         padding: 10px 20px;
//         background:#fff;
//         border-top: 1.5px solid #e2e6f0;
//         display:flex; align-items:center; justify-content:center;
//         flex-shrink:0;
//       ">
//         <span id="__page_label__" style="
//           font-size:13px; font-weight:600; color:#1a2e5a;
//           background:#edf1f8; padding:5px 18px; border-radius:20px;
//         ">
//           Receipt 1 of ${total}
//         </span>
//       </div>
//     </div>
//   `;

//   document.body.appendChild(modal);

//   const iframe = modal.querySelector("#__receipt_iframe__");
//   const btnPrev = modal.querySelector("#__btn_prev__");
//   const btnNext = modal.querySelector("#__btn_next__");
//   const btnClose = modal.querySelector("#__btn_close__");
//   const btnDownload = modal.querySelector("#__btn_download__");
//   const btnDownloadAll = modal.querySelector("#__btn_download_all__");
//   const pageLabel = modal.querySelector("#__page_label__");
//   const dotsContainer = modal.querySelector("#__page_dots__");

//   // Build dots
//   const buildDots = () => {
//     dotsContainer.innerHTML = "";
//     htmlPages.forEach((_, i) => {
//       const dot = document.createElement("button");
//       dot.style.cssText = `
//         width: ${i === currentIndex ? "24px" : "9px"};
//         height: 9px;
//         border-radius: 5px;
//         border: none;
//         background: ${i === currentIndex ? "#1a2e5a" : "#c5cde0"};
//         cursor: pointer;
//         transition: all 0.2s;
//         padding: 0;
//       `;
//       dot.title = `Receipt ${i + 1}`;
//       dot.addEventListener("click", () => {
//         currentIndex = i;
//         render();
//       });
//       dotsContainer.appendChild(dot);
//     });
//   };

//   const render = () => {
//     const page = htmlPages[currentIndex];

//     // Write to iframe
//     const doc = iframe.contentDocument || iframe.contentWindow.document;
//     doc.open();
//     doc.write(page.html);
//     doc.close();

//     // Update label
//     pageLabel.textContent = `Receipt ${currentIndex + 1} of ${total}`;

//     // Update dots
//     buildDots();

//     // Prev / Next buttons
//     btnPrev.disabled = currentIndex === 0;
//     btnPrev.style.opacity = currentIndex === 0 ? "0.4" : "1";
//     btnNext.disabled = currentIndex === total - 1;
//     btnNext.style.opacity = currentIndex === total - 1 ? "0.4" : "1";
//   };

//   btnPrev.addEventListener("click", () => {
//     if (currentIndex > 0) {
//       currentIndex--;
//       render();
//     }
//   });

//   btnNext.addEventListener("click", () => {
//     if (currentIndex < total - 1) {
//       currentIndex++;
//       render();
//     }
//   });

//   btnClose.addEventListener("click", () => modal.remove());
//   modal.addEventListener("click", (e) => {
//     if (e.target === modal) modal.remove();
//   });

//   // Keyboard navigation
//   const onKey = (e) => {
//     if (e.key === "ArrowLeft" && currentIndex > 0) {
//       currentIndex--;
//       render();
//     }
//     if (e.key === "ArrowRight" && currentIndex < total - 1) {
//       currentIndex++;
//       render();
//     }
//     if (e.key === "Escape") {
//       modal.remove();
//       document.removeEventListener("keydown", onKey);
//     }
//   };
//   document.addEventListener("keydown", onKey);

//   // Download current
//   btnDownload.addEventListener("click", async () => {
//     const page = htmlPages[currentIndex];
//     await downloadReceiptFromHTML(page.html, page.filename);
//   });

//   // Download all
//   btnDownloadAll.addEventListener("click", async () => {
//     btnDownloadAll.textContent = "Downloading...";
//     btnDownloadAll.disabled = true;
//     for (const page of htmlPages) {
//       await downloadReceiptFromHTML(page.html, page.filename);
//       await new Promise((r) => setTimeout(r, 400)); // slight delay between downloads
//     }
//     btnDownloadAll.textContent = "Download All";
//     btnDownloadAll.disabled = false;
//   });

//   render();
// };

// const downloadReceiptFromHTML = async (html, filename) => {
//   const container = document.createElement("div");
//   container.style.cssText =
//     "position:absolute;left:-9999px;top:-9999px;width:892px;background:#fff;";
//   container.innerHTML = html;
//   document.body.appendChild(container);
//   await new Promise((r) => setTimeout(r, 400));

//   const canvas = await window.html2canvas(container, {
//     scale: 2,
//     useCORS: true,
//     allowTaint: true,
//     backgroundColor: "#ffffff",
//     width: 892,
//     logging: false,
//   });
//   document.body.removeChild(container);

//   const imgData = canvas.toDataURL("image/jpeg", 0.95);
//   const imgWidth = 210;
//   const imgHeight = (canvas.height * imgWidth) / canvas.width;
//   const { jsPDF } = window.jspdf;
//   const pdf = new jsPDF("p", "mm", "a4");
//   pdf.addImage(imgData, "JPEG", 0, 0, imgWidth, imgHeight);
//   pdf.save(filename);
// };

// const buildPlaceholders = ({
//   sampleData,
//   type,
//   roc_no,
//   branch,
//   amount_type,
//   is_partial,
//   is_bulk,
//   bulk_ins_no,
//   bulk_amount_paid,
//   bulk_receipt_no,
//   bulk_cashier_comment,
// }) => {
//   console.log(sampleData, "sampleData-=-=");
//   const uploadSampleData = is_partial
//     ? sampleData
//     : sampleData?.installments?.[0];

//   const isPartialPayment = is_partial
//     ? uploadSampleData?.partial_payment?.length > 1
//       ? uploadSampleData?.partial_payment?.at(-1)
//       : uploadSampleData?.partial_payment?.[0]
//     : uploadSampleData;

//   const safeNum = (val) => {
//     const n = Number(val);
//     return isNaN(n) ? 0 : n;
//   };

//   const parseChargeValues = (val) => {
//     if (!val) return {};
//     if (typeof val === "object") return val;
//     try {
//       return JSON.parse(val);
//     } catch {
//       return {};
//     }
//   };

//   const chargeAmt =
//     sampleData?.charge_type === "Incidental Charges"
//       ? parseChargeValues(sampleData?.incidental_charge_value)
//       : sampleData?.charge_type === "Property Advocate Charges"
//         ? parseChargeValues(sampleData?.property_advocate_charge_value)
//         : parseChargeValues(sampleData?.charge_values || "{}");

//   const advocateFees =
//     safeNum(chargeAmt?.arbitration_fee) +
//     safeNum(chargeAmt?.advocate_fee) +
//     safeNum(chargeAmt?.paper_publication_fee?.total_amt);

//   const charges =
//     sampleData?.charge_type === "Incidental Charges"
//       ? safeNum(chargeAmt?.basic_amt) + safeNum(chargeAmt?.gst_amt)
//       : sampleData?.charge_type === "Property Advocate Charges"
//         ? safeNum(chargeAmt?.total_amt)
//         : sampleData?.charge_type === "Suit Charge"
//           ? advocateFees
//           : safeNum(chargeAmt?.total_amt);

//   const { min, max } = sampleData?.installment_range || {};

//   const insNo =
//     type === "upload_installment" && !is_bulk
//       ? uploadSampleData?.ins_no
//       : type === "upload_installment" && is_bulk
//         ? bulk_ins_no
//         : type === "partcial_installment"
//           ? sampleData?.ins_no
//           : min === max
//             ? min
//             : [min, max];

//   const amount = safeNum(
//     amount_type === "monthly_subscription"
//       ? type === "installment"
//         ? sampleData?.total_ins_due + sampleData?.excess_amount
//         : type === "partcial_installment"
//           ? sampleData?.ins_actual_due
//           : type === "upload_installment" && !is_bulk
//             ? uploadSampleData?.ins_actual_due + uploadSampleData?.excess_amount
//             : type === "upload_installment" && is_bulk
//               ? bulk_amount_paid
//               : is_partial
//                 ? sampleData?.ins_actual_due // ✅ multiple/partial
//                 : 0
//       : 0,
//   );

//   const getcharges = safeNum(
//     amount_type === "charges"
//       ? type === "brs charge"
//         ? sampleData?.brs_charge
//         : type === "installment"
//           ? sampleData?.total_ins_due
//           : type === "payment charge"
//             ? charges
//             : type === "upload_installment" && amount_type === "charges"
//               ? uploadSampleData?.ins_due
//               : 0
//       : 0,
//   );

//   const subAmount =
//     type === "partcial_installment" && sampleData?.partial_payment
//       ? safeNum(
//           sampleData.partial_payment.reduce(
//             (t, i) => t + safeNum(i?.amount_paid),
//             0,
//           ),
//         )
//       : type === "upload_installment" && is_partial
//         ? safeNum(
//             uploadSampleData.partial_payment.reduce(
//               (t, i) => t + safeNum(i?.amount_paid),
//               0,
//             ),
//           )
//         : is_partial && sampleData?.partial_payment // ✅ multiple/partial
//           ? safeNum(
//               sampleData.partial_payment.reduce(
//                 (t, i) => t + safeNum(i?.amount_paid),
//                 0,
//               ),
//             )
//           : 0;

//   const netAmount = safeNum(Math.abs(amount - subAmount));

//   const safeWordAmount = (() => {
//     if (amount_type === "charges" && type === "partcial_installment") {
//       return Math.max(
//         Math.round(
//           Number(sampleData?.ins_actual_due) - Number(sampleData?.ins_due) || 0,
//         ),
//         0,
//       );
//     }
//     if (
//       type === "partcial_installment" ||
//       (type === "upload_installment" && is_partial) ||
//       is_partial
//     ) {
//       return Math.max(
//         Math.round(is_partial ? isPartialPayment?.amount_paid : netAmount || 0),
//         0,
//       );
//     }
//     if (
//       type === "installment" ||
//       (type === "upload_installment" && !is_partial)
//     ) {
//       if (amount_type === "monthly_subscription")
//         return Math.max(Math.round(amount || 0), 0);
//       if (amount_type === "charges")
//         return Math.max(Math.round(getcharges || 0), 0);
//       return 0;
//     }
//     return Math.max(Math.round(getcharges || 0), 0);
//   })();

//   const amountInWords =
//     safeWordAmount > 0 ? Helpers.numberToWords(safeWordAmount) : "Zero";

//   // lastPayment = the single partialItem when called from multiple loop
//   const lastPayment = sampleData?.partial_payment?.at(-1);

//   const formatDate = (dateStr) => {
//     if (!dateStr) return "-";
//     const m = moment.utc(dateStr).local();
//     if (!m.isValid()) return "-";
//     return m.format("DD-MMM-YYYY").toLowerCase();
//   };

//   return {
//     "{{reciver_name}}":
//       lastPayment?.cashier_executive ||
//       chargeAmt?.cashier_executive ||
//       sampleData?.cashier_executive ||
//       uploadSampleData?.cashier_executive ||
//       "-",

//     "{{full_name}}":
//       sampleData?.full_name ||
//       sampleData?.subscriberName ||
//       uploadSampleData?.full_name ||
//       "-",

//     "{{roc_no}}": roc_no || sampleData?.registrationNo || "-",

//     "{{amount}}":
//       amount_type === "charges" && type === "partcial_installment"
//         ? sampleData?.ins_due
//         : type === "upload_installment" && is_partial
//           ? lastPayment?.balance_due
//           : is_partial
//             ? Number(sampleData?.ins_due) === Number(sampleData?.ins_actual_due)
//               ? 0
//               : Number(sampleData?.ins_due)
//             : 0,

//     "{{charge_amount}}": getcharges || "0",

//     "{{charge_type}}":
//       sampleData?.amount_type || sampleData?.charge_type || "-",

//     "{{receipt_no}}":
//       type === "brs charge" && sampleData?.cheque_status === "Cleared"
//         ? sampleData?.linked_receipt_no
//         : type === "upload_installment" && is_bulk
//           ? bulk_receipt_no
//           : Array.isArray(sampleData?.receipt_no)
//             ? sampleData?.receipt_no?.at(-1)
//             : lastPayment?.receipt_no || // ✅ partialItem receipt_no first
//               sampleData?.receipt_no ||
//               chargeAmt?.receipt_no ||
//               "-",

//     "{{charge_paid_date}}":
//       type === "installment"
//         ? formatDate(sampleData?.collected_on)
//         : type === "upload_installment" && !is_partial
//           ? formatDate(uploadSampleData?.ins_paid_date)
//           : type === "upload_installment" && is_partial
//             ? formatDate(isPartialPayment?.ins_paid_date)
//             : type === "partcial_installment"
//               ? formatDate(lastPayment?.ins_paid_date)
//               : type === "brs charge"
//                 ? formatDate(sampleData?.collected_date)
//                 : formatDate(
//                     lastPayment?.ins_paid_date || // ✅ partialItem paid date
//                       chargeAmt?.charge_paid_date ||
//                       sampleData?.charge_paid_date,
//                   ),

//     "{{charge_amount_fixed}}": amount.toFixed(2),

//     "{{mode_of_payment}}":
//       (type === "partcial_installment"
//         ? lastPayment?.mode_of_payment
//         : type === "brs charge"
//           ? sampleData?.payment_mode
//           : chargeAmt?.mode_of_payment || sampleData?.mode_of_payment) ||
//       lastPayment?.mode_of_payment || // ✅ partialItem mode
//       isPartialPayment?.mode_of_payment ||
//       uploadSampleData?.mode_of_payment ||
//       "-",

//     "{{branch}}": branch || "-",

//     "{{ticket_no}}":
//       sampleData?.lot_no ||
//       sampleData?.subscriberNo ||
//       uploadSampleData?.lot_no ||
//       "-",

//     "{{chit_id}}":
//       sampleData?.chit_id ||
//       sampleData?.groupNo ||
//       uploadSampleData?.chit_id ||
//       "-",

//     "{{installment_no}}":
//       amount_type === "charges" &&
//       (type === "upload_installment" || (min === 0 && max === 0))
//         ? 0
//         : insNo || sampleData?.ins_no || "-",

//     "{{amount_in_words}}": amountInWords,

//     "{{amount_recived}}":
//       amount_type === "charges" && type === "partcial_installment"
//         ? Number(sampleData?.ins_actual_due || 0) -
//           Number(sampleData?.ins_due || 0)
//         : type === "upload_installment" && is_bulk
//           ? bulk_amount_paid
//           : amount_type === "monthly_subscription" &&
//               type === "upload_installment"
//             ? is_partial
//               ? Number(lastPayment?.amount_paid || 0)
//               : netAmount
//             : getcharges,

//     // is_partial
//     // ? isPartialPayment?.amount_paid
//     // : amount_type === "charges" && type === "partcial_installment"
//     //   ? Number(sampleData?.ins_actual_due) - Number(sampleData?.ins_due)
//     //   : type === "upload_installment" && is_bulk
//     //     ? bulk_amount_paid
//     //     : netAmount,

//     "{{remarks}}":
//       type === "upload_installment" && is_bulk
//         ? bulk_cashier_comment
//         : lastPayment?.cashier_comment || // ✅ partialItem comment first
//           sampleData?.cashier_comment ||
//           uploadSampleData?.cashier_comment ||
//           "-",

//     "{{cheque_trans_date}}":
//       (type === "partcial_installment"
//         ? formatDate(lastPayment?.payment_type?.["cheque-trans_date"])
//         : type === "brs charge"
//           ? formatDate(sampleData?.payment_details?.["cheque-trans_date"])
//           : formatDate(
//               lastPayment?.payment_type?.["cheque-trans_date"] || // ✅ partialItem
//                 chargeAmt?.payment_type?.["cheque-trans_date"] ||
//                 sampleData?.payment_type?.["cheque-trans_date"] ||
//                 isPartialPayment?.payment_type?.["cheque-trans_date"],
//             )) || "-",

//     "{{cheque_trans_no}}":
//       (type === "partcial_installment"
//         ? lastPayment?.payment_type?.["cheque-trans_no"]
//         : type === "brs charge"
//           ? sampleData?.payment_details?.["cheque-trans_no"]
//           : lastPayment?.payment_type?.["cheque-trans_no"] || // ✅ partialItem
//             chargeAmt?.payment_type?.["cheque-trans_no"] ||
//             sampleData?.payment_type?.["cheque-trans_no"]) ||
//       isPartialPayment?.payment_type?.["cheque-trans_no"] ||
//       "-",

//     "{{deposit_bank}}":
//       (type === "partcial_installment"
//         ? lastPayment?.payment_type?.deposit_bank
//         : type === "brs charge"
//           ? sampleData?.payment_details?.deposit_bank
//           : lastPayment?.payment_type?.deposit_bank || // ✅ partialItem
//             chargeAmt?.payment_type?.deposit_bank ||
//             sampleData?.payment_type?.deposit_bank) ||
//       isPartialPayment?.payment_type?.deposit_bank ||
//       "-",

//     "{{currents_due}}":
//       amount_type === "monthly_subscription" && is_partial
//         ? sampleData?.ins_actual_due // ✅ from parent sampleData
//         : amount_type === "monthly_subscription" && !is_partial
//           ? safeNum(sampleData?.installments?.[0]?.ins_due) ||
//             safeNum(sampleData?.ins_due || sampleData?.subscription)
//           : type === "upload_installment" && is_partial
//             ? sampleData?.partial_payment?.at(-1)?.balance_due
//             : amount_type === "charges" && type === "partcial_installment"
//               ? sampleData?.ins_actual_due
//               : 0,

//     "{{sub_amount_paid}}": netAmount,
//   };
// };

// const buildReceiptHTML = (placeholders) => {
//   let html = `
// <!DOCTYPE html>
// <html>
// <head>
// <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"/>
// <meta charset="UTF-8"/>
// <style>
//   * { margin:0; padding:0; box-sizing:border-box; }
//   body { font-family:'Segoe UI',Arial,sans-serif; width:100%; padding:16px; }
//   .receipt-wrapper { border:1.5px solid #c8ccd8; border-radius:14px; overflow:hidden; background:#ffffff; box-shadow:0 4px 20px rgba(26,46,90,0.12); }
//   .header { padding:18px 28px 14px 28px; display:flex; align-items:center; gap:18px; background:#ffffff; }
//   .logo-wrap { display:flex; flex-direction:column; align-items:center; gap:5px; flex-shrink:0; }
//   .logo-circle { display:flex; align-items:center; justify-content:center; background:#fff; position:relative; left:1rem; top:-0.5rem; }
//   .logo-circle img { width:100px; height:90px; object-fit:contain; color:#1a2e5a; margin-top:18px; }
//   .header-info { flex:1; text-align:center; position:relative; right:4rem; }
//   .header-info h1 { font-size:21px; font-weight:600; color:#1a2e5a; letter-spacing:0.2px; line-height:1.2; }
//   .header-info .address { display:flex; justify-content:center; margin-top:5px; font-size:12.5px; color:#1a2e5a; font-weight:500; }
//   .header-divider { font-size:13px; color:#1a2e5a; letter-spacing:5px; margin-top:7px; }
//   .receipt-banner { display:flex; align-items:center; justify-content:space-between; background:#ffffff; margin-top:-35px; margin-left:4rem; }
//   .banner-left { width:130px; }
//   .receipt-badge { background:#1a2e5a; color:#ffffff; font-size:17px; font-weight:600; letter-spacing:4px; padding:6px 8px 10px 15px; border-radius:30px; margin-left:3px; }
//   .receipt-no-box { margin-right:5rem; }
//   .receipt-no-box .label { font-size:13px; font-weight:700; color:#1a2e5a; text-transform:uppercase; letter-spacing:1px; margin-top:3px; }
//   .receipt-no-box .number { font-size:16px; font-weight:600; color:#1a2e5a; margin-left:2px; }
//   .form-info { display:flex; align-items:center; gap:16px; padding:10px 28px; background:#ffffff; }
//   .form-info-box { border:1px solid #c8ccd8; border-radius:6px; background:#edf1f8; padding:8px 14px; display:inline-flex; flex-direction:column; gap:5px; width:320px; }
//   .form-info-row { display:flex; gap:8px; align-items:center; white-space:nowrap; }
//   .form-info-row .key { font-size:11.5px; font-weight:700; color:#1a2e5a; min-width:72px; }
//   .form-info-row .val { font-size:10.5px; color:#1a2e5a; font-weight:500; }
//   .legal-text { padding:6px 6px; font-size:12px; color:#000; line-height:1.3; text-align:center; background:#fff; letter-spacing:0.5px; }
//   .data-section { display:flex; margin:16px 24px 0 24px; border:1.5px solid #d0d4e4; border-radius:10px; overflow:hidden; background:#fff; }
//   .data-col { flex:1; padding:2px 0; }
//   .data-col-divider { width:1.5px; background:#d0d4e4; }
//   .data-row { display:flex; align-items:center; padding:9px 16px; border-bottom:1px solid #eef0f8; gap:10px; }
//   .data-row:last-child { border-bottom:none; }
//   .data-icon { width:40px; height:40px; border-radius:10px; background:#1a2e5a; display:flex; align-items:center; justify-content:center; color:#fff; font-size:16px; }
//   .data-icon i { color:#fff; }
//   .data-key { font-size:12px; font-weight:700; color:#1a2e5a; min-width:150px; flex-shrink:0; }
//   .data-val { font-size:12px; color:#333; font-weight:500; flex:1; }
//   .cheque-note { text-align:center; padding:5px 5px; }
//   .cheque-note-inner { border:1px solid #c8ccd8; border-radius:15px; padding:2px 12px; display:inline-flex; align-items:center; gap:7px; font-size:12px; color:#444; font-weight:600; }
//   .cheque-note-icon { background:#fff; width:30px; height:30px; display:flex; align-items:center; justify-content:center; border-radius:50%; flex-shrink:0; margin-top:4px; }
//   .cheque-note-text { color:#1a2e5a; font-size:12px; margin-left:-8px; }
//   .amount-bar { display:flex; align-items:stretch; margin:4px 24px 12px 24px; border-radius:10px; overflow:hidden; border:1.5px solid #d0d4e4; height:50px; }
//   .amount-label { background:#1a2e5a; color:#ffffff; font-size:13px; font-weight:600; letter-spacing:2px; padding:0 20px; min-width:175px; text-align:center; display:flex; align-items:center; justify-content:center; text-transform:uppercase; }
//   .amount-value { flex:1; background:#f7f8fc; font-size:30px; font-weight:600; color:#1a2e5a; text-align:center; padding:15px 20px; display:flex; align-items:center; justify-content:center; }
//   .amount-thanks { background:#f7f8fc; border-left:1.5px solid #d0d4e4; padding:14px 20px; display:flex; align-items:center; gap:12px; min-width:175px; }
//   .rupee-wreath { width:48px; height:48px; position:relative; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
//   .thanks-text { font-size:14px; font-weight:800; color:#1a2e5a; line-height:1.3; }
//   .thanks-sub { font-size:11px; color:#1a2e5a; font-weight:400; }
//   .notes-section { margin:0 24px 16px 24px; border:1.5px solid #d0d4e4; border-radius:10px; padding:14px 18px; background:#fafbfd; }
//   .notes-system { font-size:11.5px; color:#000; margin-bottom:10px; font-style:italic; }
//   .notes-title { font-size:12.5px; font-weight:800; color:#1a2e5a; margin-bottom:9px; }
//   .note-item { display:flex; gap:10px; margin-bottom:8px; align-items:flex-start; }
//   .note-item:last-child { margin-bottom:0; }
//   .note-num { background:#1a2e5a; color:#fff; border-radius:50%; width:20px; height:20px; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:700; flex-shrink:0; margin-top:1px; }
//   .note-text { font-size:11.5px; color:#000; line-height:1.55; }
//   .footer { border-top:2.5px solid #1a2e5a; padding:10px 28px; display:flex; align-items:center; justify-content:center; gap:10px; background:#fff; }
//   .footer-line { flex:1; height:1px; background:#1a2e5a; opacity:0.25; }
//   .footer-text { font-size:12px; font-weight:800; color:#1a2e5a; letter-spacing:2px; text-transform:uppercase; }
// </style>
// </head>
// <body>
// <div class="receipt-wrapper">
//   <div class="header">
//     <div class="logo-wrap">
//       <div class="logo-circle">
//         <img src="${logoImg}"/>
//       </div>
//     </div>
//     <div class="header-info">
//       <h1>THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD</h1>
//       <div class="address">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001</div>
//       <div class="header-divider">
//         <svg width="320" height="16" viewBox="0 0 320 16" xmlns="http://www.w3.org/2000/svg">
//           <line x1="0" y1="8" x2="145" y2="8" stroke="#1a2e5a" stroke-width="0.8"/>
//           <circle cx="152" cy="8" r="2.5" fill="#1a2e5a"/>
//           <circle cx="160" cy="8" r="2.5" fill="#1a2e5a"/>
//           <circle cx="168" cy="8" r="2.5" fill="#1a2e5a"/>
//           <line x1="175" y1="8" x2="320" y2="8" stroke="#1a2e5a" stroke-width="0.8"/>
//         </svg>
//       </div>
//     </div>
//   </div>

//   <div class="receipt-banner">
//     <div class="banner-left"></div>
//     <div class="receipt-badge">RECEIPT</div>
//     <div class="receipt-no-box">
//       <div class="label">Receipt No:</div>
//       <div class="number">{{receipt_no}}</div>
//     </div>
//   </div>

//   <div class="form-info">
//     <div class="form-info-box">
//       <div class="form-info-row"><span class="key">FORM No.</span><span class="val">IX/XVI</span></div>
//       <div class="form-info-row"><span class="key">TN GST No</span><span class="val">33AAACT2594F1ZH</span></div>
//     </div>
//     <div style="flex:1;"></div>
//     <div class="form-info-box">
//       <div class="form-info-row"><span class="key">CIN</span><span class="val">U65991TN1947PLC001646</span></div>
//       <div class="form-info-row"><span class="key">PDY GST No</span><span class="val">34AAACT2594F1ZF</span></div>
//     </div>
//   </div>

//   <div class="legal-text">
//     Receipt Book to be maintained under Sec. 23 of the Central Chit Funds Act 40 of 1982
//     Sec. 15 of the Pondicherry <br/> Chit Funds Act 18 of 1966 (See Rule 25 of the Tamil Nadu
//     Chit Funds Rules, 1984 / Rule 25 of the Pondicherry <br/> Chit Funds Rules 1986 and Rule 23
//     of the Pondicherry Chit Funds Rules 1967).
//   </div>

//   <div class="data-section">
//     <div class="data-col">
//       <div class="data-row"><div class="data-icon"><i class="fa-solid fa-file-lines"></i></div><span class="data-key">Chit Agreement No</span><span class="data-val">{{roc_no}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-regular fa-user"></i></div><span class="data-key">Received From</span><span class="data-val">{{full_name}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-solid fa-table-cells-large"></i></div><span class="data-key">Installment Number</span><span class="data-val">{{installment_no}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-regular fa-building"></i></div><span class="data-key">Chit ID</span><span class="data-val">{{chit_id}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-regular fa-image"></i></div><span class="data-key">Ticket Number</span><span class="data-val">{{ticket_no}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-solid fa-indian-rupee-sign"></i></div><span class="data-key">Mode of Pay</span><span class="data-val">{{mode_of_payment}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-regular fa-calendar"></i></div><span class="data-key">Cheque Number</span><span class="data-val">{{cheque_trans_no}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-regular fa-calendar-days"></i></div><span class="data-key">Date on Cheque</span><span class="data-val">{{cheque_trans_date}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-regular fa-credit-card"></i></div><span class="data-key">Bank Name</span><span class="data-val">{{deposit_bank}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-regular fa-user"></i></div><span class="data-key">Received By</span><span class="data-val">{{reciver_name}}</span></div>
//     </div>
//     <div class="data-col-divider"></div>
//     <div class="data-col">
//       <div class="data-row"><div class="data-icon"><i class="fa-regular fa-rectangle-list"></i></div><span class="data-key">Transaction Date</span><span class="data-val">{{charge_paid_date}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-regular fa-house"></i></div><span class="data-key">Branch</span><span class="data-val">{{branch}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-solid fa-indian-rupee-sign"></i></div><span class="data-key">Current Sub. Due</span><span class="data-val">{{currents_due}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-solid fa-indian-rupee-sign"></i></div><span class="data-key">Total Due</span><span class="data-val">{{amount}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-solid fa-indian-rupee-sign"></i></div><span class="data-key">Sub. Amount Paid</span><span class="data-val">{{sub_amount_paid}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-solid fa-a"></i></div><span class="data-key">Amount in Words</span><span class="data-val">{{amount_in_words}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-regular fa-credit-card"></i></div><span class="data-key">Other Payments</span><span class="data-val">{{charge_amount}}</span></div>
//       <div class="data-row"><div class="data-icon"><i class="fa-solid fa-pen"></i></div><span class="data-key">Remarks</span><span class="data-val">{{remarks}}</span></div>
//     </div>
//   </div>

//   <div class="cheque-note">
//     <div class="cheque-note-inner">
//       <span class="cheque-note-icon"><i class="fa-solid fa-lock" style="color:#1a2e5a;font-size:15px;margin-bottom:5px;"></i></span>
//       <span class="cheque-note-text">(Cheques are subject to realization)</span>
//     </div>
//   </div>

//   <div class="amount-bar">
//     <div class="amount-label">AMOUNT RECEIVED</div>
//     <div class="amount-value">₹ {{amount_recived}} /-</div>
//     <div class="amount-thanks">
//       <div class="rupee-wreath">
//         <img style="width:50px;height:50px;" src="${rupeeImg}"/>
//       </div>
//       <div>
//         <div class="thanks-text">Thank You!</div>
//         <div class="thanks-sub">For your continued trust</div>
//       </div>
//     </div>
//   </div>

//   <div class="notes-section">
//     <div class="notes-system">* This is a MFC system generated receipt and hence does not require signature or seal.</div>
//     <div class="notes-title">Note :</div>
//     <div class="note-item"><div class="note-num">1</div><div class="note-text">This receipt is given without prejudice to the rights and claims of the Corporation.</div></div>
//     <div class="note-item"><div class="note-num">2</div><div class="note-text">If the amount is paid by the subscriber towards respective chit group after the auction date, the Corporation will not be liable to pay the dividend to such defaulted payment.</div></div>
//     <div class="note-item"><div class="note-num">3</div><div class="note-text">No dividend shall be credited to those whose instrument are realised after due date, since the date of realization of instruments is the date of payment, under the provision of Chit Agreement.</div></div>
//   </div>

//   <div class="footer">
//     <div class="footer-line"></div>
//     <div class="footer-text">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</div>
//     <div class="footer-line"></div>
//   </div>
// </div>
// </body>
// </html>`;

//   for (const [key, value] of Object.entries(placeholders)) {
//     html = html.replace(
//       new RegExp(key.replace(/[{}]/g, "\\$&"), "g"),
//       String(value ?? "-"),
//     );
//   }
//   return html;
// };

// export const collectionReceiptPDF = async (sampleData, option = {}) => {
//   const {
//     type,
//     roc_no,
//     branch,
//     receipt_no,
//     amount_type = "charges",
//     collect = false,
//     is_partial,
//     bulk_ins_no,
//     bulk_amount_paid,
//     bulk_receipt_no,
//     bulk_cashier_comment,
//     is_bulk,
//     multiple = false,
//     amount_paid,
//   } = option;

//   if (multiple && sampleData?.partial_payment?.length > 0) {
//     // Load libraries once up-front
//     const loadScript = (src) =>
//       new Promise((resolve, reject) => {
//         if (document.querySelector(`script[src="${src}"]`)) {
//           resolve();
//           return;
//         }
//         const s = document.createElement("script");
//         s.src = src;
//         s.onload = resolve;
//         s.onerror = reject;
//         document.head.appendChild(s);
//       });

//     await loadScript(
//       "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
//     );
//     await loadScript(
//       "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
//     );
//     await new Promise((r) => setTimeout(r, 200));

//     const htmlPages = sampleData.partial_payment.map((partialItem, idx) => {
//       // Merge parent data + this item's own fields
//       const singleData = {
//         ...sampleData,
//         mode_of_payment: partialItem?.mode_of_payment,
//         receipt_no: partialItem?.receipt_no,
//         cashier_executive: partialItem?.cashier_executive,
//         cashier_comment: partialItem?.cashier_comment,
//         partial_payment: [partialItem], // single-item array so at(-1) = this item
//       };

//       const placeholders = buildPlaceholders({
//         sampleData: singleData,
//         type,
//         roc_no,
//         branch,
//         amount_type: "monthly_subscription", // force correct amount path
//         is_partial: true,
//         is_bulk,
//         bulk_ins_no,
//         bulk_amount_paid,
//         bulk_receipt_no,
//         bulk_cashier_comment,
//         amount_paid,
//       });

//       const html = buildReceiptHTML(placeholders);
//       const filename = `${partialItem?.receipt_no || `receipt_${idx + 1}`}.pdf`;

//       return { html, filename, index: idx, partialItem };
//     });

//     // Show modal with next/prev
//     showReceiptViewerModal(htmlPages);

//     return { success: true, multiple: true, total: htmlPages.length };
//   }
//   const placeholders = buildPlaceholders({
//     sampleData,
//     type,
//     roc_no,
//     branch,
//     amount_type,
//     is_partial,
//     is_bulk,
//     bulk_ins_no,
//     bulk_amount_paid,
//     bulk_receipt_no,
//     bulk_cashier_comment,
//     amount_paid,
//   });

//   const getReceiptHTML = () => buildReceiptHTML(placeholders);

//   try {
//     const loadScript = (src) =>
//       new Promise((resolve, reject) => {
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

//     await loadScript(
//       "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
//     );
//     await loadScript(
//       "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
//     );
//     await new Promise((resolve) => setTimeout(resolve, 200));

//     if (!window.html2canvas || !window.jspdf)
//       throw new Error("Required libraries failed to load");

//     const container = document.createElement("div");
//     container.style.cssText =
//       "position:absolute;left:-9999px;top:-9999px;width:892px;background:#fff;";
//     container.innerHTML = getReceiptHTML();
//     document.body.appendChild(container);

//     await new Promise((resolve) => setTimeout(resolve, 500));

//     const canvas = await window.html2canvas(container, {
//       scale: 2,
//       useCORS: true,
//       allowTaint: true,
//       backgroundColor: "#ffffff",
//       width: 892,
//       logging: false,
//     });

//     document.body.removeChild(container);

//     const imgData = canvas.toDataURL("image/jpeg", 0.95);
//     const imgWidth = 210;
//     const imgHeight = (canvas.height * imgWidth) / canvas.width;
//     const { jsPDF } = window.jspdf;
//     const pdf = new jsPDF("p", "mm", "a4");
//     pdf.addImage(imgData, "JPEG", 0, 0, imgWidth, imgHeight);

//     const { min, max } = sampleData?.installment_range || {};
//     const lastPayment = sampleData?.partial_payment?.at(-1);

//     const filename = collect
//       ? `${receipt_no}.pdf`
//       : sampleData?.incidental_charge_value
//         ? `${sampleData?.incidental_charge_value?.receipt_no}.pdf`
//         : sampleData?.property_advocate_charge_value
//           ? `${sampleData?.property_advocate_charge_value?.receipt_no}.pdf`
//           : amount_type === "charges" && sampleData?.indiv_charge_status
//             ? `${sampleData?.receipt_no?.at(-1)}.pdf`
//             : amount_type === "charges" && sampleData?.brs_id
//               ? `${sampleData?.receipt_no}.pdf`
//               : amount_type === "charges" && min == 0 && max == 0
//                 ? `${sampleData?.receipt_no?.at(-1)}.pdf`
//                 : is_bulk
//                   ? bulk_receipt_no
//                   : amount_type === "charges"
//                     ? `${lastPayment?.receipt_no}.pdf`
//                     : `${sampleData?.receipt_no || lastPayment?.receipt_no}.pdf`;

//     const pdfBlob = pdf.output("blob");

//     if (collect) {
//       const formData = new FormData();
//       formData.append("receipt_file", pdfBlob, filename);
//       const response = await instance.post("/uploadReceipt", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       return { success: true, uploaded: true, response: response.data };
//     } else {
//       if (option?.returnBlob) {
//         return { success: true, blob: pdf.output("blob"), filename };
//       }
//       pdf.save(filename);
//       return { success: true, downloaded: true, filename };
//     }
//   } catch (error) {
//     console.error("Error generating PDF:", error);
//     return { success: false, error: error.message };
//   }
// };
