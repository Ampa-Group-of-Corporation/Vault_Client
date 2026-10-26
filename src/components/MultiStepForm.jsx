import { Grid, Dialog, DialogContent } from "@mui/material";
import React, { useState } from "react";
import InputComponent from "./InputComponent";
import { background_color } from "../utills/style";
import Helpers from "../utills/Helpers";
import moment from "moment";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import {
  ArrowBackIos,
  ArrowForwardIos,
  SkipNext,
  SkipPrevious,
} from "@mui/icons-material";
import { SkipBack } from "lucide-react";
import TouchButton from "./Buttons/TouchButton";
import { FilePreview } from "./FilePreviewService";
import { toast } from "react-toastify";

const FORM_STEPS = [
  "chit Details",
  "user Basic Details",
  "user Address Details",
  "user Nominee Details",
  "user Documents Details",
  // "done",
];

// Styles
const containerStyle = {
  maxWidth: "700px",
  margin: "0 auto",
  padding: "20px",
  fontFamily: "Arial, sans-serif",
  backgroundColor: "#000a49",
  borderRadius: "0.5rem",
  boxShadow: "0px 4px 6px 0px rgb(196 199 215 / 63%)",
};

const headerStyle = {
  textAlign: "center",
  marginBottom: "0.5rem",
};

const progressBarContainer = {
  width: "100%",
  height: "8px",
  backgroundColor: "#e5e7eb",
  borderRadius: "4px",
  margin: "15px 0",
  overflow: "hidden",
};

