// import React, { useState } from "react";
// import styled from "styled-components";
// import { Grid, Box } from "@mui/material";
// import { text_color } from "../utills/style";
// import { useLocation } from "react-router-dom";

// const FileUploadContainer = styled.div`
//   display: block;
//   text-align: center;
//   font-family: Helvetica, Arial, sans-serif;
//   font-size: 12px;
// `;

// const FileSelect = styled.div`
//   display: block;
//   border: 1px solid #ffffff;
//   border-radius: 10px;
//   color: #ffffff;
//   cursor: pointer;
//   height: 36px;
//   line-height: 40px;
//   text-align: left;
//   background: #3e4675;
//   overflow: hidden;
//   position: relative;

//   &:hover {
//     border-color: #fffff;
//     transition: all 0.2s ease-in-out;
//   }

//   &:hover .file-select-button {
//     background: #34495e;
//     color: #ffffff;
//     transition: all 0.2s ease-in-out;
//   }

//   &.active {
//     border-color: #3fa46a;
//     transition: all 0.2s ease-in-out;
//   }

//   &.active .file-select-button {
//     background: #3fa46a;
//     color: #ffffff;
//     transition: all 0.2s ease-in-out;
//   }
// `;

// const FileSelectButton = styled.div`
//   background: #000a49;
//   padding: 0 10px;
//   display: inline-block;
//   height: 40px;
//   line-height: 40px;
//   color: #fff;
//   letter-spacing: 1.2px;
// `;

// const FileSelectName = styled.div`
//   line-height: 40px;
//   display: inline-flex;
//   padding: 0 10px;
//   color: #000a49;
//   background: #3e4675;
//   white-space: nowrap;
//   overflow: hidden;
//   text-overflow: ellipsis;
//   width: 100%;
//   max-width: 600px;
// `;

// const FileInput = styled.input`
//   z-index: 100;
//   cursor: pointer;
//   position: absolute;
//   height: 100%;
//   width: 100%;
//   top: 0;
//   left: 0;
//   opacity: 0;
// `;

// const UploadField = ({ fileName, onFileChange }) => {
//   const [selectedFileName, setSelectedFileName] = useState(fileName || "");

//   const handleFileChange = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       setSelectedFileName(file.name);
//       onFileChange(file);
//     } else {
//       setSelectedFileName("");
//       onFileChange(null);
//     }
//   };

//   return (
//     <Box>
//       <FileUploadContainer className="selectedfile">
//         <FileSelect className={selectedFileName ? "active" : ""}>
//           <FileSelectButton>Browse</FileSelectButton>

//           <FileSelectName
//             style={{
//               fontSize: 12,
//               fontWeight: 600,
//               fontFamily: "garet",
//               maxWidth: window.innerWidth <= 250 ? "180px" : "200px",
//             }}
//           >
//             <div
//               style={{
//                 display: "inline-block",
//                 whiteSpace: "nowrap",
//                 overflow: "hidden",
//                 textOverflow: "ellipsis",
//                 color: "#ffff",
//                 maxWidth: window.innerWidth <= 250 ? "180px" : "200px",
//               }}
//             >
//               {" "}
//               {selectedFileName || "No file chosen..."}
//             </div>
//           </FileSelectName>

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

// const FileUpload = ({
//   labels,
//   onFileChange,
//   data,
//   errorText,
//   setErrorMessage,
// }) => {
//   const labelKeyMap = {
//     "Personal Photo*": "personal_photo",
//     "Aadhar Card*": "aadhar_card",
//     "Pan Card": "pan_card",
//     "Bank Passbook*": "bank_passbook",
//     "Driving License": "driving_license",
//     "Voter ID": "voter_id",
//     "Smart Card": "smart_card",
//     "Sign Img*": "signature",
//     "Passport": "passport",
//     "Registration Document": "registration_doc",
//     "PSO Document": "pso_doc",
//     "Others Document": "others_document",
//     "Surety Attachment": "surety_attachment",
//   };
//   const { pathname } = useLocation();
//   const isDynamicGroupPath = pathname.startsWith("/development/groups/");
//   return (
//     <Grid container spacing={3} justifyContent="center">
//       {labels.map((label, index) => {
//         const key = labelKeyMap[label];
//         const fileName = data[key] || data[key]?.name ||"";
//         const displayName = typeof fileName == "string" ? fileName : ""
//         const errorMessage = errorText && errorText[key];
//         return (
//           <Grid item xl={12} lg={12} md={12} sm={12} xs={12} key={index}>
//             <label
//               style={{
//                 margin: 5,
//                 color: text_color,
//                 fontSize: 15,
//                 fontWeight: 600,
//               }}
//             >
//               {label}
//             </label>
//             <UploadField
//               fileName={displayName}
//               onFileChange={(file) => {
//                 if (pathname === "/hr") {
//                   onFileChange("newHrData", key, file);
//                 } else if (
//                   pathname === "/hr/employeelist"
//                    ||
//                   (pathname === "/development/application" &&
//                     data?.created_by !== undefined) || isDynamicGroupPath
//                 ) {
//                   onFileChange("editDetails", key, file);
//                 } else if (pathname === "/development/application") {
//                   onFileChange("newApplicationForm", key, file);
//                 } else {
//                   onFileChange("roc_file", key, file);
//                 }
//                 // if (file) {
//                 //   setErrorMessage((prevErrors) => ({
//                 //     ...prevErrors,
//                 //     [key]: undefined // Clear specific error
//                 //   }));
//                 // }
//               }}
//             />

