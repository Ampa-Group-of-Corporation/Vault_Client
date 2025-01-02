import React from "react";
import "./style.css";
import { Dialog } from "@mui/material";
import loading from '../assets/loading.png'
const Loader = () => {
  return (
    <Dialog
      open={true}
      sx={{
        "& .css-yiavyu-MuiBackdrop-root-MuiDialog-backdrop": {
          backgroundColor: "#ffffff4f",
        },
      }}
    >
      <div className="loader-overlay">
        <div className="loader">
          <img
            src={process.env.REACT_APP_LOADING_URL}
            alt="logo"
            width={100}
            style={{ padding: "3.8px 3.0px 0 0" }}
          />
        </div>
      </div>
    </Dialog>
  );
};

export default Loader;
