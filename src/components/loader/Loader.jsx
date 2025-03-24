import React from "react";
import "./style.css";
import { Dialog } from "@mui/material";
import loadingImg from "./loading.png"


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
            src={loadingImg}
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
