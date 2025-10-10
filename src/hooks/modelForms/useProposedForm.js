import { useDispatch } from "react-redux";
import { createDynamicResource } from "../../redux/resourceSlice";
import dayjs from "dayjs";
import { useState } from "react";
import { Help } from "@mui/icons-material";
import Helpers from "../../utills/Helpers";

export function useProposedForm({ onClose, update }) {
  const initialProposedDetails = {
    proposed_date: "",
    amount: "",
    members: "",
    comments: "",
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

    if (name === "proposed_date") {
      const dateValue = dayjs(value);
      if (!dateValue.isValid()) return;

      if (dateValue.year() < dayjs().year()) {
        console.warn("Previous years are not allowed.");
        return;
      }

      setProposedValue((prev) => ({
        ...prev,
        proposed_date: dateValue.format("YYYY"),
      }));
      return;
    }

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
    const { isValid, errorValidation } =
      Helpers.validateAllFields(proposedValue);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "proposedGroups",
          data: proposedValue,
        })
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
    errorValidation
  };
}
