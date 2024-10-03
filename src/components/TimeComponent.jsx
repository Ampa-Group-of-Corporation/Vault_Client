import React from "react";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { MobileTimePicker } from "@mui/x-date-pickers/MobileTimePicker";


const TimeComponent = ({ timeLabel }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DemoContainer components={["MobileTimePicker", "MobileTimePicker"]}>
        <MobileTimePicker label={timeLabel} openTo="minutes" />
      </DemoContainer>
    </LocalizationProvider>
  );
};
export default TimeComponent;
