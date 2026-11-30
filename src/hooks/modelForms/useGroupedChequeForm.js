import { useState } from "react";
import Helpers from "../../utills/Helpers";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import { useDispatch } from "react-redux";

export function useGroupedChequeForm({ onClose, employee, dropDownData }) {
  const initialGroupedChitData = {
    canvasser_name: employee,
    branch: "",
    date: "",
    documant_file: "",
    message: "",
    branch_id: "",
  };
  const [groupedChitDetails, setGroupedChitDetails] = useState(
    initialGroupedChitData,
  );
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

  const handleGroupedChitchange = (e) => {
    const { name, value } = e.target;
    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });
    if (name === "branch") {
      setGroupedChitDetails((prev) => ({
        ...prev,
        branch_id: dropDownData[1]?.branches?.find((e) => e.branch === value)
          .branch_id,
      }));
    }
    setGroupedChitDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleFileChange = (formType, key, file) => {
    const updateState = (setStateFunction) => {
      setStateFunction((prevData) => {
        const updatedData = {
          ...prevData,
          [key]: file || null,
        };
        return updatedData;
      });
    };
    if (formType === "documant_file") {
      updateState(setGroupedChitDetails);
      if (file) {
        setErrorValidation((prevErrors) => {
          const updatedErrors = { ...prevErrors };
          delete updatedErrors[key];
          return updatedErrors;
        });
      }
    }
  };

  const handleGroupedChitSave = async () => {
    const { isValid, errorValidation } =
      Helpers.validateAllFields(groupedChitDetails);

    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    const formData = Helpers.createFormData(groupedChitDetails);
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createCombineCheque",
          data: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),
      );
      if (response.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllCombinecheque",
          }),
        );
        setGroupedChitDetails(initialGroupedChitData);
        onClose();
        setErrorValidation({});
      }
    } catch (e) {
      console.log(e, "something is wrong");
    }
  };

  const handleCancelGroupedChit = () => {
    setGroupedChitDetails(initialGroupedChitData);
    setErrorValidation({});
    onClose(false);
  };

  return {
    groupedChitDetails,
    errorValidation,
    handleGroupedChitchange,
    handleGroupedChitSave,
    handleCancelGroupedChit,
    handleFileChange,
  };
}
