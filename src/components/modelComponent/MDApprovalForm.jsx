import { Box, Card, Grid, Modal, Typography } from "@mui/material";
import InputComponent from "../InputComponent";
import TextAreaComponent from "../TextAreaComponent";
import TouchButton from "../Buttons/TouchButton";
import DateComponent from "../DateComponent";
import { background_color } from "../../utills/style";
import Helpers from "../../utills/Helpers";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import MultiStepForm from "./MultiStepForm";
import { useSelector } from "react-redux";

export default function MDApprovalForm({
  values,
  onChange,
  onSubmit,
  onReplay,
  onApprove,
  onCancel,
  customHeight,
  selectedData,
  title,
  label,
  errors,
  role,
}) {
  const filterdSelectedData = Array.isArray(selectedData)
    ? selectedData?.[0]
    : selectedData;

  const loading = useSelector((state) => state.resource.loading)
  const pathname = useLocation();
  const [userDetails, setUserDetails] = useState({});
  const [isOpen, setIsOpen] = useState(false);

  console.log(selectedData,"selectedData");
  const handleOpenApplicant = (value) => {
    setIsOpen(true);
    let getApplicant;
    getApplicant = selectedData[2]?.filter(
      (item) => item.applicant_id === value,
    );
    return setUserDetails(getApplicant);
  };

  const handleCloseApplicant = () => {
    setIsOpen(false);
  };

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
              label={"Canvasser Name"}
              isLabel
              size={"small"}
              name={"future_dues"}
              value={
                filterdSelectedData?.employee_name ||
                filterdSelectedData?.agent_name
              }
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label={"Applicant Id"}
              isLabel
              size={"small"}
              name={"applicant_id"}
              value={filterdSelectedData?.applicant_id}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              isLabel
              label={"Branch"}
              name={"branch"}
              size={"small"}
              value={filterdSelectedData?.branch}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              size={"small"}
              isLabel
              label={"Chit Id"}
              name={"chit_id"}
              value={filterdSelectedData?.chit_id}
            />
          </Grid>
          {(selectedData[1] === "Payment" || label === "Payment") && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <InputComponent
                  size={"small"}
                  isLabel
                  label={"Lot No"}
                  name={"lot_no"}
                  value={filterdSelectedData?.lot_no}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <InputComponent
                  label={"Chit Amount"}
                  isLabel
                  size={"small"}
                  value={Helpers.convertValue(filterdSelectedData?.chit_id)}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <DateComponent
                  label={"Auction Date"}
                  name={"auction_date"}
                  value={
                    selectedData[1]?.[0]?.auction_date ||
                    filterdSelectedData?.auction_date
                  }
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <InputComponent
                  label={"Prize Amount"}
                  isLabel
                  size={"small"}
                  name={"prize_amount"}
                  value={
                    selectedData[1]?.[0]?.prize_amount ||
                    filterdSelectedData?.prize_amount
                  }
                  disabled
                />
              </Grid>
              {label === "Payment" && (
                <>
                  <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                    <InputComponent
                      label={"Future Dues"}
                      isLabel
                      size={"small"}
                      name={"future_dues"}
                      value={filterdSelectedData?.future_dues}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                    <InputComponent
                      label={"Duration"}
                      isLabel
                      size={"small"}
                      value={filterdSelectedData?.installment_dues?.length - 1}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                    <InputComponent
                      label={"Remaining Duration"}
                      isLabel
                      size={"small"}
                      value={filterdSelectedData?.remaining_duration}
                      disabled
                    />
                  </Grid>
                </>
              )}
            </>
          )}
          {!Array.isArray(selectedData) && (
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <TextAreaComponent
                textAreaLabel={"Canvasser Comment"}
                size={"small"}
                name={"canvasser_comment"}
                value={filterdSelectedData?.canvasser_comment}
                disabled
              />
            </Grid>
          )}
          {pathname.pathname !== "/payment/surety" && (
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <TextAreaComponent
                textAreaLabel={"Comments"}
                size={"small"}
                name={"consent_letter"}
                value={filterdSelectedData?.consent_letter}
                style={{ height: "150px" }}
                onChange={onChange}
                disabled={role === "Admin" ? true : false}
                 error={
                  errors?.consent_letter && "Comments is required *"
                }
              />
            </Grid>
          )}
          {role !== "Admin" && pathname.pathname === "/payment/surety" && (
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <TextAreaComponent
                name={"payment_consent"}
                textAreaLabel="Consent Letterss"
                value={values?.payment_consent}
                onChange={onChange}
                style={{ height: "150px", maxHeight: "150px" }}
                error={
                  errors?.payment_consent && "Consent Letter is required *"
                }
              />
            </Grid>
          )}
        </Grid>
        <Modal
          open={values.open}
          onClose={onReplay}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            "& .css-i9fmh8-MuiBackdrop-root-MuiModal-backdrop": {
              backgroundColor: "rgba(0, 10, 73, 0.70)",
            },
          }}
        >
          <Box>
            <Card
              sx={{
                background: background_color,
                backdropFilter: "blur(3px)",
                width: "500px",
                height: "300px",
                padding: "8px",
                "&::-webkit-scrollbar": {
                  width: "0",
                },
              }}
            >
              <Typography
                sx={{
                  textAlign: "center",
                  fontWeight: "600",
                  fontSize: "18px",
                  color: "#b1d0e0",
                  margin: "8px",
                }}
              >
                {title}
              </Typography>
              <TextAreaComponent
                name={
                  selectedData[1] === "Payment"
                    ? "md_consent_reply"
                    : "md_consent"
                }
                textAreaLabel={"Consent Letter"}
                value={
                  selectedData[1] === "Payment"
                    ? values.md_consent_reply
                    : values.md_consent
                }
                onChange={onChange}
                style={{ height: "150px", maxHeight: "150px" }}
                error={
                  (selectedData[1] === "Payment"
                    ? errors?.md_consent_reply
                    : errors?.md_consent) &&
                  "Consent Reply Letter is required *"
                }
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBlock: "1rem",
                }}
              >
                <TouchButton
                  error
                  text={"Reject"}
                  onClick={() => onApprove(false)}
                />
                <TouchButton
                  success
                  text={"Approve"}
                  onClick={() => onApprove(true)}
                />
              </div>
            </Card>
          </Box>
        </Modal>
        <Modal
          open={isOpen}
          onClose={handleCloseApplicant}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            "& .css-i9fmh8-MuiBackdrop-root-MuiModal-backdrop": {
              backgroundColor: "rgba(229, 229, 229, 0.4)",
              backdropFilter: "blur(5px)",
            },
          }}
        >
          <MultiStepForm data={userDetails} onCancel={handleCloseApplicant} />
        </Modal>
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
            }}
          >
            {role === "Admin" && pathname.pathname === "/ceo/pendings" && (
              <TouchButton
                text={"View Application"}
                onClick={() =>
                  handleOpenApplicant(filterdSelectedData?.applicant_id)
                }
                size="small"
                touchStyle={{
                  background:
                    "linear-gradient(180deg, rgb(243 178 53) 0%, #cd7e03 50%);",
                  "&:hover": {
                    background:
                      "linear-gradient(180deg, rgb(243 178 53) 0%, #cd7e03 50%);",
                  },
                }}
              />
            )}
            <TouchButton
              success
              variant="contained"
              text={
                role === "Admin"
                  ? "Reply"
                  : role !== "Admin" && pathname.pathname !== "/ceo/pendings"
                    ? "Submit"
                    : "Waiting For MD Approval"
              }
              onClick={
                role === "Admin"
                  ? onReplay
                  : role !== "Admin" && pathname.pathname !== "/ceo/pendings"
                    ? onSubmit
                    : null
              }
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          </div>
        </Box>
      </Grid>
    </>
  );
}