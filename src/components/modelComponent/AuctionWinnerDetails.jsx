import { Box, Grid } from "@mui/material";
import React, { useState } from "react";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import { FilePreview } from "../FilePreviewService";

function AuctionWinnerDetails({
  selectedData,
  onSubmit,
  onReject,
  customHeight,
  onCancel,
  role,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const handlePreview = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };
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
    cancelAuction = onReject;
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
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.lot_no}
              isLabel
              label={"Lot No"}
              size={"small"}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.chit_amount}
              isLabel
              label={"Chit Amount"}
              size={"small"}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.bid_amount}
              isLabel
              label={"Bid Amount"}
              size={"small"}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.prize_amount}
              isLabel
              label={"Prize Amount"}
              size={"small"}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.company_commission}
              isLabel
              label={"Commission"}
              size={"small"}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.total_dividend}
              isLabel
              label={"Dividend"}
              size={"small"}
            />
          </Grid>

          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.total_dividend}
              isLabel
              label={"Net Dividend"}
              size={"small"}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.dividend_per_person}
              isLabel
              label={"Dividend Per Person"}
              size={"small"}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.ins_due}
              isLabel
              label={"Installment"}
              size={"small"}
            />
          </Grid>
          <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.winner_status}
              isLabel
              label={"Status"}
              size={"small"}
            />
          </Grid>
          <Grid item xl={9} lg={9} md={9} sm={12} xs={12}>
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
                label={"Screenshot"}
                value={selectedData?.winner_ss_url}
                size={"small"}
                placeholder={"Click to Preview Image"}
                style={{
                  width: "20rem",
                }}
              />
              <TouchButton
                text="View"
                onClick={handlePreview}
                sx={{ width: { xs: "100%", sm: "auto" } }}
              />
            </Box>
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
              borderRadius: "8px",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <FilePreview fileUrl={selectedData?.winner_ss_url?.[0]} />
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
              text={role === "General Manager-Auction" ? "Cancel" : "Reject"}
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
