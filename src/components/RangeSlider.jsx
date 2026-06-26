import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import { styled } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import InputComponent from "./InputComponent";
import { Grid, TextField } from "@mui/material";
import { background_color } from "../utills/style";
import { toast } from "react-toastify";

const IOSSlider = styled(Slider)(({ theme }) => ({
  color: "#FFFFFF",
  height: 20,
  marginLeft: -16,
  width: 250,
  "& .MuiSlider-thumb": {
    height: 22,
    width: 22,
    marginLeft: 5,
    boxShadow: "0 0 2px 0px rgba(0, 0, 0, 0.1)",
    "&:focus, &:hover, &.Mui-active": {
      boxShadow: "0px 0px 3px 1px rgba(0, 0, 0, 0.1)",
    },
  },
  "& .MuiSlider-track": {
    border: "none",
    height: 10,
  },
  "& .MuiSlider-rail": {
    opacity: 0.8,
    backgroundColor: "#000733",
    // marginLeft:30,
    width: 250,
  },
  "& .css-ttgsjq-MuiSlider-track": {
    backgroundColor: "#bac1c796",
    height: 11,
    width: 250,
    // marginLeft:35,
  },
}));

function ValueLabelComponent(props) {
  const { children, value } = props;
  return (
    <Tooltip enterTouchDelay={0} placement="top" title={`${value}%`}>
      {children}
    </Tooltip>
  );
}

export default function RangeSlider({
  onChange,
  rangeLabel,
  rangeStyle,
  sliderValue = [0, 100],
}) {
  const [value, setValue] = useState(sliderValue);

  useEffect(() => {
    setValue(sliderValue);
  }, [sliderValue]);

  const handleSliderChange = (event, newValue) => {
    const minVal = Math.max(0, Math.min(newValue[0], 100));
    const maxVal = Math.max(0, Math.min(newValue[1], 100));

    const fixedValue = [minVal, maxVal];
    setValue(fixedValue);
    onChange && onChange(event, fixedValue);
  };

  return (
    <Box
      pl={2}
      pt={2}
      width={"100%"}
      display={"flex"}
      flexDirection={"column"}
      gap={2}
    >
      <label style={{ color: "#b1d0e0" }}>{rangeLabel}</label>
      <Grid container spacing={2} gap={"40px"} pl={6}>
        <Grid xl={6} lg={6} md={6} sm={6} xs={12}>
          <IOSSlider
            value={value}
            min={0}
            max={100}
            onChange={handleSliderChange}
            valueLabelDisplay="auto"
            aria-labelledby="range-slider"
            disableSwap
            slots={{ valueLabel: ValueLabelComponent }}
            style={{ marginTop: 18, ...rangeStyle }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "15px",
            }}
          >
            <h2
              style={{
                color: "#ffff",
                background: background_color,
                borderRadius: 3,
                width: 40,
                fontSize: 11,
                fontWeight: "500",
                padding: "4px 12px 2px",
                marginLeft: "-35px",
              }}
            >
              0%
            </h2>
            <h2
              style={{
                color: "#ffff",
                background: background_color,
                borderRadius: 3,
                width: 40,
                fontSize: 11,
                fontWeight: "500",
                padding: "4px 8px 2px",
              }}
            >
              100%
            </h2>
          </div>
        </Grid>
        <Grid xl={5} lg={5} md={5} sm={5} xs={12}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 2,
            }}
          >
            <TextField
              id="outlined-basic"
              label="Min"
              variant="outlined"
              placeholder="Min"
              size="small"
              value={value[0] === null ? "" : value[0]} // stays empty until typed
              inputProps={{ min: 0, max: value[1] || 100 }}
              onChange={(e) => {
                let newMin =
                  e.target.value === "" ? null : parseInt(e.target.value);

                if (newMin !== null) {
                  if (isNaN(newMin)) newMin = null;
                  else if (newMin < 0) newMin = 0;
                  else if (value[1] !== null && newMin >= value[1]) {
                    newMin = value[1] - 1 >= 0 ? value[1] - 1 : 0;
                  }
                }

                const updated = [newMin, value[1]];
                setValue(updated);
                onChange && onChange(e, updated);
              }}
              style={{ height: 40 }}
              sx={{
                backgroundColor: background_color,
                borderRadius: "4px",
                "& .MuiOutlinedInput-root": {
                  height: "30px",
                  width: "65px",
                  padding: 0.9,
                  marginTop: "10px",
                  marginLeft: "4px",
                  fontFamily: "Garet",
                  "& .MuiInputBase-input": {
                    color: "#fff",
                  },
                  "& fieldset": {
                    border: "none",
                  },
                },
                "& .MuiInputBase-input::placeholder": {
                  fontFamily: "Garet",
                  fontSize: "14px",
                },
                "& .MuiInputLabel-root": {
                  color: "#fff",
                },

                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#fff",
                },
                "& .css-1n4twyu-MuiInputBase-input-MuiOutlinedInput-input": {
                  fontFamily: "Garet",
                },

                "& .css-1jy569b-MuiFormLabel-root-MuiInputLabel-root": {
                  position: "absolute",
                  left: "-10px",
                  top: "10px",
                  fontSize: "14px",
                  fontWeight: "500",
                  fontFamily: "Garet",
                  color: "#FFF",
                },
                "& .css-1ald77x": {
                  position: "absolute",
                  left: "-10px",
                  top: "10px",
                  fontSize: "14px",
                  fontWeight: "500",
                  fontFamily: "Garet",
                },
              }}
            />
            <h3 style={{ margin: 11, padding: 2, color: "#fff" }}>-</h3>
            <TextField
              id="outlined-basic"
              label="Max"
              variant="outlined"
              placeholder="Max"
              size="small"
              value={value[1] === null ? "" : value[1]}
              inputProps={{
                min: value[0] !== null,
                max: 100,
              }}
              onChange={(e) => {
                let newMax =
                  e.target.value === "" ? null : parseInt(e.target.value);

                if (newMax !== null) {
                  if (isNaN(newMax)) newMax = null;
                  else if (value[0] !== null && newMax <= value[0]) {
                  } else if (newMax > 100) {
                    newMax = 100;
                  }
                }

                const updated = [value[0], newMax];
                setValue(updated);
                onChange && onChange(e, updated);
              }}
              style={{ height: 40 }}
              sx={{
                backgroundColor: background_color,
                borderRadius: "4px",
                "& .MuiOutlinedInput-root": {
                  height: "30px",
                  width: "70px",
                  padding: 0.7,
                  marginTop: "10px",
                  marginLeft: "2px",
                  color: "#fff",
                  "& fieldset": {
                    border: "none",
                  },
                },
                "& .css-1n4twyu-MuiInputBase-input-MuiOutlinedInput-input": {
                  fontFamily: "Garet",
                },
                "& .MuiInputLabel-root": {
                  color: "#ffff",
                },
                ".css-1jy569b-MuiFormLabel-root-MuiInputLabel-root": {
                  position: "absolute",
                  left: "-10px",
                  top: "10px",
                  fontSize: "14px",
                  fontWeight: "500",
                  fontFamily: "Garet",
                },
                "& .css-1ald77x": {
                  position: "absolute",
                  left: "-10px",
                  top: "10px",
                  fontSize: "14px",
                  fontWeight: "500",
                  fontFamily: "Garet",
                },
                "& .css-1ald77x": {
                  position: "absolute",
                  left: "-10px",
                  top: "10px",
                  fontSize: "14px",
                  fontWeight: "500",
                  fontFamily: "Garet",
                },
              }}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
