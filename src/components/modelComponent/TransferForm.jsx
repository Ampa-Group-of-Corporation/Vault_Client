import { Box, Grid, Dialog, DialogContent } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import Helpers from "../../utills/Helpers";
import TextAreaComponent from "../TextAreaComponent";
import { useRef, useState } from "react";
import DateComponent from "../DateComponent";
import FileUpload from "../FileUpload";
import FilePreview from "../FilePreviewService";

const TransforForm = ({
  values,
  selectedData,
  customHeight,
  role,
  onChange,
  onSubmit,
  dropDownData,
  onCancel,
  applicantData,
  errors,
  onFileChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef();

  const handlePreview = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const getButtonText = () => {
    const isDevRole = [
      "Associates-Development",
      "Assistant Manager-Development",
      "General Manager-Development",
      "Senior Manager-Development",
    ].includes(role);

    if (isDevRole && !selectedData?.chit_id) return "Save";
    if (
      role === "General Manager-Development" &&
      !selectedData?.transfer_first_approval
    )
      return "First Approve";
    if (
      role === "Senior Manager-Development" &&
      selectedData?.transfer_first_approval &&
      !selectedData?.transfer_final_approval
    )
      return "Final Approve";
    return null;
  };
  const buttonText = getButtonText();

  const handleSubmit = () => {
    onSubmit();
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };
  function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }
  const filteredRemovalData = applicantData?.filter(
    (item) => removeId(item.name) !== "MFC-00",
  );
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
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <DropDown
              isSearch
              isLabel
              label={"Chit Id"}
              data={dropDownData}
              name={"chit_id"}
              value={values?.chit_id || selectedData?.chit_id}
              onChange={onChange}
              error={errors.chit_id}
              validationMessage={"Chit ID is Required *"}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <DropDown
              isSearch
              isLabel
              label={"Member Name"}
              data={filteredRemovalData}
              name={"full_name"}
              value={values?.full_name || selectedData?.full_name}
              onChange={onChange}
              error={errors.full_name}
              validationMessage={"Full Name is Required *"}
            />
          </Grid>
           <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Branch"}
              isLabel
              size={"small"}
              name={"branch"}
              value={values?.branch || selectedData?.branch}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Lot No"}
              isLabel
              size={"small"}
              name={"lot_no"}
              value={values?.lot_no || selectedData?.lot_no}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Applicant ID"}
              isLabel
              size={"small"}
              name={"applicant_id"}
              value={values?.applicant_id || selectedData?.applicant_id}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Chit Amount"}
              isLabel
              size={"small"}
              name={"amount"}
              value={Helpers.priceFormate(
                selectedData?.amount ?? values?.amount,
              )}
              disabled
              number
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Received Amount"}
              isLabel
              size={"small"}
              name={"received_amount"}
              value={Helpers.priceFormate(
                selectedData?.received_amount ?? values?.received_amount,
              )}
              disabled
              number
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Remaining Amount"}
              isLabel
              size={"small"}
              name={"remaining_amount"}
              value={Helpers.priceFormate(
                selectedData?.remaining_amount ?? values?.remaining_amount,
              )}
              disabled
              number
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Monthly Due"}
              isLabel
              size={"small"}
              name={"installment_due"}
              value={selectedData?.monthly_due ?? values?.installment_due}
              disabled
              number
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
                  value={selectedData?.duration ?? values?.duration}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <InputComponent
                  size={"small"}
                  label={"Ins No"}
                  isLabel
                  name={"latest_paid_insNo"}
                  value={
                    selectedData?.latest_paid_insNo ?? values?.latest_paid_insNo
                  }
                  disabled
                />
              </Grid>
            </Grid>
          </Grid>
          {selectedData?.transfer_doc && (
            <>
              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: { xs: "stretch", sm: "flex-end" },
                    gap: 2,
                  }}
                >
                  <InputComponent
                    isLabel
                    label="Transfer Document"
                    value={selectedData?.transfer_doc || ""}
                    size="small"
                    disabled
                    style={{
                      flexGrow: 1,
                      width: { xs: "100%", sm: "30rem" },
                      maxWidth: "30rem",
                    }}
                  />
                  <TouchButton
                    text="Preview"
                    onClick={handlePreview}
                    sx={{ width: { xs: "100%", sm: "auto" } }}
                  />
                </Box>
              </Grid>
              {isOpen && (
                <Dialog
                  open={isOpen}
                  onClose={closeModal}
                  maxWidth="xl"
                  fullWidth
                  PaperProps={{
                    sx: {
                      height: "95vh",
                      width: "70vw",
                      maxHeight: "95vh",
                      overflow: "hidden",
                    },
                  }}
                >
                  <DialogContent sx={{ p: 0, height: "100%" }}>
                    {selectedData?.transfer_doc?.map((file, index) => (
                      <FilePreview
                        key={index}
                        fileUrl={file}
                        title="Preview"
                        onClose={closeModal}
                      />
                    ))}
                  </DialogContent>
                </Dialog>
              )}
            </>
          )}
          {!selectedData?.transfer_doc && (
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <FileUpload
                labels={["Transfer Document"]}
                data={values.transfer_doc}
                onFileChange={onFileChange}
                formType={"transfer_doc"}
                errorText={errors.transfer_doc}
              />
            </Grid>
          )}
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TextAreaComponent
              name={"transfer_reason"}
              textAreaLabel={"Transfer Reason "}
              onChange={onChange}
              value={
                selectedData?.transfer_reason ||
                values?.transfer_reason ||
                selectedData?.transfer_status
              }
              error={
                errors.transfer_reason ? "Transfer Reason is required *" : ""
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
              onClick={handleSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          </Box>
        </Grid>
      )}
    </>
  );
};

export default TransforForm;
