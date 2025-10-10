import { useEffect, useState } from "react";
import {
  createDynamicResource,
  deleteDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

export function useBranchForm({ onClose, role, dropDownData }) {
  const [inputFields, setInputFields] = useState([{ id: 1, value: "" }]);
  const [update, setUpdate] = useState();
  const [branchUpdate, setBranchUpdate] = useState([]);
  const [branchId, setBranchId] = useState();
  const dispatch = useDispatch();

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

  const selectBranch = (e) => {
    const selectedBranch = e.target.value;
    setBranchUpdate(selectedBranch);
    setUpdate(selectedBranch);
  };

  useEffect(() => {
    if (update) {
      const matchedBranchId = dropDownData?.branches?.find(
        (item) => item.branch === branchUpdate
      )?.branch_id;

      if (matchedBranchId) {
        setBranchId(matchedBranchId);
      }
    }
  }, [branchUpdate, update]);

  const updateBranch = async () => {
    if (!update) {
      toast.error("Please Select the Update Branch...");
      return;
    }
    const updatedBranch = {
      branch: update.trim(),
      updated_by: role,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "updateBranch",
          data: updatedBranch,
          params: {
            branch_id: branchId,
          },
        })
      );
      console.log(response);
      if (response.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllBranches" })
        );
        setBranchUpdate("");
        onClose(false);
        setUpdate(null);
      }
    } catch (error) {
      console.error("Error fetching branch:", error);
    }
  };

  useEffect(() => {
    if (branchUpdate) {
      const matchedBranchId = dropDownData?.branches?.find(
        (item) => item.branch === branchUpdate
      )?.branch_id;
      if (matchedBranchId) {
        setBranchId(matchedBranchId);
      }
    }
  }, [branchUpdate, dropDownData]);

  const deleteBranch = async () => {
    if (!branchId) {
      toast.error("Please select a branch to delete.");
      return;
    }
    try {
      const response = await dispatch(
        deleteDynamicResource({
          resourceType: "deleteBranch",
          params: {
            branch_id: branchId,
          },
        })
      );
      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllBranches" })
        ).unwrap();
        onClose(false);
      }
    } catch (error) {
      toast.error(error, "Error deleting branch:");
    }
  };

  const addEntity = async (entityType, resourceType, fetchResourceType) => {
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
          resourceType,
          data: payload,
        })
      ).unwrap();
      if (response?.data?.status === 201) {
        await dispatch(
          fetchDynamicResource({
            resourceType: fetchResourceType,
          })
        );
        setInputFields([{ id: null, value: "" }]);
        onClose(false);
      }
    } catch (error) {
      console.error(`Error creating ${entityType}:`, error);
    }
  };

  const addBranch = () =>
    addEntity("branches", "branchCreate", "getAllBranches");

  const updateBranchNameInput = (e) => {
    setUpdate(e.target.value);
  };

  const resetForm = () => {
    setInputFields([{ id: 1, value: "" }]);
    setBranchId();
    setUpdate();
    setBranchUpdate(null);
    onClose();
  };

  return {
    inputFields,
    update,
    branchUpdate,
    branchId,
    addInputField,
    removeInputField,
    updateInputFieldValue,
    addBranch,
    updateBranchNameInput,
    updateBranch,
    selectBranch,
    deleteBranch,
    resetForm,
  };
}
