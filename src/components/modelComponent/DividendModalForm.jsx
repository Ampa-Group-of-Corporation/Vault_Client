import { Box, Grid } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import TextAreaComponent from "../TextAreaComponent";
import DateComponent from "../DateComponent";
import moment, { min } from "moment";
import FileUpload from "../FileUpload";

const DividendModalForm = ({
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
}) => {
  const getButtonText = () => {
    const isDevRole = [
      "Associates-Development",
      "Assistant Manager-Development",
      "General Manager-Development",
      "Senior Manager-Development",
      "General Manager-Individual",
      "Senior Manager-Individual",
    ].includes(role);
    if (isDevRole && selectedData?.chit_id) return "Submit";
    return null;
  };
  const buttonText = getButtonText();
  console.log("selectedData...", selectedData);

  const chitId = values?.chit_id || selectedData?.chit_id;

  const matchedApplication = applications?.find(
    (app) => app.chit_id === chitId,
  );
  console.log("matchedApplication..",matchedApplication);
  
  const fullName =
    matchedApplication?.full_name ||
    selectedData?.full_name ||
    values?.full_name ||
    "";
  const lotNo =
    matchedApplication?.lot_no || selectedData?.lot_no || values?.lot_no || "";
  console.log("applications..",applications);
  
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
              size={"small"}
              label={"Chit Id"}
              isLabel
              name={"chit_id"}
              value={values?.chit_id || selectedData?.chit_id}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              size={"small"}
              label={"Member Name"}
              isLabel
              name={"full_name"}
              value={fullName}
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
              label={"Lot No"}
              isLabel
              name={"lot_no"}
              value={lotNo}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Amount"}
              isLabel
              size={"small"}
              name={"amount"}
              value={selectedData?.ins_dividend ?? values?.ins_dividend}
              number
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <DateComponent
              label="Granting Date"
              name="date"
              value={
                values?.granting_date ||
                (selectedData?.granting_date
                  ? moment(selectedData?.granting_date)
                  : null)
              }
              onChange={onChange}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <FileUpload
              labels={["Dividend File"]}
              data={values?.documant_file}
              onFileChange={onFileChange}
              //   formType={"documant_file"}
              errorText={errors?.documant_file}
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

export default DividendModalForm;
