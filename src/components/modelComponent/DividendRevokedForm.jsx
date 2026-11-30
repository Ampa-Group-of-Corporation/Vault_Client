import { Box, Grid, Dialog, DialogContent } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import TextAreaComponent from "../TextAreaComponent";
import DateComponent from "../DateComponent";
import moment, { min } from "moment";
import FileUpload from "../FileUpload";
import { FilePreview } from "../FilePreviewService";
import { useState } from "react";
import LocalDatabase from "../../utills/LocalDatabase";
import Helpers from "../../utills/Helpers";

const DividendRevokedForm = ({
  values,
  selectedData,
  customHeight,
  role,
  onChange,
  onSubmit,
  onCancel,
  errors,
  onFileChange,
  applications,
  dropDownData,
}) => {
  const getButtonText = () => {
    const isDevRole = [
      "General Manager-Individual",
      "Senior Manager-Individual",
      "Assistant Manager-Individual",
      "Associates-Individual",
    ].includes(role);
    if (isDevRole && selectedData?.ins_paid === "unpaid") return "Submit";
    return null;
  };
  const buttonText = getButtonText();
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
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Chit IDs"}
              isLabel
              name={"chit_id"}
              size={"small"}
              value={dropDownData?.chit_id}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Lot No"}
              isLabel
              name={"lot_no"}
              size={"small"}
              value={selectedData?.lot_no}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              size={"small"}
              label={"Ins No"}
              isLabel
              name={"ins_no"}
              value={values?.ins_no || selectedData?.ins_no}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              size={"small"}
              label={"Ins Paid"}
              isLabel
              name={"ins_paid"}
              value={values?.ins_paid || selectedData?.ins_paid}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              size={"small"}
              label={"Ins Status"}
              isLabel
              name={"ins_status"}
              value={values?.ins_status || selectedData?.ins_status || "-"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Amount"}
              isLabel
              size={"small"}
              name={"amount"}
              value={values?.ins_dividend || selectedData?.ins_dividend}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <DropDown
              label={"Divident Revoked"}
              isLabel
              data={LocalDatabase.dropdown}
              name={"dividend_revoked"}
              value={"Yes"}
              onChange={onChange}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <DateComponent
              label="Revoked Date"
              name="dividend_revoked_date"
              value={
                values?.dividend_revoked_date ||
                (selectedData?.dividend_revoked_date
                  ? moment(selectedData?.dividend_revoked_date)
                  : null)
              }
              onChange={onChange}
            />
            {errors.dividend_revoked_date && (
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
                Dividend Revoked Date is Required *
              </span>
            )}
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TextAreaComponent
              textAreaLabel={"Revoked Reason"}
              isLabel
              name={"dividend_revoked_reason"}
              value={
                values?.dividend_revoked_reason ||
                selectedData?.dividend_revoked_reason
              }
              style={{
                minHeight: "125px",
              }}
              onChange={onChange}
            />
          </Grid>
        </Grid>
      </Box>
      {Boolean(buttonText) && (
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
              text={buttonText}
              onClick={onSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          </Box>
        </Grid>
      )}
    </>
  );
};

export default DividendRevokedForm;
