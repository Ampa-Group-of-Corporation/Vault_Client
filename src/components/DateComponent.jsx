import  React from 'react';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { DatePicker  } from '@mui/x-date-pickers/DatePicker';


import { DatePicker, Space } from 'antd';
const onChange = (date, dateString) => {
  console.log(date, dateString);
};

const DynamicDatePicker=()=> {
  return (
    // <LocalizationProvider dateAdapter={AdapterDayjs}>
    //   <DemoContainer components={['DatePicker']}>
    //     <DatePicker label="Basic date picker" />
    //   </DemoContainer>
    // </LocalizationProvider>
    <Space direction="vertical">
    <DatePicker onChange={onChange} />

  </Space>
  );
}
export default DynamicDatePicker;