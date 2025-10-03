import { Box, Card, Checkbox, Grid, Modal, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import TouchButton from "./Buttons/TouchButton";
import instance from "../utills/instance";
import DateComponent from "./DateComponent";
import TextAreaComponent from "./TextAreaComponent";
import TableComponent from "./TableComponent";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";
import Helpers from "../utills/Helpers";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import {
  createDynamicResource,
  deleteDynamicResource,
  fetchDynamicResource,
  getResourceCode,
  updateDynamicResource,
} from "../redux/resourceSlice";
import { RiDeleteBin6Line } from "react-icons/ri";
import { BsFillPlusCircleFill } from "react-icons/bs";
import local from "../utills/LocalDatabase";
import Swal from "sweetalert2";
import { background_color } from "../utills/style";
import AuctionWinnerDetails from "./modelComponent/AuctionWinnerDetails";
import { useBankForm } from "../hooks/modelForms/useBankForm";
import { useGroupForm } from "../hooks/modelForms/useGroupForm";
import GroupForm from "./modelComponent/GroupForm";
import BankForm from "./modelComponent/BankForm";
import TransferForm from "./modelComponent/TransferForm";
import SuitRemovalForm from "./modelComponent/SuitRemovalForm";
import { useTransferForm } from "../hooks/modelForms/useTransferForm";
import { useSuitRemovalForm } from "../hooks/modelForms/useSuitRemovalForm";
import ChargeForm from "./modelComponent/ChargeForm";
import { useChargeForm } from "../hooks/modelForms/useChargeForm";
import { useProposedForm } from "../hooks/modelForms/useProposedForm";
import ProposedForm from "./modelComponent/ProposedForm";
import { usePaymentForm } from "../hooks/modelForms/usePaymentForm";
import PaymentForm from "./modelComponent/PaymentForm";
import { useChargeColForm } from "../hooks/modelForms/useChargeColForm";
import ChargeColForm from "./modelComponent/ChargeColForm";
import BRSForm from "./modelComponent/BRSForm";
import { useBRSForm } from "../hooks/modelForms/useBRSForm";
import MDApprovalForm from "./modelComponent/MDApprovalForm";
import { useMDApprovalForm } from "../hooks/modelForms/useMDApprovalForm";

const ModalComponent = ({
  open,
  onClose,
  title,
  selectedData,
  width,
  update,
  dropDownData = [],
  applications,
  selectedProp = "",
  text,
  height,
  padding,
  onSubmit,
  rejectSubmit,
  onPrint,
  setShowForm,
}) => {
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const dashboardForm = useGroupForm({ onClose, role, update, selectedData });
  const bankForm = useBankForm({ onClose, dropDownData, role });
  const transferForm = useTransferForm({
    onClose,
    applications,
    role,
    selectedData,
    dropDownData,
  });
  const suitRemovalForm = useSuitRemovalForm({
    onClose,
    role,
    applications,
    onSubmit,
    selectedData,
    dropDownData,
  });
  const chargeForm = useChargeForm({
    onClose,
    role,
    selectedData,
    applications,
  });
  const proposedForm = useProposedForm({ onClose, update });
  const paymentForm = usePaymentForm({
    onClose,
    selectedData,
    setShowForm,
    role,
  });
  const mdApprovalForm = useMDApprovalForm({ onClose, selectedData });
  const brsForm = useBRSForm({ onClose, selectedData, role });
  const chargeColForm = useChargeColForm({ onClose, selectedData, role });
  const [chitId, setChitId] = useState("");
  const [chitDetails, setChitDetails] = useState(null);
  const [updatee, setUpdatee] = useState();
  const [branchUpdate, setBranchUpdate] = useState([]);
  const [branchId, setBranchId] = useState();
  const [roles, setRoles] = useState(null);
  const [updateDepartment, setUpdateDepartment] = useState(null);
  const [getAttributeList, setGetAttributeList] = useState([]);
  const [attributeUpdate, setAttributeUpdate] = useState();
  const [departId, setDepartId] = useState(null);
  const [getDeparts, setGetDeparts] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");
  const [consentValue, setConsentValue] = useState("");
  const [mdOpen, setMdOpen] = useState(false);
  const [processingFee, setProcessingFee] = useState({
    chit_id: selectedData?.chit_id || "",
    lot_no: selectedData?.lot_no || "",
    transaction_date: "",
    main_type: "",
    sub_type: "",
    gst: 0,
    sgst: 0,
    igst: 0,
    cgst: 0,
    amount: 0,
    ins_no: selectedData?.ins_no,
    reason: "",
  });
  const [collectState, setCollectState] = useState({
    selectedMode: "",
    dropdownValue: "",
    selectedDeposit: "",
    selectedChargedValue: false,
  });
  const initialCollectionData = {
    charge_paid_date: "",
    amount_type: "",
    charge_type: "",
    mode_of_payment: "",
    chit_id: "",
    lot_no: "",
    full_name: "",
    payment_type: {
      deposit_bank: "",
      source_bank: "",
      "cheque-trans_no": "",
      "cheque-trans_date": "",
    },
    cashier_comment: "",
    cashier_executive: role,
    charge_amount: "",
  };
  const [collectionDetails, setCollectionDetails] = useState(
    initialCollectionData
  );
  const initialChequeUpdate = {
    chequeStatus: selectedData?.payment_type?.cheque_status || "",
    brsCharge: "",
    bouncedReason: "",
    otherReason: "",
    chequeReturnDate: "",
    ...(selectedData?.payment_type?.cheque_status === "Bounced" && {
      collected_date: "",
    }),
  };

  const [chequeUpdate, setChequeUpdate] = useState(initialChequeUpdate);
  const [consetForm, setConsentForm] = useState({
    payment_consent: "",
  });

  const [currentPage, setCurrentPage] = useState(0);
  const [inputFields, setInputFields] = useState([{ id: 1, value: "" }]);
  const [removalData, setRemovalData] = useState([]);
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits")
  );
  const handleChequeUpdateChange = (e) => {
    const { name, value } = e.target;
    setChequeUpdate((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitChequeUpdate = async () => {
    const payload = {
      cheque_status: chequeUpdate?.chequeStatus,
      brs_charge: chequeUpdate?.brsCharge,
      bounced_reason: chequeUpdate?.bouncedReason,
      ...(chequeUpdate?.bouncedReason === "Others" && {
        other_reason: chequeUpdate?.otherReason,
      }),
      cheque_return_date: chequeUpdate?.chequeReturnDate,
    };
    console.log(chequeUpdate, "chequeUpdate=-=-=-");
    // try {
    //   const response = await dispatch(
    //     updateDynamicResource({
    //       resourceType: "updateBrsCharge",
    //       params: {
    //         applicant_id: selectedData?.applicant_id,
    //         receipt_no: selectedData?.receipt_no,
    //       },
    //       data: payload,
    //     })
    //   );
    //   if (response?.payload.data.status === 200) {
    //     onClose();
    //   }
    // } catch (e) {
    //   console.log(e, "Something went Wrong");
    // }
  };

  const clearedChequeUpdate = async () => {
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "collectBrsCharge",
          params: {
            applicant_id: selectedData?.applicant_id,
            receipt_no: selectedData?.receipt_no,
          },
          data: {
            collected_date: chequeUpdate?.collected_date,
          },
        })
      );
      if (response?.payload.data.status === 200) {
        await fetchDynamicResource({
          resourceType: "getAllChequePayments",
        });
        onClose();
      }
    } catch (e) {
      console.log(e, "Error on update the brs collecting");
    }
  };
  const cancelChequeUpdate = () => {
    setChequeUpdate(initialChequeUpdate);
    onClose();
  };

  useEffect(() => {
    if (!selectedData) return;
    let chargeValue;
    try {
      if (selectedData?.charge_values) {
        chargeValue = JSON.parse(selectedData.charge_values);
      }
    } catch (error) {
      console.error("Invalid charge_values JSON:", error);
      chargeValue = undefined;
    }

    const suitCharge =
      chargeValue?.arbitration_fee +
      chargeValue?.advocate_fee +
      chargeValue?.paper_publication_fee?.basic_amt +
      chargeValue?.paper_publication_fee?.gst_amt;
    const noticeCharge = chargeValue?.total_amt;
    const chargeAmount = [
      "Notice Charge",
      "Incidental Charges",
      "Property Advocate Charges",
    ].includes(selectedData?.charge_type)
      ? noticeCharge
      : suitCharge;

    const findName =
      applications?.find(
        (item) =>
          item.chit_id === selectedData.chit_id &&
          item.lot_no === selectedData.lot_no
      )?.full_name || "";
    setCollectionDetails({
      charge_paid_date: "",
      amount_type: selectedData.amount_type || "",
      charge_type: selectedData.charge_type || "",
      mode_of_payment: "",
      chit_id: selectedData.chit_id || "",
      lot_no: selectedData.lot_no || "",
      full_name: findName,
      payment_type: {
        deposit_bank: "",
        source_bank: "",
        "cheque-trans_no": "",
        "cheque-trans_date": "",
      },
      cashier_comment: "",
      cashier_executive: role,
      charge_amount: chargeAmount,
    });
  }, [selectedData, applications, role]);

  const handleCollectionChange = ({ target: { name, value } }) => {
    try {
      if (name.startsWith("payment_type.")) {
        const fieldName = name.split(".")[1];
        setCollectionDetails((prev) => ({
          ...prev,
          payment_type: {
            ...prev.payment_type,
            [fieldName]: value,
          },
        }));
      } else {
        setCollectState((prev) => ({
          ...prev,
          selectedChargedValue:
            name === "amount_type"
              ? value === "charges"
              : prev.selectedChargedValue,
          selectedMode: name === "mode_of_payment" ? value : prev.selectedMode,
          dropdownValue: name === "charge_type" ? value : prev.dropdownValue,
        }));

        setCollectionDetails((prev) => ({
          ...prev,
          [name]: value,
        }));
      }
    } catch (error) {
      console.error("Error in form handling:", error);
    }
  };

  const isIndividual = ["Notice Charge", "Suit Charge"].includes(
    selectedData?.charge_type
  );

  const handleSaveChargeCollection = async () => {
    const payload = {
      chit_id: collectionDetails.chit_id,
      lot_no: collectionDetails.lot_no,
      amount_type: collectionDetails.amount_type,
      charge_type: collectionDetails.charge_type,
      full_name: collectionDetails?.full_name,
      charge_amount: collectionDetails?.charge_amount,
      mode_of_payment: collectionDetails.mode_of_payment,
      charge_paid_date: collectionDetails?.charge_paid_date,
      ...(["NEFT", "IMPS", "Cheque"].includes(
        collectionDetails.mode_of_payment
      ) && {
        payment_type: {
          deposit_bank: collectionDetails.payment_type.deposit_bank,
          "cheque-trans_no": collectionDetails.payment_type["cheque-trans_no"],
          "cheque-trans_date":
            collectionDetails.payment_type["cheque-trans_date"],
          ...(collectionDetails.mode_of_payment === "Cheque" && {
            source_bank: collectionDetails.payment_type.source_bank,
          }),
          cheque_status: "realized",
        },
      }),
      cashier_executive: collectionDetails?.cashier_executive,
      cashier_comment: collectionDetails.cashier_comment,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: isIndividual
            ? "markIndividualChargeAsPaid"
            : "markPaymentChargeAsPaid",
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: payload,
        })
      );
      if (response.payload.data.status === 200) {
        onClose();
        setCollectionDetails(initialCollectionData);
        const resourceType = isIndividual
          ? "getAllIndividualCharges"
          : "getAllPaymentCharges";
        await dispatch(fetchDynamicResource({ resourceType: resourceType }));
      }
    } catch (e) {
      console.log(e, "error from the collecting charges");
    }
  };

  const onApproveCharge = async () => {
    const payload = isIndividual
      ? { indiv_charge_approval: true }
      : { payment_charge_approval: true };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: isIndividual
            ? "approveIndivCharge"
            : "approvePaymentCharge",
          params: {
            applicant_id: selectedData?.applicant_id,
            receipt_no: selectedData?.receipt_no,
          },
          data: payload,
        })
      );
      if (response.payload.data.status === 200) {
        onClose();
        const resourceType = isIndividual
          ? "getAllIndividualCharges"
          : "getAllPaymentCharges";
        await dispatch(fetchDynamicResource({ resourceType: resourceType }));
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleClearCharge = () => {
    onClose();
    setCollectionDetails(initialCollectionData);
  };

  const handleProceesingFee = (e) => {
    const { name, value } = e.target;
    const numberFields = ["gst", "sgst", "igst", "cgst", "amount"];
    setProcessingFee((prev) => ({
      ...prev,
      [name]: numberFields.includes(name) ? Number(value) || 0 : value,
    }));
  };
  const handleProcessingFeesCollect = () => {
    window.alert("processing fees collected");
    setProcessingFee({
      chit_id: "",
      lot_no: "",
      transaction_date: "",
      main_type: "",
      sub_type: "",
      gst: 0,
      sgst: 0,
      igst: 0,
      cgst: 0,
      amount: 0,
      ins_no: "",
      reason: "",
    });
    onClose();
  };

  const dispatch = useDispatch();
  const loadingRedux = useSelector((state) => state.resource.loading);
  useEffect(() => {
    setChitId("");
    setChitDetails(null);
  }, [selectedData]);
  const handleSelectChit = (e) => {
    const selectedChitId = e.target.value;
    setChitId(selectedChitId);
    const selectedChit = selectedData?.chits_list.find(
      (chit) => chit.chit_id === selectedChitId
    );
    setChitDetails(selectedChit);
  };
  const chitList = selectedData?.chits_list?.map((chit) => chit?.chit_id);

  const convertChitIdsToMainType = (chitsList) => {
    return (
      chitsList?.map((chit, index) => ({
        id: index + 1,
        name: chit,
      })) || []
    );
  };
  const mainTypes = convertChitIdsToMainType(chitList);

  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches")
  );

  const handleNextPage = () => {
    setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    setCurrentPage(currentPage - 1);
  };

  const handleAddInput = () => {
    setInputFields([...inputFields, { id: inputFields.length + 1, value: "" }]);
  };

  const handleRemoveInput = (id) => {
    setInputFields(inputFields.filter((field) => field.id !== id));
  };

  const handleInputChange = (id, newValue) => {
    setInputFields(
      inputFields.map((field) =>
        field.id === id ? { ...field, value: newValue } : field
      )
    );
  };

  const handleAddEntity = async (
    entityType,
    resourceType,
    fetchResourceType
  ) => {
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

  const handleAddDepartments = () =>
    handleAddEntity(
      "department",
      "createEmployeeAttributes",
      "getAllEmployeeAttributes"
    );

  const handleAddDesignation = () =>
    handleAddEntity(
      "designation",
      "createEmployeeAttributes",
      "getAllEmployeeAttributes"
    );

  const handleAddRoles = () =>
    handleAddEntity(
      "emp_role",
      "createEmployeeAttributes",
      "getAllEmployeeAttributes"
    );

  const handleBranchAdd = () =>
    handleAddEntity("branches", "branchCreate", "getAllBranches");

  const getAllBranchList = getAllBranch?.branches?.map((item) => ({
    id: item.id,
    name: item.branch,
  }));

  const handleBranchUpdate = (e) => {
    const selectedBranch = e.target.value;
    setBranchUpdate(selectedBranch);
    setUpdatee(selectedBranch);
  };
  console.log(selectedData, "se;ected Data from ....");
  useEffect(() => {
    if (updatee) {
      const matchedBranchId = getAllBranch?.branches?.find(
        (item) => item.branch === branchUpdate
      )?.branch_id;

      if (matchedBranchId) {
        setBranchId(matchedBranchId);
      }
    }
  }, [branchUpdate, updatee]);

  const handleBranchupdate = async () => {
    const updatedBranch = {
      branch: updatee,
      updated_by: role,
    };

    try {
      await dispatch(
        createDynamicResource({
          resourceType: "updateBranch",
          data: updatedBranch,
          params: {
            branch_id: branchId,
          },
        })
      ).unwrap();
      await dispatch(
        fetchDynamicResource({ resourceType: "getAllBranches" })
      ).unwrap();
    } catch (error) {
      console.error("Error fetching branch:", error);
    }
    setBranchUpdate("");
    onClose(false);
  };

  useEffect(() => {
    if (branchUpdate) {
      const matchedBranchId = getAllBranch?.branches?.find(
        (item) => item.branch === branchUpdate
      )?.branch_id;

      if (matchedBranchId) {
        setBranchId(matchedBranchId);
      }
    }
  }, [branchUpdate, getAllBranch]);

  const handleBranchDelete = async () => {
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

  const handleAttributeUpdate = (e) => {
    const selectedId = e.target.value;
    setAttributeUpdate(selectedId);
    setUpdateDepartment(selectedId);
  };

  let currentRole = "";

  if (selectedProp === "deptUpdate" || selectedProp === "deptDeletion") {
    currentRole = "department";
  } else if (selectedProp === "desgUpdate" || selectedProp === "desgDeletion") {
    currentRole = "designation";
  } else if (selectedProp === "roleUpdate" || selectedProp === "roleDeletion") {
    currentRole = "emp_role";
  }

  useEffect(() => {
    if (currentRole) {
      setRoles(currentRole);
      setUpdateDepartment(null);
      setAttributeUpdate(null);
    }
  }, [currentRole]);

  const handleDepartment = async () => {
    if (roles) {
      try {
        const response = await instance.get(`getAllEmployeeAttributes`);
        if (response.status === 200) {
          const departmentData = response.data.departments || [];
          const designationData = response.data.designations || [];
          const empRoleData = response.data.emp_roles || [];

          const formattedDepartment = departmentData.map((item, index) => ({
            id: item.id,
            name: item.department,
          }));

          const formattedDesignation = designationData.map((item, index) => ({
            id: item.id,
            name: item.designation,
          }));

          const formattedEmpRole = empRoleData.map((item, index) => ({
            id: item.id,
            name: item.emp_role,
          }));
          const combinedFormattedData = {
            department: formattedDepartment,
            designation: formattedDesignation,
            empRole: formattedEmpRole,
          };
          setGetDeparts(
            roles == "department"
              ? formattedDepartment
              : roles === "designation"
              ? formattedDesignation
              : roles === "empRole"
              ? formattedEmpRole
              : null
          );
          setGetAttributeList(combinedFormattedData);
        }
      } catch (error) {
        console.error("Error fetching employee attributes:", error);
      }
    }
  };

  useEffect(() => {
    if (roles) {
      handleDepartment();
    }
  }, [roles]);

  useEffect(() => {
    if (updateDepartment) {
      const matchedDepartId = getDeparts?.find(
        (item) => item.name === updateDepartment
      )?.id;
      if (matchedDepartId) {
        setDepartId(matchedDepartId);
      }
    }
  }, [updateDepartment, attributeUpdate]);

  const handleUpdateAttribute = async () => {
    const updated = {
      attribute: roles,
      newValue: attributeUpdate,
      updated_by: role,
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updateEmployeeAttributes",
          data: updated,
          params: {
            id: departId,
          },
        })
      ).unwrap();
      if (response?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllEmployeeAttributes",
          })
        );
        setAttributeUpdate("");
        onClose(false);
      }
    } catch (error) {
      console.error("Error fetching branch:", error);
    }
  };
  const handleAttributeDelete = async () => {
    try {
      const response = await dispatch(
        deleteDynamicResource({
          resourceType: `deleteEmployeeAttribute?attribute=${roles}&value=${updateDepartment}`,
        })
      );
      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllEmployeeAttributes",
          })
        ).unwrap();
        onClose(false);
      }
    } catch (error) {
      toast.error(error, "Error deleting department:");
    }
  };
  const getCancelText = (selectedProp, role) => {
    const suitRemoveProps = selectedData ? Object.keys(selectedData).length : 0;
    const specialCases = {
      suretyCreation: "ReConsider",
    };
    return specialCases[selectedProp] ?? "Cancel";
  };

  const getActionText = (selectedProp, role, selectedData) => {
  
    return (
      {
        auction_winner_details: "Approve",
        confirmation_modal: "Confirm",
        bid_confirmation_modal: "Yes",
        suretyCreation: "Approve",
        chargeCreation: "Save",
        branchCreation: "Add",
        branchUpdate: "Update",
        branchDeletion: "Delete",
        deptCreation: "Add",
        desgCreation: "Add",
        roleCreation: "Add",
        deptUpdate: "Update",
        desgUpdate: "Update",
        roleUpdate: "Update",
        deptDeletion: "Delete",
        desgDeletion: "Delete",
        roleDeletion: "Delete",
      }[selectedProp] || ""
    );
  };

  const getCancelAction = (selectedProp) =>
    selectedProp === "auction_winner_details" ? rejectSubmit : onClose;

  const getActionHandler = (selectedProp, role, selectedData) => {
    return (
      {
        auction_winner_details: onSubmit,
        confirmation_modal: onSubmit,
        bid_confirmation_modal: onSubmit,
        suretyCreation: null,
        chargeCreation: handleProcessingFeesCollect,
        branchCreation: handleBranchAdd,
        branchUpdate: handleBranchupdate,
        branchDeletion: handleBranchDelete,
        deptCreation: handleAddDepartments,
        desgCreation: handleAddDesignation,
        roleCreation: handleAddRoles,
        deptUpdate: handleUpdateAttribute,
        desgUpdate: handleUpdateAttribute,
        roleUpdate: handleUpdateAttribute,
        deptDeletion: handleAttributeDelete,
        desgDeletion: handleAttributeDelete,
        roleDeletion: handleAttributeDelete,
      }[selectedProp] || null
    );
  };
  const heightMapping = {
    branchCreation: "150px",
    desgCreation: "150px",
    deptCreation: "150px",
    roleCreation: "150px",
  };

  const handleCeoSubmit = async () => {
    const payload = {
      consent_letter: selectedValue,
      applicant_id: selectedData?.applicant_id,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "mdConsentForm",
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: payload,
        })
      );
      if (response.payload?.data?.status === 200) {
        onClose();
      }
    } catch (error) {
      console.error("An error occurred:", error);

      Swal.fire({
        title: "Error",
        text:
          error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const handleMdOpen = () => {
    setMdOpen(true);
  };
  const handleMdClose = () => {
    setMdOpen(false);
  };

  const handleMdSubmit = async () => {
    const payload = {
      [selectedData[1] === "Payment" ? "md_consent_reply" : "md_consent"]:
        consentValue,
      is_consent_approved: true,
    };
    if (!Boolean(consentValue)) {
      Helpers.notifyError("Please Fill the Consent Letter...");
      return;
    }
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType:
            selectedData[1] === "Payment"
              ? "mdPaymentConsentReply"
              : "mdConsentReply",
          params: {
            applicant_id: selectedData[0]?.applicant_id,
          },
          data: payload,
        })
      );

      if (response.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType:
              selectedData[1] === "Payment"
                ? "getPaymentConsentForm"
                : "getConsentForm",
            params: {
              applicant_id: selectedData[0]?.applicant_id,
            },
          })
        );
        setMdOpen(false);
        onClose();
      }
    } catch (error) {
      console.error("An error occurred:", error);
      Swal.fire({
        title: "Error",
        text:
          error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const customHeight = heightMapping[selectedProp] || height || "60vh";

  const handlePreview = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const selectedBranch = applications?.find(
    (item) => item.applicant_id === selectedData?.applicant_id
  )?.branch;

  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          "& .css-i9fmh8-MuiBackdrop-root-MuiModal-backdrop": {
            backgroundColor: "rgba(0, 10, 73, 0.70)",
          },
        }}
      >
        <Card
          sx={{
            background: background_color,
            backdropFilter: "blur(10px)",
            width: { width },
            height: height || "500px",
            padding: padding ? padding : "10px",
            overflowY: "scroll",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              width: "0",
            },
            // position:'relative'
          }}
        >
          <Typography
            sx={{
              textAlign: "center",
              fontWeight: "600",
              fontSize: "18px",
              color: "#b1d0e0",
              margin: "8px",
            }}
          >
            {title}
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              fontWeight: "300",
              fontSize: "12px",
              color: "#b1d0e0",
              // margin: "8px",
            }}
          >
            {text}
          </Typography>
          <Box
            sx={{
              height: customHeight,
              overflow: "hidden",
              overflowY: "scroll",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              "&::-webkit-scrollbar": {
                width: "0",
              },
            }}
          >
            {selectedProp === "auction_winner_details" && (
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.full_name}
                    isLabel
                    label={"Name"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.lot_no}
                    isLabel
                    label={"Lot No"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.chit_amount}
                    isLabel
                    label={"Chit Amount"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.bid_amount}
                    isLabel
                    label={"Bid Amount"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.prize_amount}
                    isLabel
                    label={"Prize Amount"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.company_commission}
                    isLabel
                    label={"Commission"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.total_dividend}
                    isLabel
                    label={"Dividend"}
                    size={"small"}
                  />
                </Grid>

                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.total_dividend}
                    isLabel
                    label={"Net Dividend"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.dividend_per_person}
                    isLabel
                    label={"Dividend Per Person"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.ins_due}
                    isLabel
                    label={"Installment"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.winner_status}
                    isLabel
                    label={"Status"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <div>
                    <InputComponent
                      isLabel
                      label={"Screenshot"}
                      value={selectedData?.winner_ss_url}
                      size={"small"}
                      onClick={handlePreview}
                      placeholder={"Click to Preview Image"}
                    />
                    {isOpen && (
                      <div
                        style={{
                          position: "fixed",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                          background: "rgba(0,0,0,0.5)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          zIndex: 1000,
                        }}
                        onClick={closeModal}
                      >
                        <div
                          style={{
                            background: "#fff",
                            padding: "10px",
                            borderRadius: "8px",
                            position: "relative",
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <img
                            // src="https://img.mipon.org/wp-content/uploads/2019/12/14094031/logo-cover-website.png"
                            src={selectedData?.winner_ss_url}
                            alt="Preview"
                            style={{ width: "500px", height: "auto" }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </Grid>
              </Grid>
              // <AuctionWinnerDetails selectedData={selectedData} />
            )}
            {selectedProp === "banking_details" && (
              <BankForm
                values={bankForm.bankDetails}
                errors={bankForm.errorValidation}
                maturityDate={bankForm.maturityDate}
                dropDownData={dropDownData}
                selectedData={selectedData}
                onChange={bankForm.handleBankchange}
                onSubmit={bankForm.handleBankDetailSave}
                onCancel={bankForm.handleCancelBank}
                customHeight={customHeight}
                role={role}
              />
            )}
            {selectedProp === "PaymentEntryCreation" && (
              <PaymentForm
                values={paymentForm.paymentValue}
                customHeight={customHeight}
                Label={paymentForm.actionLabel}
                onChange={paymentForm.handlePaymentChanges}
                onSubmit={paymentForm.handleSubmit}
                onCancel={paymentForm.handlePaymentCancel}
              />
            )}
            {selectedProp === "suretyCreation" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.surety_info}
                    isLabel
                    label={"Surety Information"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.full_name}
                    isLabel
                    label={"Full Name"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.member_name}
                    isLabel
                    label={"Member Name"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.created_by}
                    isLabel
                    label={"created_by"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.surety_id}
                    isLabel
                    label={"Surety Id"}
                    size={"small"}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "BRSChargeCreation" && (
              <BRSForm
                values={brsForm.chequeValues}
                onChange={brsForm.handleChangeCheque}
                onSubmit={brsForm.handleSubmit}
                onCancel={brsForm.handleCancel}
                label={brsForm.actionLabel}
                selectedBranch={selectedBranch}
                customHeight={customHeight}
                selectedData={selectedData}
                dropDownData={dropDownData}
              />
            )}
            {selectedProp === "paymentChargeCreation" && (
              <ChargeColForm
                values={chargeColForm.collectionValues}
                onChange={chargeColForm.handleChargeColChange}
                onSubmit={chargeColForm.handleSubmit}
                onCancel={chargeColForm.handleClearChargeCol}
                label={chargeColForm.actionLabel}
                selectedData={selectedData}
                customHeight={customHeight}
              />
            )}
            {selectedProp === "chargeCreation" && (
              <Grid container spacing={2} padding={3}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Chit ID"}
                    size={"small"}
                    name={"chit_id"}
                    value={processingFee?.chit_id}
                    onChange={handleProceesingFee}
                    disabled
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Lot No"}
                    size={"small"}
                    name={"lot_no"}
                    value={selectedData?.lot_no}
                    onChange={handleProceesingFee}
                    disabled
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DateComponent
                    isLabel
                    label={"Transaction Date"}
                    name={"transaction_date"}
                    value={processingFee?.transaction_date}
                    onChange={handleProceesingFee}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Main Type"}
                    name={"main_type"}
                    data={local.mainType}
                    value={processingFee?.main_type}
                    onChange={handleProceesingFee}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Sub Types"}
                    data={local.chargesList}
                    name={"sub_type"}
                    value={processingFee?.sub_type}
                    onChange={handleProceesingFee}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"GST"}
                    size={"small"}
                    name={"gst"}
                    value={processingFee?.gst}
                    onChange={handleProceesingFee}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"SGST"}
                    size={"small"}
                    name={"sgst"}
                    value={processingFee?.sgst}
                    onChange={handleProceesingFee}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"CGST"}
                    size={"small"}
                    name={"cgst"}
                    value={processingFee?.cgst}
                    onChange={handleProceesingFee}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"IGST"}
                    size={"small"}
                    name={"igst"}
                    value={processingFee?.igst}
                    onChange={handleProceesingFee}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Amount"}
                    size={"small"}
                    name={"amount"}
                    value={Number(processingFee?.amount)}
                    onChange={handleProceesingFee}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Install No"}
                    size={"small"}
                    name={"ins_no"}
                    value={processingFee?.ins_no}
                    onChange={handleProceesingFee}
                    disabled
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <TextAreaComponent
                    textAreaLabel={"Reason"}
                    size={"small"}
                    name={"reason"}
                    value={processingFee?.reason}
                    onChange={handleProceesingFee}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "paymentTrack" && (
              <TableComponent
                heading={local.trackStatus}
                rows={local.trackDummyData}
                selectedPagination
                loading={loadingRedux}
              />
            )}
            {selectedProp === "userCreation" && (
              <Grid
                container
                spacing={2}
                sx={{
                  maxHeight: "80vh",
                  overflowY: "scroll",
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  "&::-webkit-scrollbar": {
                    width: "0",
                  },
                }}
              >
                {currentPage === 0 && (
                  <Grid
                    container
                    padding={2}
                    gap={2}
                    sx={{
                      maxHeight: "65vh",
                      overflowY: "scroll",
                      scrollbarWidth: "none",
                      msOverflowStyle: "none",
                      "&::-webkit-scrollbar": {
                        width: "0",
                      },
                    }}
                  >
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <InputComponent
                        value={selectedData.branch}
                        isLabel
                        label="Branch"
                        sx={{ colors: "white" }}
                        size="small"
                      />
                    </Grid>
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <InputComponent
                        value={selectedData.user_name}
                        isLabel
                        label="User Name"
                        sx={{ colors: "white" }}
                        size="small"
                      />
                    </Grid>
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <InputComponent
                        value={selectedData.no_of_chits}
                        isLabel
                        label="No of Chits"
                        sx={{ colors: "white" }}
                        size="small"
                      />
                    </Grid>
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <div
                        style={{
                          position: "absolute",
                          bottom: "24px",
                          right: "24px",
                        }}
                      >
                        <TouchButton text={"Next"} onClick={handleNextPage} />
                      </div>
                    </Grid>
                  </Grid>
                )}
                {currentPage === 1 && (
                  <Grid
                    container
                    padding={2}
                    gap={2}
                    sx={{
                      maxHeight: "65vh",
                      overflowY: "scroll",
                      scrollbarWidth: "none",
                      msOverflowStyle: "none",
                      "&::-webkit-scrollbar": {
                        width: "0",
                      },
                    }}
                  >
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <DropDown
                        isSearch
                        isLabel
                        label="Chit No"
                        value={chitId}
                        onChange={handleSelectChit}
                        data={mainTypes}
                      />
                    </Grid>
                    {chitDetails && (
                      <>
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <InputComponent
                            value={chitDetails.chit_status}
                            isLabel
                            label="Chit Status"
                            sx={{ colors: "white" }}
                            size="small"
                          />
                        </Grid>
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <InputComponent
                            value={chitDetails.chit_value}
                            isLabel
                            label="Chit Value"
                            sx={{ colors: "white" }}
                            size="small"
                          />
                        </Grid>
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <InputComponent
                            value={chitDetails.amount_pending}
                            isLabel
                            label="Amount Pending"
                            sx={{ colors: "white" }}
                            size="small"
                          />
                        </Grid>
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <InputComponent
                            value={chitDetails.total_duration}
                            isLabel
                            label="Total Duration"
                            sx={{ colors: "white" }}
                            size="small"
                          />
                        </Grid>
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <InputComponent
                            value={chitDetails.remaining_duration}
                            isLabel
                            label="Remaining Duration"
                            sx={{ colors: "white" }}
                            size="small"
                          />
                        </Grid>
                      </>
                    )}
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <div
                        style={{
                          position: "absolute",
                          bottom: "24px",
                          right: "24px",
                        }}
                      >
                        <TouchButton
                          text={"Previous"}
                          onClick={handlePrevPage}
                        />
                      </div>
                    </Grid>
                  </Grid>
                )}
              </Grid>
            )}
            {selectedProp === "seriesCretion" && (
              <GroupForm
                values={dashboardForm.seriesCreation}
                amount={dashboardForm.convertAmount}
                customHeight={customHeight}
                selectedData={selectedData}
                role={role}
                onChange={dashboardForm.handleChange}
                onSubmit={dashboardForm.handleSubmit}
                onAdminDecision={dashboardForm.handleAdminDecision}
                onCancel={dashboardForm.handleClearForm}
              />
            )}

            {selectedProp === "ceo_approval_form" && (
              <MDApprovalForm
                values={mdApprovalForm.approvalValues}
                onChange={mdApprovalForm.handleFormChange}
                onSubmit={mdApprovalForm.handleForwardToCeo}
                onCancel={mdApprovalForm.handleClearForm}
                selectedData={mdApprovalForm.selectedData}
                customHeight={customHeight}
                onReplay={mdApprovalForm.handleOpen}
                title={title}
                onApprove={mdApprovalForm.handleCeoApproval}
              />
            )}
            {selectedProp === "ceo_approval_form1" && (
              <MDApprovalForm
                values={mdApprovalForm.approvalValues}
                onChange={mdApprovalForm.handleFormChange}
                onSubmit={mdApprovalForm.handleForwardToCeo}
                onCancel={mdApprovalForm.handleClearForm}
                selectedData={mdApprovalForm.selectedData}
                customHeight={customHeight}
                onReplay={mdApprovalForm.handleOpen}
                title={title}
                onApprove={mdApprovalForm.handleCeoApproval}
              />
            )}
            {selectedProp === "ceo_approval_form2" && (
              <MDApprovalForm
                values={mdApprovalForm.approvalValues}
                onChange={mdApprovalForm.handleFormChange}
                onSubmit={mdApprovalForm.handleForwardToCeo}
                onCancel={mdApprovalForm.handleClearForm}
                selectedData={mdApprovalForm.selectedData}
                customHeight={customHeight}
                onReplay={mdApprovalForm.handleOpen}
                title={title}
                onApprove={mdApprovalForm.handleCeoApproval}
              />
            )}
            {selectedProp === "transferCreation" && (
              <TransferForm
                values={transferForm.transferQuery}
                applicantData={transferForm.applicantData}
                role={role}
                dropDownData={dropDownData}
                selectedData={selectedData}
                onChange={transferForm.handleTransferChange}
                onSubmit={transferForm.handleFormSubmission}
                onCancel={transferForm.handleTransferFormCancel}
              />
            )}
            {selectedProp === "proposedCreation" && (
              <ProposedForm
                values={proposedForm.proposedValue}
                onChange={proposedForm.handleProposedChanges}
                onSubmit={proposedForm.handleProposedGroup}
                onCancel={proposedForm.handleCancelproposed}
                selectedData={selectedData}
              />
            )}
            {selectedProp === "branchCreation" && (
              <Grid container spacing={2} height={"150px"}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      position: "absolute",
                      marginTop: -33,
                      right: 85,
                    }}
                  >
                    <BsFillPlusCircleFill
                      size={23}
                      color="#fff"
                      cursor={"pointer"}
                      onClick={handleAddInput}
                    />
                  </div>
                  {inputFields.map((field, index) => (
                    <div
                      key={field.id}
                      style={{
                        display: "flex",
                        gap: 8,
                        padding: "6px 0px",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <InputComponent
                        name={`branch`}
                        isLabel
                        label={`New Branch ${index + 1}`}
                        sx={{ colors: "white" }}
                        size={"small"}
                        style={{ width: 300 }}
                        value={field.value}
                        onChange={(e) =>
                          handleInputChange(field.id, e.target.value)
                        }
                      />
                      <div
                        style={{
                          margin: "28px 0 0 28px",
                        }}
                      >
                        <RiDeleteBin6Line
                          size={23}
                          color={inputFields.length === 1 ? "#999" : "#fff"}
                          cursor={
                            inputFields.length === 1 ? "not-allowed" : "pointer"
                          }
                          onClick={() => handleRemoveInput(field.id)}
                          style={{
                            pointerEvents:
                              inputFields.length === 1 ? "none" : "auto",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </Grid>
              </Grid>
            )}
            {selectedProp === "branchUpdate" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Branch"}
                    data={getAllBranchList}
                    value={branchUpdate}
                    onChange={handleBranchUpdate}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"editbranch"}
                    isLabel
                    label={"Edit Branch"}
                    sx={{ colors: "white" }}
                    size={"small"}
                    value={updatee}
                    onChange={(e) => setUpdatee(e.target.value)}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "branchDeletion" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Branch"}
                    data={getAllBranchList}
                    value={branchUpdate}
                    onChange={handleBranchUpdate}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "deptCreation" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      position: "absolute",
                      marginTop: -33,
                      right: 85,
                    }}
                  >
                    <BsFillPlusCircleFill
                      size={23}
                      color="#fff"
                      cursor={"pointer"}
                      onClick={handleAddInput}
                    />
                  </div>
                  {inputFields.map((field, index) => (
                    <div
                      key={field.id}
                      style={{
                        display: "flex",
                        gap: 8,
                        padding: "6px 0px",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <InputComponent
                        name={"department"}
                        isLabel
                        label={`New Department ${index + 1}`}
                        sx={{ colors: "white" }}
                        size={"small"}
                        style={{ width: 300 }}
                        capital
                        value={field.value}
                        onChange={(e) =>
                          handleInputChange(field.id, e.target.value)
                        }
                      />
                      <div
                        style={{
                          margin: "28px 0 0 28px",
                        }}
                      >
                        <RiDeleteBin6Line
                          size={23}
                          color={inputFields.length === 1 ? "#999" : "#fff"}
                          cursor={
                            inputFields.length === 1 ? "not-allowed" : "pointer"
                          }
                          onClick={() => handleRemoveInput(field.id)}
                          style={{
                            pointerEvents:
                              inputFields.length === 1 ? "none" : "auto",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </Grid>
              </Grid>
            )}
            {selectedProp === "desgCreation" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      position: "absolute",
                      marginTop: -33,
                      right: 85,
                    }}
                  >
                    <BsFillPlusCircleFill
                      size={23}
                      color="#fff"
                      cursor={"pointer"}
                      onClick={handleAddInput}
                    />
                  </div>
                  {inputFields.map((field, index) => (
                    <div
                      key={field.id}
                      style={{
                        display: "flex",
                        gap: 8,
                        padding: "6px 0px",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <InputComponent
                        name={"designations"}
                        isLabel
                        label={`New Designations ${index + 1}`}
                        sx={{ colors: "white" }}
                        size={"small"}
                        style={{ width: 300 }}
                        capital
                        // value={department}
                        // onChange={handleDepartmentChange}
                        value={field.value}
                        onChange={(e) =>
                          handleInputChange(field.id, e.target.value)
                        }
                      />
                      <div
                        style={{
                          margin: "28px 0 0 28px",
                        }}
                      >
                        <RiDeleteBin6Line
                          size={23}
                          color={inputFields.length === 1 ? "#999" : "#fff"}
                          cursor={
                            inputFields.length === 1 ? "not-allowed" : "pointer"
                          }
                          onClick={() => handleRemoveInput(field.id)}
                          style={{
                            pointerEvents:
                              inputFields.length === 1 ? "none" : "auto",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </Grid>
              </Grid>
            )}
            {selectedProp === "roleCreation" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      position: "absolute",
                      marginTop: -33,
                      right: 85,
                    }}
                  >
                    <BsFillPlusCircleFill
                      size={23}
                      color="#fff"
                      cursor={"pointer"}
                      onClick={handleAddInput}
                    />
                  </div>
                  {inputFields.map((field, index) => (
                    <div
                      key={field.id}
                      style={{
                        display: "flex",
                        gap: 8,
                        padding: "6px 0px",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <InputComponent
                        name={"emp_role"}
                        isLabel
                        label={`New Roles ${index + 1}`}
                        sx={{ colors: "white" }}
                        size={"small"}
                        style={{ width: 300 }}
                        capital
                        value={field.value}
                        onChange={(e) =>
                          handleInputChange(field.id, e.target.value)
                        }
                      />
                      <div
                        style={{
                          margin: "28px 0 0 28px",
                        }}
                      >
                        <RiDeleteBin6Line
                          size={23}
                          color={inputFields.length === 1 ? "#999" : "#fff"}
                          cursor={
                            inputFields.length === 1 ? "not-allowed" : "pointer"
                          }
                          onClick={() => handleRemoveInput(field.id)}
                          style={{
                            pointerEvents:
                              inputFields.length === 1 ? "none" : "auto",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </Grid>
              </Grid>
            )}
            {selectedProp === "deptUpdate" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    name={"department"}
                    label={"Update Departments"}
                    data={getAttributeList?.department}
                    value={updateDepartment}
                    onChange={handleAttributeUpdate}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"department"}
                    isLabel
                    label={"Edit Departments"}
                    sx={{ colors: "white" }}
                    size={"small"}
                    value={attributeUpdate}
                    onChange={(e) => setAttributeUpdate(e.target.value)}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "desgUpdate" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Update Designation"}
                    data={getAttributeList?.designation}
                    value={updateDepartment}
                    onChange={handleAttributeUpdate}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"editbranch"}
                    isLabel
                    label={"Edit Designation"}
                    sx={{ colors: "white" }}
                    size={"small"}
                    value={attributeUpdate}
                    onChange={(e) => setAttributeUpdate(e.target.value)}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "roleUpdate" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Role Designation"}
                    data={getAttributeList?.empRole}
                    value={updateDepartment}
                    onChange={handleAttributeUpdate}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"editbranch"}
                    isLabel
                    label={"Role Designation"}
                    sx={{ colors: "white" }}
                    size={"small"}
                    value={attributeUpdate}
                    onChange={(e) => setAttributeUpdate(e.target.value)}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "deptDeletion" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Departments"}
                    data={getAttributeList?.department}
                    value={updateDepartment}
                    onChange={handleAttributeUpdate}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"deletebranch"}
                    isLabel
                    label={"Delete Departments"}
                    sx={{ colors: "white" }}
                    size={"small"}
                    value={attributeUpdate}
                    onChange={(e) => setAttributeUpdate(e.target.value)}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "desgDeletion" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Designation"}
                    data={getAttributeList?.designation}
                    value={updateDepartment}
                    onChange={handleAttributeUpdate}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"deletebranch"}
                    isLabel
                    label={"Delete Designation"}
                    sx={{ colors: "white" }}
                    size={"small"}
                    value={attributeUpdate}
                    onChange={(e) => setAttributeUpdate(e.target.value)}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "suitRemovalCreation" && (
              <SuitRemovalForm
                values={suitRemovalForm.removalQuery}
                role={role}
                customHeight={customHeight}
                selectedData={selectedData}
                dropDownData={dropDownData}
                onChange={suitRemovalForm.handleRemovalChange}
                onSubmit={suitRemovalForm.handleFormSubmission}
                onCancel={suitRemovalForm.handleRemovalFormCancel}
                removalData={suitRemovalForm.removalData}
              />
            )}
            {selectedProp === "roleDeletion" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Roles"}
                    data={getAttributeList?.empRole}
                    value={updateDepartment}
                    onChange={handleAttributeUpdate}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"deletebranch"}
                    isLabel
                    label={"Delete Roles"}
                    sx={{ colors: "white" }}
                    size={"small"}
                    value={attributeUpdate}
                    onChange={(e) => setAttributeUpdate(e.target.value)}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "individualCretion" && (
              <ChargeForm
                values={chargeForm.paymentValue}
                lotList={chargeForm.lotList}
                getAllChits={getAllChits}
                customHeight={customHeight}
                onChange={chargeForm.handlePaymentChanges}
                onSubmit={chargeForm.handleChargeSubmit}
                onCancel={chargeForm.handleCancel}
              />
            )}
            {selectedProp === "paymentCreation" && (
              <ChargeForm
                values={chargeForm.paymentValue}
                lotList={chargeForm.lotList}
                getAllChits={getAllChits}
                customHeight={customHeight}
                onChange={chargeForm.handlePaymentChanges}
                onSubmit={chargeForm.handleChargeSubmit}
                onCancel={chargeForm.handleCancel}
              />
            )}
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              padding: "0.3rem 0px",
              marginTop: "2rem",
            }}
          >
            {getCancelText(selectedProp, role) &&
              selectedProp !== "spinnerModal" && (
                <TouchButton
                  text={getCancelText(selectedProp, role)}
                  error
                  onClick={getCancelAction(selectedProp)}
                  size="small"
                  touchStyle={{ padding: "6px 16px" }}
                />
              )}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              {onPrint && (
                <TouchButton
                  success
                  variant="contained"
                  text="Print"
                  onClick={() => onPrint(selectedData)}
                  size="small"
                  touchStyle={{ padding: "6px 16px" }}
                />
              )}
              {getActionText(selectedProp, role, selectedData) && (
                <TouchButton
                  success
                  variant="contained"
                  text={getActionText(selectedProp, role, selectedData)}
                  onClick={getActionHandler(selectedProp, role, selectedData)}
                  size="small"
                  touchStyle={{ padding: "6px 16px" }}
                />
              )}
            </div>
          </Box>
        </Card>
      </Modal>
    </>
  );
};

export default ModalComponent;

//future code example

// import React from "react";
// import Modal from "@mui/material/Modal";
// import BranchForm from "./BranchForm";
// import BankForm from "./BankForm";
// import DepartmentForm from "./DepartmentForm";
// import { useBranchForm } from "../../hooks/useBranchForm";
// import { useBankForm } from "../../hooks/useBankForm";
// import { useDepartmentForm } from "../../hooks/useDepartmentForm";

// const ModalComponent = ({ open, onClose, modalType }) => {
//   // Branch form state and handlers
//   const branchForm = useBranchForm();
//   // Bank form state and handlers
//   const bankForm = useBankForm();
//   // Department form state and handlers
//   const departmentForm = useDepartmentForm();

//   let content = null;

//   if (modalType === "branch") {
//     content = (
//       <BranchForm
//         values={branchForm.values}
//         errors={branchForm.errors}
//         onChange={branchForm.onChange}
//         onSubmit={branchForm.onSubmit}
//       />
//     );
//   } else if (modalType === "bank") {
//     content = (
//       <BankForm
//         values={bankForm.values}
//         errors={bankForm.errors}
//         onChange={bankForm.onChange}
//         onSubmit={bankForm.onSubmit}
//       />
//     );
//   } else if (modalType === "department") {
//     content = (
//       <DepartmentForm
//         values={departmentForm.values}
//         errors={departmentForm.errors}
//         onChange={departmentForm.onChange}
//         onSubmit={departmentForm.onSubmit}
//       />
//     );
//   } else {
//     content = <div>Select a form type.</div>;
//   }

//   return (
//     <Modal open={open} onClose={onClose}>
//       <div style={{
//         background: "#fff",
//         padding: 24,
//         margin: "5% auto",
//         maxWidth: 400,
//         borderRadius: 8,
//         outline: "none"
//       }}>
//         {content}
//       </div>
//     </Modal>
//   );
// };

// export default ModalComponent;
