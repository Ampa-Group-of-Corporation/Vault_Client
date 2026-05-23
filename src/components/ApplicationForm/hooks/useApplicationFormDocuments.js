import { useCallback, useEffect } from "react";
import { initialDocuments } from "../constants";

export const useApplicationFormDocuments = ({
  selectedData,
  newApplicationForm,
  setInputFields,
  setSelectedDocuments,
}) => {
  useEffect(() => {
    if (!selectedData || typeof selectedData !== "object") {
      return;
    }

    const docFields = Object.keys(selectedData)
      .filter((key) => key.startsWith("doc_") && key.endsWith("_file"))
      .reduce((accumulator, key, index) => {
        if (selectedData[key]) {
          accumulator.push({
            id: index + 1,
            file: selectedData[key],
            value: `Document ${index + 1}`,
            label: `Document ${index + 1}`,
          });
        }

        return accumulator;
      }, []);

    if (docFields.length > 0) {
      setInputFields(docFields);
    }
  }, [selectedData, setInputFields]);

  useEffect(() => {
    if (newApplicationForm?.is_gst === "yes") {
      setSelectedDocuments((previousDocuments) =>
        previousDocuments.includes("GST Document*")
          ? previousDocuments
          : [...previousDocuments, "GST Document*"],
      );
      return;
    }

    setSelectedDocuments((previousDocuments) =>
      previousDocuments.filter((documentName) => documentName !== "GST Document*"),
    );
  }, [newApplicationForm?.is_gst, setSelectedDocuments]);

  const resetDocuments = useCallback(() => {
    setSelectedDocuments(initialDocuments);
  }, [setSelectedDocuments]);

  return {
    resetDocuments,
  };
};
