import { useDispatch } from "react-redux";
import { createDynamicResource } from "../../redux/resourceSlice";
import dayjs from "dayjs";
import { useState } from "react";

export function useProposedForm({ onClose, update }) {
  const initialProposedDetails = {
    proposed_date: "",
    amount: "",
    members: "",
    comments: "",
  };
  const [proposedValue, setProposedValue] = useState(initialProposedDetails);
  const dispatch = useDispatch();

  const handleProposedChanges = (e) => {
    const { name, value } = e.target;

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
    console.log("canceled triggered-=-=-=-");
    setProposedValue(initialProposedDetails);
    onClose();
  };

  return {
    proposedValue,
    handleProposedChanges,
    handleProposedGroup,
    handleCancelproposed,
  };
}
