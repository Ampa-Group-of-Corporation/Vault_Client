import { useCallback } from "react";

export const useApplicationFormHandlers = ({
  setNewHrData,
  setNewApplicationForm,
  setEditApplication,
  setEditGroupCreation,
  setFinalPaymentSurety,
  setTaxData,
}) => {
  const updateStateByName = useCallback(
    (setState) => (event) => {
      const { name, value, type, checked } = event.target;

      setState((previousState) => ({
        ...previousState,
        [name]: type === "checkbox" ? checked : value,
      }));
    },
    [],
  );

  return {
    handleHrChange: updateStateByName(setNewHrData),
    handleApplicationChange: updateStateByName(setNewApplicationForm),
    handleEditApplicationChange: updateStateByName(setEditApplication),
    handleGroupChange: updateStateByName(setEditGroupCreation),
    handleFinalSuretyChange: updateStateByName(setFinalPaymentSurety),
    handleTaxChange: updateStateByName(setTaxData),
  };
};
