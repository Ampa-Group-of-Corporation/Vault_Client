import { Box, Grid } from "@mui/material";
import React, { useState } from "react";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import DateComponent from "../DateComponent";
import TouchButton from "../Buttons/TouchButton";
import TextAreaComponent from "../TextAreaComponent";
import FileUpload from "../FileUpload";
import moment, { min } from "moment";
import { FilePreview } from "../FilePreviewService";

function GroupedChequeForm({
  values,
  errors,
  onChange,
  onSubmit,
  onCancel,
  dropDownData,
  selectedData,
  customHeight,
  onFileChange,
  role,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const handlePreview = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };
  const branchList = dropDownData[1]?.branches?.map((item) => ({
    id: `${item.branch_id}`,
    name: `${item.branch}`,
  }));
  return (
    <>
      <Box
        sx={{
          height: customHeight,
          overflow: "hidden",
          overflowY: "scroll",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          "&::-webkit-scrollbar": {
            width: "0",
          },
        }}
      >
        <Grid container spacing={2}>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={"Branch *"}
              name="branch"
              data={branchList}
              value={values?.branch || selectedData?.branch}
              onChange={onChange}
              error={errors.branch}
              validationMessage={errors.branch}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Canvasser Name *"}
              size={"small"}
              name="canvasser_name"
              value={role || selectedData?.canvasser_name}
              Canvasser={"Canvasser Name is Required *"}
              onChange={onChange}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DateComponent
              label="Date *"
              name="date"
              value={
                values.date ||
                (selectedData?.date ? moment(selectedData?.date) : null)
              }
              onChange={onChange}
            />
            {errors.date && (
              <span
                style={{
                  color: "#f3de05",
                  margin: 0,
                  letterSpacing: 1.5,
                  fontSize: 10,
                  fontWeight: 600,
                  fontFamily: "Garet",
                  lineHeight: 1,
                }}
              >
                Date is Required *
              </span>
            )}
          </Grid>
          {selectedData.branch && (
            <>
              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: { xs: "stretch", sm: "flex-end" },
                    gap: 2,
                  }}
                >
                  <InputComponent
                    isLabel
                    label="Document File"
                    value={selectedData?.document_file || ""}
                    size="small"
                    disabled
                    style={{
                      flexGrow: 1,
                      width: { xs: "100%", sm: "30rem" },
                      maxWidth: "30rem",
                    }}
                  />
                  <TouchButton
                    text="View"
                    onClick={handlePreview}
                    sx={{ width: { xs: "100%", sm: "auto" } }}
                  />
                </Box>
              </Grid>
              {isOpen && (
                <div
                  style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "90vh",
                    background: "rgba(0, 0, 0, 0.6)",
                    WebkitBackdropFilter: "blur(1px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 1000,
                  }}
                  onClick={closeModal}
                >
                  <div
                    style={{
                      width: "60vw",
                      height: "90vh",
                      borderRadius: "8px",
                      overflow: "hidden",
                      position: "relative",
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FilePreview
                      fileUrl={selectedData?.document_file}
                      title="Preview"
                      onClose={closeModal}
                    />
                  </div>
                </div>
              )}
            </>
          )}
          {!selectedData.branch && (
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <FileUpload
                labels={["Upload File"]}
                data={values.documant_file}
                onFileChange={onFileChange}
                formType={"documant_file"}
                errorText={errors.documant_file}
              />
            </Grid>
          )}
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TextAreaComponent
              textAreaLabel={"Message"}
              name={"message"}
              value={values.message || selectedData?.message}
              onChange={onChange}
              error={errors.message}
              style={{
                maxHeight: "150px",
                minHeight: "150px",
              }}
            />
          </Grid>
        </Grid>
      </Box>
      {!selectedData.branch && (
        <Grid item xl={12}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              padding: "0.3rem 0px",
              marginTop: "2rem",
            }}
          >
            <TouchButton
              text={"Cancel"}
              error
              onClick={onCancel}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
            <TouchButton
              success
              variant="contained"
              text={"Submit"}
              onClick={onSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          </Box>
        </Grid>
      )}
    </>
  );
}

export default GroupedChequeForm;
