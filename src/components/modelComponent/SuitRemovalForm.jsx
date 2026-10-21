import { Box, Grid, Dialog, DialogContent } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import TextAreaComponent from "../TextAreaComponent";
import FileUpload from "../FileUpload";
import { useRef, useState } from "react";
import { FilePreview } from "../FilePreviewService";
import LocalDatabase from "../../utills/LocalDatabase";
import ModalComponent from "../ModalComponent";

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
  errors,
  onFileChange,
  onFinalApprove,
  bankDetails,
  update,
  penalty,
  updatePenalty,
  onChangePenalty,
}) => {
  console.log("penalty", penalty);
  console.log("selectedData", selectedData);

  const [isOpen, setIsOpen] = useState(false);
  const [isPay, setIsPay] = useState(false);
  const containerRef = useRef();

  const PaymentTeam = [
    "Senior Manager-Payment",
    "General Manager-Payment",
    "Assistant Manager-Payment",
    "Associates-Payment",
  ].includes(role);

  const handlePreview = () => {
    setIsOpen(true);
  };
  const handleOpenPay = () => {
    setIsPay(true);
  };
  const handleOnSubmit = () => {
    if (PaymentTeam && selectedData?.removal_final_approval) {
      updatePenalty();
    } else if (role === "Senior Manager-Development") {
      onFinalApprove();
    } else {
      onSubmit();
    }
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const getButtonText = () => {
    if (PaymentTeam && selectedData?.chit_id && !selectedData?.trans_id)
      return "Update";
    if (
      LocalDatabase.development.slice(1).includes(role) &&
      !selectedData?.chit_id
    )
      return "Submit";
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
  function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }
  const filteredRemovalData = removalData?.filter(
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
          {selectedData?.removal_final_approval && (
            <Grid
              sx={{
                display: "flex",
                justifyContent: "flex-end",
              }}
              item
              xl={12}
              lg={12}
              md={12}
              sm={12}
              xs={12}
            >
              <TouchButton
                text={
                  !selectedData?.settlement_status
                    ? "Pay"
                    : selectedData?.settlement_status === "Settlement Initiated"
                      ? "Initiate Payment"
                      : selectedData?.settlement_status ===
                          "Settlement Approved"
                        ? "Approve Payment"
                        : "Complete Payment"
                }
                onClick={handleOpenPay}
              />
            </Grid>
          )}
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <DropDown
              isSearch
              isLabel
              label={"Chit Id"}
              data={dropDownData}
              name={"chit_id"}
              value={values.chit_id || selectedData?.chit_id}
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
              value={values.full_name || selectedData?.full_name}
              onChange={onChange}
              error={errors.full_name}
              validationMessage={"Full Name is Required *"}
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
              label={"Branch"}
              isLabel
              size={"small"}
              name={"branch"}
              value={values.branch || selectedData?.branch}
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
              value={values.applicant_id || selectedData?.applicant_id}
              number
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Chit Amount"}
              isLabel
              size={"small"}
              name={"amount"}
              value={selectedData?.amount ?? values.amount}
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
              value={selectedData?.received_amount ?? values.received_amount}
              number
              onChange={onChange}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Remaining Amount"}
              isLabel
              size={"small"}
              name={"remaining_amount"}
              value={selectedData?.remaining_amount ?? values.remaining_amount}
              number
              disabled
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <Grid container spacing={2}>
              <Grid item xl={4} lg={4} md={4} sm={4} xs={4}>
                <InputComponent
                  size={"small"}
                  label={"Duration"}
                  isLabel
                  name={"duration"}
                  value={values.duration || selectedData?.duration}
                />
              </Grid>
              <Grid item xl={4} lg={4} md={4} sm={4} xs={4}>
                <InputComponent
                  size={"small"}
                  label={"Ins No"}
                  isLabel
                  name={"latest_paid_insNo"}
                  value={
                    values.latest_paid_insNo ||
                    selectedData?.latest_paid_insNo ||
                    "-"
                  }
                  disabled
                />
              </Grid>
              <Grid item xl={4} lg={4} md={4} sm={4} xs={4}>
                <InputComponent
                  size={"small"}
                  label={"Remaining Duration"}
                  isLabel
                  name={"remaining_duration"}
                  value={
                    values.remaining_duration ||
                    selectedData?.remaining_duration ||
                    0
                  }
                  disabled
                />
              </Grid>
            </Grid>
          </Grid>
          {PaymentTeam && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <InputComponent
                  size={"small"}
                  label={"Penalty Percent"}
                  isLabel
                  name={"penalty_percent"}
                  value={penalty.penalty_percent}
                  percent
                  onChange={onChangePenalty}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <InputComponent
                  size={"small"}
                  label={"Penalty Amount"}
                  isLabel
                  name={"penalty_amount"}
                  value={penalty.penalty_amount}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <InputComponent
                  size={"small"}
                  label={"GST Penalty Amount"}
                  isLabel
                  name={"gst_penalty"}
                  value={penalty.gst_penalty}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <InputComponent
                  size={"small"}
                  label={"Penalty Charges"}
                  isLabel
                  name={"penalty_charges"}
                  value={penalty.penalty_charges}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <InputComponent
                  size={"small"}
                  label={"Settlement Amount"}
                  isLabel
                  name={"balance_amount"}
                  value={
                    selectedData?.payment_details?.balance_amount ??
                    selectedData?.final_amount_to_pay ??
                    "0"
                  }
                  disabled
                />
              </Grid>
            </>
          )}
          {selectedData.is_removed_member && (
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
                    label="Removal Document"
                    value={selectedData?.removal_doc || ""}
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
                    {selectedData?.removal_doc?.map((file, index) => (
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
          {!selectedData?.is_removed_member && (
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <FileUpload
                labels={["Removal Document"]}
                data={values.removal_doc}
                onFileChange={onFileChange}
                formType={"removal_doc"}
                errorText={errors.removal_doc}
              />
            </Grid>
          )}
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TextAreaComponent
              textAreaLabel={"Removal Reason"}
              isLabel
              size={"small"}
              onChange={onChange}
              name={"removal_reason"}
              style={{ width: "100%" }}
              value={
                values.removal_reason ||
                selectedData?.removal_reason ||
                selectedData?.removal_status
              }
              error={
                errors.removal_reason ? "Removal Reason is required *" : ""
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
              onClick={handleOnSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          </Box>
        </Grid>
      )}
      <Box>
        <ModalComponent
          title={"Payment Form"}
          open={isPay}
          key={isPay ? "open" : "closed"}
          onClose={() => setIsPay(false)}
          selectedProp="PaymentEntryCreation"
          selectedData={selectedData}
          width={"650px"}
          bankingList={bankDetails}
          setShowForm={onCancel}
          update={update}
          role={role}
        />
      </Box>
    </>
  );
};

export default SuitRemovalForm;
