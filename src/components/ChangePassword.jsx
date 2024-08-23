import { Box, Card, Grid } from "@mui/material";
import React from "react";
import "./ChangePassword.css";
import SubmitButton from "./Buttons/SubmitButton";
import InputComponent from "./InputComponent";

const ChangePassword = () => {
  return (
    <div class="change-password-page">
      <div class="change-password-form">
        <InputComponent
          label={"Old Password"}
          isLabel
          size={"small"}
          labelStyle={{
            margin: 5,
            color: "rgb(228, 187, 109)",
            fontSize: 16,
            fontWeight: 700,
            marginRight: 188,
          }}
        />
        <InputComponent
          label={"New Password"}
          isLabel
          size={"small"}
          labelStyle={{
            margin: 5,
            color: "rgb(228, 187, 109)",
            fontSize: 16,
            fontWeight: 700,
            marginRight: 183,
          }}
        />
        <InputComponent
          label={"Confirm Password"}
          isLabel
          size={"small"}
          labelStyle={{
            margin: 5,
            color: "rgb(228, 187, 109)",
            fontSize: 16,
            fontWeight: 700,
            marginRight: 155,
          }}
        />
        <SubmitButton text={"Save"} buttonStyle={{ marginTop: 10 }} />
        <div style={{ marginTop: 13 }}>
          <InputComponent
            label={"Change Mobile NO"}
            isLabel
            size={"small"}
            labelStyle={{
              margin: 5,
              color: "rgb(228, 187, 109)",
              fontSize: 16,
              fontWeight: 700,
              marginRight: 150,
            }}
          />
          <InputComponent
            label={"Change Email ID"}
            isLabel
            size={"small"}
            labelStyle={{
              margin: 5,
              color: "rgb(228, 187, 109)",
              fontSize: 16,
              fontWeight: 700,
              marginRight: 163,
            }}
          />
        </div>
        <SubmitButton text={"Update"} buttonStyle={{ marginTop: 10 }} />
      </div>
    </div>
  );
};

export default ChangePassword;
