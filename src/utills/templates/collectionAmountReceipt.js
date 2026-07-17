import moment from "moment";
import Helpers from "../Helpers";
import instance from "../instance";
import { getApiBaseUrl } from "../apiConfig";
import logoImg from "../../components/assets/Images/receipt-logo.png";
import rupeeImg from "../../components/assets/Images/img1.png";

export const collectionReceiptPDF = async (sampleData, option = {}) => {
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

  const currentInsNo =
    sampleData?.ins_no ?? sampleData?.installment_range?.min ?? "-";
  const isPartial =
    sampleData?.partial_payment?.reduce(
      (acc, item) => acc + Number(item.amount_paid),
      0,
    ) || 0;
  const dueAmount = Number(sampleData?.ins_actual_due);
  const expectedAmount = Boolean(isPartial)
    ? Number(sampleData?.ins_due) + isPartial
    : Number(sampleData?.ins_due);
  const isOverdue =
    currentInsNo > 1 &&
    (dueAmount < expectedAmount || sampleData?.installments?.[0]?.ins_dividend);
  const getInstallmentDisplay = () => {
    if (sampleData?.is_bulk) {
      const { min, max } = sampleData?.installment_range || {};
      return min != null && max != null
        ? min === max
          ? String(min)
          : `${min} - ${max}`
        : "-";
    }
    if (is_bulk){
      return String(bulk_ins_no)
    }
    if (sampleData?.substitute_application && isOverdue) {
      return `1 - ${currentInsNo}`;
    }

    return currentInsNo;
  };

  const installmentDisplay = getInstallmentDisplay();

  const uploadSampleData = is_partial
    ? sampleData
    : sampleData?.installments?.[0];

  const partialList =
    sampleData?.partial_payment || uploadSampleData?.partial_payment || [];

  const lastPartial = partialList.at(-1);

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
    sampleData?.partial_payment?.[sampleData.partial_payment.length - 1];

  const previousPayment =
    partialPayments.length > 1
      ? partialPayments[partialPayments.length - 2]
      : null;

  const isBulkDues = sampleData?.installments?.reduce(
    (acc, item) => acc + Number(item.ins_due),
    0,
  );

  // ─────────────────────────────────────────────────────────────────
  const currentDues = (() => {
    if (
      Array.isArray(sampleData?.installments) &&
      sampleData.installments.length > 0
    ) {
      const totalInsDue = sampleData.installments.reduce(
        (sum, item) => sum + Number(item?.ins_due || 0),
        0,
      );
      return totalInsDue;
    }

    // ✅ Partial Payment
    if (!currentPayment) {
      return Number(sampleData?.ins_due || 0);
    }

    if (!previousPayment) {
      return (
        Number(currentPayment.amount_paid || 0) +
        Number(currentPayment.balance_due || 0)
      );
    }

    return Number(previousPayment.balance_due || 0);
  })();

  const totalDues = (() => {
    if (amount_type === "monthly_subscription" && currentPayment) {
      return Number(currentPayment.balance_due || 0);
    }
    if (amount_type === "monthly_subscription") {
      return null;
    }
    if (currentPayment) {
      return Number(currentPayment.balance_due || 0);
    }
    return Number(sampleData?.ins_due || 0);
  })();

  const hasPartial =
    Array.isArray(sampleData?.partial_payment) &&
    sampleData.partial_payment.length > 0;

  const lastPayment = sampleData?.partial_payment?.at(-1);

  const excessAmount =
    Number(sampleData?.excess_amount) ||
    Number(lastPayment?.excess_amount) ||
    0;

  const parseChargeValues = (val) => {
    if (!val) return {};
    if (typeof val === "object") return val;
    try {
      return JSON.parse(val);
    } catch {
      return {};
    }
  };

  const isChargeTypeView = [
    "Incidental Charges",
    "Property Advocate Charges",
  ].includes(sampleData?.charge_type);

  const installmentAppFees =
    installmentDisplay === 0 || uploadSampleData?.ins_no == 0
      ? sampleData?.replacement_for_transfer
        ? "Transfer Fees"
        : "Application Fees"
      : "-";

  const applicantFees =
    ["Transfer Fees", "Application Fees"].includes(sampleData?.charge_type) ||
    installmentDisplay === 0 ||
    uploadSampleData?.ins_no == 0;

  const isChargeType = ["Notice Charge", "Suit Charge"].includes(
    sampleData?.charge_type,
  );

  const chargeValues =
    typeof sampleData?.charge_values === "string"
      ? JSON.parse(sampleData.charge_values)
      : sampleData?.charge_values || {};

  const getHalfGST = (gstAmt, taxAmt) => {
    if (
      gstAmt !== null &&
      gstAmt !== undefined &&
      gstAmt !== "" &&
      !isNaN(Number(gstAmt))
    ) {
      return Number(gstAmt) / 2;
    }

    return Number(taxAmt || 0);
  };

  let chargeData = {};
  if (
    (installmentDisplay === 0 || uploadSampleData?.ins_no == 0) &&
    !sampleData?.replacement_for_transfer
  ) {
    chargeData = {
      basic_amt: Number(sampleData?.group_fee_amt || 0),
      cgst_amt: getHalfGST(
        sampleData?.group_gst_amt,
        sampleData?.group_cgst_amt,
      ),
      sgst_amt: getHalfGST(
        sampleData?.group_gst_amt,
        sampleData?.group_sgst_amt,
      ),
      igst_amt: Number(sampleData?.group_igst_amt || 0),
      total_amt:
        Number(sampleData?.group_fee_amt || 0) +
        Number(sampleData?.group_gst_amt || 0),
    };
  } else if (
    (installmentDisplay === 0 || uploadSampleData?.ins_no == 0) &&
    sampleData?.replacement_for_transfer
  ) {
    chargeData = {
      basic_amt: Number(sampleData?.transfer_fee_amt || 0),
      cgst_amt: getHalfGST(
        sampleData?.transfer_gst_amt,
        sampleData?.transfer_cgst_amt,
      ),
      sgst_amt: getHalfGST(
        sampleData?.transfer_gst_amt,
        sampleData?.transfer_sgst_amt,
      ),
      igst_amt: Number(sampleData?.transfer_igst_amt || 0),
      total_amt:
        Number(sampleData?.transfer_fee_amt || 0) +
        Number(sampleData?.transfer_gst_amt || 0),
    };
  } else {
    switch (sampleData?.charge_type) {
      case "Application Fees":
        chargeData = {
          basic_amt: Number(sampleData?.group_fee_amt || 0),
          cgst_amt: getHalfGST(
            sampleData?.group_gst_amt,
            sampleData?.group_cgst_amt,
          ),
          sgst_amt: getHalfGST(
            sampleData?.group_gst_amt,
            sampleData?.group_sgst_amt,
          ),
          igst_amt: Number(sampleData?.group_igst_amt || 0),
          total_amt:
            Number(sampleData?.group_fee_amt) +
            (Number(sampleData?.group_gst_amt) > 0
              ? Number(sampleData?.group_gst_amt)
              : Number(sampleData?.group_igst_amt)),
        };
        break;

      case "Transfer Fees":
        chargeData = {
          basic_amt: Number(sampleData?.transfer_fee_amt || 0),
          cgst_amt: getHalfGST(
            sampleData?.transfer_gst_amt,
            sampleData?.transfer_cgst_amt,
          ),
          sgst_amt: getHalfGST(
            sampleData?.transfer_gst_amt,
            sampleData?.transfer_sgst_amt,
          ),
          igst_amt: Number(sampleData?.transfer_igst_amt || 0),
          total_amt:
            Number(sampleData?.transfer_fee_amt || 0) +
            (Number(sampleData?.transfer_gst_amt) > 0
              ? Number(sampleData?.transfer_gst_amt)
              : Number(sampleData?.transfer_igst_amt || 0)),
        };
        break;

      case "Notice Charge":
        chargeData = {
          basic_amt: Number(chargeValues?.basic_amt || 0),
          // cgst_amt: Number(chargeValues?.cgst_amt || 0),
          // sgst_amt: Number(chargeValues?.sgst_amt || 0),
          // igst_amt: Number(chargeValues?.igst_amt || 0),
          total_amt: Number(chargeValues?.basic_amt || 0),
        };
        break;

      case "Suit Charge":
        chargeData = {
          basic_amt: Number(
            chargeValues?.paper_publication_fee?.basic_amt || 0,
          ),
          // cgst_amt: Number(
          //   chargeValues?.paper_publication_fee?.cgst_amt || 0
          // ),
          // sgst_amt: Number(
          //   chargeValues?.paper_publication_fee?.sgst_amt || 0
          // ),
          // igst_amt: Number(
          //   chargeValues?.paper_publication_fee?.igst_amt || 0
          // ),
          total_amt: Number(chargeValues?.basic_amt || 0),
        };
        break;

      case "Incidental Charges":
        chargeData = {
          basic_amt: Number(
            sampleData?.incidental_charge_value?.basic_amt || 0,
          ),
          cgst_amt: getHalfGST(
            sampleData?.incidental_charge_value?.gst_amt,
            sampleData?.incidental_charge_value?.cgst_amt,
          ),
          sgst_amt: getHalfGST(
            sampleData?.incidental_charge_value?.gst_amt,
            sampleData?.incidental_charge_value?.sgst_amt,
          ),
          igst_amt: Number(sampleData?.incidental_charge_value?.igst_amt || 0),
          total_amt:
            Number(sampleData?.incidental_charge_value?.basic_amt || 0) +
            (Number(sampleData?.incidental_charge_value?.gst_amt || 0) > 0
              ? Number(sampleData?.incidental_charge_value?.gst_amt || 0)
              : Number(sampleData?.incidental_charge_value?.igst_amt || 0)),
        };
        break;

      case "Property Advocate Charges":
        chargeData = {
          basic_amt: Number(
            sampleData?.property_advocate_charge_value?.basic_amt || 0,
          ),
          cgst_amt: getHalfGST(
            sampleData?.property_advocate_charge_value?.gst_amt,
            sampleData?.property_advocate_charge_value?.cgst_amt,
          ),
          sgst_amt: getHalfGST(
            sampleData?.property_advocate_charge_value?.gst_amt,
            sampleData?.property_advocate_charge_value?.sgst_amt,
          ),
          igst_amt: Number(
            sampleData?.property_advocate_charge_value?.igst_amt || 0,
          ),
          total_amt:
            Number(sampleData?.property_advocate_charge_value?.basic_amt || 0) +
            (Number(sampleData?.property_advocate_charge_value?.gst_amt) > 0
              ? Number(sampleData?.property_advocate_charge_value?.gst_amt)
              : Number(sampleData?.property_advocate_charge_value?.igst_amt)),
        };
        break;

      default:
        chargeData = {
          basic_amt: 0,
          cgst_amt: 0,
          sgst_amt: 0,
          igst_amt: 0,
          total_amt: 0,
        };
    }
  }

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
  const bulkInsNum = min === max ? min : `${min} - ${max}`;  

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

  const netAmount = safeNum(Math.abs(amount - subAmount));

  // ─────────────────────────────────────────────────────────────────
  const subAmountPaid = (() => {
    if (
      Array.isArray(sampleData?.installments) &&
      sampleData.installments.length > 0
    ) {
      const totalInsDue = sampleData.installments.reduce(
        (sum, item) => sum + Number(item?.ins_due || 0),
        0,
      );
      const lastExcess = Number(
        sampleData.installments.at(-1)?.excess_amount ||
          sampleData?.excess_amount ||
          0,
      );
      return totalInsDue + lastExcess;
    }

    // ✅ Scenario 2: Collect + Partial Payment
    if (collect && sampleData?.partial_payment?.length) {
      const lastPartialItem = sampleData.partial_payment.at(-1);
      return (
        Number(lastPartialItem?.amount_paid || 0) +
        Number(lastPartialItem?.excess_amount || 0)
      );
    }

    // ✅ Scenario 3: Existing Partial (preview/print)
    if (hasPartial && lastPayment) {
      return (
        Number(lastPayment?.amount_paid || 0) +
        Number(lastPayment?.excess_amount || 0)
      );
    }

    // ✅ Scenario 4: Normal Collection / Preview & Print
    if (amount_type === "monthly_subscription") {
      return (
        Number(sampleData?.ins_due || 0) +
        Number(sampleData?.excess_amount || 0)
      );
    }

    // Charges
    if (amount_type === "charges") {
      switch (sampleData?.charge_type) {
        case "Notice Charge":
          return Number(chargeValues?.total_amt || 0);
        case "Suit Charge":
          return Number(chargeValues?.paper_publication_fee?.total_amt || 0);
        case "Incidental Charges":
          return Number(sampleData?.incidental_charge_value?.total_amt || 0);
        case "Property Advocate Charges":
          return Number(
            sampleData?.property_advocate_charge_value?.total_amt || 0,
          );
        default:
          return Number(sampleData?.charge_amount || sampleData?.ins_due || 0);
      }
    }
    return 0;
  })();

  const amountInWords = isChargeTypeView
    ? Helpers.numberToWords(Number(chargeData?.total_amt || 0))
    : isChargeType
      ? Helpers.numberToWords(Number(charges || 0))
      : subAmountPaid > 0
        ? Helpers.numberToWords(subAmountPaid)
        : "Zero";

  //   const amountInWords = (() => {
  //   // ✅ Collect + Application Fees
  //   if (
  //     collect &&
  //     uploadSampleData?.charge_type === "Application Fees"
  //   ) {
  //     return Helpers.numberToWords(
  //       Number(uploadSampleData?.ins_due || 0)
  //     );
  //   }

  //   if (isChargeTypeView) {
  //     return Helpers.numberToWords(Number(chargeData?.total_amt || 0));
  //   }

  //   if (isChargeType) {
  //     return Helpers.numberToWords(Number(charges || 0));
  //   }

  //   if (subAmountPaid > 0) {
  //     return Helpers.numberToWords(Number(subAmountPaid));
  //   }

  //   return "Zero";
  // })();

  const isPartialPaymentData = sampleData?.partial_payment?.length > 0;

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";

    let m;

    if (moment(dateStr, "DD-MM-YYYY", true).isValid()) {
      m = moment(dateStr, "DD-MM-YYYY");
    } else {
      m = moment.utc(dateStr).local();
    }

    if (!m.isValid()) return "-";

    return m.format("DD-MMM-YYYY").toUpperCase();
  };

  const receipt_number =
    lastPayment?.receipt_no ||
    chargeAmt?.receipt_no ||
    (Array.isArray(sampleData?.receipt_no)
      ? sampleData?.receipt_no?.at(-1)
      : sampleData?.receipt_no) ||
    "-";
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
    "{{amount}}": isNaN(totalDues) ? 0 : (totalDues ?? 0),

    "{{charge_amount}}": (() => {
      if (sampleData?.amount_type === "charges") {
        return Number(sampleData?.ins_due || 0);
      }
      if (isChargeTypeView || isChargeType) {
        return Number(chargeData?.total_amt || 0);
      }
      if (isChargeType) {
        return Number(advocateFees || 0);
      }
      return getcharges || "0";
    })(),

    "{{charge_type}}":
      sampleData?.amount_type || sampleData?.charge_type || "-",
    "{{receipt_no}}": receipt_number,
    "{{charge_paid_date}}":
      type === "installment"
        ? formatDate(sampleData?.collected_on || sampleData?.ins_paid_date)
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
        : (installmentDisplay || "-"),

    "{{amount_in_words}}": amountInWords,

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

    "{{currents_due}}": isNaN(currentDues) ? 0 : (currentDues ?? 0),

    "{{sub_amount_paid}}": isNaN(subAmountPaid) ? 0 : subAmountPaid,
  };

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
      margin-left: 20px;
    }

    .receipt-no-box {
      display: flex;
      align-items: center;
      position:relative;
      left: -5rem;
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

    .legal-text {
      padding: 6px 6px;
      font-size: 12px;
      color: #000;
      line-height: 1.3;
      text-align: center;
      background: #fff;
      letter-spacing: 0.5px;
    }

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
        <line x1="0" y1="8" x2="145" y2="8" stroke="#1a2e5a" stroke-width="0.8"/>
        <circle cx="152" cy="8" r="2.5" fill="#1a2e5a"/>
        <circle cx="160" cy="8" r="2.5" fill="#1a2e5a"/>
        <circle cx="168" cy="8" r="2.5" fill="#1a2e5a"/>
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

  <!-- FORM INFO -->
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
      isChargeTypeView || applicantFees
        ? `
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
          <span class="data-key">Charges</span>
          <span class="data-val">${sampleData?.charge_type || installmentAppFees || "-"}</span>
        </div>
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
          <span class="data-key">Basic Amount</span>
          <span class="data-val">${chargeData?.basic_amt ?? "0"}</span>
        </div>
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
          <span class="data-key">CGST Amount</span>
          <span class="data-val">${chargeData?.cgst_amt ?? "0"}</span>
        </div>
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
          <span class="data-key">SGST Amount</span>
          <span class="data-val">${chargeData?.sgst_amt ?? "0"}</span>
        </div>
        <div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
          <span class="data-key">IGST Amount</span>
          <span class="data-val">${chargeData?.igst_amt ?? "0"}</span>
        </div>
      `
        : isChargeType
          ? `<div class="data-row">
          <div class="data-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
          <span class="data-key">Charges</span>
          <span class="data-val">${sampleData?.charge_type || "-"}</span>
        </div>`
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
    ${
      isChargeTypeView ||
      installmentDisplay === 0 ||
      uploadSampleData?.ins_no == 0
        ? `
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-credit-card"></i></div>
      <span class="data-key">Other Payments</span>
      <span class="data-val">${Number(chargeData?.total_amt) ?? "0"}</span>
    </div>
    `
        : isChargeType
          ? `<div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-credit-card"></i></div>
      <span class="data-key">Other Payments</span>
      <span class="data-val">${charges ?? "0"}</span>
    </div>`
          : `
    <div class="data-row">
      <div class="data-icon"><i class="fa-regular fa-credit-card"></i></div>
      <span class="data-key">Other Payments</span>
      <span class="data-val">{{charge_amount}}</span>
    </div>
    `
    }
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

    // const filename = collect
    //   ? `${receipt_no}.pdf`
    //   : sampleData?.incidental_charge_value
    //     ? `${sampleData?.incidental_charge_value?.receipt_no}.pdf`
    //     : sampleData?.property_advocate_charge_value
    //       ? `${sampleData?.property_advocate_charge_value?.receipt_no}.pdf`
    //       : amount_type === "charges" && sampleData?.indiv_charge_status
    //         ? `${sampleData?.receipt_no?.at(-1)}.pdf`
    //         : amount_type === "charges" && sampleData?.brs_id
    //           ? `${sampleData?.receipt_no}.pdf`
    //           : amount_type === "charges" && min == 0 && max == 0
    //             ? `${sampleData?.receipt_no?.at(-1)}.pdf`
    //             : is_bulk
    //               ? bulk_receipt_no
    //               : amount_type === "charges" ||
    //                   (sampleData?.partial_payment?.at(-1)?.amount_type ===
    //                     "monthly_subscription" &&
    //                     type === "partcial_installment")
    //                 ? `${lastPayment?.receipt_no}.pdf`
    //                 : `${sampleData?.receipt_no}.pdf`;
    const filename = `${receipt_number}.pdf`;

    const pdfBlob = pdf.output("blob");

    if (collect) {
      const formData = new FormData();
      formData.append("receipt_file", pdfBlob, filename);
      const response = await instance.post("/uploadReceipt", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return { success: true, uploaded: true, response: response.data };
    } else {
      if (option?.returnBlob) {
        const blob = pdf.output("blob");
        return { success: true, blob, filename };
      }
      pdf.save(filename);
      return { success: true, downloaded: true, filename };
    }
  } catch (error) {
    console.error("Error generating PDF:", error);
    return { success: false, error: error.message };
  }
};
