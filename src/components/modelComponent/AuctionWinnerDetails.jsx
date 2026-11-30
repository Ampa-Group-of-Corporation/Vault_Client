import { Box, Grid, Dialog, DialogContent } from "@mui/material";
import React, { useState } from "react";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import { FilePreview } from "../FilePreviewService";
import Helpers from "../../utills/Helpers";
import { background_color } from "../../utills/style";

function AuctionWinnerDetails({
  selectedData,
  onSubmit,
  onReject,
  customHeight,
  onCancel,
  role,
  groupDetail,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const handlePreview = () => {
    setIsOpen(true);
  };
  const closeModal = () => {
    setIsOpen(false);
  };

  const getDuration = groupDetail?.find(
    (item) => item.chit_id === selectedData.chit_id,
  )?.duration;

  const isLastAuction = Number(getDuration) == Number(selectedData?.auction_no);

  const monthlyDue = groupDetail?.find(
    (item) => item.chit_id === selectedData.chit_id,
  )?.monthly_due;

  let submitText = null;

  if (
    (role === "General Manager-Auction" ||
      role === "General Manager-Human Resource") &&
    selectedData?.winner_status === "winner_created"
  ) {
    submitText = "First Approve";
  } else if (
    role === "Senior Manager-Auction" ||
    role === "Senior Manager-Human Resource" ||
    selectedData?.winner_status === "Auction First Approved"
  ) {
    submitText = "Final Approve";
  }

  let cancelAuction;
  if (
    role === "General Manager-Auction" ||
    role === "General Manager-Human Resource"
  ) {
    cancelAuction = onCancel;
  } else if (
    role === "Senior Manager-Auction" ||
    role === "Senior Manager-Human Resource"
  ) {
    cancelAuction = onCancel;
  } else {
    cancelAuction = null;
  }

  const netDivident =
    selectedData?.round_status === "downwards"
      ? Number(selectedData?.net_dividend) -
        Number(selectedData?.dividend_round_off)
      : Number(selectedData?.net_dividend) +
        Number(selectedData?.dividend_round_off);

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
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.full_name}
              isLabel
              label={"Name"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.lot_no}
              isLabel
              label={"Lot No"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={Number(selectedData?.chit_amount)}
              isLabel
              label={"Chit Amount"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={Number(selectedData?.bid_amount)}
              isLabel
              label={"Bid Amount"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={Number(selectedData?.prize_amount)}
              isLabel
              label={"Prize Amount"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={Number(selectedData?.company_commission)}
              isLabel
              label={"Commission"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={Number(selectedData?.total_dividend)}
              isLabel
              label={"Dividend"}
              size={"small"}
              disabled
            />
          </Grid>

          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={Number(netDivident)}
              isLabel
              label={"Net Dividend"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={Number(selectedData?.dividend_per_person)}
              isLabel
              label={"Dividend Per Person"}
              size={"small"}
              disabled
            />
          </Grid>
          {!isLastAuction && (
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent
                value={Number(monthlyDue - selectedData?.dividend_per_person)}
                isLabel
                label={"Next Installment"}
                size={"small"}
                disabled
              />
            </Grid>
          )}
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={Helpers.transformString(selectedData?.winner_status)}
              isLabel
              label={"Status"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Dividend Round Off"}
              size={"small"}
              value={
                selectedData?.auction_details?.dividend_round_off
                  ? `${selectedData?.round_status === "downwards" ? "-" : "+"} ${selectedData.auction_details.dividend_round_off}`
                  : "0"
              }
              disabled
            />
          </Grid>
          <Grid item xl={10} lg={10} md={10} sm={10} xs={10}>
            {/* <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "stretch", sm: "flex-end" },
                gap: 2,
                width:"100%"
              }}
            > */}
            <InputComponent
              isLabel
              label={"Screenshot"}
              value={selectedData?.winner_ss_url}
              size={"small"}
              placeholder={"Click to Preview Image"}
            />
          </Grid>
          <Grid item xl={2} lg={2} md={2} sm={2} xs={2}>
            <TouchButton
              text="Preview"
              onClick={handlePreview}
              style={{
                marginTop: "1.5rem",
              }}
            />
            {/* </Box> */}
          </Grid>
        </Grid>
      </Box>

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
            <FilePreview
              fileUrl={selectedData?.winner_ss_url?.[0]}
              title="Preview"
              onClose={closeModal}
            />
          </DialogContent>
        </Dialog>
      )}
      {Boolean(submitText) && (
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
              onClick={cancelAuction}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
            <TouchButton
              success
              variant="contained"
              text={submitText}
              onClick={onSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          </Box>
        </Grid>
      )}
    </>
  );
}

export default AuctionWinnerDetails;
