import { Box, Grid } from "@mui/material";
import React from "react";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import DateComponent from "../DateComponent";
import TouchButton from "../Buttons/TouchButton";

const BankForm = ({
  values,
  errors,
  onChange,
  onSubmit,
  onCancel,
  maturityDate,
  dropDownData,
  selectedData,
  customHeight,
  role,
}) => (
 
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
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DropDown
            isLabel
            label={"Bank Name *"}
            name="deposit_bank_name"
            data={dropDownData[0]}
            value={values.deposit_bank_name || selectedData?.deposit_bank_name}
            errorTextColor={"#ac0606"}
            error={errors.deposit_bank_name}
            validationMessage={"Bank Name is Required *"}
            onChange={onChange}
            size={"small"}
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Branch *"}
            name="branch"
            value={values?.branch}
            onChange={onChange}
            errorText={errors.branch}
            size={"small"}
            disabled
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Type Of Account *"}
            name="type_ac"
            value={values?.type_ac}
            onChange={onChange}
            errorText={errors.type_ac}
            size={"small"}
            disabled
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Account Number *"}
            name="ac_no"
            value={values.ac_no || selectedData?.account_no}
            onChange={onChange}
            helperText={errors.ac_no || ""}
            errorMessage={errors.ac_no ? "Account Number is required *" : ""}
            errorTextColor={"#ac0606"}
            size={"small"}
            number
            minLength={18}
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DropDown
            isLabel
            isSearch
            label={"Chit ID *"}
            name="chit_id"
            data={dropDownData[1]}
            value={values.chit_id || selectedData?.chit_id}
            error={errors.chit_id}
            errorTextColor={"#ac0606"}
            validationMessage={"Chit ID is Required *"}
            onChange={onChange}
          />
        </Grid>
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <DropDown
            isLabel
            label={"Cheque Issued From *"}
            name="cheque_issued_from"
            data={dropDownData[4]}
            value={values.cheque_issued_from || selectedData?.cheque_issue_from}
            error={errors.cheque_issued_from}
            errorTextColor={"#ac0606"}
            validationMessage={"Cheque Issue Form is Required *"}
            onChange={onChange}
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Deposite Amount *"}
            name="deposit_amt"
            value={values.deposit_amt || selectedData?.deposit_amount}
            onChange={onChange}
            helperText={errors.deposit_amt || ""}
            errorMessage={
              errors.deposit_amt ? "Deposit Amount is Required *" : ""
            }
            errorTextColor={"#ac0606"}
            size={"small"}
            number
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DateComponent
            label={"Deposite Date *"}
            name="deposit_date"
            value={values.deposit_date || selectedData?.deposit_date}
            onChange={onChange}
            error={Boolean(errors.deposit_date)}
          />
          {errors.deposit_date && (
            <span
              style={{
                color: "#ac0606",
                margin: 0,
                letterSpacing: 1.5,
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "Garet",
                lineHeight: 1,
              }}
            >
              Deposit Date is Required *
            </span>
          )}
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DateComponent
            label={"Maturity Date *"}
            name="maturity_date"
            value={values.maturity_date || selectedData?.maturity_date}
            minDate={maturityDate}
            onChange={onChange}
            disabled={!maturityDate}
            error={Boolean(errors.maturity_date)}
          />
          {errors.maturity_date && (
            <span
              style={{
                color: "#ac0606",
                margin: 0,
                letterSpacing: 1.5,
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "Garet",
                lineHeight: 1,
              }}
            >
              Maturity Date is Required *
            </span>
          )}
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Interest % *"}
            name="interest"
            value={values.interest || selectedData?.interest}
            onChange={onChange}
            size={"small"}
            helperText={errors.interest || ""}
            errorMessage={errors.interest ? "Intrest Rate is Required *" : ""}
            errorTextColor={"#ac0606"}
            number
            minLength={3}
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DropDown
            isLabel
            label={"Interest Mode *"}
            name="interest_mode"
            data={dropDownData[2]}
            value={values.interest_mode || selectedData?.interest_mode}
            error={errors.interest_mode}
            validationMessage={"Intrest Mode is Required *"}
            errorTextColor={"#ac0606"}
            onChange={onChange}
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DropDown
            isLabel
            label={"Bank Status *"}
            name="banking_status"
            data={dropDownData[3]}
            value={values.banking_status || selectedData?.banking_status}
            error={errors.banking_status}
            validationMessage={"Banking Status is Required *"}
            errorTextColor={"#ac0606"}
            onChange={onChange}
          />
        </Grid>
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Address *"}
            name="address"
            value={values.address || selectedData?.address}
            onChange={onChange}
            size={"small"}
            disabled
          />
        </Grid>
      </Grid>
    </Box>
    {!Boolean(selectedData.deposit_bank_name) && (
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
            text={"Save"}
            onClick={onSubmit}
            size="small"
            touchStyle={{ padding: "6px 16px" }}
          />
        </Box>
      </Grid>
    )}
  </>
);

export default BankForm;
