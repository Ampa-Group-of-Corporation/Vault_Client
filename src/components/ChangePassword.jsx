import React from "react";
import SubmitButton from "./Buttons/SubmitButton";
import InputComponent from "./InputComponent";
import { Card, Grid } from "@mui/material";
import { background_color, text_color } from "../utills/style";

const ChangePassword = () => {
  return (
    <div>
      <Card
        sx={{
          borderRadius: 3,
          boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
          width: "100%",
          padding: 2,
          backgroundColor: background_color,
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: text_color,
            fontFamily: "garet",
            margin: 5,
          }}
        >
          Change Password
        </h2>
        <Grid container spacing={2} p={3}>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Old Password"}
              isLabel
              size={"small"}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"New Password"}
              isLabel
              size={"small"}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Confirm Password"}
              isLabel
              size={"small"}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Change Mobile No"}
              isLabel
              size={"small"}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Change Email ID"}
              isLabel
              size={"small"}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12} />
          <Grid
            item
            xl={6}
            lg={6}
            md={6}
            sm={12}
            xs={12}
            sx={{ float: "left" }}
          >
            <SubmitButton text={"Cancel"} buttonStyle={{ marginTop: 10 }} />
          </Grid>
          <Grid
            item
            xl={6}
            lg={6}
            md={6}
            sm={12}
            xs={12}
            sx={{ display: "flex", justifyContent: "end" }}
          >
            <SubmitButton text={"Update"} buttonStyle={{ marginTop: 10 }} />
          </Grid>
        </Grid>
      </Card>
    </div>
  );
};

export default ChangePassword;
