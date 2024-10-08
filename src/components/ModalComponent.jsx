import { Box, Card, colors, Grid, Modal, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import { background_color } from "../utills/style";
import TouchButton from "./Buttons/TouchButton";
import Helpers from "../utills/Helpers";

const ModalComponent = ({
  open,
  onClose,
  title,
  seriesCretion,
  transferCretion,
  removalCretion,
  suretyCreations,
  selectedData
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
  const [first, setFirst] = useState({ chit_id: "", amt: "" });
  const [second, setSecond] = useState(0);
  const [alphabetCount, setAlphabetCount] = useState(0);

  const checking = (e) => {
    const { value, name } = e.target;
    if (name === "chit_id") {
      if (/\s/.test(value)) {
        return;
      }
      if (value === "") {
        setFirst({ ...first, [name]: value });
        setSecond(0);
        setAlphabetCount(0);
        return;
      }
      const currentAlphabets = value.match(/[a-zA-Z]/g) || [];
      if (currentAlphabets.length > 1) {
        return;
      }
      if (/^[0-9]*[a-zA-Z]?$/.test(value)) {
        setFirst({ ...first, [name]: value });
        setAlphabetCount(currentAlphabets.length);
      }
    } else {
      setFirst({ ...first, [name]: value });
    }
    if (first.chit_id.match(/[0-9A-Za-z]/)) {
      setSecond(Helpers.convertValue(value));
      console.log("checking...", Helpers.convertValue(value));
    } else {
      setSecond(0);
    }
  };
  console.log("checking...", selectedData?.first_level_status);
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
            margin: '8px'
          }}
        >
          {seriesCretion == true && "Series Creation Details" || transferCretion == true && "Transfer Details" || removalCretion == true && "Removal Details" || suretyCreations == true && "Surety Request Details"}
        </Typography>
        {suretyCreations && (
          <Grid container spacing={2}>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent value={selectedData?.surety_info} isLabel label={"Surety Information"} size={"small"} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent value={selectedData?.full_name} isLabel label={"Full Name"} size={"small"} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent value={selectedData?.member_name} isLabel label={"Member Name"} size={"small"} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent value={selectedData?.created_by} isLabel label={"created_by"} size={"small"} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent value={selectedData?.surety_id} isLabel label={"Surety Id"} size={"small"} />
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
                <TouchButton text={"ReConsider"} error onClick={onClose} />
                <TouchButton text={"Approved"} />
              </Box>
            </Grid>
          </Grid>
        )}
        {seriesCretion && (
          <Grid container spacing={2}>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <DropDown isSearch isLabel label={"Branch"} data={Branch} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent name={"chit_id"} value={first.chit_id} isLabel label={"Series"} onChange={checking} prefix='MC' sx={{ colors: 'white' }} size={"small"} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent name={"amt"} isLabel label={"Amount"} value={second} size={"small"} />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Duration Type"}
                data={duration}
                disabled
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent label={"Member"} isLabel size={"small"} />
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
