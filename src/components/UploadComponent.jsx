import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import { Box, Button, Grid, Paper } from "@mui/material";
import { UploadFile as UploadFileIcon } from "@mui/icons-material";

// Variables
const white = "#fff";
const flLPurple = "#9b59b6";
const flNightBlue = "#2c3e50";
const flLGreen = "#2ecc71";

// Keyframes
const loading = keyframes`
  from {
    max-width: 0%;
  }
  20% {
    max-width: 40%;
  }
  60% {
    max-width: 60%;
  }
  to {
    max-width: 100%;
  }
`;

// Styled Components
const UploadField = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  border: 2px #ccc;
  border-radius: 0px;
  cursor: pointer;
  text-align: center;
  background: #000a49;
  color: white;
  box-shadow: 0px 0px 10px #000a49;
  transition: background-color 0.2s ease-in;
  height: 230px;
  width: 220px;

  &:hover {
    background-color: #black;
  }

  span {
    font-size: 4rem;
  }

     svg {
    font-size: 8rem; /* Increase the size of the icon */
    transition: transform 0.9s ease-in-out;
    position:absolute;
    left:30px;
  }

  &:hover svg {
    transform: scale(1.1); /* Add a scaling effect on hover */
  }
`;

const StatusField = styled(Box)`
  height: 2.5px;
  background-color: #e9e9e9;
  width: 100%;
  border-radius: 2.5px;
  position: relative;
  overflow: hidden;
  top: 10px;

  div {
    transition: background-image 0.2s linear;
    max-width: 100%;
    min-width: 1%;
    height: 100%;
    background-color: ${flLPurple};
    background-image: linear-gradient(0deg, #2ecc71 50%, #2ecc71 50%);
    animation: ${loading} 1.5s;
  }
`;

const FileItem = styled(Paper)`
  padding: 1rem;
  margin-bottom: 1rem;

  .file-description {
    width: 130px;
    height: 0px;
    line-height: 0px;

    .file-name {
      color: #6e6e6e;
      font-size: 8px;
    }

    .file-size {
      font-size: 8px;
      text-transform: lowercase;
      color: ${flLGreen};
      display: grid;
      justify-content: end;
    }
  }
`;



const FileUploadContainer2 = styled(Box)`
  width: 520px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
  background-color: transparent;
  height:550px;

  .upload-status {
    position: absolute;
    display: block;
    z-index: 5;
    top: 50%;
    right: 0;
    transform: translateY(-50%);
    width: 60%;
    height: 80%;
    padding: 25px 45px;
    background-color: ${white};
    box-shadow: 0px 10px 75px rgba(0, 0, 0, 0.5);

    h1 {
      text-transform: uppercase;
      font-size: 1.25rem;
      text-align: center;
      margin: 15px 0px;
      color: ${flNightBlue};
    }
`;

const UploadComponent = () => {
  const [focus, setFocus] = useState(false);

  return (
   
<Grid container justifyContent="center" alignItems="center" style={{ height: "100vh" }}>    
          <FileUploadContainer2>
            <UploadField
              onFocus={() => setFocus(true)}
              onBlur={() => setFocus(false)}
            >
              <UploadFileIcon fontSize="large" />
            </UploadField>
          </FileUploadContainer2>
          <Box
            style={{
              position: "absolute",
              top: "45px",
              zIndex: 2,
              height: "153px",
              background: "#2c3e5052",
              padding: "38px",
              border: "1px dashed #000a49",
              boxShadow: "3px 3px 8px #000a49"
            }}
          >
            <FileItem>
              <div className="file-description">
                <span className="file-name">any_file.txt</span>
                <span className="file-size">0.3MB</span>
              </div>
              <StatusField>
                <div style={{ width: "91%" }} />
              </StatusField>
            </FileItem>
            <FileItem>
              <div className="file-description">
                <span className="file-name">another_file.txt</span>
                <span className="file-size">0.6MB</span>
              </div>
              <StatusField>
                <div style={{ width: "79%" }} />
              </StatusField>
            </FileItem>
            <FileItem>
              <div className="file-description">
                <span className="file-name">plan.txt</span>
                <span className="file-size">0.12MB</span>
              </div>
              <StatusField>
                <div style={{ width: "34%" }} />
              </StatusField>
            </FileItem>

            <Button
              className={focus ? "focus-out" : ""}
              style={{
                background: "#fff",
                width: "60px",
                color: "#202020",
                fontSize: "10px",
                left: "97px",
                height: "20px",
                bottom: "5px",
              }}
            >
              UPLOAD
            </Button>
          </Box>
    </Grid>
  );
};

export default UploadComponent;
