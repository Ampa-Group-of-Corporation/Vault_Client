import { Box, Grid } from "@mui/material";
import React from "react";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import DateComponent from "../DateComponent";
import TouchButton from "../Buttons/TouchButton";
import Helpers from "../../utills/Helpers";

function OpeiningBalanceForm({
  values,
  errors,
  onChange,
  onSubmit,
  onCancel,
  dropDownData,
  selectedData,
  customHeight,
}) {
  const options = (dropDownData?.[1] || [])
    ?.filter((item) => item.branch === values?.branch)
    // ?.filter(
    //   (item) => values?.branch === "All" || item.branch === values?.branch,
    // )
    ?.map((item) => {
      return {
        id: item.acc_code,
        name: `${item.acc_name} - (${item.branch})`,
      };
    });

  const entryType = [
    { id: 1, name: "credit" },
    { id: 2, name: "debit" },
  ];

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
            <InputComponent
              isLabel
              label={"Financial Year *"}
              name="financial_year"
              value={values?.financial_year || selectedData?.financial_year}
              onChange={onChange}
              errorMessage={errors.financial_year}
              size={"small"}
              disabled={selectedData?.id}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={"Branch *"}
              name="branch"
              data={dropDownData[0]}
              value={values?.branch || selectedData?.branch}
              onChange={onChange}
              validationMessage={errors.branch}
              error={errors.branch}
              size={"small"}
              disabled={selectedData?.id}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isSearch
              isLabel
              label={"Header Name"}
              name="acc_code"
              data={options}
              value={values?.acc_code || selectedData?.acc_name}
              onChange={onChange}
              error={errors.acc_code}
              valueKey="id"
              disabled={selectedData?.id}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Amount *"}
              name="amount"
              value={values?.amount || selectedData?.opening_balance}
              onChange={onChange}
              errorMessage={errors.amount}
              size={"small"}
              disabled={selectedData?.id}
              numericspl
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={"Entry Type"}
              name="entry_type"
              data={entryType}
              value={Helpers.transformString(
                values.entry_type || selectedData?.opening_entry,
              )}
              onChange={onChange}
              error={errors.entry_type}
              disabled={selectedData?.id}
            />
          </Grid>
        </Grid>
      </Box>
      {!selectedData?.id && (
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
}

export default OpeiningBalanceForm;