//             {errorMessage && (
//               <Box
//                 sx={{
//                   fontSize: "12px",
//                   marginTop: "4px",
//                   fontWeight: "500",
//                   color: "#f3de05",
//                   fontFamily: "Garet",
//                 }}
//               >
//                 {errorMessage}
//               </Box>
//             )}
//           </Grid>
//         );
//       })}
//     </Grid>
//   );
// };
// export default FileUpload;

import React, { useState } from "react";
import styled from "styled-components";
import { Box, Grid } from "@mui/material";
import { useLocation } from "react-router-dom";
 
const FileUploadContainer = styled.div`
  display: block;
  text-align: center;
  font-family: Helvetica, Arial, sans-serif;
  font-size: 12px;
`;
 
const FileSelect = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #ffffff;
  border-radius: 10px;
  color: #ffffff;
  cursor: pointer;
  height: 40px;
  background: #3e4675;
  overflow: hidden;
  position: relative;
 
  &:hover {
    border-color: #ffffff;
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
  padding: 0 15px;
  display: flex;
  align-items: center;
  height: 100%;
  color: #fff;
  font-size: 14px;
  font-weight: bold;
`;
 
const FileSelectName = styled.div`
  line-height: 40px;
  display: inline-flex;
  padding: 0 10px;
  color: #ffffff;
  background: #3e4675;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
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
 
const UploadField = ({ fileNames, onFilesChange, multiple = false }) => {
  const [selectedFileNames, setSelectedFileNames] = useState(fileNames || []);
  const handleFilesChange = (event) => {
    if (typeof onFilesChange !== "function") {
      console.error("onFilesChange is not a function");
      return;
    }
 
    const files = Array.from(event.target.files);
    setSelectedFileNames(files.map((file) => file.name));
    onFilesChange(files); // Always pass selected files
  };
  return (
    <Box>
      <FileUploadContainer>
        <FileSelect className={selectedFileNames.length > 0 ? "active" : ""}>
          <FileSelectButton>Browse</FileSelectButton>
          <FileSelectName>
            {selectedFileNames.length > 0
              ? selectedFileNames.join(", ")
              : "No file chosen..."}
          </FileSelectName>
          <FileInput
            type="file"
            multiple={multiple}
            onChange={handleFilesChange}
          />
        </FileSelect>
      </FileUploadContainer>
    </Box>
  );
};
 
const FileUpload = ({ labels, onFileChange, data, errorText, formType }) => {
  const labelKeyMap = {
    "Personal Photo*": "personal_photo",
    "Aadhar Card*": "aadhar_card",
    "Pan Card": "pan_card",
    "Bank Passbook*": "bank_passbook",
    "Driving License": "driving_license",
    "Voter ID": "voter_id",
    "Smart Card": "smart_card",
    "Sign Img*": "signature",
    "Passport": "passport",
    "Registration Document": "registration_doc",
    "PSO Document": "pso_doc",
    "Others Document": "others_document",
    "Surety Attachment": "surety_attachment",
  };
  const { pathname } = useLocation();
  const isDynamicGroupPath = pathname.startsWith("/development/groups/");
  return (
    <Grid container spacing={3} justifyContent="center">
      {labels.map((label, index) => {
        const key = labelKeyMap[label];
        const fileData = data[key] || [];
        const fileNames = Array.isArray(fileData)
          ? fileData.map((file) => file.name || file)
          : [fileData?.name || fileData || ""];
        const errorMessage = errorText && errorText[key];
 
        const allowMultiple = [
          "Surety Attachment",
          "Others Document",
          "Aadhar Card*",
        ].includes(label);
 
        return (
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12} key={index}>
            <label
              style={{
                margin: 5,
                color: "#000",
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              {label}
            </label>
            <UploadField
              fileNames={fileNames}
              onFilesChange={(files) => onFileChange(formType, key, files)}
              multiple={allowMultiple}
            />
          </Grid>
        );
      })}
    </Grid>
  );
};
 
export default FileUpload;
 