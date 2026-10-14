import { Box, Grid, Dialog, DialogContent } from "@mui/material";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import DateComponent from "../DateComponent";
import moment from "moment";
import FileUpload from "../FileUpload";
import { FilePreview } from "../FilePreviewService";
import { useEffect, useState } from "react";

const DividendModalForm = ({
  values,
  selectedData,
  customHeight,
  role,
  onChange,
  onSubmit,
  onCancel,
  errors,
  onFileChange,
  applications,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [documentUrl, setDocumentUrl] = useState("");
  const [displayUrl, setDisplayUrl] = useState("");

  useEffect(() => {
    let blobUrl = "";
    const selectedDoc = selectedData?.dividend_doc;
    if (typeof selectedDoc === "string" && selectedDoc.trim()) {
      setDocumentUrl(selectedDoc);
      setDisplayUrl(selectedDoc.replace(/^blob:/, ""));
      return;
    }

    if (selectedDoc?.url) {
      setDocumentUrl(selectedDoc.url);
      setDisplayUrl(selectedDoc.url.replace(/^blob:/, ""));
      return;
    }

    if (selectedDoc?.path) {
      setDocumentUrl(selectedDoc.path);
      setDisplayUrl(selectedDoc.path.replace(/^blob:/, ""));
      return;
    }

    const uploadedDoc = values?.dividend_doc;

    let file = null;

    if (uploadedDoc instanceof File) {
      file = uploadedDoc;
    } else if (Array.isArray(uploadedDoc)) {
      file = uploadedDoc.find((item) => item instanceof File);
    } else if (uploadedDoc?.url) {
      setDocumentUrl(uploadedDoc.url);
      setDisplayUrl(uploadedDoc.url.replace(/^blob:/, ""));
      return;
    } else if (uploadedDoc?.path) {
      setDocumentUrl(uploadedDoc.path);
      setDisplayUrl(uploadedDoc.path.replace(/^blob:/, ""));
      return;
    }

    if (file) {
      blobUrl = URL.createObjectURL(file);
      setDocumentUrl(blobUrl);
      setDisplayUrl(blobUrl.replace(/^blob:/, ""));
      return () => {
        URL.revokeObjectURL(blobUrl);
      };
    }

    setDocumentUrl("");
    setDisplayUrl("");
  }, [selectedData?.dividend_doc, values?.dividend_doc]);

  const handlePreview = () => {
    if (documentUrl) {
      setIsOpen(true);
    }
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const getButtonText = () => {
    const isDevRole = [
      "General Manager-Individual",
      "Senior Manager-Individual",
      "Assistant Manager-Individual",
      "Associates-Individual",
    ].includes(role);

    if (isDevRole && !selectedData?.dividend_granted_back) {
      return "Submit";
    }

    return null;
  };

  const buttonText = getButtonText();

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
            width: 0,
          },
        }}
      >
        <Grid container spacing={2}>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label="Chit ID"
              isLabel
              name="chit_id"
              size="small"
              value={values?.chit_id || selectedData?.chit_id}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label="Applicant ID"
              isLabel
              name="applicant_id"
              size="small"
              value={values?.applicant_id || selectedData?.applicant_id}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              size="small"
              label="Ins No"
              isLabel
              name="ins_no"
              value={values?.ins_no || selectedData?.ins_no}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <InputComponent
              label="Amount"
              isLabel
              size="small"
              name="amount"
              value={values?.ins_dividend || selectedData?.ins_dividend}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
            <DateComponent
              label="Granting Date"
              name="dividend_grant_date"
              value={
                values?.dividend_grant_date ||
                (selectedData?.dividend_granted_back_date
                  ? moment(selectedData.dividend_granted_back_date)
                  : null)
              }
              onChange={onChange}
            />

            {errors?.dividend_grant_date && (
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
                Dividend Grant Date is Required *
              </span>
            )}
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <FileUpload
              labels={["Dividend Document"]}
              data={values?.dividend_doc || selectedData?.dividend_doc || ""}
              onFileChange={onFileChange}
              errorText={errors?.dividend_doc}
              formType="dividend_doc"
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "stretch", sm: "flex-end" },
                gap: 2,
                mt: 1,
              }}
            >
              <Box
                sx={{
                  flexGrow: 1,
                  width: { xs: "100%", sm: "30rem" },
                  maxWidth: "30rem",
                }}
              >
                <InputComponent
                  isLabel
                  label="Dividend Document"
                  value={displayUrl}
                  size="small"
                  disabled
                />
              </Box>

              <TouchButton
                text="Preview"
                onClick={handlePreview}
                disabled={!documentUrl}
                sx={{
                  width: { xs: "100%", sm: "auto" },
                }}
              />
            </Box>
          </Grid>
        </Grid>
        <Dialog
          open={isOpen}
          onClose={closeModal}
          maxWidth="xl"
          fullWidth
          PaperProps={{
            sx: {
              height: "95vh",
              width: "70vw",
              maxHeight: "95vh",
              overflow: "hidden",
            },
          }}
        >
          <DialogContent
            sx={{
              p: 0,
              height: "100%",
              overflow: "hidden",
            }}
          >
            {documentUrl && (
              <FilePreview fileUrl={documentUrl} onClose={closeModal} />
            )}
          </DialogContent>
        </Dialog>
      </Box>
      {Boolean(buttonText) && (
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
              text="Cancel"
              error
              onClick={onCancel}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />

            <TouchButton
              success
              variant="contained"
              text={buttonText}
              onClick={onSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          </Box>
        </Grid>
      )}
    </>
  );
};

export default DividendModalForm;
