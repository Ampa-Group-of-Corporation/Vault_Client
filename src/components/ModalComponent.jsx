import { Box, Card, Checkbox, Grid, Modal, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import TouchButton from "./Buttons/TouchButton";
import  instance  from "../utills/instance";
import DateComponent from "./DateComponent";
import TextAreaComponent from "./TextAreaComponent";
import TableComponent from "./TableComponent";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";
import Helpers from "../utills/Helpers";
import { useDispatch, useSelector } from "react-redux";
import {
  createDynamicResource,
  deleteDynamicResource,
  fetchDynamicResource,
  getResourceCode,
  updateDynamicResource,
} from "../redux/resourceSlice";
import Loader from "./loader/Loader";
import { RiDeleteBin6Line } from "react-icons/ri";
import { BsFillPlusCircleFill } from "react-icons/bs";
import local from "../utills/LocalDatabase";
import Swal from "sweetalert2";
import { background_color } from "../utills/style";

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
}) => {
  const [seriesCreation, setSeriesCreation] = useState({
    chit_id: "",
    amount: "",
    monthly_due: "",
    branch: "",
    duration_type: "",
    member: "",
  });
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const [proposedCreation, setProposedCreation] = useState({
    proposed_date: "",
    amount: "",
    members: "",
    comments: "",
  });
  const [chitId, setChitId] = useState("");
  const [chitDetails, setChitDetails] = useState(null);
  const [applicantData, setApplicantData] = useState(null);
  const transferedData = useSelector(
    (state) => state.resource.globalStore.getAllTransferedApplications
  );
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
  const [selectedCharge, setSelectedCharge] = useState(null);
  const [selectedValue, setSelectedValue] = useState("");
  const [consentValue, setConsentValue] = useState("");
  const [mdOpen, setMdOpen] = useState(false);
  const [isIGST, setIsIGST] = useState(false);
  const initialFormData = {
    chitId: "",
    lotNo: "",
    memberName: "",
    amountType: "Charges",
    amount: "",
    chargeType: "",
    arbitrationFee: "",
    advocateFee: "",
    comment: "",
  };
  const [individualValue, setIndividualValue] = useState(initialFormData);
  const [paymentValue, setPaymentValue] = useState(initialFormData);
  const [lotList, setLotList] = useState([]);
  const [fullName, setFullName] = useState([]);
  const [amountValues, setAmountValues] = useState({
    basic_amount: "",
    gst_amount: "",
    amount: "",
  });
  const [totalValues, setTotalValues] = useState({
    basic_amount: "",
    gst_amount: "",
    amount: "",
  });

  const [bankDetails, setBankDetails] = useState({
    deposit_bank_name: "",
    branch: "Mayiladuthurai",
    type_ac: "Fixed Deposit",
    ac_no: "",
    address: "",
    chit_id: "",
    cheque_issued_from: "",
    deposit_amt: "",
    deposit_date: "",
    maturity_date: "",
    interest: "",
    interest_mode: "",
    banking_status: "",
  });
  const [paymentFees, setPaymentFees] = useState({
    transction_date: "",
    mode_of_payment: "",
    cheque_bank: "",
    cheque_no: "",
    cheque_date: "",
    amount: "",
    cheque_hand_over: "",
  });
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
  const handleProceesingFee = (e) => {
    const { name, value } = e.target;
    const numberFields = ["gst", "sgst", "igst", "cgst", "amount"];
    setProcessingFee((prev) => ({
      ...prev,
      [name]: numberFields.includes(name) ? Number(value) || 0 : value,
    }));
  };
  const handleProcessingFeesCollect = () => {
    console.log(processingFee, "processingFee.....");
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
  const handlePaymentFees = (e) => {
    const { name, value } = e.target;
    const numberFields = ["cheque_no", "amount"];
    setPaymentFees((prev) => ({
      ...prev,
      [name]: numberFields.includes(name) ? Number(value) || 0 : value,
    }));
  };
  const handlePaymentFeesSub = () => {
    console.log(paymentFees, "....Payment fees");
    onClose();
  };
  const ChequeForm = ["Cheque", "NEFT", "IMPS"];

  const handleBankchange = (e) => {
    const { name, value } = e.target;
    if (name === "deposit_bank_name") {
      if (value === "CUB Bank") {
        setBankDetails((prev) => ({
          ...prev,
          address:
            "City Union Bank Ltd No 45  Pattamangala Street,Mayiladuthurai,Mayiladuthurai,609001",
        }));
      } else if (value === "The Karur Vysya Bank") {
        setBankDetails((prev) => ({
          ...prev,
          address:
            "The Karur Vysya Bank Ltd,NO.82, Town Extension Road,(Opp.Hotel Pams Road),Mayiladuthurai 609 001.",
        }));
      }
    }
    setBankDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleBankDetailSave = async () => {
    const postData = {
      ...bankDetails,
      created_by:role
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createBankDetails",
          data: postData,
        })
      );
      if (response.payload.data.status === 201) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllBankDetails",
          })
        );
        await dispatch(
          fetchDynamicResource({
            resourceType: "getGroups"
          })
        )
        setBankDetails({
          deposit_bank_name: "",
          branch: "",
          type_ac: "",
          ac_no: "",
          address: "",
          chit_id: "",
          cheque_issued_from: "",
          deposit_amt: "",
          deposit_date: "",
          maturity_date: "",
          interest: "",
          interest_mode: "",
          banking_status: "",
        });
        onClose();
      }
    } catch (e) {
      console.log(e, "something is wrong");
    }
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
  const [convertAmount, setConvertAmount] = useState("");
  const [transferQuery, setTransferQuery] = useState({
    chit_id: "",
    full_name: "",
    lot_no: "",
    applicant_id: "",
    amount: "",
    received_amount: "",
    remaining_amount: "",
    installment_due: "",
    duration: "",
    latest_paid_insNo: "",
    transfer_reason: "",
  });

  const [removalQuery, setRemovalQuery] = useState({
    chit_id: "",
    full_name: "",
    amount: "",
    received_amount: "",
    remaining_amount: "",
    applicant_id: "",
    latest_paid_insNo: "",
    duration: "",
    lot_no: "",
    removal_reason: "",
  });

  const [consetForm, setConsentForm] = useState({
    payment_consent: "",
  });
  const [formKey, setFormKey] = useState(0);

  const handleConsentFormChange = (e) => {
    const { name, value } = e.target;
    setConsentForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleConsentSubmit = async () => {
    const payload = {
      payment_consent: consetForm?.payment_consent,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: `mdPaymentConsentForm`,
          data: payload,
          params: {
            applicant_id: selectedData?.applicant_id,
          },
        })
      ).unwrap();
      if (response?.data?.status === 200) {
        onClose();
        setConsentForm({
          payment_consent: "",
        });
      }
    } catch (error) {
      console.error("Error creating payment consent:", error);
    }
  };

  const [inputFields, setInputFields] = useState([{ id: 1, value: "" }]);
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches")
  );

  const [currentPage, setCurrentPage] = useState(0);
  const handleNextPage = () => {
    setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    setCurrentPage(currentPage - 1);
  };

  const handleTransferChange = (e) => {
    const { name, value } = e.target;
    if (name === "chit_id") {
      const selectedChitId = value;
      const filteredApplications = applications.filter(
        (application) =>
          application.chit_id?.toLowerCase() ===
            selectedChitId?.toLowerCase() &&
          application.app_first_approval === true &&
          application.app_final_approval === true
      );
      const applicantOptions = filteredApplications.map(
        (application, index) => ({
          id: index,
          name: `${application.full_name}(${application?.lot_no})`,
        })
      );
      setApplicantData(applicantOptions);
      setTransferQuery((prev) => ({
        ...prev,
        chit_id: selectedChitId,
        applicant_id: "",
        full_name: "",
        lot_no: "",
        amount: "",
        duration: "",
        received_amount: "",
        remaining_amount: "",
        installment_due: "",
        latest_paid_insNo: "",
        transfer_reason: "",
      }));
    }
    if (name === "full_name") {
      const selectedChitId = transferQuery.chit_id;
      const selectedApplicantName = value;
      const user_name = selectedApplicantName.split("(")[0].trim();
      const code = selectedApplicantName.match(/\(([^)]+)\)/)?.[1] || "";
      if (!selectedChitId) {
        setTransferQuery((prev) => ({
          ...prev,
          full_name: user_name,
        }));
        return;
      }
      const filteredApplication = applications.find(
        (application) =>
          application.chit_id?.toLowerCase() ===
            selectedChitId?.toLowerCase() &&
          application.lot_no?.toLowerCase() === code?.toLowerCase() &&
          application.app_first_approval === true &&
          application.app_final_approval === true
      );

      if (filteredApplication) {
        const chitId = filteredApplication?.chit_id || "";
        let chitAmount = 0;
        if (chitId) {
          chitAmount = Helpers.convertValue(chitId);
        }
        const receivedAmount = filteredApplication?.installment_dues?.reduce(
          (sum, item) => {
            if (item.ins_paid === "paid") {
              return sum + (item.ins_due || 0);
            }
            return sum;
          },
          0
        );
        const remainingAmount = chitAmount - receivedAmount;
        const getLatestPaidInstallment = (key) => {
          const paidInstallments = filteredApplication?.installment_dues
            ?.filter(
              (item) =>
                item?.ins_paid === "paid" &&
                !transferedData?.data?.data?.some(
                  (transferItem) =>
                    transferItem.latest_paid_insNo === item[key] &&
                    transferItem.is_transfered_member
                )
            )
            ?.sort((a, b) => b[key] - a[key]);

          return paidInstallments?.length > 0
            ? paidInstallments[0]
            : { [key]: 0 };
        };

        const latestPaidInstallment = getLatestPaidInstallment("ins_no");
        const latestPaidInsDue = getLatestPaidInstallment("ins_due");

        const duration =
          filteredApplication?.installment_dues?.length > 0
            ? filteredApplication?.installment_dues?.length - 1
            : 0;
        setTransferQuery((prev) => ({
          ...prev,
          full_name: user_name,
          applicant_id: filteredApplication?.applicant_id,
          lot_no: filteredApplication?.lot_no,
          amount: chitAmount,
          duration: duration,
          received_amount: receivedAmount,
          remaining_amount: remainingAmount,
          installment_due: latestPaidInsDue?.ins_due,
          latest_paid_insNo: latestPaidInstallment?.ins_no,
          transfer_reason: transferQuery?.transfer_reason,
          created_by: role,
        }));
      } else {
        setTransferQuery((prev) => ({
          ...prev,
          full_name: value,
          applicant_id: "",
          lot_no: "",
          amount: "",
          duration: "",
          received_amount: "",
          remaining_amount: "",
          installment_due: 0,
          latest_paid_insNo: "",
          transfer_reason: "",
        }));
      }
    }
    setTransferQuery((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const [removalData, setRemovalData] = useState([]);

  const getAllChits = useSelector(
    (state) => state.resource.globalStore.getAllChits
  );
  const handleRemovalChange = (e) => {
    const { name, value } = e.target;
    setRemovalQuery((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "chit_id") {
      const selectedChitId = value;
      const filteredApplications = applications?.filter(
        (application) =>
          application.chit_id?.toLowerCase() ===
            selectedChitId?.toLowerCase() &&
          application.app_first_approval === true &&
          application.app_final_approval === true
      );

      const applicantOptions = filteredApplications?.map(
        (application, index) => ({
          id: index,
          name: `${application.full_name} (${application.lot_no})`,
        })
      );

      setRemovalData(applicantOptions);

      setRemovalQuery((prev) => ({
        ...prev,
        chit_id: selectedChitId,
        full_name: "",
        amount: "",
        received_amount: "",
        remaining_amount: "",
        duration: "",
        lot_no: "",
        removal_reason: "",
        applicant_id: "",
        latest_paid_insNo: "0",
      }));
    }

    if (name === "full_name") {
      const selectedMember = removalData.find(
        (member) => member.name === value
      );

      if (selectedMember) {
        const filteredApplication = applications.find(
          (application) =>
            application.full_name === selectedMember.name.split(" (")[0] &&
            application.lot_no ===
              selectedMember.name.split(" (")[1]?.replace(")", "") &&
            application.app_first_approval === true &&
            application.app_final_approval === true
        );

        if (filteredApplication) {
          const chitAmount = Helpers.convertValue(filteredApplication.chit_id);
          const receivedAmount = filteredApplication?.installment_dues?.reduce(
            (sum, item) =>
              item.ins_paid === "paid" ? sum + (item.ins_due || 0) : sum,
            0
          );
          const remainingAmount = chitAmount - receivedAmount;
          const duration =
            filteredApplication?.installment_dues?.length === 0
              ? 0
              : filteredApplication?.installment_dues?.length - 1;
          const latestPaidIns = filteredApplication?.installment_dues
            ?.filter((item) => {
              if (item?.ins_paid === "paid") {
                const isTransferred = transferedData?.data?.data?.some(
                  (transferItem) =>
                    transferItem.latest_paid_insNo === item.ins_no
                );
                return !isTransferred;
              }
              return false;
            })
            ?.sort((a, b) => b.ins_no - a.ins_no)
            ?.shift();

          setRemovalQuery((prev) => ({
            ...prev,
            full_name: value,
            lot_no: filteredApplication.lot_no,
            amount: chitAmount,
            received_amount: receivedAmount,
            remaining_amount: remainingAmount,
            duration: duration,
            applicant_id: filteredApplication.applicant_id,
            latest_paid_insNo: latestPaidIns?.ins_no,
          }));
        }
      }
    }
  };
  const handleRemovalSubmit = async () => {
    if (
      !removalQuery.chit_id ||
      !removalQuery.full_name ||
      !removalQuery.removal_reason
    ) {
      toast.error("fill all the fields!");
    } else {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "removeApplication",
          data: removalQuery,
        })
      );
      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllRemovedApplication" })
        );
        setRemovalQuery({ chit_id: "", full_name: "" });
        onClose(false);
      }
    }
  };

  const handleCancelRequest = () => {
    setTransferQuery({ chit_id: "", full_name: "" });
    setRemovalQuery({ chit_id: "", full_name: "" });
    onClose(false);
  };

  const transferSubmit = async () => {
    if (
      !transferQuery.applicant_id ||
      !transferQuery.chit_id
      // !transferQuery.installment_due ||
      // !transferQuery.lot_no ||
      // !transferQuery.received_amount ||
      // !transferQuery.remaining_amount ||
      // !transferQuery.amount ||
      // !transferQuery.full_name ||
      // !transferQuery.duration ||
      // !transferQuery.transfer_reason
    ) {
      toast.error("fill all the fields!");
    } else {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createTransfer",
          data: transferQuery,
        })
      );
      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllTransferedApplications" })
        );
        setTransferQuery({ chit_id: "", full_name: "" });
        onClose(false);
      }
    }
  };

  // const handleChange = (e) => {
  //   const { name, value } = e.target;

  //   if (name === "amount") {
  //     setConvertAmount(value);
  //   } else {
  //     setSeriesCreation({ ...seriesCreation, [name]: value });
  //   }
  // };

  const MAX_MEMBER_LIMIT = 100;

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "amount") {
      setConvertAmount(value);
      setSeriesCreation((prev) => ({ ...prev, amount: value }));
    } else if (name === "monthly_due") {
      const amount = Number(seriesCreation.amount || convertAmount || 0);
      const monthlyDue = Number(value);

      if (value && monthlyDue > amount) {
        return;
      }

      setSeriesCreation((prev) => ({ ...prev, monthly_due: value }));
    } else if (name === "member") {
      const memberCount = Number(value);

      if (value && (memberCount <= 0 || memberCount > MAX_MEMBER_LIMIT)) {
        return;
      }

      setSeriesCreation((prev) => ({ ...prev, member: value }));
    } else {
      setSeriesCreation((prev) => ({ ...prev, [name]: value }));
    }
  };

  const StringToNumberic = (e) => {
    const { value, name } = e.target;
    if (name !== "chit_id") return;

    if (/\s/.test(value)) return;

    if (/[^a-zA-Z0-9.]/.test(value)) return;

    if (value === "") {
      setSeriesCreation((prev) => ({
        ...prev,
        chit_id: "",
        monthly_due: "",
      }));
      setConvertAmount(0);
      return;
    }

    const alphabets = value.match(/[a-zA-Z]/g) || [];
    if (alphabets.length > 1) return;

    setSeriesCreation((prev) => ({
      ...prev,
      chit_id: value,
      monthly_due: "",
    }));

    if (alphabets.length === 1 && /^[0-9]*\.?[0-9]*[a-zA-Z]$/.test(value)) {
      const convertedValue = Helpers.convertToNumericValue(value);
      setConvertAmount(Number(convertedValue).toFixed());
    } else if (alphabets.length === 0) {
      setConvertAmount(0);
    }
  };
  const handleSubmit = async () => {
    if (
      role !== "Senior Manager-Development" &&
      role !== "General Manager-Development" &&
      role !== "Associates-Development" &&
      role !== "Assistant Manager-Development"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const updatedData = {
      ...seriesCreation,
      chit_id: `MC${seriesCreation.chit_id}`.toUpperCase(),
      amount: convertAmount,
      created_by: role,
      // updated_by: role,
      is_group_fee: true,
      is_transferfee: true,
      is_employee_chit: isIGST,
    };

    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createGroup",
          data: updatedData,
        })
      );

      if (response?.payload.data.status === 200) {
        setSeriesCreation({
          chit_id: "",
          amount: "",
          monthly_due: "",
          member: "",
          duration_type: "",
          branch: "",
        });
        setConvertAmount("");
        onClose();
        setIsIGST(false);
        setFormKey((prev) => prev + 1);
        await dispatch(
          fetchDynamicResource({
            resourceType: "getGroups",
          })
        );
        onClose();
        await dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
        onClose();
        update();
      } else {
        console.error(
          "Error submitting form:",
          response?.message || "Unknown error"
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };
  const handleApprovedDev = async () => {
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "adminDecision",
          params: {
            group_id: selectedData?.group_id,
          },
          data: {
            is_admin_decision: true,
          },
        })
      ).unwrap();
      if (response?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getGroups",
          })
        );
        onClose();
      } else {
        console.error(
          "Failed to approve admin:",
          response?.message || "Unknown error"
        );
      }
    } catch (error) {
      console.error("Error while approving admin:", error);
    }
  };

  const handleProposedGroup = async () => {
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "proposedGroups",
          data: proposedCreation,
        })
      ).unwrap();
      if (response?.data?.status === 201) {
        onClose(false);
        update();
        setProposedCreation({
          proposed_date: "",
          amount: "",
          members: "",
          comments: "",
        });
      }
    } catch (error) {
      console.error("Error fetching proposed:", error);
    }
  };

  const handleProposedChange = (e) => {
    const { name, value } = e.target;
    const parsedValue =
      name === "amount" || name === "members" ? parseInt(value) : value;
    setProposedCreation((prevState) => ({
      ...prevState,
      [name]: parsedValue,
    }));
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
    if (selectedProp === "banking_details" && !selectedData?.deposit_amount) {
      return "Cancel";
    } else if (
      selectedProp === "banking_details" &&
      selectedData?.deposit_amount
    ) {
      return null;
    }
    const suitRemoveProps = selectedData ? Object.keys(selectedData).length : 0;
    const specialCases = {
      auction_winner_details: "Rejected",
      suretyCreation: "ReConsider",
      seriesCretion: role === "Admin" ? "Reject" : "Cancel",
      suitRemovalCreation: suitRemoveProps === 0 ? "Cancel" : "Reject",
      ceo_approval_form1: "",
    };
    return specialCases[selectedProp] ?? "Cancel";
  };

  const getActionText = (selectedProp, role, selectedData) => {
    if (selectedProp === "seriesCretion")
      return role === "Admin" ? "Accept" : "Submit";

    if (selectedProp === "individualCretion") {
      const isDevRole = [
        "emp_id",
        "Associates-Development",
        "Assistant Manager-Development",
        "General Manager-Development",
        "Senior Manager-Development",
      ].includes(role);
      if (isDevRole && !selectedData?.chit_id) return "Submit";
    }
    if (selectedProp === "ceo_approval_form") {
      const isDevRole = [
        "emp_id",
        "Associates-Development",
        "Assistant Manager-Development",
        "General Manager-Development",
        "Senior Manager-Development",
      ].includes(role);

      if (isDevRole && !selectedData?.chit_id) return "Submit";
    }

    if (selectedProp === "suitRemovalCreation") {
      const isDevRole = [
        "emp_id",
        "Associates-Development",
        "Assistant Manager-Development",
        "General Manager-Development",
        "Senior Manager-Development",
      ].includes(role);

      if (isDevRole && !selectedData?.chit_id) return "Submit";

      if (
        role === "General Manager-Development" &&
        !selectedData?.removal_first_approval
      ) {
        return "Accept";
      }

      if (
        role === "Senior Manager-Development" &&
        !selectedData?.removal_final_approval
      ) {
        return "Accept";
      }

      if (
        role === "General Manager-Development" ||
        role === "Senior Manager-Development"
      ) {
        return "Cancel";
      }
    }

    if (selectedProp === "transferCreation") {
      const isDevRole = [
        "emp_id",
        "Associates-Development",
        "Assistant Manager-Development",
        "General Manager-Development",
        "Senior Manager-Development",
      ].includes(role);

      if (isDevRole && !selectedData?.chit_id) return "Submit";
      if (
        role === "General Manager-Development" &&
        !selectedData?.transfer_first_approval
      )
        return "First Approve";
      if (
        role === "Senior Manager-Development" &&
        selectedData?.transfer_first_approval &&
        !selectedData?.transfer_final_approval
      )
        return "Final Approve";
    }

    if (selectedProp === "banking_details" && !selectedData?.deposit_amount) {
      return "Save";
    } else if (
      selectedProp === "banking_details" &&
      selectedData?.deposit_amount
    ) {
      return null;
    }

    return (
      {
        auction_winner_details: "Approve",
        md_approval_form: "Approve",
        ceo_approval_form: "Submit",
        ceo_approval_form2: "Replay",
        confirmation_modal: "Confirm",
        bid_confirmation_modal: "Yes",
        suretyCreation: "Approve",
        chargeCreation: "Save",
        removalCreation: "Submit",
        proposedCreation: "Submit",
        branchCreation: "Add",
        branchUpdate: "Update",
        branchDeletion: "Delete",
        deptCreation: "Add",
        desgCreation: "Add",
        PaymentEntryCreation: "Save",
        roleCreation: "Add",
        deptUpdate: "Update",
        desgUpdate: "Update",
        roleUpdate: "Update",
        deptDeletion: "Delete",
        desgDeletion: "Delete",
        roleDeletion: "Delete",
        individualCretion: "Create",
        paymentCreation: "Submit",
      }[selectedProp] || ""
    );
  };

  const handleClearForm = () => {
    setSeriesCreation({
      chit_id: "",
      amount: "",
      monthly_due: "",
      member: "",
      duration_type: "",
      branch: "",
    });
    setConvertAmount("");
    setIsIGST(false);
    setFormKey((prev) => prev + 1);
  };

  const getCancelAction = (selectedProp) =>
    selectedProp === "auction_winner_details"
      ? rejectSubmit
      : selectedProp === "transferCreation"
      ? handleCancelRequest
      : selectedProp === "seriesCretion"
      ? () => {
          handleClearForm();
          onClose();
        }
      : onClose;

  const getActionHandler = (selectedProp, role, selectedData) => {
    if (selectedProp === "seriesCretion")
      return role === "Admin" ? handleApprovedDev : handleSubmit;

    if (selectedProp === "transferCreation") {
      const isDevRole = [
        "emp_id",
        "Associates-Development",
        "Assistant Manager-Development",
        "General Manager-Development",
        "Senior Manager-Human Resource",
        "Senior Manager-Development",
      ].includes(role);

      if (isDevRole && !selectedData?.chit_id) return transferSubmit;
      if (
        role === "General Manager-Development" &&
        !selectedData?.transfer_first_approval
      )
        return onSubmit;
      if (
        role === "Senior Manager-Development" &&
        selectedData?.transfer_first_approval &&
        !selectedData?.transfer_final_approval
      )
        return onSubmit;
    }

    return (
      {
        auction_winner_details: onSubmit,
        confirmation_modal: onSubmit,
        bid_confirmation_modal: onSubmit,
        md_approval_form: handleConsentSubmit,
        ceo_approval_form: handleCeoSubmit,
        ceo_approval_form2: handleMdOpen,
        suretyCreation: null,
        chargeCreation: handleProcessingFeesCollect,
        removalCreation: null,
        proposedCreation: handleProposedGroup,
        PaymentEntryCreation: handlePaymentFeesSub,
        branchCreation: handleBranchAdd,
        branchUpdate: handleBranchupdate,
        branchDeletion: handleBranchDelete,
        deptCreation: handleAddDepartments,
        desgCreation: handleAddDesignation,
        roleCreation: handleAddRoles,
        banking_details: handleBankDetailSave,
        deptUpdate: handleUpdateAttribute,
        desgUpdate: handleUpdateAttribute,
        roleUpdate: handleUpdateAttribute,
        deptDeletion: handleAttributeDelete,
        desgDeletion: handleAttributeDelete,
        roleDeletion: handleAttributeDelete,
        individualCretion: handleIndividualSubmit,
        paymentCreation: handlePaymentChargeSubmit,
        suitRemovalCreation:
          handleRemovalSubmit && !selectedData ? handleRemovalSubmit : onSubmit,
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
  const ChargesTypes = [
    { id: 1, name: "Notice Charge" },
    { id: 2, name: "Suit Charge" },
  ];
  const PaymentTypes = [
    { id: 1, name: "Incidental Charge" },
    { id: 2, name: "P/V Advocate Charge" },
  ];

  const handleChargeChange = (e) => {
    setSelectedCharge(e.target.value);
  };

  const handleCheckboxChange = (event) => {
    setIsIGST(event.target.checked);
  };

  const handleIndividualChanges = (e) => {
    const { name, value } = e.target;
    if (name === "chitId") {
      const filteredApplications = applications?.filter(
        (app) =>
          app.chit_id?.toLowerCase() === value.toLowerCase() &&
          app.app_first_approval === true &&
          app.app_final_approval === true
      );
      const applicantOptions = filteredApplications?.map((app, index) => ({
        id: index,
        name: `${app.lot_no}`,
      }));
      setLotList(applicantOptions);
      const applicantName = filteredApplications?.map((app, index) => ({
        id: index,
        // name: `${app.full_name}`,
        name: `${app.full_name} (${app.lot_no})`,
      }));
      setFullName(applicantName);
      setIndividualValue((prev) => ({
        ...prev,
        chitId: value,
        lotNo: "",
        memberName: "",
      }));
    }

    setIndividualValue((prev) => {
      const updatedValues = { ...prev, [name]: value };

      if (name === "memberName") {
        const selectedChitId = updatedValues.chitId;
        const selectedApplicantName = value;

        if (selectedChitId) {
          const filteredApplication = applications.find(
            (app) =>
              app.chit_id?.toLowerCase() === selectedChitId.toLowerCase() &&
              app.full_name?.toLowerCase() ===
                selectedApplicantName.toLowerCase() &&
              app.app_first_approval === true &&
              app.app_final_approval === true
          );

          if (filteredApplication) {
            updatedValues.lotNo = filteredApplication.lot_no || "";
          } else {
            updatedValues.lotNo = "";
          }
        }
      }

      return updatedValues;
    });
  };

  const selectedApplication = applications?.find(
    (app) =>
      app.chit_id?.toString().toLowerCase() ===
        individualValue?.chitId?.toString().toLowerCase() &&
      app.lot_no?.toString().toLowerCase() ===
        individualValue?.lotNo?.toString().toLowerCase() &&
      app.app_first_approval === true &&
      app.app_final_approval === true
  );

  const applicantId = selectedApplication?.applicant_id;

  const handleIndividualSubmit = async () => {
    let payloadData;
    if (selectedCharge === "Notice Charge") {
      payloadData = {
        chit_id: individualValue?.chitId,
        lot_no: individualValue?.lotNo,
        amount_type: "Charges",
        charge_type: "Notice Charge",
        is_igst: isIGST,
        comments: individualValue?.comment,
        charge_values: {
          basic_amt: Number(totalValues?.basic_amount),
          gst_amt: Number(totalValues?.gst_amount),
          amount: Number(totalValues?.amount),
        },
      };
    } else {
      payloadData = {
        chit_id: individualValue?.chitId,
        lot_no: individualValue?.lotNo,
        amount_type: "Charges",
        charge_type: "Suit Charge",
        comments: individualValue?.comment,
        charge_values: {
          arbitration_fee: Number(individualValue?.arbitrationFee),
          advocate_fee: Number(individualValue?.advocateFee),
          paper_publication_fee: {
            basic_amt: Number(amountValues?.basic_amount),
            gst_amt: Number(amountValues?.gst_amount),
            total_amt: Number(amountValues?.amount),
            is_igst: isIGST,
          },
        },
      };
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createIndividualCharges",
          params: {
            applicant_id: applicantId,
          },
          data: payloadData,
        })
      );
      if (response.payload?.data?.status === 201) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllApplications",
          })
        );
        setMdOpen(false);
        onClose();
        setIndividualValue({
          chitId: "",
          lotNo: "",
          memberName: "",
          amountType: "",
          amount: "",
          chargeType: "",
          arbitrationFee: "",
          advocateFee: "",
          comment: "",
        });
        setAmountValues({
          basic_amount: "",
          gst_amount: "",
          amount: "",
        });
        setTotalValues({
          basic_amount: "",
          gst_amount: "",
          amount: "",
        });
        setSelectedCharge("");
        setIsIGST(false);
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

  const handleAmountChange = (e) => {
    const { name, value } = e.target;

    setAmountValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTotalAmountChange = (e) => {
    const { name, value } = e.target;
    setTotalValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    const basic = parseFloat(totalValues.basic_amount);
    const gst = parseFloat(totalValues.gst_amount);
    if (!isNaN(basic) && !isNaN(gst)) {
      setTotalValues((prev) => ({
        ...prev,
        amount: basic + gst,
      }));
    } else {
      setTotalValues((prev) => ({
        ...prev,
        amount: "",
      }));
    }
  }, [totalValues.basic_amount, totalValues.gst_amount]);

  useEffect(() => {
    const basic = parseFloat(amountValues.basic_amount);
    const gst = parseFloat(amountValues.gst_amount);
    if (!isNaN(basic) && !isNaN(gst)) {
      setAmountValues((prev) => ({
        ...prev,
        amount: basic + gst,
      }));
    } else {
      setAmountValues((prev) => ({
        ...prev,
        amount: "",
      }));
    }
  }, [amountValues.basic_amount, amountValues.gst_amount]);

  const handlePaymentChargeSubmit = async () => {
    let payloadData;
    if (selectedCharge === "Incidental Charge") {
      payloadData = {
        chit_id: individualValue?.chitId,
        lot_no: individualValue?.lotNo,
        amount_type: "Charges",
        charge_type: "Incidental Charge",
        is_igst: isIGST,
        comments: individualValue?.comment,
        charge_values: {
          basic_amt: Number(totalValues?.basic_amount),
          gst_amt: Number(totalValues?.gst_amount),
          amount: Number(totalValues?.amount),
        },
      };
    } else {
      payloadData = {
        chit_id: individualValue?.chitId,
        lot_no: individualValue?.lotNo,
        amount_type: "Charges",
        charge_type: "P/V Advocate Charge",
        comments: individualValue?.comment,
        charge_values: {
          basic_amt: Number(totalValues?.basic_amount),
          gst_amt: Number(totalValues?.gst_amount),
          amount: Number(totalValues?.amount),
        },
      };
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createIndividualCharges",
          params: {
            applicant_id: applicantId,
          },
          data: payloadData,
        })
      );
      if (response.payload?.data?.status === 201) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllApplications",
          })
        );
        setMdOpen(false);
        onClose();
        setIndividualValue({
          chitId: "",
          lotNo: "",
          memberName: "",
          amountType: "",
          amount: "",
          chargeType: "",
          arbitrationFee: "",
          advocateFee: "",
          comment: "",
        });
        setAmountValues({
          basic_amount: "",
          gst_amount: "",
          amount: "",
        });
        setTotalValues({
          basic_amount: "",
          gst_amount: "",
          amount: "",
        });
        setSelectedCharge("");
        setIsIGST(false);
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

  return (
    <>
      {loadingRedux && <Loader />}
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
            )}
            {selectedProp === "banking_details" && (
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Bank Name"}
                    name="deposit_bank_name"
                    data={dropDownData[0]}
                    value={
                      bankDetails.deposit_bank_name ||
                      selectedData?.deposit_bank_name
                    }
                    onChange={handleBankchange}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Branch"}
                    name="branch"
                    value={bankDetails.branch || selectedData?.branch}
                    onChange={handleBankchange}
                    size={"small"}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Type Of Account *"}
                    name="type_ac"
                    value={bankDetails.type_ac || selectedData?.deposit_type}
                    onChange={handleBankchange}
                    size={"small"}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Account Number *"}
                    name="ac_no"
                    value={bankDetails.ac_no || selectedData?.account_no}
                    onChange={handleBankchange}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Chit ID"}
                    name="chit_id"
                    data={dropDownData[1]}
                    value={bankDetails.chit_id || selectedData?.chit_id}
                    onChange={handleBankchange}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Cheque Issued From"}
                    name="cheque_issued_from"
                    data={dropDownData[4]}
                    value={
                      bankDetails.cheque_issued_from ||
                      selectedData?.cheque_issue_from
                    }
                    onChange={handleBankchange}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Deposite Amount *"}
                    name="deposit_amt"
                    value={
                      bankDetails.deposit_amt || selectedData?.deposit_amount
                    }
                    onChange={handleBankchange}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DateComponent
                    label={"Deposite Date *"}
                    name="deposit_date"
                    value={
                      bankDetails.deposit_date || selectedData?.deposit_date
                    }
                    onChange={handleBankchange}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DateComponent
                    label={"Maturity Date *"}
                    name="maturity_date"
                    value={
                      bankDetails.maturity_date || selectedData?.maturity_date
                    }
                    onChange={handleBankchange}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Interest % *"}
                    name="interest"
                    value={bankDetails.interest || selectedData?.interest}
                    onChange={handleBankchange}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Interest Mode *"}
                    name="interest_mode"
                    data={dropDownData[2]}
                    value={
                      bankDetails.interest_mode || selectedData?.interest_mode
                    }
                    onChange={handleBankchange}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Bank Status"}
                    name="banking_status"
                    data={dropDownData[3]}
                    value={
                      bankDetails.banking_status || selectedData?.banking_status
                    }
                    onChange={handleBankchange}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Address"}
                    name="address"
                    value={bankDetails.address || selectedData?.address}
                    onChange={handleBankchange}
                    size={"small"}
                    disabled
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "PaymentEntryCreation" && (
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DateComponent
                    isLabel
                    label={"Transaction Date"}
                    name={"transction_date"}
                    value={paymentFees.transction_date}
                    onChange={handlePaymentFees}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Mode Of Payment"}
                    data={local.modeOfPayment}
                    name="mode_of_payment"
                    value={paymentFees.mode_of_payment}
                    onChange={handlePaymentFees}
                  />
                </Grid>
                {ChequeForm.includes(paymentFees.mode_of_payment) && (
                  <>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Cheque bank"}
                        size={"small"}
                        name="cheque_bank"
                        value={paymentFees.cheque_bank}
                        onChange={handlePaymentFees}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Cheque No"}
                        size={"small"}
                        name="cheque_no"
                        value={paymentFees.cheque_no}
                        onChange={handlePaymentFees}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        isLabel
                        label={"Cheque Date"}
                        name={"cheque_date"}
                        value={paymentFees.cheque_date}
                        onChange={handlePaymentFees}
                      />
                    </Grid>
                  </>
                )}
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Amount Paid"}
                    size={"small"}
                    name="amount"
                    value={paymentFees.amount}
                    onChange={handlePaymentFees}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Cheque Hand Over"}
                    data={local.dropdown}
                    name="cheque_hand_over"
                    value={paymentFees.cheque_hand_over}
                    onChange={handlePaymentFees}
                  />
                </Grid>
              </Grid>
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
              <Grid container spacing={2} key={formKey}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Branch"}
                    data={local.Branch}
                    onChange={handleChange}
                    name={"branch"}
                    value={selectedData?.branch || seriesCreation?.branch || ""}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"chit_id"}
                    value={
                      selectedData?.chit_id ||
                      seriesCreation?.chit_id.toUpperCase() ||
                      ""
                    }
                    isLabel
                    label={"Series"}
                    onChange={StringToNumberic}
                    prefix={selectedData?.chit_id ? "" : "MC"}
                    sx={{ colors: "white" }}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Amount"}
                    value={selectedData?.amount || convertAmount || ""}
                    size={"small"}
                    // onChange={handleChange}
                    name={"amount"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Monthly Due"}
                    value={
                      selectedData?.monthly_due ||
                      seriesCreation?.monthly_due ||
                      ""
                    }
                    number
                    size={"small"}
                    onChange={handleChange}
                    name={"monthly_due"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Duration Type"}
                    data={local.duration}
                    name={"duration_type"}
                    disabled
                    onChange={handleChange}
                    value={
                      selectedData?.duration_type ||
                      seriesCreation?.duration_type ||
                      ""
                    }
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    label={"Number Of Members"}
                    isLabel
                    size={"small"}
                    onChange={handleChange}
                    name={"member"}
                    number
                    value={selectedData?.member || seriesCreation?.member || ""}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <div
                    style={{
                      marginTop: 8,
                      display: "flex",
                      alignItems: "center",
                      // marginLeft: 50,
                      marginTop: -8,
                    }}
                  >
                    <Checkbox
                      name="is_employee_chit"
                      sx={{ color: "white" }}
                      value={"is_employee_chit"}
                      checked={isIGST}
                      onChange={handleCheckboxChange}
                      size="small"
                    />
                    <p
                      style={{
                        fontSize: "15px",
                        color: "#b1d0e0",
                        fontWeight: "600",
                        fontFamily: "garet",
                      }}
                    >
                      Employee Chit
                    </p>
                  </div>
                </Grid>
              </Grid>
            )}
            {selectedProp === "md_approval_form" && (
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Canvasser Name"}
                    isLabel
                    size={"small"}
                    name={"future_dues"}
                    value={selectedData?.full_name}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    isLabel
                    label={"Branch"}
                    name={"branch"}
                    size={"small"}
                    value={selectedData?.branch}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    size={"small"}
                    isLabel
                    label={"Chit Id"}
                    name={"chit_id"}
                    value={selectedData?.chit_id}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Lot No"}
                    isLabel
                    size={"small"}
                    name={"lot_no"}
                    value={selectedData?.lot_no}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Chit Amount"}
                    isLabel
                    size={"small"}
                    name={"chit_amount"}
                    value={Helpers.convertValue(selectedData?.chit_id)}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <DateComponent
                    label={"Auction Date"}
                    name={"auction_date"}
                    value={selectedData?.updatedAt}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Prize Amount"}
                    isLabel
                    size={"small"}
                    name={"prize_amount"}
                    value={100000}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Future Dues"}
                    isLabel
                    size={"small"}
                    name={"future_dues"}
                    value={50000}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Duration"}
                    isLabel
                    size={"small"}
                    name={"duration"}
                    value={selectedData?.installment_dues.length}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Remaining Duration"}
                    isLabel
                    size={"small"}
                    name={"remaining_duration"}
                    value={selectedData?.installment_dues.length}
                    disabled
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <TextAreaComponent
                    textAreaLabel={"MD Payment Consent Details"}
                    size={"small"}
                    name={"payment_consent"}
                    value={consetForm?.payment_consent}
                    onChange={handleConsentFormChange}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "ceo_approval_form" && (
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Canvasser Name"}
                    isLabel
                    size={"small"}
                    name={"future_dues"}
                    value={selectedData?.employee_name}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    isLabel
                    label={"Branch"}
                    name={"branch"}
                    size={"small"}
                    value={selectedData?.branch}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    size={"small"}
                    isLabel
                    label={"Chit Id"}
                    name={"chit_id"}
                    value={selectedData?.chit_id}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Lot No"}
                    isLabel
                    size={"small"}
                    name={"lot_no"}
                    value={selectedData?.lot_no}
                    disabled
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <TextAreaComponent
                    textAreaLabel={"Canvasser Comment"}
                    size={"small"}
                    name={"canvasser_comment"}
                    value={selectedData?.canvasser_comment}
                    disabled
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <TextAreaComponent
                    textAreaLabel={"Consent Letter Form"}
                    size={"small"}
                    name={"consent_letter"}
                    value={selectedValue}
                    onChange={(e) => setSelectedValue(e.target.value)}
                    style={{ height: "250px" }}
                    disabled
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "ceo_approval_form1" && (
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Canvasser Name"}
                    isLabel
                    size={"small"}
                    name={"future_dues"}
                    value={selectedData?.employee_name}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Applicant Id"}
                    isLabel
                    size={"small"}
                    name={"applicant_id"}
                    value={selectedData?.applicant_id}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    isLabel
                    label={"Branch"}
                    name={"branch"}
                    size={"small"}
                    value={selectedData?.branch}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    size={"small"}
                    isLabel
                    label={"Chit Id"}
                    name={"chit_id"}
                    value={selectedData?.chit_id}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Lot No"}
                    isLabel
                    size={"small"}
                    name={"lot_no"}
                    value={selectedData?.lot_no}
                    disabled
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <TextAreaComponent
                    textAreaLabel={"Consent Letter"}
                    size={"small"}
                    name={"consent_letter"}
                    value={selectedData?.consent_letter}
                    disabled
                    style={{ height: "250px" }}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "ceo_approval_form2" && (
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Canvasser Name"}
                    isLabel
                    size={"small"}
                    name={"future_dues"}
                    value={selectedData[0]?.employee_name}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Applicant Id"}
                    isLabel
                    size={"small"}
                    name={"applicant_id"}
                    value={selectedData[0]?.applicant_id}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    isLabel
                    label={"Branch"}
                    name={"branch"}
                    size={"small"}
                    value={selectedData[0]?.branch}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    size={"small"}
                    isLabel
                    label={"Chit Id"}
                    name={"chit_id"}
                    value={selectedData[0]?.chit_id}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Lot No"}
                    isLabel
                    size={"small"}
                    name={"lot_no"}
                    value={selectedData[0]?.lot_no}
                    disabled
                  />
                </Grid>
                {selectedData[1] === "Payment" && (
                  <>
                    <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                      <InputComponent
                        size={"small"}
                        isLabel
                        label={"Prize AMount"}
                        value={selectedData[0]?.prize_amount}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                      <DateComponent
                        label={"Auction Date"}
                        value={selectedData[0]?.auction_date}
                        disabled
                      />
                    </Grid>
                  </>
                )}
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <TextAreaComponent
                    textAreaLabel={"Consent Letter"}
                    size={"small"}
                    name={"consent_letter"}
                    value={selectedData[0]?.consent_letter}
                    disabled
                    style={{ height: "250px" }}
                  />
                </Grid>
              </Grid>
            )}
            <Modal
              open={mdOpen}
              onClose={handleMdClose}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                "& .css-i9fmh8-MuiBackdrop-root-MuiModal-backdrop": {
                  backgroundColor: "rgba(0, 10, 73, 0.70)",
                },
              }}
            >
              <Box>
                <Card
                  sx={{
                    background: background_color,
                    backdropFilter: "blur(3px)",
                    width: "500px",
                    height: height || "300px",
                    padding: padding ? padding : "8px",
                    // overflowY: "scroll",
                    // scrollbarWidth: "none",
                    // msOverflowStyle: "none",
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
                      overflowY: "auto",
                      overflowX: "hidden",
                      scrollbarWidth: "none",
                      msOverflowStyle: "none",
                      "&::-webkit-scrollbar": {
                        width: "0",
                      },
                    }}
                  >
                    <TextAreaComponent
                      name={"consent_letter"}
                      textAreaLabel={"Consent Letter"}
                      value={consentValue}
                      onChange={(e) => setConsentValue(e.target.value)}
                      style={{ height: "70px" }}
                    />
                    <Grid container spacing={2} m={5} mt={12}>
                      <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                        <TouchButton
                          error
                          text={"Reject"}
                          // onClick={handleMdReject}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                        <TouchButton
                          success
                          text={"Approved"}
                          onClick={handleMdSubmit}
                        />
                      </Grid>
                    </Grid>
                  </Box>
                </Card>
              </Box>
            </Modal>
            {selectedProp === "transferCreation" && (
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Chit Id"}
                    data={dropDownData}
                    name={"chit_id"}
                    value={transferQuery?.chit_id || selectedData?.chit_id}
                    onChange={handleTransferChange}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Transferd by"}
                    data={applicantData}
                    name={"full_name"}
                    value={
                      transferQuery?.full_name || selectedData?.full_name || ""
                    }
                    onChange={handleTransferChange}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Lot No"}
                    isLabel
                    size={"small"}
                    name={"lot_no"}
                    value={transferQuery?.lot_no || selectedData?.lot_no || ""}
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Applicant ID"}
                    isLabel
                    size={"small"}
                    name={"applicant_id"}
                    value={
                      transferQuery?.applicant_id ||
                      selectedData?.applicant_id ||
                      ""
                    }
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Total Amount"}
                    isLabel
                    size={"small"}
                    name={"amount"}
                    value={Helpers.priceFormate(
                      transferQuery?.amount === 0
                        ? "0"
                        : transferQuery?.amount || selectedData?.amount || ""
                    )}
                    disabled
                    number
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Received Amount"}
                    isLabel
                    size={"small"}
                    name={"received_amount"}
                    value={Helpers.priceFormate(
                      transferQuery?.received_amount === 0
                        ? "0"
                        : transferQuery?.received_amount ||
                            selectedData?.received_amount
                    )}
                    disabled
                    number
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Remaining Amount"}
                    isLabel
                    size={"small"}
                    name={"remaining_amount"}
                    value={Helpers.priceFormate(
                      transferQuery?.remaining_amount === 0
                        ? "0"
                        : transferQuery?.remaining_amount ||
                            selectedData?.remaining_amount
                    )}
                    disabled
                    number
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Monthly Due"}
                    isLabel
                    size={"small"}
                    name={"installment_due"}
                    value={
                      transferQuery?.installment_due === 0
                        ? 0
                        : transferQuery?.installment_due ||
                          selectedData?.installment_due
                    }
                    disabled
                    number
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <Grid container spacing={2}>
                    <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                      <InputComponent
                        size={"small"}
                        label={"Duration"}
                        isLabel
                        name={"duration"}
                        value={
                          transferQuery?.duration === 0
                            ? "0"
                            : transferQuery?.duration || selectedData?.duration
                        }
                        disabled
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                      <InputComponent
                        size={"small"}
                        label={"Ins No"}
                        isLabel
                        name={"latest_paid_insNo"}
                        value={
                          transferQuery?.latest_paid_insNo === 0
                            ? 0
                            : transferQuery?.latest_paid_insNo ||
                              selectedData?.latest_paid_insNo
                        }
                        disabled
                      />
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <TextAreaComponent
                    name={"transfer_reason"}
                    textAreaLabel={"Transfer Reason "}
                    onChange={handleTransferChange}
                    value={
                      selectedData?.transfer_reason ||
                      transferQuery?.transfer_reason
                    }
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "removalCreation" && (
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Branch"}
                    data={local.Branch}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Chit Id"}
                    data={local.Branch}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    label={"Member Name"}
                    isLabel
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"Lot No"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    label={"Total Amount"}
                    isLabel
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    label={"Received Amount"}
                    isLabel
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-around",
                        gap: 2,
                      }}
                    >
                      <InputComponent
                        label={"Remaining"}
                        isLabel
                        size={"small"}
                      />
                      <InputComponent label={"Total"} isLabel size={"small"} />
                    </div>
                  </div>
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    label={"Installment Due"}
                    isLabel
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent label={"Reason"} isLabel size={"small"} />
                </Grid>
              </Grid>
            )}
            {selectedProp === "proposedCreation" && (
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DateComponent
                    name={"proposed_date"}
                    label={"Target Date"}
                    defaultValue={
                      selectedData?.proposed_date ||
                      proposedCreation.proposed_date
                    }
                    onChange={handleProposedChange}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"amount"}
                    isLabel
                    label={"Chit Amonut"}
                    value={selectedData?.amount || proposedCreation.amount}
                    onChange={handleProposedChange}
                    sx={{ colors: "white" }}
                    size={"small"}
                    number
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"members"}
                    isLabel
                    label={"No of Members"}
                    value={selectedData?.members || proposedCreation.members}
                    onChange={handleProposedChange}
                    size={"small"}
                    number
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"comments"}
                    isLabel
                    label={"Comments"}
                    value={selectedData?.comments || proposedCreation.comments}
                    onChange={handleProposedChange}
                    size={"small"}
                  />
                </Grid>
              </Grid>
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
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Chit Id"}
                    data={getAllChits}
                    name={"chit_id"}
                    value={removalQuery.chit_id || selectedData?.chit_id || ""}
                    onChange={handleRemovalChange}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Member Name"}
                    data={removalData}
                    name={"full_name"}
                    value={
                      removalQuery.full_name || selectedData?.full_name || ""
                    }
                    onChange={handleRemovalChange}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Total Amount"}
                    isLabel
                    size={"small"}
                    name={"amount"}
                    // value={String(
                    //   removalQuery.amount ?? selectedData?.amount ?? "0"
                    // )}
                    value={removalQuery.amount || selectedData?.amount || ""}
                    number
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Received Amount"}
                    isLabel
                    size={"small"}
                    name={"received_amount"}
                    // value={String(
                    //   removalQuery.received_amount ??
                    //     selectedData?.received_amount ??
                    //     "0"
                    // )}
                    value={
                      removalQuery.received_amount ||
                      selectedData?.received_amount ||
                      ""
                    }
                    number
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Remaining Amount"}
                    isLabel
                    size={"small"}
                    name={"remaining_amount"}
                    // value={String(
                    //   removalQuery.remaining_amount ??
                    //     selectedData?.remaining_amount ??
                    //     "0"
                    // )}
                    value={
                      removalQuery.remaining_amount ||
                      selectedData?.remaining_amount ||
                      ""
                    }
                    number
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    label={"Applicant Id"}
                    isLabel
                    size={"small"}
                    name={"applicant_id"}
                    // value={
                    //   removalQuery.applicant_id ?? selectedData?.applicant_id
                    // }
                    value={
                      removalQuery.applicant_id ||
                      selectedData?.applicant_id ||
                      ""
                    }
                    number
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <InputComponent
                    size={"small"}
                    label={"Ins No"}
                    isLabel
                    name={"latest_paid_insNo"}
                    // value={String(
                    //   removalQuery.latest_paid_insNo ??
                    //     selectedData?.latest_paid_insNo ??
                    //     "NIL"
                    // )}
                    value={
                      removalQuery.latest_paid_insNo ||
                      selectedData?.latest_paid_insNo ||
                      "" ||
                      "NIL"
                    }
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <Grid container spacing={2}>
                    <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                      <InputComponent
                        size={"small"}
                        label={"Duration"}
                        isLabel
                        name={"duration"}
                        // value={String(
                        //   removalQuery.duration ?? selectedData?.duration ?? "0"
                        // )}
                        value={
                          removalQuery.duration || selectedData?.duration || ""
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                      <InputComponent
                        size={"small"}
                        label={"Lot No"}
                        isLabel
                        name={"lot_no"}
                        // value={removalQuery.lot_no}
                        value={
                          removalQuery.lot_no || selectedData?.lot_no || ""
                        }
                        disabled
                      />
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <TextAreaComponent
                    textAreaLabel={"Removal Reason"}
                    isLabel
                    size={"small"}
                    onChange={handleRemovalChange}
                    name={"removal_reason"}
                    // value={removalQuery.removal_reason}
                    value={
                      removalQuery.removal_reason ||
                      selectedData?.removal_reason ||
                      ""
                    }
                  />
                </Grid>
              </Grid>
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
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label="Chit Id"
                    isSearch
                    name={"chitId"}
                    data={getAllChits}
                    value={individualValue.chitId}
                    onChange={handleIndividualChanges}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Member Name"}
                    data={fullName}
                    name={"memberName"}
                    value={individualValue.memberName}
                    onChange={handleIndividualChanges}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Lot No"}
                    data={lotList}
                    name={"lotNo"}
                    value={individualValue.lotNo}
                    onChange={handleIndividualChanges}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    label={"Amount Paid For"}
                    isLabel
                    size={"small"}
                    value={individualValue.amountType}
                    disabled
                    onChange={handleIndividualChanges}
                    name={"amountType"}
                    number
                  />
                </Grid>
                {/* <Grid container spacing={2} ml={0.4} mt={0.3}> */}
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    name={"chargeType"}
                    isLabel
                    label="Charge Type"
                    data={ChargesTypes}
                    value={selectedCharge}
                    onChange={handleChargeChange}
                  />
                </Grid>
                {selectedCharge === "Notice Charge" && (
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <div
                      style={{
                        display: "flex",
                        gap: 2,
                        justifyContent: "space-between",
                      }}
                    >
                      <InputComponent
                        label={"Basic Amount"}
                        isLabel
                        size={"small"}
                        value={totalValues.basic_amount}
                        onChange={handleTotalAmountChange}
                        name={"basic_amount"}
                        number
                      />
                      <InputComponent
                        label={"GST Amount"}
                        isLabel
                        size={"small"}
                        value={totalValues.gst_amount}
                        onChange={handleTotalAmountChange}
                        name={"gst_amount"}
                        number
                      />
                      <InputComponent
                        label={"Total Amount"}
                        isLabel
                        size={"small"}
                        value={totalValues.amount}
                        name={"gst_amount"}
                        number
                      />
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        display: "flex",
                        alignItems: "center",
                        marginLeft: 50,
                        marginTop: -8,
                      }}
                    >
                      <Checkbox
                        name="is_igst"
                        sx={{ color: "white" }}
                        value={"is_igst"}
                        checked={isIGST}
                        onChange={handleCheckboxChange}
                        size="small"
                      />
                      <p
                        style={{
                          fontSize: "12px",
                          color: "#b1d0e0",
                        }}
                      >
                        {isIGST
                          ? "[ Include IGST ]"
                          : "[ Include SGST / CGST ]"}
                      </p>
                    </div>
                  </Grid>
                )}
                {selectedCharge === "Suit Charge" && (
                  <div>
                    <h2
                      style={{
                        fontSize: "12px",
                        color: "#b1d0e0",
                        fontFamily: "cambria",
                        fontWeight: 700,
                        textAlign: "center",
                        marginLeft: 20,
                        marginTop: 10,
                        padding: 1,
                      }}
                    >
                      Paper Publication Fee :
                    </h2>
                    <Grid container spacing={2} ml={0.4} mt={0.1}>
                      <Grid
                        item
                        xl={3}
                        lg={3}
                        md={3}
                        sm={12}
                        xs={12}
                        // ml={2}
                        // mt={1}
                      >
                        <InputComponent
                          label={"Arbitration Fee"}
                          isLabel
                          size={"small"}
                          value={individualValue.arbitrationFee}
                          onChange={handleIndividualChanges}
                          name={"arbitrationFee"}
                          number
                        />
                      </Grid>
                      <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                        <InputComponent
                          label={"Advocate Fee"}
                          isLabel
                          size={"small"}
                          value={individualValue.advocateFee}
                          onChange={handleIndividualChanges}
                          name={"advocateFee"}
                          number
                        />
                      </Grid>
                      <Grid container spacing={2} ml={0.4} mt={0.1}>
                        <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                          <InputComponent
                            label={"Basic Amount"}
                            isLabel
                            size={"small"}
                            name={"basic_amount"}
                            value={amountValues.basic_amount}
                            onChange={handleAmountChange}
                            number
                          />
                        </Grid>
                        <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                          <InputComponent
                            label={"GST Amount"}
                            isLabel
                            size={"small"}
                            name={"gst_amount"}
                            value={amountValues.gst_amount}
                            onChange={handleAmountChange}
                            number
                          />
                        </Grid>
                        <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                          <InputComponent
                            label={"Total Amount"}
                            isLabel
                            size={"small"}
                            name={"amount"}
                            value={amountValues.amount}
                            number
                            inputProps={{ readOnly: true }}
                          />
                        </Grid>
                        <div
                          style={{
                            marginTop: 8,
                            display: "flex",
                            alignItems: "center",
                            marginLeft: 170,
                            marginTop: -1,
                          }}
                        >
                          <Checkbox
                            name="is_igst"
                            sx={{ color: "white" }}
                            value={"is_igst"}
                            checked={isIGST}
                            onChange={handleCheckboxChange}
                            size="small"
                          />
                          <p
                            style={{
                              fontSize: "12px",
                              color: "#b1d0e0",
                            }}
                          >
                            {isIGST
                              ? "[ Include IGST ]"
                              : "[ Include SGST / CGST ]"}
                          </p>
                        </div>
                      </Grid>
                    </Grid>
                  </div>
                )}
                {/* </Grid> */}
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <TextAreaComponent
                    textAreaLabel={"Comment"}
                    name={"comment"}
                    value={individualValue.comment}
                    onChange={handleIndividualChanges}
                  />
                </Grid>
              </Grid>
            )}
            {selectedProp === "paymentCreation" && (
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label="Chit Id"
                    isSearch
                    name={"chitId"}
                    data={getAllChits}
                    value={individualValue.chitId}
                    onChange={handleIndividualChanges}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Member Name"}
                    data={fullName}
                    name={"memberName"}
                    value={individualValue.memberName}
                    onChange={handleIndividualChanges}
                  />
                </Grid>
                {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Lot No"}
                    data={lotList}
                    name={"lotNo"}
                    value={individualValue.lotNo}
                    onChange={handleIndividualChanges}
                  />
                </Grid> */}
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    label={"Amount Paid For"}
                    isLabel
                    size={"small"}
                    value={individualValue.amountType}
                    disabled
                    onChange={handleIndividualChanges}
                    name={"amountType"}
                    number
                  />
                </Grid>
                {/* <Grid container spacing={2} ml={0.4} mt={0.3}> */}
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    name={"chargeType"}
                    isLabel
                    label="Charge Type"
                    data={PaymentTypes}
                    value={selectedCharge}
                    onChange={handleChargeChange}
                  />
                </Grid>
                {selectedCharge === "Incidental Charge" && (
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <div
                      style={{
                        display: "flex",
                        gap: 2,
                        justifyContent: "space-between",
                      }}
                    >
                      <InputComponent
                        label={"Basic Amount"}
                        isLabel
                        size={"small"}
                        name={"basic_amount"}
                        value={totalValues.basic_amount}
                        onChange={handleTotalAmountChange}
                        number
                      />
                      <InputComponent
                        label={"GST Amount"}
                        isLabel
                        size={"small"}
                        name={"gst_amount"}
                        value={totalValues.gst_amount}
                        onChange={handleTotalAmountChange}
                        number
                      />
                      <InputComponent
                        label={"Total Amount"}
                        isLabel
                        size={"small"}
                        name={"amount"}
                        value={totalValues.amount}
                        number
                        inputProps={{ readOnly: true }}
                      />
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        display: "flex",
                        alignItems: "center",
                        marginLeft: 50,
                        marginTop: -8,
                      }}
                    >
                      <Checkbox
                        name="igst"
                        sx={{ color: "white" }}
                        value={"is_igst"}
                        checked={isIGST}
                        onChange={handleCheckboxChange}
                        size="small"
                      />
                      <p
                        style={{
                          fontSize: "12px",
                          color: "#b1d0e0",
                        }}
                      >
                        {isIGST
                          ? "[ Include IGST ]"
                          : "[ Include SGST / CGST ]"}
                      </p>
                    </div>
                  </Grid>
                )}
                {selectedCharge === "P/V Advocate Charge" && (
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <div
                      style={{
                        display: "flex",
                        gap: 2,
                        justifyContent: "space-between",
                      }}
                    >
                      <InputComponent
                        label={"Basic Amount"}
                        isLabel
                        size={"small"}
                        name={"basic_amount"}
                        value={amountValues.basic_amount}
                        onChange={handleAmountChange}
                        number
                      />
                      <InputComponent
                        label={"GST Amount"}
                        isLabel
                        size={"small"}
                        name={"gst_amount"}
                        value={amountValues.gst_amount}
                        onChange={handleAmountChange}
                        number
                      />
                      <InputComponent
                        label={"Total Amount"}
                        isLabel
                        size={"small"}
                        name={"amount"}
                        value={amountValues.amount}
                        number
                        inputProps={{ readOnly: true }}
                      />
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        display: "flex",
                        alignItems: "center",
                        marginLeft: 50,
                        marginTop: -8,
                      }}
                    >
                      <Checkbox
                        name="igst"
                        sx={{ color: "white" }}
                        value={"is_igst"}
                        checked={isIGST}
                        onChange={handleCheckboxChange}
                        size="small"
                      />
                      <p
                        style={{
                          fontSize: "12px",
                          color: "#b1d0e0",
                        }}
                      >
                        {isIGST
                          ? "[ Include IGST ]"
                          : "[ Include SGST / CGST ]"}
                      </p>
                    </div>
                  </Grid>
                )}
                {/* </Grid> */}
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <TextAreaComponent
                    textAreaLabel={"Comment"}
                    name={"comment"}
                    value={individualValue.comment}
                    onChange={handleIndividualChanges}
                  />
                </Grid>
              </Grid>
            )}
            {/* {selectedProp === "recoveryCreation" && (
              <Grid container spacing={2}>
                 <Card
                    sx={{
                      background: background_color,
                      backdropFilter: "blur(10px)",
                      width: "760px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <ApplicationForm
                      // configrationText={"group_update"}
                      data={arr}
                      hoverIndex={hoverIndex}
                      setHoverIndex={setHoverIndex}
                      modalForm
                      selectedData={modelCreation}
                      closeModal={setModelCreation}
                    />
                  </Card>
                </Grid>
             )} */}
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
          </Box>
        </Card>
      </Modal>
    </>
  );
};

export default ModalComponent;
