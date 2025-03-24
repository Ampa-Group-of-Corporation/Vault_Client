import { useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import {
  LocalizationProvider,
  DateCalendar,
  PickersDay,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import EastIcon from "@mui/icons-material/East";

const initialValue = dayjs();

function CustomDay(props) {
  const { day, outsideCurrentMonth, ...other } = props;

  const isWeekend = day.day() === 0 || day.day() === 6;

  return (
    <PickersDay
      {...other}
      outsideCurrentMonth={outsideCurrentMonth}
      day={day}
      sx={{
        ...(isWeekend && {
          backgroundColor: "#D9D9D98A",
          "&:hover": {
            backgroundColor: "#D9D9D98A",
          },
        }),
      }}
    />
  );
}

export default function DateCalender() {
  const [currentDate, setCurrentDate] = useState(dayjs());

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          color: "white",
          borderRadius: "10px",
          paddingInline: "0.5rem",
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "0.25rem",
            backgroundColor: "#1F2F6C",
            padding: "0.5rem",
            borderRadius: "5px",
          }}
        >
          <Typography variant="h6">{currentDate.format("MMMM, DD")}</Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <IconButton
              sx={{ color: "white" }}
              onClick={() => setCurrentDate(currentDate.subtract(1, "month"))}
            >
              <EastIcon fontSize="small" sx={{ transform: "rotate(180deg)" }} />
            </IconButton>
            <IconButton
              sx={{ color: "white" }}
              onClick={() => setCurrentDate(currentDate.add(1, "month"))}
            >
              <EastIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        <DateCalendar
          value={currentDate}
          onChange={setCurrentDate}
          showDaysOutsideCurrentMonth
          disableFuture={false}
          disablePast={false}
          defaultValue={initialValue}
          slots={{
            day: CustomDay,
            calendarHeader: () => null,
          }}
          sx={{
            "& .MuiPickersDay-root": {
              color: "white",
              fontSize: "1rem",
            },
            "& .MuiDayCalendar-header": {
              justifyContent: "space-between",
              backgroundColor: "#1F2F6C",
            },
            "& .MuiTypography-root": {
              color: "white",
            },
            "& .MuiPickersDay-root": {
              borderRadius: "4px",
              color: "white",
            },

            "& .MuiDayCalendar-weekDayLabel": {
              color: "white",
              fontWeight: "bold",
            },
            "& .MuiPickersDay-root.Mui-disabled": {
              color: "#9FA8DA",
            },
            "& .css-flbe84-MuiDayCalendar-weekContainer": {
              justifyContent: "space-between",
              backgroundColor: "#1F2F6C",
              padding: "6px",
            },
            "& .MuiPickersSlideTransition-root": {
              overflowX: "clip !important",
            },
            width: "100%",
            margin: "0",
          }}
        />
      </Box>
    </LocalizationProvider>
  );
}
