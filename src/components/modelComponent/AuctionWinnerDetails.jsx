import { Grid } from "@mui/material";
import React from "react";
import InputComponent from "../InputComponent";

const AuctionWinnerDetails = ({ selectedData, closeModal, handlePreview, isOpen }) => (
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
    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
      <InputComponent
        value={selectedData?.winner_status}
        isLabel
        label={"Status"}
        size={"small"}
      />
    </Grid>
    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
      <div>
        <InputComponent
          isLabel
          label={"Screenshot"}
          value={selectedData?.winner_ss_url}
          size={"small"}
          onClick={handlePreview}
          placeholder={"Click to Preview Image"}
        />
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
              <img
                src={selectedData?.winner_ss_url}
                alt="Preview"
                style={{ width: "500px", height: "auto" }}
              />
            </div>
          </div>
        )}
      </div>
    </Grid>
  </Grid>
);

export default AuctionWinnerDetails;
