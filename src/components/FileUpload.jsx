import React, { useState } from "react";
import styled from "styled-components";
import { Grid, Box } from "@mui/material";
import { text_color } from "../utills/style";
import { useLocation } from "react-router-dom";

const FileUploadContainer = styled.div`
  display: block;
  text-align: center;
  font-family: Helvetica, Arial, sans-serif;
  font-size: 12px;
`;

const FileSelect = styled.div`
  display: block;
  border: 1px solid  #ffffff;
  border-radius: 10px;
  color: #ffffff;
  cursor: pointer;
  height: 36px;
  line-height: 40px;
  text-align: left;
  background: #3e4675;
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
  // width: 200px;
  background: #3e4675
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

const UploadField = ({ fileName, onFileChange }) => {
  const [selectedFileName, setSelectedFileName] = useState(fileName || ""); 

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFileName(file.name); 
      onFileChange(file); 
    } else {
      setSelectedFileName(""); 
      onFileChange(null);
    }
  };

  return (
    <Box>
      <FileUploadContainer>
        <FileSelect className={selectedFileName ? "active" : ""}>
          <FileSelectButton>Browse</FileSelectButton>
          <FileSelectName style={{fontSize:12,fontWeight:600,fontFamily:'garet'}}>
            {selectedFileName || "No file chosen..."} 
          </FileSelectName>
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

const FileUpload = ({ labels, onFileChange,data ,errorText ,setErrorMessage ,editApplication,isEdit}) => {
  const labelKeyMap = {
    "Personal Photo": "personal_photo",
    "Aadhar Card": "aadhar_card",
    "Pan Card": "pan_card",
    "Bank Passbook": "bank_passbook",
    "Driving License": "driving_license",
    "Voter ID": "voter_id",
    "Smart Card": "smart_card",
    "Sign Img": "signature",
    "Passport": "passport" ,
    "Registration Document": "registration_doc",
    "PSO Document": "pso_doc",
    "Others Document":"others_document",
    "Surety Attachment":"surety_attachment"
  };

  const { pathname } = useLocation();

  return (
    <Grid container spacing={3} justifyContent="center">
      {labels.map((label, index) => {
        const key = labelKeyMap[label];
        const fileName = data[key]?.name || "";
        const errorMessage = errorText && errorText[key];
        return (
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12} key={index}>
            <label
              style={{
                margin: 5,
                color: text_color,
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              {label}
            </label>
            <UploadField
              fileName={fileName}
              onFileChange={(file) => {
                if (pathname === "/hr") {
                  onFileChange("newHrData", key, file);
                } else if (pathname === "/hr/employeelist" || pathname === "/development/application"){
                  onFileChange("editDetails", key, file);
                } else if (pathname === "/development/application") {  // Add new condition for surety details
                  onFileChange("newApplicationForm", key, file); 
                }
                //  else if (pathname === "/development/application"){
                //   onFileChange("suretyDetails", key, file);
                // }
                // if (file) {
                //   setErrorMessage((prevErrors) => ({
                //     ...prevErrors,
                //     [key]: undefined // Clear specific error
                //   }));
                // }
              }}
              
            />
          
              {errorMessage && (
          <Box
            sx={{
              fontSize: '12px',
              marginTop: '4px',
              fontWeight: "500",
              color: "#f3de05",
              fontFamily: 'Garet',
            }}
          >
            {errorMessage}
          </Box>
        )}
          </Grid>
        );
      })}
    </Grid>
   
  );
};
export default FileUpload;
