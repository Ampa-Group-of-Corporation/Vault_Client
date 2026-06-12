import { useEffect, useState } from "react";
import {
  createDynamicResource,
  deleteDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import Swal from "sweetalert2";


export function useBranchForm({ onClose, role, dropDownData, selectedData }) {
  const [inputFields, setInputFields] = useState([{ id: 1, value: "" }]);
  const [update, setUpdate] = useState();
  const [branchUpdate, setBranchUpdate] = useState([]);
  const [branchId, setBranchId] = useState();
  const [bankBranchId, setBankBranchId] = useState(null);
  const [editedIndex, setEditedIndex] = useState(null);
  const [addNewbank, setAddnewbank] = useState(false);
  const [bankFields, setBankFields] = useState([
    { id: 1, bank_name: "", bank_account_no: "", data_fill: false },
  ]);

  const dispatch = useDispatch();

  const addInputField = () => {
    setInputFields([...inputFields, { id: inputFields.length + 1, value: "" }]);
  };

  const removeInputField = (id) => {
    setInputFields(inputFields.filter((field) => field.id !== id));
    setAddnewbank(false);
  };

  const updateInputFieldValue = (id, newValue) => {
    setInputFields(
      inputFields.map((field) =>
        field.id === id ? { ...field, value: newValue } : field,
      ),
    );
  };

  const selectBranch = (e) => {
    const selectedBranch = e.target.value;
    setBranchUpdate(selectedBranch);
    setUpdate(selectedBranch);
    const matched = dropDownData?.branches?.find(
      (b) => b.branch === selectedBranch,
    );

    if (matched) {
      setBranchId(matched.branch_id);
      setBankBranchId(matched.branch_id);
    }
  };

  useEffect(() => {
    if (branchUpdate) {
      const matchedBranch = dropDownData?.branches?.find(
        (item) => item.branch === branchUpdate,
      );

      if (matchedBranch) {
        setBranchId(matchedBranch.branch_id);
      }
    }
  }, [branchUpdate, dropDownData]);

  const updateBranch = async () => {
    if (
      role !== "Admin" &&
      role !== "General Manager-Human Resource" &&
      role !== "Senior Manager-Human Resource"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to rejected the application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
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
        }),
      );
      if (response.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllBranches" }),
        );
        setBranchUpdate("");
        onClose(false);
        setUpdate(null);
      }
    } catch (error) {
      console.error("Error updating branch:", error);
    }
  };

  const deleteBranch = async () => {
    if (
      role !== "Admin" &&
      role !== "General Manager-Human Resource" &&
      role !== "Senior Manager-Human Resource"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to rejected the application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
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
        }),
      );
      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllBranches" }),
        ).unwrap();
        onClose(false);
        setAddnewbank(false);
      }
    } catch (error) {
      toast.error("Error deleting branch: " + error);
    }
  };

  const addEntity = async (entityType, resourceType, fetchResourceType) => {
    if (
      role !== "Admin" &&
      role !== "General Manager-Human Resource" &&
      role !== "Senior Manager-Human Resource"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to rejected the application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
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
        }),
      ).unwrap();
      if (response?.data?.status === 201) {
        await dispatch(
          fetchDynamicResource({
            resourceType: fetchResourceType,
          }),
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

  const addBankField = () => {
    setEditedIndex(null); // ✅ THIS LINE
    setAddnewbank(true);
    setBankFields((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        bank_name: "",
        bank_account_no: "",
        data_fill: false,
      },
    ]);
  };

  const deleteBankField = async (item) => {
    if (
      role !== "Admin" &&
      role !== "General Manager-Human Resource" &&
      role !== "Senior Manager-Human Resource"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to rejected the application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    if (bankFields.length === 1) {
      toast.error("At least one bank detail required.");
      return;
    }

    if (!item.bank_name && !item.bank_account_no) {
      setBankFields((prev) => prev.filter((b) => b.id !== item.id));
      return;
    }

    try {
      const response = await dispatch(
        deleteDynamicResource({
          resourceType: "deleteBranchBankDetiles",
          params: {
            branch_id: selectedData?.branch_id,
            bank_account_no: item?.bank_account_no,
          },
        }),
      );

      if (response?.payload?.data?.status === 200) {
        setBankFields((prev) => prev.filter((b) => b.id !== item.id));
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllBranches" }),
        );
        onClose(false);
      }
    } catch (err) {
      console.error(err);
      toast.error("Delete failed!");
    }
  };

  useEffect(() => {
    if (selectedData?.bank_details && selectedData.bank_details.length > 0) {
      const mappedBankFields = selectedData.bank_details.map((bank, index) => ({
        id: index + 1,
        bank_name: bank.bank_name || "",
        bank_account_no: bank.bank_account || "",
        data_fill: true,
      }));
      setBankFields(mappedBankFields);
    } else {
      setBankFields([
        { id: 1, bank_name: "", bank_account_no: "", data_fill: false },
      ]);
    }
  }, [selectedData]);

  const onSubmitForm = async (param, index = null) => {
    if (
      role !== "General Manager-Banking" &&
      role !== "Senior Manager-Banking" &&
      role !== "General Manager-Human Resource" &&
      role !== "Senior Manager-Human Resource"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to rejected the application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    try {
      let bankData;

      // 👉 If editing existing row
      if (index !== null) {
        bankData = bankFields[index];
      }
      // 👉 If adding new row
      else {
        bankData = bankFields[bankFields.length - 1];
      }

      if (!bankData.bank_name?.trim() || !bankData.bank_account_no?.trim()) {
        return toast.error("Please fill Bank Name and Account No");
      }
      const payload = {
        bank_name: bankData.bank_name.trim(),
        bank_account_no: bankData.bank_account_no?.replace(/\s+/g, "")?.trim(),
        updated_by: role,
        bank_id: index,
      };

      const response = await dispatch(
        createDynamicResource({
          resourceType: "updateBranchBankDetiles",
          data: payload,
          params: { branch_id: param.branch_id },
        }),
      );

      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllBranches" }),
        );
        resetForm();
        setEditedIndex(null);
        if (index !== null) {
          onClose(false);
        }
      }
    } catch (error) {
      // console.error("Error updating bank details:", error);
      toast.error("Error updating bank details");
    }
  };

  const resetForm = () => {
    setInputFields([{ id: 1, value: "" }]);
    setBankFields([
      { id: 1, bank_name: "", bank_account_no: "", data_fill: false },
    ]);
    setBranchId();
    setBankBranchId(null);
    setUpdate();
    setBranchUpdate(null);
    onClose();
    setAddnewbank(false);
  };

  const updateBankField = (id, key, value) => {
    setBankFields((prev) =>
      prev.map((field) =>
        field.id === id ? { ...field, [key]: value } : field,
      ),
    );
  };

  return {
    inputFields,
    bankFields,
    update,
    branchUpdate,
    branchId,
    bankBranchId,
    addInputField,
    removeInputField,
    updateInputFieldValue,
    addBranch,
    updateBranchNameInput,
    updateBranch,
    selectBranch,
    deleteBranch,
    addBankField,
    deleteBankField,
    resetForm,
    onSubmitForm,
    updateBankField,
    setEditedIndex,
    editedIndex,
    addNewbank,
  };
}
