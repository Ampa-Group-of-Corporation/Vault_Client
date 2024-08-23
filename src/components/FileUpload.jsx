import React, { useState } from "react";
import styled from "styled-components";
import { Grid, Box } from "@mui/material";
import SubmitButton from "./Buttons/SubmitButton";

const FileUploadContainer = styled.div`
  display: block;
  text-align: center;
  font-family: Helvetica, Arial, sans-serif;
  font-size: 12px;
`;

const FileSelect = styled.div`
  display: block;
  border: 1px solid #2020204f;
  border-radius: 10px;
  color: #202020;
  cursor: pointer;
  height: 36px;
  line-height: 40px;
  text-align: left;
  background: #ffffff;
  overflow: hidden;
  position: relative;

  &:hover {
    border-color: #fffff;
    transition: all 0.2s ease-in-out;
  }

  &:hover .file-select-button {
    background: #34495e;
    color: #ffffff;
    transition: all 0.2s ease-in-out;
  }

  &.active {
    border-color: #3fa46a;
    transition: all 0.2s ease-in-out;
  }

  &.active .file-select-button {
    background: #3fa46a;
    color: #ffffff;
    transition: all 0.2s ease-in-out;
  }
`;

const FileSelectButton = styled.div`
  background: #000a49;
  padding: 0 10px;
  display: inline-block;
  height: 40px;
  line-height: 40px;
  color: #fff;
  letter-spacing: 1.2px;
`;

const FileSelectName = styled.div`
  line-height: 40px;
  display: inline-flex;
  padding: 0 10px;
  width: 200px;
  background: #fff;
  color: #000a49;
`;

const FileInput = styled.input`
  z-index: 100;
  cursor: pointer;
  position: absolute;
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  opacity: 0;
`;

const FileUpload = () => {
  const [fileName, setFileName] = useState("No file chosen...");
  const [isActive, setIsActive] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
      setIsActive(true);
    } else {
      setFileName("No file chosen...");
      setIsActive(false);
    }
  };

  return (
    <Box>
      <FileUploadContainer>
        <FileSelect className={isActive ? "active" : ""}>
          <FileSelectButton>Browse</FileSelectButton>
          <FileSelectName>{fileName}</FileSelectName>
          <FileInput
            type="file"
            name="chooseFile"
            id="chooseFile"
            onChange={handleFileChange}
          />
        </FileSelect>
      </FileUploadContainer>
    </Box>
  );
};
const FileUploadGrid = ({ label, fieldLength = Number}) => (
  <Grid container spacing={3} justifyContent="center" ml={1} mt={1}>
    {Array.from({ length: fieldLength }).map((_, index) => (
      <React.Fragment key={index}>
        <Grid item xl={6} lg={6} xs={12} sm={12} md={6} key={index}>
          <label
            style={{
              margin: 5,
              color: "rgb(228, 187, 109)",
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            {label[index]}
          </label>
          <FileUpload />
        </Grid>
      </React.Fragment>
    ))}
  </Grid>
);

export default FileUploadGrid;
