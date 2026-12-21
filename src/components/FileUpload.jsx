import React, { useState } from "react";
import { Box, Grid } from "@mui/material";
import { text_color } from "../utills/style";

const UploadField = ({
  fileNames,
  onFilesChange,
  multiple = false,
  borderError,
}) => {
  const [selectedFileNames, setSelectedFileNames] = useState(fileNames || []);

  const handleFilesChange = (event) => {
    if (typeof onFilesChange !== "function") {
      console.error("onFilesChange is not a function");
      return;
    }
    const files = Array.from(event.target.files);
    setSelectedFileNames(files.map((file) => file.name));
    onFilesChange(files);
  };

  return (
    <Box
      sx={{
        display: "block",
        textAlign: "center",
        fontSize: "12px",
        fontFamily: "Garet",
        fontWeight: 600,
      }}
    >
      <Box
        className={selectedFileNames.length > 0 ? "active" : ""}
        sx={{
          border: borderError ? "1.5px solid red" : null,
          transition: "all 0.2s ease-in-out",
          display: "block",
          borderRadius: "4px",
          color: "#ffffff",
          cursor: "pointer",
          height: "36px",
          lineHeight: "40px",
          textAlign: "left",
          // background: "#31396c",
          background: "rgba(255,255,255,0.07)",
          overflow: "hidden",
          position: "relative",
          "&:hover": {
            borderColor: borderError ? "red" : "#ffffff",
          },
          "&:hover .file-select-button": {
            background: "#56789bff",
            color: "#ffffff",
            transition: "all 0.2s ease-in-out",
          },
          "&.active": {
            borderColor: borderError ? "red" : "#3fa46a",
          },
          "&.active .file-select-button": {
            background: borderError ? "red" : "#3fa46a",
            color: "#ffffff",
            transition: "all 0.2s ease-in-out",
          },
        }}
      >
        {/* Browse Button */}
        <Box
          className="file-select-button"
          sx={{
            background: "#000a49",
            padding: "0 10px",
            display: "inline-block",
            height: "40px",
            lineHeight: "40px",
            color: "#fff",
            letterSpacing: "1.2px",
          }}
        >
          Browse
        </Box>
        <Box
          sx={{
            lineHeight: "40px",
            display: "inline-flex",
            padding: "0 10px",
            color: "#000a49",
            // background: "#31396c",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            width: "100%",
            maxWidth: { xs: "180px", sm: "200px" }, // responsive
            fontSize: 12,
            fontWeight: 600,
            fontFamily: "Garet",
          }}
        >
          <Box
            sx={{
              display: "inline-block",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              color: "#fff",
              maxWidth: { xs: "180px", sm: "200px" },
            }}
          >
            {selectedFileNames.length > 0
              ? selectedFileNames.join(", ")
              : "No file chosen..."}
          </Box>
        </Box>

        {/* Hidden Input */}
        <input
          type="file"
          name="chooseFile"
          id="chooseFile"
          multiple={multiple}
          onChange={handleFilesChange}
          style={{
            zIndex: 100,
            cursor: "pointer",
            position: "absolute",
            height: "100%",
            width: "100%",
            top: 0,
            left: 0,
            opacity: 0,
          }}
        />
      </Box>
    </Box>
  );
};

const FileUpload = ({
  labels,
  onFileChange,
  data = {},
  errorText,
  formType,
  errorTextColor,
  disabledLabel = false,
  borderError,
}) => {
  const labelKeyMap = {
    "Personal Photo*": "personal_photo",
    "Aadhar Card*": "aadhar_card",
    "Pan Card": "pan_card",
    "Bank Passbook*": "bank_passbook",
    "Driving License": "driving_license",
    "Voter ID": "voter_id",
    "Smart Card": "smart_card",
    "Signature Img*": "signature",
    Passport: "passport",
    "Registration Document": "registration_doc",
    "PSO Document": "pso_doc",
    "Others Document": "others_document",
    "Surety Attachment": "surety_attachment",
    "Document Upload": "document_upload",
    "GST Document*": "gst_doc",
    "Upload File": "documant_file",
    "Removal Document": "removal_doc",
    "Other Application Documents": "other_doc",
    "Auction Attachments": "auction_attachments",
    "Dividend Document": "dividend_doc",
    "Winner Document": "winner_ss_url",
    "Transfer Document": "transfer_doc",
    "Collection Documents": "collection_doc",
    "Transaction Attachments": "transaction_files",
    "Paid Attachments": "collection_docs",
  };
  return (
    <Grid container spacing={3} justifyContent="center">
      {labels.map((label, index) => {
        const key = labelKeyMap[label];
        const fileData = data[key] || [];
        // const fileNames = Array.isArray(fileData)
        //   ? fileData.map((file) => file.name ? file.name : file)
        //   : [fileData?.name || fileData || ""];
        const fileNames = Array.isArray(fileData)
          ? fileData
              .map((file) => (file?.name ? file.name : file))
              .filter(Boolean)
          : [fileData?.name || fileData || ""];
        //  let errorMessage = errorText || errorText?.[key] || "";
        let errorMessage =
          typeof errorText === "string" ? errorText : errorText?.[key] || "";

        if (fileData?.length > 0) {
          errorMessage = "";
        }
        const allowMultiple = [
          // "Surety Attachment",
          "Document Upload",
          "Other Application Documents",
          "Collection Documents",
          "Transaction Attachments",
          // "Aadhar Card*",
        ].includes(label);
        return (
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12} key={index}>
            {!disabledLabel && (
              <label
                style={{
                  margin: 5,
                  color: text_color,
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {label}
              </label>
            )}
            <UploadField
              fileNames={fileNames}
              onFilesChange={(files) => {
                onFileChange(formType, key, files);
                if (files?.length > 0) {
                  errorMessage = "";
                }
              }}
              multiple={allowMultiple}
              borderError={borderError}
            />
            {errorMessage && (
              <Box
                sx={{
                  fontSize: "10px",
                  marginTop: "4px",
                  fontWeight: "600",
                  color: errorTextColor ? errorTextColor : "#f3de05",
                  fontFamily: "Garet",
                  letterSpacing: "1.5px",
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
