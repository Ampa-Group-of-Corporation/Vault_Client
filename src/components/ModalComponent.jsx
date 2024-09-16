import { Box, Card, Grid, Modal, Typography } from "@mui/material";
import React from "react";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import { background_color } from "../utills/style";
import TouchButton from "./Buttons/TouchButton";
import SubmitButton from "./Buttons/SubmitButton";
import DateComponent from "./DateComponent";

const ModalComponent = ({
  open,
  onClose,
  title,
  seriesCretion,
  transferCretion,
  removalCretion,
}) => {
  const Branch = [
    { id: 1, name: "Mayiladurai" },
    { id: 2, name: "Pondycherry" },
    { id: 3, name: "Karaikudi" },
    { id: 4, name: "Thenkasi" },
  ];
  const duration = [
    { id: 1, name: "Weekly" },
    { id: 2, name: "Monthly" },
    { id: 3, name: "fortnight)" },
  ];
  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          width: "400px",
          padding: "10px",
        }}
      >
        <Typography
          sx={{
            textAlign: "center",
            fontWeight: "600",
            fontSize: "18px",
            color: "#b1d0e0",
          }}
        >
          {title}
        </Typography>
        {seriesCretion && (
          <Grid container spacing={2}>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <DropDown isSearch isLabel label={"Branch"} data={Branch} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent label={"Series"} isLabel size={"small"} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent label={"Amount"} isLabel size={"small"} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <DropDown isLabel label={"Duration"} data={duration} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              {/* <InputComponent label={"Member"} isLabel size={"small"} /> */}
              <DateComponent label={"Date"} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <TouchButton text={"Cancel"} error onClick={onClose} />
                <TouchButton text={"Submit"} />
              </Box>
            </Grid>
          </Grid>
        )}
        {transferCretion && (
          <Grid container spacing={2}>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <DropDown isSearch isLabel label={"Branch"} data={Branch} />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <DropDown isSearch isLabel label={"Chit Id"} data={Branch} />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent label={"Member Name"} isLabel size={"small"} />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent label={"Lot No"} isLabel size={"small"} />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent label={"Total Amount"} isLabel size={"small"} />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent
                label={"Received Amount"}
                isLabel
                size={"small"}
              />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    gap: 2,
                  }}
                >
                  <InputComponent label={"Remaining"} isLabel size={"small"} />
                  <InputComponent label={"Total"} isLabel size={"small"} />
                </div>
              </div>
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent
                label={"Installment Due"}
                isLabel
                size={"small"}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent label={"Reason"} isLabel size={"small"} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <TouchButton text={"Cancel"} error onClick={onClose} />
                <TouchButton text={"Submit"} />
              </Box>
            </Grid>
          </Grid>
        )}
        {removalCretion && (
          <Grid container spacing={2}>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <DropDown isSearch isLabel label={"Branch"} data={Branch} />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <DropDown isSearch isLabel label={"Chit Id"} data={Branch} />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent label={"Member Name"} isLabel size={"small"} />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent label={"Lot No"} isLabel size={"small"} />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent label={"Total Amount"} isLabel size={"small"} />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent
                label={"Received Amount"}
                isLabel
                size={"small"}
              />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    gap: 2,
                  }}
                >
                  <InputComponent label={"Remaining"} isLabel size={"small"} />
                  <InputComponent label={"Total"} isLabel size={"small"} />
                </div>
              </div>
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent
                label={"Installment Due"}
                isLabel
                size={"small"}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent label={"Reason"} isLabel size={"small"} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <TouchButton text={"Cancel"} error onClick={onClose} />
                <TouchButton text={"Submit"} />
              </Box>
            </Grid>
          </Grid>
        )}
      </Card>
    </Modal>
  );
};

export default ModalComponent;
