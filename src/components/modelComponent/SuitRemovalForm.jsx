import { Box, Grid } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import Helpers from "../../utills/Helpers";
import TextAreaComponent from "../TextAreaComponent";

const SuitRemovalForm = ({
  values,
  selectedData,
  customHeight,
  role,
  onChange,
  onSubmit,
  dropDownData,
  onCancel,
  removalData,
}) => {
  const getButtonText = () => {
    const isDevRole = [
      "emp_id",
      "Associates-Development",
      "Assistant Manager-Development",
      "General Manager-Development",
      "Senior Manager-Development",
    ].includes(role);
    if (isDevRole && !selectedData?.chit_id) return "Submit";
    if (
      role === "General Manager-Development" &&
      selectedData?.removal_status === "Removal Application Created"
    )
      return "First Approve";
    if (
      role === "Senior Manager-Development" &&
      selectedData?.removal_status === "First Level Approved"
    )
      return "Final Approve";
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
            <DropDown
              isSearch
              isLabel
              label={"Chit Id"}
              data={dropDownData[0]}
              name={"chit_id"}
              value={values.chit_id || selectedData?.chit_id || ""}
              onChange={onChange}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <DropDown
              isSearch
              isLabel
              label={"Member Name"}
              data={removalData}
              name={"full_name"}
              value={values.full_name || selectedData?.full_name || ""}
              onChange={onChange}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Total Amount"}
              isLabel
              size={"small"}
              name={"amount"}
              // value={String(
              //   values.amount ?? selectedData?.amount ?? "0"
              // )}
              value={values.amount || selectedData?.amount || ""}
              number
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Received Amount"}
              isLabel
              size={"small"}
              name={"received_amount"}
              // value={String(
              //   values.received_amount ??
              //     selectedData?.received_amount ??
              //     "0"
              // )}
              value={
                values.received_amount || selectedData?.received_amount || ""
              }
              number
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Remaining Amount"}
              isLabel
              size={"small"}
              name={"remaining_amount"}
              // value={String(
              //   values.remaining_amount ??
              //     selectedData?.remaining_amount ??
              //     "0"
              // )}
              value={
                values.remaining_amount || selectedData?.remaining_amount || ""
              }
              number
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Applicant Id"}
              isLabel
              size={"small"}
              name={"applicant_id"}
              // value={
              //   values.applicant_id ?? selectedData?.applicant_id
              // }
              value={values.applicant_id || selectedData?.applicant_id || ""}
              number
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              size={"small"}
              label={"Ins No"}
              isLabel
              name={"latest_paid_insNo"}
              // value={String(
              //   values.latest_paid_insNo ??
              //     selectedData?.latest_paid_insNo ??
              //     "NIL"
              // )}
              value={
                values.latest_paid_insNo ||
                selectedData?.latest_paid_insNo ||
                ""
              }
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <Grid container spacing={2}>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <InputComponent
                  size={"small"}
                  label={"Duration"}
                  isLabel
                  name={"duration"}
                  // value={String(
                  //   values.duration ?? selectedData?.duration ?? "0"
                  // )}
                  value={values.duration || selectedData?.duration || ""}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <InputComponent
                  size={"small"}
                  label={"Lot No"}
                  isLabel
                  name={"lot_no"}
                  value={values.lot_no || selectedData?.lot_no || ""}
                  disabled
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TextAreaComponent
              textAreaLabel={"Removal Reason"}
              isLabel
              size={"small"}
              onChange={onChange}
              name={"removal_reason"}
              value={
                values.removal_reason || selectedData?.removal_reason || ""
              }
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

export default SuitRemovalForm;
