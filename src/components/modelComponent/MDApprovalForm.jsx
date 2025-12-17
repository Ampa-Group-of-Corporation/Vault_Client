import { Box, Card, Grid, Modal, Typography } from "@mui/material";
import InputComponent from "../InputComponent";
import TextAreaComponent from "../TextAreaComponent";
import TouchButton from "../Buttons/TouchButton";
import DateComponent from "../DateComponent";
import ModalComponent from "../ModalComponent";
import { background_color } from "../../utills/style";
import Helpers from "../../utills/Helpers";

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
              value={filterdSelectedData?.employee_name}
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
          {role === "Admin" && (
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <TextAreaComponent
                textAreaLabel={"Comments"}
                size={"small"}
                value={filterdSelectedData?.consent_letter}
                style={{ height: "150px" }}
                disabled
              />
            </Grid>
          )}
          {role !== "Admin" && (
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <TextAreaComponent
                textAreaLabel={"Comments"}
                size={"small"}
                name={
                  label === "Payment"
                    ? "payment_consent"
                    : "senior_consent_letter"
                }
                value={
                  label === "Payment"
                    ? values.payment_consent
                    : values.senior_consent_letter
                }
                onChange={onChange}
                style={{ height: "150px" }}
                error={
                  label === "Payment"
                    ? errors?.payment_consent &&
                      "Payment Consent Letter is required *"
                    : errors?.consent_letter && "Consent Letter is required *"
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
                name={"admin_consent_letter"}
                textAreaLabel={"Consent Letter"}
                value={values.admin_consent_letter}
                onChange={onChange}
                style={{ height: "150px", maxHeight: "150px" }}
                error={
                  (selectedData[1] === "Payment"
                    ? errors?.md_consent_reply
                    : errors?.md_consent) &&
                  "Consent Replay Letter is required *"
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
                  text={"Approved"}
                  onClick={() => onApprove(true)}
                />
              </div>
            </Card>
          </Box>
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
          <TouchButton
            success
            variant="contained"
            text={
              selectedData?.[1] === "Payment" ||
              selectedData?.[1] === "Application"
                ? "Reply"
                : "Submit"
            }
            onClick={
              selectedData?.[1] === "Payment" ||
              selectedData?.[1] === "Application"
                ? onReplay
                : onSubmit
            }
            size="small"
            touchStyle={{ padding: "6px 16px" }}
          />
        </Box>
      </Grid>
    </>
  );
}
