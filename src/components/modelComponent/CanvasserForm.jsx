import { Box, Checkbox, Grid } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import local from "../../utills/LocalDatabase";
import TouchButton from "../Buttons/TouchButton";
import DateComponent from "../DateComponent";
import { useRef } from "react";
import TimeComponent from "../TimeComponent";
import TextAreaComponent from "../TextAreaComponent";
import TimePickerComponent from "../TimePicker";
import dayjs from "dayjs";

const CanvasserForm = ({
  values,
  selectedData,
  customHeight,
  role,
  isViewMode,
  isDateLocked,
  onChange,
  onSubmit,
  onCancel,
  errors,
}) => {
  const containerRef = useRef();
  const handleSubmit = () => {
    onSubmit();
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };
  return (
    <>
      <Box
        ref={containerRef}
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
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DateComponent
              label={"Date"}
              name={"date"}
              value={values?.date ?? selectedData?.date ?? ""}
              onChange={onChange}
              maxDate={dayjs()}
              disabled={isViewMode || isDateLocked}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              label={"Customer Name"}
              isLabel
              size={"small"}
              onChange={onChange}
              name={"customer_name"}
              value={values?.customer_name ?? selectedData?.customer_name ?? ""}
              errorMessage={
                errors.customer_name ? "Customer Name is required *" : ""
              }
              disabled={isViewMode || isDateLocked}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TimePickerComponent
              timeLabel={"Time IN"}
              value={values?.time_in ?? selectedData?.time_in ?? ""}
              name={"time_in"}
              onChange={onChange}
              disabled={isViewMode || isDateLocked}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DropDown
              isLabel
              label={"Purpose of Visit"}
              data={local.PurposeofVisit}
              name={"purpose_of_visit"}
              onChange={onChange}
              value={
                values?.purpose_of_visit ?? selectedData?.purpose_of_visit ?? ""
              }
              error={errors.purpose_of_visit}
              validationMessage={"Purpose of Visit is Required *"}
              disabled={isViewMode || isDateLocked}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DropDown
              isLabel
              label={"Chit Application Obtained"}
              data={local.ChitApplication}
              name={"chit_application_obtained"}
              onChange={onChange}
              value={
                (values?.chit_application_obtained ??
                  selectedData?.chit_application_obtained) ||
                ""
              }
              error={errors.chit_application_obtained}
              validationMessage={"Chit Application is Required *"}
              disabled={isViewMode || isDateLocked}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              label={"Chit ID"}
              isLabel
              size={"small"}
              onChange={onChange}
              name={"chit_id"}
              value={values?.chit_id ?? selectedData?.chit_id ?? ""}
              errorMessage={errors.chit_id ? "Chit Id is required *" : ""}
              disabled={isViewMode || isDateLocked}
            />
          </Grid>
          {/* <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Amount"}
              value={values?.chit_value ?? selectedData?.chit_value ?? ""}
              number
              size={"small"}
              onChange={onChange}
              name={"chit_value"}
              errorMessage={errors.chit_value ? "Amount is required *" : ""}
              disabled={isViewMode}
            />
          </Grid> */}
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DropDown
              isLabel
              label={"Applicant Type"}
              data={local.ApplicantCustomer}
              name={"application_type"}
              onChange={onChange}
              value={
                values?.application_type ?? selectedData?.application_type ?? ""
              }
              error={errors.application_type}
              validationMessage={"Applicant Customer is Required *"}
              disabled={isViewMode || isDateLocked}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Mobile No"}
              value={values?.mobile_number ?? selectedData?.mobile_number ?? ""}
              number
              size={"small"}
              onChange={onChange}
              name={"mobile_number"}
              maxLength={10}
              errorMessage={
                errors.mobile_number ? "Mobile No is required *" : ""
              }
              disabled={isViewMode || isDateLocked}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TextAreaComponent
              textAreaLabel={"Details of Customer Visited / Customer Feed Back"}
              name={"details_of_customer"}
              value={
                values?.details_of_customer ??
                selectedData?.details_of_customer ??
                ""
              }
              onChange={onChange}
              style={{
                minHeight: "100px",
              }}
              disabled={isViewMode || isDateLocked}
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
          {role !== "Super Admin" && !isDateLocked && (
            <TouchButton
              success
              variant="contained"
              text={"Submit"}
              onClick={handleSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          )}
        </Box>
      </Grid>
    </>
  );
};

export default CanvasserForm;
