import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  deleteDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import instance from "../../utills/instance";

export function useAttributeForm({
  onClose,
  role,
  update,
  label,
  dropDownData,
}) {
  const [inputFields, setInputFields] = useState([{ id: 1, value: "" }]);
  const [updateDepartment, setUpdateDepartment] = useState(null);
  const [attributeUpdate, setAttributeUpdate] = useState();
  const  [errorValidation, setErrorValidation] = useState({})
  const dispatch = useDispatch();
  let currentRole = "";

  if (label === "Departments") {
    currentRole = "department";
  } else if (label === "Designations") {
    currentRole = "designation";
  } else if (label === "Roles") {
    currentRole = "emp_role";
  }

  const addInputField = () => {
    setInputFields([...inputFields, { id: inputFields.length + 1, value: "" }]);
  };

  const removeInputField = (id) => {
    setInputFields(inputFields.filter((field) => field.id !== id));
  };

  const updateInputFieldValue = (id, newValue) => {
    setInputFields(
      inputFields.map((field) =>
        field.id === id ? { ...field, value: newValue } : field
      )
    );
  };

  const addEntity = async (entityType) => {
    if (inputFields.some((field) => !field?.value.trim())) {
      return toast.error("Please fill in all the values");
    }
    const payload = {
      [entityType]: inputFields.map((field) => field.value),
      created_by: role,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createEmployeeAttributes",
          data: payload,
        })
      ).unwrap();
      if (response.data.status === 201) {
        update();
        setInputFields([{ id: null, value: "" }]);
        onClose(false);
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllEmployeeAttributes",
          })
        );
      }
    } catch (error) {
      console.error(`Error creating ${entityType}:`, error);
    }
  };

  const addDepartments = () => addEntity("department");
  const addDesignation = () => addEntity("designation");
  const addRoles = () => addEntity("emp_role");

  const selectAttribute = (e) => {
    const selectedId = e.target.value;
    setAttributeUpdate(selectedId);
    setUpdateDepartment(selectedId);
  };

  const updateAttributeNameInput = (e) => {
    setUpdateDepartment(e.target.value);
  };

  const matches = Array.isArray(dropDownData)
    ? dropDownData.filter((item) => item?.name === attributeUpdate)
    : [];

  const matchedDepartId = matches.length > 0 ? matches[0].id : undefined;

  const handleAttributeUpdate = async () => {
    if(!updateDepartment){
      toast.error("Please Select the Attribute Value")
      return;
    }
    const updated = {
      attribute: currentRole,
      newValue: updateDepartment.trim(),
      updated_by: role,
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updateEmployeeAttributes",
          data: updated,
          params: {
            id: matchedDepartId,
          },
        })
      ).unwrap();
      if (response?.data?.status === 200) {
        update();
        setAttributeUpdate("");
        setUpdateDepartment("")
        onClose();
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllEmployeeAttributes",
          })
        );
      }
    } catch (error) {
      console.error("Error fetching branch:", error);
    }
  };
  const handleAttributeDelete = async () => {
     if(!updateDepartment){
      toast.error("Please Select the Attribute Value")
      return;
    }
    try {
      const response = await dispatch(
        deleteDynamicResource({
          resourceType: `deleteEmployeeAttribute?attribute=${currentRole}&value=${updateDepartment}`,
        })
      );
      if (response?.payload?.data?.status === 200) {
        update();
        onClose(false);
        setAttributeUpdate("");
        setUpdateDepartment("")
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllEmployeeAttributes",
          })
        );
      }
    } catch (error) {
      toast.error(error, "Error deleting department:");
    }
  };

  const resetForm = () => {
    onClose();
    setInputFields([{ id: 1, value: "" }]);
    setUpdateDepartment("");
    setAttributeUpdate();
    
  };
  return {
    inputFields,
    attributeUpdate,
    updateDepartment,
    addInputField,
    removeInputField,
    updateInputFieldValue,
    addDepartments,
    addDesignation,
    addRoles,
    selectAttribute,
    handleAttributeDelete,
    handleAttributeUpdate,
    updateAttributeNameInput,
    resetForm,
  };
}
