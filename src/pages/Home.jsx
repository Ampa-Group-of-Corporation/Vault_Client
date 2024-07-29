import React from "react";
import { bg_color, font_color } from "../utills/style";
import primary_logo from "../components/assets/primary_Logo.png";
import { Box, Grid } from "@mui/material";
const Home = () => {
  return (
    <div style={{ width: "100%", background: bg_color,color:font_color }} >
      <Grid container spacing={2}>
        <Grid

          item
          xl={12}
          lg={12}
          md={12}
          sm={12}
          xs={12}
          sx={{ textAlign: "center" }}
        >
          <Box sx={{width:'100%',display:'flex',justifyContent:"center",alignItems:'center'}}>
            <Box sx={{width:'600px'}}>

          <img src={primary_logo} alt="primary_logo"  style={{width:"100%"}}/>
            </Box>
          </Box>
        </Grid>
        <Grid
          item
          xl={6}
          lg={6}
          md={6}
          sm={12}
          xs={12}
          sx={{
            textAlign: "center",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Box sx={{ width: "450px" }}>
            <h1>THE PERFECT CHOICE FOR CHIT FUNDS</h1>
            <h3>MAYAVARAM FINANCIAL CHIT CORPORATION LTD.</h3>
            <p style={{textAlign:'justify'}}>
              We are a non banking financial services company conducting auction
              chits under the central chit funds act 40/82. We are in business
              since 1947.
            </p>
          </Box>
        </Grid>
        <Grid
          item
          xl={6}
          lg={6}
          md={6}
          sm={12}
          xs={12}
          sx={{
            textAlign: "center",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Box sx={{ width: "450px" }}><h1>WHEN YOU SHOULD THINK OF MFC</h1>
          <p  style={{textAlign:'justify'}}>
            Chit Funds is a very innovative financial tool that let people to
            save and borrow at the same time. The Chit Funds concept has emerged
            from the most simple and common form of savings group called
            Rotating Savings and Credit Association (ROSCA) which means to  "Save
            and Borrow" simultaneously.
          </p></Box>
          
        </Grid>
      </Grid>
    </div>
  );
};

export default Home;
