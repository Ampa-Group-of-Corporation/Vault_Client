// import React, { useEffect, useState } from "react";
// import { DatePicker, Space } from "antd";
// import "./DateComponent.css";
// import { Box } from "@mui/material";

// const DateComponent = ({
//   label,
//   name,
//   onChange,
//   DateStyle,
//   picker,
//   error,
//   format,
//   disbled,
//   reset,
//   setDate,
// }) => {
//   const datePickerStyles = {
//     width: "100%",
//     backgroundColor: "rgba(255,255,255,0.07)",
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: 700,
//     cursor: "pointer",
//     border: "none",
//     ...DateStyle,
//   };
//   const [selectedDate, setSelectedDate] = useState(null);

//   useEffect(() => {
//     if (reset) {
//       setDate(false);
//       setSelectedDate(null);
//     }
//   }, [reset]);

//   return (
//     <Space direction="vertical">
//       <label style={{ color: "#b1d0e0" }}>{label}</label>
//       <DatePicker
//         name={name}
//         value={selectedDate}
//         onChange={(date, dateString) => {
//           setSelectedDate(date);
//           onChange({ target: { name, value: dateString } });
//         }}
//         style={datePickerStyles}
//         popupClassName="custom-popup"
//         showToday={false}
//         allowClear={false}
//         picker={picker}
//         format={format}
//         disabled={disbled}
//       />
//       {error && (
//         <Box
//           sx={{
//             fontSize: "12px",
//             marginTop: "4px",
//             fontWeight: "500",
//             color: "#f3de05",
//             fontFamily: "Garet",
//           }}
//         >
//           {error}
//         </Box>
//       )}
//     </Space>
//   );
// };

// export default DateComponent;


import * as React from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

export default function DateComponent({ name, value, onChange,label,disabled }) {
  const parsedValue = value ? dayjs(value) : null;
const datePickerStyles = {
  width: "100%",
  height: "37px",
  backgroundColor: "rgba(255,255,255,0.07)",
  color: "#fff",
  fontSize: 18,
  fontWeight: 700,
  cursor: "pointer",
  border: "white",
  borderRadius: "3px",
  overflow: "hidden",
  '.MuiSvgIcon-root': {
    color: '#e5e5e5',
  },
  '.MuiInputBase-root': {
    height: "37px",
    lineHeight: "37px",
    overflow: "hidden",
  },
  '.MuiInputBase-input': {
    color: '#e5e5e5',
    fontSize: "14px",
    fontWeight:'700'
  },
  '.MuiStack-root': {
    paddingTop: "2px",
  },
  '.MuiOutlinedInput-notchedOutline': {
    border: "none", 
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    border: "none",
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    border: "none", 
  },
};

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
   <label style={{color:'#b1d0e0'}}>{label}</label>
      <DemoContainer components={['DatePicker', 'DatePicker']} >
        <DatePicker sx={datePickerStyles}
        disabled={disabled}
       
          name={name}
          format='DD-MM-YYYY'
          value={parsedValue}
          onChange={(date) => {
       
            onChange({ target: { name, value: date ? date.format('YYYY-MM-DD') : null } });
          }}
          slotProps={{
            popper: {
              sx: {
                '& .MuiPaper-root': {
                  backgroundColor: 'rgba(255, 255, 255, 0.13)',
                  color: '#fff', 
                  borderRadius: '8px', 
                  padding: '10px', 
                  backdropFilter:'blur(10px)'
                },
                "& .MuiSvgIcon-root":{
                  color:'#e5e5e5'
                },
                '& .css-rhmlg1-MuiTypography-root-MuiDayCalendar-weekDayLabel':{
                  color:'rgb(228, 187, 109)'
                },
                '& .css-1wy8uaa-MuiButtonBase-root-MuiPickersDay-root':{
                  color:'#e5e5e5'
                }

              },
            },
          }}

          
        />
      </DemoContainer>
    </LocalizationProvider>
  );
}
