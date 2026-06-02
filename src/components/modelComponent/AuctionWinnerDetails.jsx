import { Box, Grid } from "@mui/material";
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
    role === "General Manager-Auction" &&
    selectedData?.winner_status === "winner_created"
  ) {
    submitText = "First Approve";
  } else if (
    role === "Senior Manager-Auction" &&
    selectedData?.winner_status === "Auction First Approved"
  ) {
    submitText = "Final Approve";
  }

  let cancelAuction;
  if (role === "General Manager-Auction") {
    cancelAuction = onCancel;
  } else if (role === "Senior Manager-Auction") {
    cancelAuction = onCancel;
  } else {
    cancelAuction = null;
  }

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
              value={Number(selectedData?.total_dividend)}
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
                  ? selectedData?.auction_details?.dividend_round_off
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
              text="View"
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
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "120vh",
            background: background_color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={closeModal}
        >
          <div
            style={{
              width: "60vw",
              height: "120vh",
              borderRadius: "8px",
              overflow: "hidden",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <FilePreview
              fileUrl={selectedData?.winner_ss_url?.[0]}
              title="Preview"
              onClose={closeModal}
            />
          </div>
        </div>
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
