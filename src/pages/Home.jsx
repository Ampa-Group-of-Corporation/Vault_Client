import React from "react";
import { bg_color, font_color } from "../utills/style";
import primary_logo from "../components/assets/primary_Logo.png";
import { Box, Grid } from "@mui/material";
import img from "../components/assets/Vector (1).png";
import img_1 from "../components/assets/sack-dollar-solid 1.png";
import img_2 from "../components/assets/coins-solid 1.png";
import img_3 from "../components/assets/circle-dollar-to-slot-solid 1.png";
import img_4 from "../components/assets/piggy-bank-solid 1.png";
import img_5 from "../components/assets/Vector (2).png";
const Home = () => {
  return (
    <section class="home">
      <div
        style={{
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
          <Box sx={{ width: "625px" ,marginTop:"-2rem"}}>
            <img
              src={primary_logo}
              alt="primary_logo"
              style={{ width: "100%", "--i": 1 }}
              className="description"
            />
          </Box>
        </Box>
        <Box
          sx={{
            width: "90%",
            textAlign: "justify",
            fontFamily: "Cambria",
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
          }}
        >
          <h1 className="description" style={{ "--i": 2 }}>
            THE PERFECT CHOICE FOR CHIT FUNDS
          </h1>
          <p
            style={{
              letterSpacing: "0.25px",
              // fontSize: "16px",
              fontWeight: 500,
              "--i": 3,
            }}
            className="description"
          >
            We are a non banking financial services company conducting auction
            chits under the central chit funds act 40/82. We are in business
            since 1947.
          </p>
        </Box>
        <Box
          sx={{
            textAlign: "justify",
            width: "90%",
            fontFamily: "Cambria",
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
          }}
        >
          <h1 className="description" style={{ "--i": 4 }}>
            WHEN YOU SHOULD THINK OF MFC
          </h1>
          <p
            style={{
              letterSpacing: "0.25px",
              // fontSize: "16px",
              fontWeight: 500,
              "--i": 5,
            }}
            className="description"
          >
            Chit Funds is a very innovative financial tool that let people to
            save and borrow at the same time. The Chit Funds concept has emerged
            from the most simple and common form of savings group called
            Rotating Savings and Credit Association (ROSCA) which means to "Save
            and Borrow" simultaneously.
          </p>
        </Box>
      </div>
      <div class="users-color-container">
        <span class="item" style={{ "--i": 1 }}></span>
        <img className="item" src={img_1} style={{ "--i": 2 }} />
        <span class="item" style={{ "--i": 3 }}></span>
        <img class="item" src={img} style={{ "--i": 4 }} />
        <img class="item" src={img_2} style={{ "--i": 10 }} />
        <span class="item" style={{ "--i": 11 }}></span>
        <img class="item" src={img_3} style={{ "--i": 12 }} />
        <span class="item" style={{ "--i": 5 }}></span>
        <span class="item" style={{ "--i": 9 }}></span>
        <img class="item" src={img_4} style={{ "--i": 8 }} />
        <span class="item" style={{ "--i": 7 }}></span>
        <img class="item" src={img_5} style={{ "--i": 6 }} />
        <img className="item" src="https://cdn2.iconfinder.com/data/icons/merger-and-acquisition-glyph/64/business-administration-financial-management-money-1024.png" style={{ "--i": 13 }} />
        <span className="item" style={{ "--i": 14 }}></span>
        <img className="item" src="https://icon-library.com/images/financial-icon-png/financial-icon-png-1.jpg" style={{ "--i": 15 }} />
        <span className="item" style={{ "--i": 16 }}></span>
      </div>
    </section>
  );
};

export default Home;
