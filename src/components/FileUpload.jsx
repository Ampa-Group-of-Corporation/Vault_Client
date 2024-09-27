



import React, { useState } from "react";
import styled from "styled-components";
import { Grid, Box } from "@mui/material";
import { useLocation } from "react-router-dom";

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

const UploadField = ({ fileName, onFileChange }) => {
  const [isActive, setIsActive] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      onFileChange(file);
      setIsActive(true);
    } else {
      onFileChange(null);
      setIsActive(false);
    }
  };

  return (
    <Box>
      <FileUploadContainer>
        <FileSelect className={isActive ? "active" : ""}>
          <FileSelectButton>Browse</FileSelectButton>
          <FileSelectName>{fileName || "No file chosen..."}</FileSelectName>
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

const FileUpload = ({ labels,data,onFileChange }) => {
console.log(data,'path is hr newHrdata...')
  const labelKeyMap = {
    "Personal Photo": "profile_pic",
    "Aadhar Card": "adhar_card",
    "Pan Card": "pan_card",
    "Bank Passbook": "bank_book",
    "Driving License": "driving_card",
    "Voter ID": "voter_id",
    "Smart Card": "smart_card",
    "Sign Img": "sign_img",
    "Pass Port": "passport_card" 
  };

  // const getFileName = (key) => {
    
  //   if (newHrData && newHrData[key]) {
  //     return newHrData[key].name;
  //   } else if (newApplicationForm && newApplicationForm[key]) {
    
  //     return newApplicationForm[key].name;
  //   }
  //   return "";
  // };
  const { pathname } = useLocation();

  return (
    <Grid container spacing={3} justifyContent="center">
      {labels.map((label, index) => {
        const key = labelKeyMap[label]; 

        const fileName = data[key] ? data[key].name : "";
     console.log("filename  is fileupload..",fileName);
        return (
          <Grid item xl={12} lg={12} xs={12} sm={12} md={6} key={index}>
            <label
              style={{
                margin: 5,
                color: "#ffffff",
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              {label}
            </label>
            <UploadField
              fileName={fileName} // Use the retrieved file name
              onFileChange={(file) => {
               
                if (window.location.pathname === "/hr") {
                  // Update HR data

                  onFileChange("newHrData", key, file);

                } else {
                  // Update Application data (including Passport)
                  onFileChange("newApplicationForm", key, file);
                }
              }}
            />
          </Grid>
        );
      })}
    </Grid>
  );
};


export default FileUpload;

// const UploadField = ({ fileName, onFileChange }) => {
//   const [isActive, setIsActive] = useState(false);

//   const handleFileChange = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       onFileChange(file); 
//       setIsActive(true);
//     } else {
//       onFileChange(null); 
//       setIsActive(false);
//     }
//   };

//   return (
//     <Box>
//       <FileUploadContainer>
//         <FileSelect className={isActive ? "active" : ""}>
//           <FileSelectButton>Browse</FileSelectButton>
//           <FileSelectName>{fileName || "No file chosen..."}</FileSelectName> {/* Show selected file name */}
//           <FileInput
//             type="file"
//             name="chooseFile"
//             id="chooseFile"
//             onChange={handleFileChange}
//           />
//         </FileSelect>
//       </FileUploadContainer>
//     </Box>
//   );
// };

// const FileUpload = ({ labels, newHrData, onFileChange }) => {
//   const labelKeyMap = {
//     "Personal Photo": "profile_pic",
//     "Aadhar Card": "adhar_card",
//     "Pan Card": "pan_card",
//     "Bank Passbook": "bank_book",
//     "Driving License": "driving_card",
//     "Voter ID": "voter_id",
//     "Smart Card": "smart_card",
//     "Sign Img": "sign_img",
//   };

//   return (
//     <Grid container spacing={3} justifyContent="center">
//       {labels.map((label, index) => {
//         const key = labelKeyMap[label]; 
//         const fileName = newHrData[key]?.name || ""; 

//         return (
//           <Grid item xl={6} lg={6} xs={12} sm={12} md={6} key={index}>
//             <label
//               style={{
//                 margin: 5,
//                 color: "#ffffff",
//                 fontSize: 16,
//                 fontWeight: 700,
//               }}
//             >
//               {label}
//             </label>
//             <UploadField
//               fileName={fileName} 
//               onFileChange={(file) => {
//                 onFileChange(key)(file); 
//               }}
//             />
//           </Grid>
//         );
//       })}
//     </Grid>
//   );
// };
//  export default FileUpload