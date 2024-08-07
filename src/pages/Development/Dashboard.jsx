import { Box, Grid } from "@mui/material";
import React from "react";
import { background_color } from "../../utills/style";
import InputComponent from "../../components/InputComponent";
import DropDown from "../../components/DropDown";
import TableComponent from "../../components/TableComponent";
import SubmitButton from "../../components/Buttons/SubmitButton";

const heading=[
  {id:1,head:'Chit Id'},
  {id:2,head:'Members'},
  {id:3,head:'Approved'},
  {id:4,head:'Not approval'},
  {id:5,head:'Rejected'},
  {id:6,head:'No of days'}


]
function createData(chit_id, members,approved, not_approval,rejected,no_of_days) {
  return { chit_id, members, approved, not_approval, rejected, no_of_days};
}

const rows = [
  createData("20000/513/25", 25, 25, 0,0,120),
  createData("MC10L/2020/0001", 50, 50, 0, 0,200),
  createData("MC15L/2020/0001", 50, 50, 0, 0,300),
  createData("MC4L/2021/0001", 40, 40, 0, 0,400),
  createData("MC10L/2021/0001", 50, 50, 0, 0,500),
];

const Dashboard = () => {



  return (
    <div>
      <Box sx={{padding:'12px'}}>
        {/* search section */}
        <Box
          sx={{
            background: background_color,
            backdropFilter: "blur(10px)",
            border: " 2px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "10px",
            boxShadow: " 0 0 40px rgba(8, 7, 16, 0.6)",
            paddingBottom:'15px'
          }}
        >
          <Grid container spacing={2} sx={{ width: "100%" }}>
            <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
              <InputComponent isLabel size={"small"} placeholder={"Search..."} label={"Search"}/>
              {/* <DropDown /> */}
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
              <DropDown isLabel label={"Chit Id"}/>
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
              <DropDown isLabel label={"Group"}/>
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
              <DropDown  isLabel label={"Group series"}/>
            </Grid>
          </Grid>
       
        
        </Box>
        <div>  <br/><TableComponent heading={heading} rows={rows}/></div>
      
      </Box>
      <SubmitButton/>
    </div>
  );
};

export default Dashboard;
