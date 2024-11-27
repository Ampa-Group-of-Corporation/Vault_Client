import React from "react";
import { bg_color, font_color } from "../utills/style";
import primary_logo from "../components/assets/primary_Logo.png";
import { Box, Grid } from "@mui/material";
import img from "../components/assets/Vector (1).png"
import img_1 from "../components/assets/sack-dollar-solid 1.png"
import img_2 from "../components/assets/coins-solid 1.png"
import img_3 from "../components/assets/circle-dollar-to-slot-solid 1.png"
import img_4 from "../components/assets/piggy-bank-solid 1.png"
import img_5 from "../components/assets/Vector (2).png"
const Home = () => {
  return (
    <div style={{ width: "100%", background: bg_color, color: font_color }}>
      <Grid container spacing={2}>
        <Grid
          item
          xl={6}
          lg={6}
          md={6}
          sm={12}
          xs={12}

        >
          <Grid
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
            }}
          >
            <Box
              sx={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Box sx={{ width: "500px" }}>
                <img
                  src={primary_logo}
                  alt="primary_logo"
                  style={{ width: "100%" }}
                />
              </Box>
            </Box>
            <Box
              sx={{
                width:"75%",
                textAlign: "justify",
                fontFamily: "Cambria",
                display: "flex",
                flexDirection: "column",
                gap: "0.25rem",
              }}
            >
              <h1>THE PERFECT CHOICE FOR CHIT FUNDS</h1>
              <h3>MAYAVARAM FINANCIAL CHIT CORPORATION LTD.</h3>
              <p
                style={{
                  letterSpacing: "1px",
                  fontSize: "12px",
                  fontWeight: 500,
                }}
              >
                We are a non banking financial services company conducting
                auction chits under the central chit funds act 40/82. We are in
                business since 1947.
              </p>
            </Box>
            <Box
              sx={{
                textAlign:"justify",
                width:"75%",
                fontFamily: "Cambria",
                display: "flex",
                flexDirection: "column",
                gap: "0.25rem",
              }}
            >
              <h1>WHEN YOU SHOULD THINK OF MFC</h1>
              <Box
                sx={{
                  letterSpacing: "1px",
                  fontSize: "12px",
                  fontWeight: 500,
                  "& .css-1ey9tec":{
                   textAlign:{
                    xs: "center",
                    sm: "center",
                    md: "center",
                    xl:"start",
                    lg:"start"
                   }
                  }
                }}
              >
                Chit Funds is a very innovative financial tool that let people
                to save and borrow at the same time. The Chit Funds concept has
                emerged from the most simple and common form of savings group
                called Rotating Savings and Credit Association (ROSCA) which
                means to "Save and Borrow" simultaneously.
              </Box>
            </Box>
          </Grid>
        </Grid>
        <Grid
          item
          xl={6}
          lg={6}
          md={6}
          sm={12}
          xs={12}
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {" "}
          <section className="home">
            <div className="users-color-container">
              <span className="item"  style={{ '--i': 1 }}></span>
              <img
                className="item"
                src={img_1}
                style={{ '--i': 2 }}
                alt=""
                width={"100px"}
                height={"100px"}
              />
              <span className="item"  style={{ '--i': 3 }}></span>
              <img
                className="item"
                src={img}
                style={{ '--i': 4 }}
                alt=""
              />

              <img
                className="item"
                src={img_2}
                style={{ '--i': 10 }}
                alt=""
              />
              <span className="item" style={{ '--i': 11 }}></span>
              <img
                className="item"
                src={img_3}
                style={{ '--i':12 }}
                alt=""
              />
              <span className="item" style={{ '--i':5 }}></span>

              <span className="item"  style={{ '--i': 9 }}></span>
              <img
                className="item"
                src={img_4}
                style={{ '--i': 8 }}
                alt=""
              />
              <span className="item"  style={{ '--i': 7 }}></span>
              <img
                className="item"
                src={img_5}
                style={{ '--i': 6 }}
                alt=""
              />
            </div>
          </section>
        </Grid>
      </Grid>
    </div>
  );
};

export default Home;