const progressBarFill = {
  height: "100%",
  backgroundColor: "#7ba0b2",
  transition: "width 0.3s ease",
  borderRadius: "4px",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const buttonContainerStyle = {
  display: "flex",
  justifyContent: "space-between",
  gap: "10px",
};

const cancelButtonStyle = {
  ...buttonContainerStyle,
  width: "100%",
};

const primaryButtonStyle = {
  backgroundColor: "#2564eb00",
  color: "#b1d0e0",
  border: "2px solid #b1d0e0",
  borderRadius: "50%",
  cursor: "pointer",
  transition: "background-color 0.2s ease",
  marginLeft: "auto",
};

const secondaryButtonStyle = {
  backgroundColor: "#2564eb00",
  color: "#b1d0e0",
  border: "2px solid #b1d0e0",
  borderRadius: "50%",
  cursor: "pointer",
  transition: "background-color 0.2s ease",
};

export default function MultiStepForm({ data, onCancel }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formData, setFormData] = useState(data); // Pre-filled with dummy data
  const [open, setOpen] = useState(false);
  const [selectedData, setSelectedDate] = useState(null);

  const currentStep = FORM_STEPS[currentStepIndex];
  const handleNext = () => {
    if (currentStepIndex < FORM_STEPS.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleOpenPreview = (value) => {
    if (value == "No file found...") {
      console.log(value, "value from handle preview...");
      toast.error("No File Found....");
      return;
    }
    setOpen(true);
    setSelectedDate(value);
  };

  const handleClosePreview = () => {
    setOpen(false);
  };

  const getFileValue = (files) =>
    Array.isArray(files) && files.length > 0
      ? files.map((f) => f.name || f).join(", ")
      : "No file found...";

  const renderStep = () => {
    switch (currentStep) {
      case "chit Details":
        return (
          <Grid
            sx={{
              height: "65vh",
              overflow: "auto",
              "& .css-1ic19cg-MuiGrid-root": {
                width: "100%",
              },
              "&::-webkit-scrollbar": {
                width: "1px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: background_color,
                borderRadius: "10px",
              },
              "&::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "#555",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "transparent",
              },
            }}
          >
            <Grid container spacing={2} p={3}>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Branch"}
                  size={"small"}
                  name={"lot_no"}
                  value={formData.branch}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Chit ID"}
                  size={"small"}
                  name={"lot_no"}
                  value={formData.chit_id}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Substitute"}
                  size={"small"}
                  name={"lot_no"}
                  value={formData.substitute_application ? "Yes" : "No"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"IGST"}
                  size={"small"}
                  name={"lot_no"}
                  value={formData.is_igst ? "Yes" : "No"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Application Fees"}
                  size={"small"}
                  name={"lot_no"}
                  value={formData.certain_app_fee ? "Yes" : "No"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"GST"}
                  size={"small"}
                  name={"lot_no"}
                  value={formData.is_gst ? "Yes" : "No"}
                  disabled
                />
              </Grid>
              {formData.is_gst && (
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"GST No"}
                    size={"small"}
                    name={"gst_no"}
                    value={formData.gst_no}
                    disabled
                  />
                </Grid>
              )}
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Customer Type"}
                  size={"small"}
                  name={"gst_no"}
                  value={Helpers.toCapitalize(formData.customer_type)}
                  disabled
                />
              </Grid>
            </Grid>
          </Grid>
        );
      case "user Basic Details":
        return (
          <Grid
            sx={{
              height: "65vh",
              overflow: "auto",
              "& .css-1ic19cg-MuiGrid-root": {
                width: "100%",
              },
              "&::-webkit-scrollbar": {
                width: "1px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: background_color,
                borderRadius: "10px",
              },
              "&::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "#555",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "transparent",
              },
            }}
          >
            <Grid container spacing={2} p={3}>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Salutation"}
                  size={"small"}
                  name={"lot_no"}
                  value={formData.salutation}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Full Name"}
                  size={"small"}
                  name={"full_name"}
                  value={formData.full_name}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Gender"}
                  size={"small"}
                  name={"gender"}
                  value={formData.gender}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Date of birth"}
                  size={"small"}
                  name={"dob"}
                  value={moment(formData.dob).format("DD-MM-YYYY")}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Father Name"}
                  size={"small"}
                  name={"father_name"}
                  value={formData.father_name}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Marital status"}
                  size={"small"}
                  name={"marital_status"}
                  value={formData.marital_status}
                  disabled
                />
              </Grid>
              {["married", "widowed"].includes(formData.marital_status) && (
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Spouse Name"}
                    size={"small"}
                    name={"spouse_name"}
                    value={formData.spouse_name}
                    disabled
                  />
                </Grid>
              )}
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Aadhar Number"}
                  size={"small"}
                  name={"aadhar_no"}
                  value={formData.aadhar_no}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Occupation"}
                  size={"small"}
                  name={"occupation"}
                  value={formData.occupation}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Source Of Income"}
                  size={"small"}
                  name={"source_income"}
                  value={Helpers.transformString(formData.source_income)}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Monthly Income"}
                  size={"small"}
                  name={"monthly_income"}
                  value={formData.monthly_income}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Other Income"}
                  size={"small"}
                  name={"other_income"}
                  value={formData.other_income || "-"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Canvasser Comment"}
                  size={"small"}
                  name={"canvasser_comment"}
                  value={formData.canvasser_comment}
                  disabled
                />
              </Grid>
            </Grid>
          </Grid>
        );
      case "user Address Details":
        return (
          <Grid
            sx={{
              height: "65vh",
              overflow: "auto",
              "& .css-1ic19cg-MuiGrid-root": {
                width: "100%",
              },
              "&::-webkit-scrollbar": {
                width: "1px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: background_color,
                borderRadius: "10px",
              },
              "&::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "#555",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "transparent",
              },
            }}
          >
            <Grid container spacing={2} p={3}>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Address"}
                  size={"small"}
                  name={"address"}
                  value={formData.address}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"City"}
                  size={"small"}
                  name={"city"}
                  value={formData.city}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Pincode"}
                  size={"small"}
                  name={"pincode"}
                  value={formData.pincode}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"State"}
                  size={"small"}
                  name={"state"}
                  value={formData.state}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Country"}
                  size={"small"}
                  name={"country"}
                  value={"India"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Mobile No"}
                  size={"small"}
                  name={"mobile_no"}
                  value={formData.mobile_no}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Alternative Mobile No"}
                  size={"small"}
                  name={"alt_mobile_no"}
                  value={formData.alt_mobile_no || "-"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Email"}
                  size={"small"}
                  name={"email"}
                  value={formData.email || "-"}
                  disabled
                />
              </Grid>
            </Grid>
          </Grid>
        );
      case "user Nominee Details":
        return (
          <Grid
            sx={{
              height: "65vh",
              overflow: "auto",
              "& .css-1ic19cg-MuiGrid-root": {
                width: "100%",
              },
              "&::-webkit-scrollbar": {
                width: "1px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: background_color,
                borderRadius: "10px",
              },
              "&::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "#555",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "transparent",
              },
            }}
          >
            <Grid container spacing={2} p={3}>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Nominee Name"}
                  size={"small"}
                  name={"nominee_name"}
                  value={formData.nominee_name || "-"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Nominee Relationship"}
                  size={"small"}
                  name={"nominee_relation"}
                  value={formData.nominee_relation || "-"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Nominee Contact"}
                  size={"small"}
                  name={"nominee_contact"}
                  value={formData.nominee_contact || "-"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Nominee Address"}
                  size={"small"}
                  name={"nominee_address"}
                  value={formData.nominee_address || "-"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Introducer Type"}
                  size={"small"}
                  name={"introducer_type"}
                  value={formData.introducer_type}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Introducer Name 1"}
                  size={"small"}
                  name={"employee_name_1"}
                  value={formData.employee_name_1 || "-"}
                  disabled
                />
              </Grid>
               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Introducer Name 2"}
                  size={"small"}
                  name={"employee_name_2"}
                  value={formData.employee_name_2 || "-"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Refferal Code"}
                  size={"small"}
                  name={"ref_code"}
                  value={Helpers.transformString(formData.ref_code) || "-"}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Employee Share"}
                  size={"small"}
                  name={"employee_share"}
                  value={formData.employee_share}
                  disabled
                />
              </Grid>
            </Grid>
          </Grid>
        );
      case "user Documents Details":
        return (
          <Grid
            sx={{
              height: "65vh",
              overflow: "auto",
              "& .css-1ic19cg-MuiGrid-root": {
                width: "100%",
              },
              "&::-webkit-scrollbar": {
                width: "1px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: background_color,
                borderRadius: "10px",
              },
              "&::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "#555",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "transparent",
              },
            }}
          >
            <Grid container spacing={2} p={3}>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Personal Photo*"}
                  size={"small"}
                  name={"personal_photo"}
                  value={getFileValue(formData.personal_photo)}
                  onClick={() =>
                    handleOpenPreview(getFileValue(formData.personal_photo))
                  }
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Aadhar Card*"}
                  size={"small"}
                  name={"aadhar_card"}
                  value={getFileValue(formData.aadhar_card)}
                  onClick={() =>
                    handleOpenPreview(getFileValue(formData.aadhar_card))
                  }
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Pan Card"}
                  size={"small"}
                  name={"pan_card"}
                  value={getFileValue(formData.pan_card)}
                  onClick={() =>
                    handleOpenPreview(getFileValue(formData.pan_card))
                  }
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Bank Passbook*"}
                  size={"small"}
                  name={"bank_passbook"}
                  value={getFileValue(formData.bank_passbook)}
                  onClick={() =>
                    handleOpenPreview(getFileValue(formData.bank_passbook))
                  }
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Driving License"}
                  size={"small"}
                  name={"driving_license"}
                  value={getFileValue(formData.driving_license)}
                  onClick={() =>
                    handleOpenPreview(getFileValue(formData.driving_license))
                  }
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Voter ID"}
                  size={"small"}
                  name={"voter_id"}
                  value={getFileValue(formData.voter_id)}
                  onClick={() =>
                    handleOpenPreview(getFileValue(formData.voter_id))
                  }
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Smart Card"}
                  size={"small"}
                  name={"smart_card"}
                  value={getFileValue(formData.smart_card)}
                  onClick={() =>
                    handleOpenPreview(getFileValue(formData.smart_card))
                  }
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Signature Img*"}
                  size={"small"}
                  name={"signature"}
                  value={getFileValue(formData.signature)}
                  onClick={() =>
                    handleOpenPreview(getFileValue(formData.signature))
                  }
                />
              </Grid>
            </Grid>
          </Grid>
        );
      default:
        return null;
    }
  };

  const progressPercentage = ((currentStepIndex + 1) / FORM_STEPS.length) * 100;
  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h2
          style={{
            color: "#b1d0e0",
            fontSize: "21px",
            fontFamily: "Garet",
            fontWeight: 600,
          }}
        >
          Application Details
        </h2>

        <div style={progressBarContainer}>
          <div
            style={{
              ...progressBarFill,
              width: `${progressPercentage}%`,
            }}
          />
        </div>
        <p
          style={{
            color: "#b1d0e0",
            fontSize: "14px",
            fontFamily: "Garet",
            fontWeight: 600,
          }}
        >
          Step {currentStepIndex + 1} of {FORM_STEPS.length}:{" "}
          {currentStep.charAt(0).toUpperCase() + currentStep.slice(1)}
        </p>
      </div>

      <div style={formStyle}>{renderStep()}</div>

      <div style={buttonContainerStyle}>
        {currentStepIndex > 0 && currentStep !== "done" && (
          <div style={cancelButtonStyle}>
            <button onClick={handlePrevious} style={secondaryButtonStyle}>
              <SkipPrevious
                sx={{
                  mt: "4px",
                  ml: "2px",
                  mr: "2px",
                }}
              />
            </button>
            {currentStepIndex === 4 && (
              <TouchButton
                text={"Cancel"}
                error
                onClick={onCancel}
                size="small"
                touchStyle={{ padding: "6px 16px" }}
              />
            )}
          </div>
        )}
        {currentStepIndex !== FORM_STEPS.length - 1 && (
          <button onClick={handleNext} style={primaryButtonStyle}>
            <SkipNext
              sx={{
                mt: "4px",
                ml: "2px",
                mr: "2px",
              }}
            />
          </button>
        )}
      </div>
      {open && (
        <Dialog
          open={open}
          onClose={handleClosePreview}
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
            <FilePreview fileUrl={selectedData} onClose={handleClosePreview} />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
