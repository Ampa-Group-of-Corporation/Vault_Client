import { useDispatch } from "react-redux";
import { createDynamicResource } from "../../redux/resourceSlice";
import dayjs from "dayjs";
import { useState } from "react";
import Helpers from "../../utills/Helpers";

export function useProposedForm({ onClose, update }) {
  const initialProposedDetails = {
    proposed_date: "",
    amount: "",
    members: "",
    comments: "",
    subscribtion: "",
  };
  const [proposedValue, setProposedValue] = useState(initialProposedDetails);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

  const handleProposedChanges = (e) => {
    const { name, value } = e.target;

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    const parsedValue =
      name === "amount" || name === "members"
        ? parseInt(value || "0", 10)
        : value;

    setProposedValue((prev) => ({
      ...prev,
      [name]: parsedValue,
    }));
  };

  const handleProposedGroup = async () => {
    const payload = {
      ...proposedValue,
      subscribtion:
        Number(proposedValue?.amount) / Number(proposedValue?.members),
    };

    const { isValid, errorValidation } =
      Helpers.validateAllFields(payload);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }

    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "proposedGroups",
          data: payload,
        }),
      ).unwrap();
      if (response?.data?.status === 201) {
        onClose();
        update();
        setProposedValue(initialProposedDetails);
      }
    } catch (error) {
      console.error("Error fetching proposed:", error);
    }
  };

  const handleCancelproposed = () => {
    setProposedValue(initialProposedDetails);
    onClose();
    setErrorValidation({});
  };

  return {
    proposedValue,
    handleProposedChanges,
    handleProposedGroup,
    handleCancelproposed,
    errorValidation,
  };
}
