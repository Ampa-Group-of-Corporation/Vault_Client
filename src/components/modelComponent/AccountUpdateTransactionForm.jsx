import { Box, Grid } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import Helpers from "../../utills/Helpers";
import TextAreaComponent from "../TextAreaComponent";
import React from "react";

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
  const selectedCommand = selectedData?.remark || selectedData?.command;

  React.useEffect(() => {
    if (selectedData) {
      onChange({
        target: { name: "command", value: selectedCommand || "" },
      });
    }
  }, [selectedData]);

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
              name="acc_code"
              data={dropDownData[0]}
              value={values?.acc_code}
              onChange={onChange}
              error={errors.acc_code}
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
              percent
            />
          </Grid>
          {selectedData?.transaction_type === "Journal Voucher" && (
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <DropDown
                isLabel
                isSearch
                label={"Entry Type"}
                name="entry_type"
                data={dropDownData[5]}
                value={Helpers.toCapitalize(values?.entry_type)}
                onChange={onChange}
                error={errors.entry_type}
              />
            </Grid>
          )}
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={"Sub Ledger"}
              name="entry_mode"
              data={dropDownData[3]}
              value={values?.entry_mode}
              onChange={onChange}
              error={errors.entry_mode}
            />
          </Grid>
          {values?.entry_mode === "Subscriber" && (
            <>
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
                  name="full_name"
                  size={"small"}
                  value={values?.full_name || "-"}
                  disabled
                />
              </Grid>
            </>
          )}
          {values?.entry_mode === "Employee" && (
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <DropDown
                isLabel
                isSearch
                label={"Employee Name"}
                name="employee_name"
                data={dropDownData[4]}
                value={values?.employee_name}
                onChange={onChange}
                error={errors.employee_name}
                valueKey="id"
              />
            </Grid>
          )}
          {values?.entry_mode === "Vendor" && (
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent
                isLabel
                isSearch
                label={"Vendor Name"}
                name="vendor_name"
                size={"small"}
                value={values?.vendor_name}
                onChange={onChange}
                errorMessage={errors.vendor_name}
              />
            </Grid>
          )}
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TextAreaComponent
              textAreaLabel={"Remark"}
              name="command"
              size={"small"}
              value={values?.command || ""}
              onChange={onChange}
              style={{
                minHeight: "100px",
              }}
              error={errors.command}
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
