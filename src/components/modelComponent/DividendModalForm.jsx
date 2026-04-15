import { Box, Grid } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import TextAreaComponent from "../TextAreaComponent";
import DateComponent from "../DateComponent";
import moment, { min } from "moment";
import FileUpload from "../FileUpload";
import { FilePreview } from "../FilePreviewService";
import { useState } from "react";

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
  const [isOpen, setIsOpen] = useState(false);

  const handlePreview = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };
  const getButtonText = () => {
    const isDevRole = [
      "General Manager-Individual",
      "Senior Manager-Individual",
    ].includes(role);
    if (isDevRole && !selectedData?.dividend_granted_back) return "Submit";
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
              label={"Chit ID"}
              isLabel
              name={"chit_id"}
              size={"small"}
              value={values?.chit_id || selectedData?.chit_id}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Applicant ID"}
              isLabel
              name={"applicant_id"}
              size={"small"}
              value={selectedData?.applicant_id}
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
              label={"Amount"}
              isLabel
              size={"small"}
              name={"amount"}
              value={values?.ins_dividend || selectedData?.ins_dividend}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <DateComponent
              label="Granting Date"
              name="dividend_grant_date"
              value={
                values?.dividend_grant_date ||
                (selectedData?.dividend_granted_back_date
                  ? moment(selectedData?.dividend_granted_back_date)
                  : null)
              }
              onChange={onChange}
            />
            {errors.dividend_grant_date && (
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
                Divident Grant Date is Required *
              </span>
            )}
          </Grid>
          {!selectedData?.dividend_doc && (
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <FileUpload
                labels={["Divident Document"]}
                data={selectedData?.dividend_doc || values?.dividend_doc}
                onFileChange={onFileChange}
                errorText={errors?.dividend_doc}
                formType={"dividend_doc"}
              />
            </Grid>
          )}
        </Grid>
        {selectedData?.dividend_doc && (
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-end",
              gap: "1rem",
            }}
          >
            <Grid item xl={9} lg={9} md={9} sm={9} xs={9}>
              <FilePreview fileUrl={selectedData?.dividend_doc} />
            </Grid>
            <TouchButton
              text="View"
              onClick={handlePreview}
              sx={{ width: { xs: "100%", sm: "auto" } }}
            />
          </Box>
        )}
        {isOpen && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
            }}
            onClick={closeModal}
          >
            <div
              style={{
                background: "#fff",
                padding: "10px",
                borderRadius: "2px",
                position: "relative",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <FilePreview fileUrl={selectedData?.dividend_doc} />
            </div>
          </div>
        )}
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
