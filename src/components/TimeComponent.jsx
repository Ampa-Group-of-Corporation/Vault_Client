// import * as React from 'react';
// import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { TimePicker } from '@mui/x-date-pickers/TimePicker';
// import { renderTimeViewClock } from '@mui/x-date-pickers/timeViewRenderers';

// export default function TimePickerViewRenderers() {
//   return (
//     <LocalizationProvider dateAdapter={AdapterDayjs}>
//       <DemoContainer components={['TimePicker']}>
//         <TimePicker
//           label="With Time Clock"
//           viewRenderers={{
//             hours: renderTimeViewClock,
//             minutes: renderTimeViewClock,
//             seconds: renderTimeViewClock,
//           }}
//         />
//       </DemoContainer>
//     </LocalizationProvider>
//   );
// }


import * as React from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { renderTimeViewClock } from '@mui/x-date-pickers/timeViewRenderers';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';


const StyledTextField = styled(TextField)(({ theme }) => ({
    '& .MuiInputLabel-root': { // Targeting the label
      color: '#ffffff', // Custom color for the label
    },
    '& .Mui-focused .MuiInputLabel-root': { // Label color when the field is focused
      color: '#ffcc00', // Change this to your desired color when focused
    },
    '& .MuiOutlinedInput-notchedOutline': {
      textAlign: 'left',
      position: 'absolute',
      bottom: '7px',
      right: '100px',
      top: '5px',
      left: '0',
      margin: '0',
      padding: '6px 4px',
      pointerEvents: 'none',
      borderRadius: 'inherit',
      borderStyle: 'solid',
      borderWidth: '1px',
      overflow: 'hidden',
      minWidth: '0%',
      borderColor: '#fff',
    },
  }));
  

const TimeComponent = ({ label, value, onChange, includeSeconds = false }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <TimePicker
        label={label || "Select Time"}
        value={value}
        onChange={onChange}
        views={includeSeconds ? ['hours', 'minutes', 'seconds'] : ['hours', 'minutes']}
        viewRenderers={{
          hours: renderTimeViewClock,
          minutes: renderTimeViewClock,
          ...(includeSeconds && { seconds: renderTimeViewClock }),
        }}
        renderInput={(params) => <StyledTextField {...params} />}
      />
    </LocalizationProvider>
  );
};

export default TimeComponent;

