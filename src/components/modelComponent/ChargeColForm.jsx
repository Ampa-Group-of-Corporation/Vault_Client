import { Box, Grid } from "@mui/material";
import InputComponent from "../InputComponent";
import DateComponent from "../DateComponent";
import DropDown from "../DropDown";
import TouchButton from "../Buttons/TouchButton";
import local from "../../utills/LocalDatabase";
import moment from "moment";
import Cookies from "universal-cookie";
import ModalComponent from "../ModalComponent";
import { useState } from "react";

const ChargeColForm = ({
  values,
  onChange,
  onSubmit,
  onCancel,
  label,
  selectedData,
  customHeight,
  role,
  print,
  sms,
  preview,
  errors,
  bankDetails,
  rocNum,
  isDues,
  onEdit,
}) => {
  const cookies = new Cookies();
  const roles = cookies.get("emp_role");
  const [cancelReceipt, setCancelReceipt] = useState(false);
  const chargeAmt = JSON.parse(selectedData?.charge_values || "{}");
  const isIncidental =
    selectedData?.charge_type === "Incidental Charges"
      ? selectedData?.incidental_charge_value
      : selectedData?.property_advocate_charge_value;

  const isIndiviual = ["Suit Charge", "Notice Charge"].includes(
    selectedData?.charge_type,
  );

  const selectedComment = isIncidental?.receipt_no
    ? selectedData?.cashier_comment
    : isIndiviual
      ? selectedData?.cashier_comment
      : "";

  const normalTotal = Number(chargeAmt.total_amt ?? 0);
  const suitTotal =
    Number(chargeAmt?.arbitration_fee ?? 0) +
    Number(chargeAmt?.advocate_fee ?? 0) +
    Number(chargeAmt?.paper_publication_fee?.total_amt ?? 0);

  const transformReceipt = (e) => {
    if (Array.isArray(e)) {
      return e.length > 0 ? e[e.length - 1] : "";
    }
    return e || "";
  };

  const convertToISOString = (date) => {
    if (!date) return null;

    return moment(date, "YYYY-MM-DD").toISOString();
  };

  const handlePrizeModalOpen = (e) => {
    setCancelReceipt(true);
  };

  const canEdit = [
    "Senior Manager-Individual",
    "General Manager-Individual",
    "Assistant Manager-Individual",
    "Associates-Individual",
  ].includes(roles);

  return (
    <>
      <Box
        sx={{
          height: customHeight,
          overflow: "hidden",
          overflowY: "scroll",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          "&::-webkit-scrollbar": {
            width: "0",
          },
        }}
      >
        {" "}
        <Grid container spacing={2} padding={3}>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Branch"}
              size={"small"}
              name={"branch"}
              value={isIncidental?.branch ?? selectedData?.branch ?? "-"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Chit ID"}
              size={"small"}
              name={"chit_id"}
              value={selectedData?.chit_id}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Lot No"}
              size={"small"}
              name={"lot_no"}
              value={selectedData?.lot_no}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Full Name"}
              size={"small"}
              name={"full_name"}
              value={selectedData?.full_name}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DateComponent
              isLabel
              label={"Charge Paid Date"}
              name={"charge_paid_date"}
              value={
                values?.charge_paid_date || isIncidental
                  ? convertToISOString(isIncidental?.charge_paid_date)
                  : ["Suit Charge", "Notice Charge"].includes(
                        selectedData?.charge_type,
                      )
                    ? convertToISOString(selectedData?.charge_paid_date)
                    : null
              }
              onChange={onChange}
              disabled={!isDues}
            />
            {errors.charge_paid_date && (
              <span
                style={{
                  color: "#f3de05",
                  margin: 0,
                  letterSpacing: 1.5,
                  fontSize: 10,
                  fontWeight: 600,
                  fontFamily: "Garet",
                  lineHeight: 1,
                }}
              >
                Charge Paid Date is Required *
              </span>
            )}
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Amount Type"}
              size={"small"}
              name={"amount_type"}
              value={selectedData?.amount_type}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Charge Type"}
              size={"small"}
              name={"charge_type"}
              value={
                isIncidental
                  ? isIncidental?.charge_type
                  : selectedData?.charge_type
              }
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              label="Mode Of Type"
              isLabel
              data={local?.modeOfPayment.slice(0, -1)}
              name="mode_of_payment"
              value={
                values?.mode_of_payment ||
                (isIncidental
                  ? isIncidental?.mode_of_payment
                  : ["Suit Charge", "Notice Charge"].includes(
                        selectedData?.charge_type,
                      )
                    ? selectedData?.mode_of_payment
                    : "")
              }
              onChange={onChange}
              error={errors.mode_of_payment}
              validationMessage={"Mode Of Payment is Required *"}
              disabled={!isDues}
            />
          </Grid>
          {["Cheque", "NEFT", "Client Transfer"].includes(
            values?.mode_of_payment ||
              isIncidental?.mode_of_payment ||
              selectedData?.mode_of_payment,
          ) && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  label="Deposit Bank"
                  isLabel
                  data={bankDetails}
                  name={"payment_type.deposit_bank"}
                  onChange={onChange}
                  value={
                    values?.payment_type?.deposit_bank ||
                    isIncidental?.payment_type?.deposit_bank ||
                    selectedData?.payment_type?.deposit_bank ||
                    ""
                  }
                  error={errors?.["payment_type.deposit_bank"]}
                  validationMessage={
                    errors?.["payment_type.deposit_bank"] &&
                    "Deposit Bank is Required *"
                  }
                  disabled={!isDues}
                />
              </Grid>
              {["Cheque"].includes(
                values?.mode_of_payment ||
                  isIncidental?.mode_of_payment ||
                  selectedData?.mode_of_payment,
              ) && (
                <>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="Source Bank"
                      name="payment_type.source_bank"
                      value={
                        values?.payment_type?.source_bank ||
                        isIncidental?.payment_type?.source_bank ||
                        selectedData?.payment_type?.source_bank ||
                        ""
                      }
                      size="small"
                      onChange={onChange}
                      errorMessage={
                        errors?.["payment_type.source_bank"] &&
                        "Source Bank is Required *"
                      }
                      disabled={!isDues}
                    />
                  </Grid>
                </>
              )}
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label="Cheque/Trans No"
                  name="payment_type.cheque-trans_no"
                  value={
                    values?.payment_type?.["cheque-trans_no"] ||
                    isIncidental?.payment_type?.["cheque-trans_no"] ||
                    selectedData?.payment_type?.["cheque-trans_no"] ||
                    ""
                  }
                  size="small"
                  onChange={onChange}
                  errorMessage={
                    errors?.["payment_type.cheque-trans_no"] &&
                    "Transaction No is Required *"
                  }
                  disabled={!isDues}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DateComponent
                  label="Cheque/Trans Date"
                  name="payment_type.cheque-trans_date"
                  value={
                    values?.payment_type?.["cheque-trans_date"] ||
                    convertToISOString(
                      isIncidental?.payment_type?.["cheque-trans_date"],
                    ) ||
                    convertToISOString(
                      selectedData?.payment_type?.["cheque-trans_date"],
                    ) ||
                    ""
                  }
                  onChange={onChange}
                  disabled={!isDues}
                />
                {errors?.["payment_type.cheque-trans_date"] && (
                  <span
                    style={{
                      color: "#f3de05",
                      margin: 0,
                      letterSpacing: 1.5,
                      fontSize: 10,
                      fontWeight: 600,
                      fontFamily: "Garet",
                      lineHeight: 1,
                    }}
                  >
                    Cheque Transaction Date is Required *
                  </span>
                )}
              </Grid>
            </>
          )}
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Charge Amount"}
              size={"small"}
              name={"charge_amount"}
              value={
                isIncidental
                  ? Number(isIncidental?.total_amt ?? 0)
                  : selectedData?.charge_type === "Suit Charge"
                    ? suitTotal
                    : normalTotal
              }
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Cashier Comment"}
              size={"small"}
              name={"cashier_comment"}
              value={values?.cashier_comment || selectedComment}
              onChange={onChange}
              errorMessage={
                errors.cashier_comment && "Cashier Comment is Required *"
              }
              disabled={!isDues}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Cashier Executive"}
              size={"small"}
              name={"cashier_executive"}
              value={
                isIncidental?.cashier_executive ||
                selectedData?.cashier_executive ||
                role
              }
              disabled={!isDues}
            />
          </Grid>
        </Grid>
        <Box>
          {cancelReceipt && (
            <ModalComponent
              selectedProp="cancelReceiptFrom"
              title={"Cancel Receipt Form"}
              open={cancelReceipt}
              onClose={() => setCancelReceipt(false)}
              width={"650px"}
              height={"280px"}
              selectedData={selectedData}
            />
          )}
        </Box>
      </Box>
      {Boolean(label) && (
        <Grid item xl={12}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              padding: "0.3rem 0px",
              marginTop: "2rem",
            }}
          >
            <TouchButton
              text={"Cancel"}
              error
              onClick={onCancel}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              {/* <TouchButton text={"Cancel Receipt"} fullWidth onClick={handlePrizeModalOpen} /> */}
              {!isDues && canEdit && (
                <TouchButton text={"Edit"} fullWidth onClick={onEdit} />
              )}
              {print && label === "Approve" && (
                <TouchButton
                  success
                  variant="contained"
                  text="Print"
                  onClick={() =>
                    print(selectedData, {
                      type: "payment charge",
                      roc_no: rocNum?.roc_no,
                      branch: rocNum?.branch,
                    })
                  }
                  size="small"
                  touchStyle={{ padding: "6px 16px" }}
                />
              )}
              <TouchButton
                success
                variant="contained"
                text={`${label}`}
                onClick={onSubmit}
                size="small"
                touchStyle={{ padding: "6px 16px" }}
              />
              {(label === "Print" || label === "Approve") && (
                <>
                  <TouchButton
                    success
                    variant="contained"
                    text="Preview"
                    onClick={() =>
                      preview?.(selectedData, {
                        type: "payment charge",
                        roc_no: rocNum?.roc_no,
                        branch: rocNum?.branch,
                      })
                    }
                    size="small"
                    touchStyle={{ padding: "6px 16px" }}
                  />
                  <TouchButton
                    variant="contained"
                    text="SMS"
                    onClick={() => sms()}
                    size="small"
                    touchStyle={{ padding: "6px 16px" }}
                  />
                </>
              )}
            </div>
          </Box>
        </Grid>
      )}
    </>
  );
};

export default ChargeColForm;
