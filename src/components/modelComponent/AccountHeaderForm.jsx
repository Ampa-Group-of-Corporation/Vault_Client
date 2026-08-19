import { Box, Checkbox, Grid } from "@mui/material";
import React from "react";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import DateComponent from "../DateComponent";
import TouchButton from "../Buttons/TouchButton";
import LocalDatabase from "../../utills/LocalDatabase";
import Helpers from "../../utills/Helpers";

function AccountHeaderForm({
  values,
  errors,
  onChange,
  onSubmit,
  onCancel,
  dropDownData,
  selectedData,
  customHeight,
  selectedDocuments,
}) {
  const formLabel = [
    { id: 1, name: "Subscriber" },
    { id: 2, name: "Employee" },
    { id: 3, name: "Vendor" },
  ];

  const entryType = [
    { id: 1, name: "Credit" },
    { id: 2, name: "Debit" },
    { id: 3, name: "Both" },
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
            <DropDown
              isLabel
              isSearch
              label={"Branch *"}
              name="branch"
              size={"small"}
              data={dropDownData[0]}
              value={values?.branch || selectedData?.branch}
              onChange={onChange}
              error={errors.branch}
              validationMessage={errors.branch}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Account Name *"}
              name="acc_name"
              size={"small"}
              value={values?.acc_name || selectedData?.acc_name}
              onChange={onChange}
              errorMessage={errors.acc_name}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              label={"Account Entry Type *"}
              name="acc_entry"
              data={dropDownData[1]}
              value={Helpers.transformString(
                values?.acc_entry || selectedData?.acc_entry,
              )}
              onChange={onChange}
              validationMessage={errors.acc_entry}
              error={errors.acc_entry}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              label={"Is Bank"}
              name="is_bank"
              data={LocalDatabase.dropdown}
              value={
                Helpers.toCapitalize(values?.is_bank) ||
                (selectedData?.is_bank ? "Yes" : "No")
              }
              onChange={onChange}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={"Entry Type"}
              name="entry_type"
              data={entryType}
              value={values.entry_type || selectedData?.entry_type}
              onChange={onChange}
              error={errors.entry_type}
            />
          </Grid>
          {selectedData?.acc_entry !== "AUTOMATIC" && (
            <>
              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                <p
                  style={{
                    color: "#b1d0e0",
                    fontFamily: "Garet",
                    fontWeight: 600,
                    fontSize: "14px",
                  }}
                >
                  Report Type :
                </p>
                <Grid
                  container
                  sx={{
                    paddingTop: "16px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    // flexDirection: "column",
                  }}
                >
                  <Grid
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontFamily: "Garet",
                    }}
                  >
                    <Checkbox
                      name="report_type"
                      value="balance_sheet"
                      checked={
                        values.report_type === "balance_sheet" ||
                        selectedData?.report_type === "balance_sheet"
                      }
                      onChange={onChange}
                      sx={{ color: "white" }}
                    />
                    <p
                      style={{
                        fontSize: "1rem",
                        color: "#b1d0e0",
                        fontWeight: 400,
                      }}
                    >
                      Trail Balance & Balance Sheet
                    </p>
                  </Grid>
                  <Grid
                    sx={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <Checkbox
                      name="report_type"
                      value="profit_lose"
                      checked={
                        values.report_type === "profit_lose" ||
                        selectedData?.report_type === "profit_lose"
                      }
                      onChange={onChange}
                      sx={{ color: "white" }}
                    />
                    <p
                      style={{
                        fontSize: "1rem",
                        color: "#b1d0e0",
                        fontWeight: 400,
                        fontFamily: "Garet",
                      }}
                    >
                      Trail Balance & Profit/Loss
                    </p>
                  </Grid>
                  {errors && errors.report_type && (
                    <p
                      style={{
                        color: "yellow",
                        fontFamily: "Garet",
                        fontSize: "12px",
                        fontWeight: 500,
                      }}
                    >
                      Report type is missing
                    </p>
                  )}
                </Grid>
              </Grid>
              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                <DropDown
                  isLabel
                  isSearch
                  label={"Sub Ledger *"}
                  name="subledger"
                  data={formLabel}
                  value={values.subledger || selectedData?.subledger}
                  // value={selectedDocuments}
                  onChange={onChange}
                  validationMessage={errors.subledger}
                  error={errors.subledger}
                  // multiple
                  // showCheckbox
                />
              </Grid>
            </>
          )}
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
          {!selectedData?.BranchesModal?.branch && (
            <TouchButton
              success
              variant="contained"
              text={"Save"}
              onClick={onSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          )}
        </Box>
      </Grid>
    </>
  );
}

export default AccountHeaderForm;
