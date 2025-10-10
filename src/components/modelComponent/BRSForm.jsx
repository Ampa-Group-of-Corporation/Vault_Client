import { Box, Grid } from "@mui/material";
import React from "react";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import DateComponent from "../DateComponent";
import TouchButton from "../Buttons/TouchButton";

function BRSForm({
  values,
  onChange,
  onSubmit,
  onCancel,
  customHeight,
  selectedData,
  dropDownData,
  label,
  selectedBranch,
  errors,
}) {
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
        <Grid container spacing={2} padding={3}>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Recipt No"}
              size={"small"}
              value={selectedData?.receipt_no}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Branch"}
              size={"small"}
              value={selectedBranch}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Chit ID"}
              size={"small"}
              value={selectedData?.chit_id}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Lot No"}
              size={"small"}
              value={selectedData?.lot_no}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Member Name"}
              size={"small"}
              value={selectedData?.full_name}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Amount"}
              size={"small"}
              value={selectedData?.charge_amount || selectedData?.ins_due}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Cheque Number"}
              size={"small"}
              value={selectedData?.payment_type?.["cheque-trans_no"]}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Deposit Bank"}
              size={"small"}
              value={selectedData?.payment_type?.deposit_bank}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              label={"Cheque Status"}
              size={"small"}
              data={dropDownData[0]}
              name={"chequeStatus"}
              value={
                values?.chequeStatus ||
                selectedData?.payment_type?.cheque_status
              }
              onChange={onChange}
            />
          </Grid>
          {["Bounced", "Cleared"].includes(
            values?.chequeStatus || selectedData?.payment_type?.cheque_status
          ) && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"BRS Charge"}
                  size={"small"}
                  name={"brsCharge"}
                  value={
                    values?.brsCharge || selectedData?.payment_type?.brs_charge
                  }
                  onChange={onChange}
                  number
                  errorMessage={errors.brsCharge && "BRS Charge is Required *"}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"BRS Reason"}
                  size={"small"}
                  name={"bouncedReason"}
                  data={dropDownData[1]}
                  value={
                    values?.bouncedReason ||
                    selectedData?.payment_type?.bounced_reason
                  }
                  onChange={onChange}
                  error={errors.bouncedReason}
                  validationMessage={
                    errors.bouncedReason ? "BRS Reason is Required *" : ""
                  }
                />
              </Grid>
              {values?.bouncedReason === "Others" && (
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Other Reason"}
                    size={"small"}
                    name={"otherReason"}
                    value={
                      values?.otherReason ||
                      selectedData?.payment_type?.other_reason
                    }
                    onChange={onChange}
                    letter
                    errorMessage={
                      errors.otherReason && "Other Reason is Required *"
                    }
                  />
                </Grid>
              )}
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DateComponent
                  isLabel
                  label={"Cheque Return Date"}
                  name={"chequeReturnDate"}
                  value={
                    values?.chequeReturnDate ||
                    selectedData?.payment_type?.cheque_return_date
                  }
                  onChange={onChange}
                />
                {errors.chequeReturnDate && (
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
                    Cheque Return Date is Required *
                  </span>
                )}
              </Grid>
              {selectedData?.payment_type?.cheque_status === "Bounced" && (
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DateComponent
                    isLabel
                    label={"Cheque Collected Date"}
                    name={"collected_date"}
                    value={
                      values?.collected_date ||
                      selectedData?.payment_type?.collected_date
                    }
                    onChange={onChange}
                  />
                  {errors.collected_date && (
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
                      Collected Date is Required *
                    </span>
                  )}
                </Grid>
              )}
            </>
          )}
        </Grid>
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
            <TouchButton
              success
              variant="contained"
              text={label}
              onClick={onSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          </Box>
        </Grid>
      )}
    </>
  );
}

export default BRSForm;
