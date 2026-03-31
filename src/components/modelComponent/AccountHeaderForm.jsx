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
    { id: 1, name: "Subscriber", key: "Subscriber" },
    { id: 2, name: "Employee", key: "Employee" },
    { id: 3, name: "Land", key: "Land" },
    { id: 4, name: "Mutual Fund", key: "Mutual Fund" },
    { id: 5, name: "Building", key: "Building" },
    { id: 6, name: "Furniture", key: "Furniture" },
    { id: 7, name: "Plant & Machinery", key: "Plant & Machinery" },
    { id: 8, name: "Software Package", key: "Software Package" },
    { id: 9, name: "Lease Hold Improvements", key: "Lease Hold Improvements" },
    {
      id: 10,
      name: "Site For Office Building A/C",
      key: "Site For Office Building A/C",
    },
    { id: 11, name: "Shares", key: "Shares" },
    { id: 12, name: "Sbi Shares", key: "Sbi Shares" },
    { id: 13, name: "Land No: 13", key: "Land No: 13" },
    { id: 14, name: "Land No: 14", key: "Land No: 14" },
    { id: 15, name: "Land No: 15", key: "Land No: 15" },
    { id: 16, name: "Land No: 23-3c(East)", key: "Land No: 23-3c(East)" },
    { id: 17, name: "23-3c(west)", key: "23-3c(west)" },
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
              name="branch_id"
              size={"small"}
              data={dropDownData[0]}
              value={values?.branch_id || selectedData?.branch_id}
              onChange={onChange}
              error={errors.branch_id}
              validationMessage={errors.branch_id}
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
              value={Helpers.toCapitalize(values?.is_bank) || (selectedData?.is_bank ? "Yes" : "No")  }
              onChange={onChange}
              validationMessage={errors.is_bank}
              error={errors.is_bank}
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
                        marginLeft: "-24px",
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

export default AccountHeaderForm;
