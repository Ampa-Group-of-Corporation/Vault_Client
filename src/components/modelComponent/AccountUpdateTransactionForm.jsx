import { Box, Checkbox, Grid } from "@mui/material";
import React from "react";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import DateComponent from "../DateComponent";
import TouchButton from "../Buttons/TouchButton";
import LocalDatabase from "../../utills/LocalDatabase";
import Helpers from "../../utills/Helpers";
import TextAreaComponent from "../TextAreaComponent";

function AccountUpdateTransactionForm({
  values,
  errors,
  onChange,
  onSubmit,
  onCancel,
  dropDownData,
  customHeight,
  selectedData,
}) {
  const BANK_FIELDS_BY_TRANSACTION_TYPE = {
    bank_to_bank: ["credit_bank", "debit_bank"],
    bank_payment: ["credit_bank"],
    bank_receipt: ["debit_bank"],
  };

  const BANK_FIELD_LABELS = {
    credit_bank: "Credit Bank Name",
    debit_bank: "Debit Bank Name",
  };

  const activeBankFields =
    BANK_FIELDS_BY_TRANSACTION_TYPE[values?.transaction_type] || [];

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
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={"Header Name"}
              name="header"
              data={dropDownData[0]}
              value={values?.header}
              onChange={onChange}
              error={errors.header}
              valueKey="id"
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              isSearch
              label={"Amount"}
              name="amount"
              size={"small"}
              value={values?.amount}
              onChange={onChange}
              errorMessage={errors.amount}
              number
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              isSearch
              label={"Entity Type"}
              name="entity_type"
              size={"small"}
              value={values?.entity_type || "-"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={"Chit ID"}
              name="chit_id"
              data={dropDownData[1]}
              value={values?.chit_id}
              onChange={onChange}
              error={errors.chit_id}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={"Lot No"}
              name="lot_no"
              data={dropDownData[2]}
              value={values?.lot_no}
              onChange={onChange}
              error={errors.lot_no}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              isSearch
              label={"Entity Name"}
              name="entity_name"
              size={"small"}
              value={values?.entity_name || "-"}
              disabled
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TextAreaComponent
              textAreaLabel={"Remark"}
              name="remark"
              size={"small"}
              value={values?.remark}
              onChange={onChange}
              style={{
                minHeight: "100px",
              }}
              error={errors.remark}
            />
          </Grid>
        </Grid>
      </Box>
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
    </>
  );
}

export default AccountUpdateTransactionForm;
