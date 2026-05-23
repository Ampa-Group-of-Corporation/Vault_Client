import React, { memo } from "react";
import FileUpload from "../../FileUpload";
import TableComponent from "../../TableComponent";
import FieldGrid, { FieldGridItem } from "../components/FieldGrid";

const DocumentSection = ({
  selected,
  selectedDocuments,
  newApplicationForm,
  setNewApplicationForm,
  editApplication,
  setEditApplication,
  editSelectedDocuments,
  loadingRedux,
  local,
  selectedFileNames,
  setSelectedFileNames,
}) => {
  if (selected !== "document_details" && selected !== "case_document_details") {
    return null;
  }

  const handleFileChange = (formType, key, file) => {
    const updater =
      formType === "editApplication" ? setEditApplication : setNewApplicationForm;

    updater((previousState) => ({
      ...previousState,
      [key]: file,
    }));

    if (setSelectedFileNames && file?.name) {
      setSelectedFileNames((previousState) => ({
        ...previousState,
        [key]: file.name,
      }));
    }
  };

  const documents =
    selected === "case_document_details"
      ? editSelectedDocuments || []
      : selectedDocuments || [];

  return (
    <FieldGrid>
      {documents.map((documentName, index) => {
        const key = `doc_${index + 1}_file`;
        const isEdit = Boolean(editApplication?.applicant_id);

        return (
          <FieldGridItem key={`${documentName}-${key}`}>
            <FileUpload
              label={documentName}
              name={key}
              selectedFileName={selectedFileNames?.[key]}
              value={isEdit ? editApplication?.[key] : newApplicationForm?.[key]}
              onChange={(event) =>
                handleFileChange(
                  isEdit ? "editApplication" : "newApplicationForm",
                  key,
                  event.target.files?.[0] || null,
                )
              }
            />
          </FieldGridItem>
        );
      })}

      {selected === "case_document_details" && (
        <FieldGridItem xs={12} sm={12} md={12} lg={12} xl={12}>
          <TableComponent
            heading={local?.caseDocumentHeading || []}
            rows={editApplication?.case_documents || []}
            loading={loadingRedux}
          />
        </FieldGridItem>
      )}
    </FieldGrid>
  );
};

export default memo(DocumentSection);
