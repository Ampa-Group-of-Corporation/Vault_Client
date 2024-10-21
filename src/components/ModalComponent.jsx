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
  selectedData,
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
  const [seriesCreation, setSeriesCreation] = useState({
    chit_id: "",
    amount: "",
    branch: "",
    duration_type: "",
    member: "",
  });
  const [convertAmount, setConvertAmount] = useState("");
  const [alphabetCount, setAlphabetCount] = useState(0);
  const [alreadyConverted, setAlreadyConverted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "amount") {
      setConvertAmount(value);
    } else {
      setSeriesCreation({ ...seriesCreation, [name]: value });
    }
  };

  const checking = (e) => {
    const { value, name } = e.target;

    if (name === "chit_id") {
      if (/\s/.test(value)) {
        return;
      }
      if (value === "") {
        setSeriesCreation({ ...seriesCreation, [name]: value });
        setConvertAmount(0);
        setAlphabetCount(0);
        setAlreadyConverted(false);
        return;
      }

      const currentAlphabets = value.match(/[a-zA-Z]/g) || [];
      if (currentAlphabets.length > 1) {
        return;
      }

      if (/^[0-9]*[a-zA-Z]?$/.test(value)) {
        setSeriesCreation({ ...seriesCreation, [name]: value });
        setAlphabetCount(currentAlphabets.length);
      }

      if (
        currentAlphabets.length === 1 &&
        /^[0-9]*[a-zA-Z]{1}[0-9\/]*$/.test(value)
      ) {
        setSeriesCreation({ ...seriesCreation, [name]: value });
      }

      if (currentAlphabets.length === 1 && !alreadyConverted) {
        const convertedValue = Helpers.convertValue(value);
        setConvertAmount(convertedValue);
        setAlreadyConverted(true);
      }
    }
  };

  const handleSubmit = async () => {
    try {
      const updatedData = {
        ...seriesCreation,
        chit_id: `MC${seriesCreation.chit_id}`,
        amount: convertAmount,
      };

      const response = await fetch("http://192.168.1.7:8080/api/createGroup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });
      const data = await response.json();
      console.log("Response from server:", data);
      onClose();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };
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
            margin: "8px",
          }}
        >
          {(seriesCretion == true && "Series Creation Details") ||
            (transferCretion == true && "Transfer Details") ||
            (removalCretion == true && "Removal Details") ||
            (suretyCreations == true && "Surety Request Details")}
        </Typography>
        {suretyCreations && (
          <Grid container spacing={2}>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent
                value={selectedData?.surety_info}
                isLabel
                label={"Surety Information"}
                size={"small"}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent
                value={selectedData?.full_name}
                isLabel
                label={"Full Name"}
                size={"small"}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent
                value={selectedData?.member_name}
                isLabel
                label={"Member Name"}
                size={"small"}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent
                value={selectedData?.created_by}
                isLabel
                label={"created_by"}
                size={"small"}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent
                value={selectedData?.surety_id}
                isLabel
                label={"Surety Id"}
                size={"small"}
              />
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
              <DropDown
                isSearch
                isLabel
                label={"Branch"}
                data={Branch}
                onChange={handleChange}
                name={"branch"}
                value={seriesCreation.branch}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent
                name={"chit_id"}
                value={seriesCreation.chit_id}
                isLabel
                label={"Series"}
                onChange={checking}
                prefix="MC"
                sx={{ colors: "white" }}
                size={"small"}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent
                isLabel
                label={"Amount"}
                value={convertAmount}
                size={"small"}
                onChange={handleChange}
                name={"amount"}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Duration Type"}
                data={duration}
                name={"duration_type"}
                disabled
                onChange={handleChange}
                value={seriesCreation.duration_type}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent
                label={"Member"}
                isLabel
                size={"small"}
                onChange={handleChange}
                name={"member"}
                value={seriesCreation.member}
              />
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
                <TouchButton text={"Submit"} onClick={handleSubmit} />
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
