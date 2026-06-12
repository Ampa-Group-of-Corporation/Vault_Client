import { Box, Grid } from "@mui/material";
import DateComponent from "../DateComponent";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import local from "../../utills/LocalDatabase";
import { Help } from "@mui/icons-material";
import Helpers from "../../utills/Helpers";

const modeOfPaymented = [
  { id: 2, name: "Cheque" },
  { id: 3, name: "NEFT" },
  { id: 5, name: "Prize Money Adjustment" },
];

const paymentStatus = [
  { id: 3, name: "Settlement Approved" },
  { id: 4, name: "Settlement Completed" },
];

const PaymentForm = ({
  customHeight,
  values,
  onChange,
  onSubmit,
  onCancel,
  Label,
  selectedData,
  errors,
  role,
  bankDetails,
  dropDownData,
}) => {
  const paymentRoles = ["Assistant Manager-Payment", "Associates-Payment"];
  const collectionRoles = ["Cashier-Collection", "Branch Manager-Collection"];
  const isAllEdit = paymentRoles.includes(role);
  const isChequeEdit = [...paymentRoles, ...collectionRoles].includes(role);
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
        <Grid container spacing={2}>
          {selectedData?.trans_id && (
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent
                isLabel
                label={"Transaction ID"}
                size={"small"}
                name="trans_id"
                value={selectedData?.trans_id}
                disabled
              />
            </Grid>
          )}
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DateComponent
              isLabel
              label={"Transaction Date"}
              name={"trans_date"}
              value={values?.trans_date || selectedData?.trans_date}
              onChange={onChange}
              disabled={!isAllEdit}
            />
            {errors.trans_date && (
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
                Transaction Date is Required *
              </span>
            )}
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              label={"Mode Of Payment"}
              data={modeOfPaymented}
              name="mode_of_pay"
              value={values?.mode_of_pay || selectedData?.mode_of_pay}
              onChange={onChange}
              error={errors.mode_of_pay}
              validationMessage={"Mode Of Pay is Required *"}
              disabled={!isAllEdit}
            />
          </Grid>
          {["Cheque", "NEFT"].includes(
            values?.mode_of_pay || selectedData?.mode_of_pay,
          ) && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Cheque/Trans Bank Name"}
                  data={bankDetails}
                  size={"small"}
                  name="cheque_bank_name"
                  value={
                    values?.cheque_bank_name || selectedData?.cheque_bank_name
                  }
                  onChange={onChange}
                  error={
                    errors.cheque_bank_name && "Cheque Bank Name is Required *"
                  }
                  disabled={!isAllEdit}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Cheque/Trans No"}
                  size={"small"}
                  name="cheque_no"
                  value={values?.cheque_no || selectedData?.cheque_no}
                  onChange={onChange}
                  errorMessage={errors.cheque_no && "Cheque No is Required *"}
                  number
                  disabled={!isAllEdit}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DateComponent
                  isLabel
                  label={"Cheque/Trans Date"}
                  name={"cheque_date"}
                  value={values?.cheque_date || selectedData?.cheque_date}
                  onChange={onChange}
                  disabled={!isAllEdit}
                />
                {errors.cheque_date && (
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
                    Cheque Date is Required *
                  </span>
                )}
              </Grid>
            </>
          )}
          {/* {(values?.mode_of_pay === "Prize Money Adjustment" ||
            selectedData?.mode_of_pay === "Prize Money Adjustment") && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  isSearch
                  label="Chit ID"
                  name="chit_id"
                  value={values.chit_id || selectedData?.chit_id || ""}
                  data={dropDownData?.[0]?.[0]}
                  onChange={onChange}
                  disabled={!isAllEdit}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Lot No"}
                  name="lot_no"
                  data={dropDownData?.[1]}
                  value={values.lot_no || selectedData?.lot_no || ""}
                  onChange={onChange}
                  disabled={!isAllEdit}
                />
              </Grid>
            </>
          )} */}
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Amount Paid"}
              size={"small"}
              name="paying_amount"
              value={Helpers.priceFormate(
                (selectedData?.prize_amount ?? 0) -
                  ((selectedData?.company_commission * 18) / 100 ?? 0) ||
                  selectedData?.paying_amount ||
                  selectedData?.final_amount_to_pay,
              )}
              onChange={onChange}
              disabled
            />
          </Grid>
          {selectedData?.trans_id &&
            [
              ...local.development,
              ...local.payment,
              ...local.bankings,
              ...local.collection,
            ].includes(role) && (
              <>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Cheque Hand Over"}
                    data={local.dropdown}
                    name="is_cheque_handed"
                    value={values?.is_cheque_handed}
                    onChange={onChange}
                    disabled={!isChequeEdit}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DateComponent
                    isLabel
                    label={"Cheque/Issue Date"}
                    name={"cheque_issued_date"}
                    value={
                      values?.cheque_issued_date ||
                      selectedData?.cheque_issued_date
                    }
                    onChange={onChange}
                    disabled={!isChequeEdit}
                  />
                  {errors.cheque_issued_date && (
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
                      Cheque Issue Date is Required *
                    </span>
                  )}
                </Grid>
              </>
            )}
          {["Settlement Approved", "Settlement Completed"].includes(
            selectedData?.settlement_status,
          ) &&
            [
              ...local.development,
              ...local.payment,
              ...local.bankings,
              ...local.collection,
            ].includes(role) && (
              <>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label="Settlement Status"
                    data={paymentStatus}
                    name={"settlement_status"}
                    value={
                      values?.settlement_status ||
                      selectedData?.settlement_status
                    }
                    onChange={onChange}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DateComponent
                    isLabel
                    label={"Withdrawan Date"}
                    name={"withdrawan_date"}
                    value={
                      values?.withdrawan_date || selectedData?.withdrawan_date
                    }
                    onChange={onChange}
                  />
                  {errors?.withdrawan_date && (
                    <span
                      style={{
                        color: "#f3de05",
                        margin: 0,
                        letterSpacing: 1.5,
                        fontSize: 12,
                        fontWeight: 600,
                        fontFamily: "Garet",
                        lineHeight: 1,
                      }}
                    >
                      Withdrawan Date is Required *
                    </span>
                  )}
                </Grid>
              </>
            )}
        </Grid>
      </Box>
      {Boolean(Label) ? (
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
            <TouchButton
              success
              variant="contained"
              text={Label}
              onClick={onSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          </Box>
        </Grid>
      ) : (
        <Box mt={2}>
          <TouchButton
            text={"Cancel"}
            error
            onClick={onCancel}
            size="small"
            touchStyle={{ padding: "6px 16px" }}
          />
        </Box>
      )}
    </>
  );
};

export default PaymentForm;
