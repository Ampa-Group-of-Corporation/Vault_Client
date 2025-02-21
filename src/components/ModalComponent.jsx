// import { Box, Card, Dialog, Grid, Modal, Typography } from "@mui/material";
// import React, { Fragment, useEffect, useState } from "react";
// import InputComponent from "./InputComponent";
// import DropDown from "./DropDown";
// import { background_color, font_color, text_color } from "../utills/style";
// import TouchButton from "./Buttons/TouchButton";
// import { instance } from "../utills/instance";
// import DateComponent from "./DateComponent";
// import TextAreaComponent from "./TextAreaComponent";
// import TableComponent from "./TableComponent";
// import { toast } from "react-toastify";
// import Cookies from "universal-cookie";
// import Helpers from "../utills/Helpers";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   createDynamicResource,
//   fetchDynamicResource,
//   getResourceCode,
//   updateDynamicResource,
// } from "../redux/resourceSlice";
// import Loader from "./loader/Loader";
// import { RiDeleteBin6Line } from "react-icons/ri";
// import { BsFillPlusCircleFill } from "react-icons/bs";
// import local from "../utills/LocalDatabase"

// const ModalComponent = ({
//   open,
//   onClose,
//   title,
//   selectedData,
//   width,
//   update,
//   dropDownData = [],
//   applications,
//   selectedProp = "",
//   text,
//   height,
//   padding,
//   onSubmit,
//   rejectSubmit,
// }) => {

//   const [seriesCreation, setSeriesCreation] = useState({
//     chit_id: "",
//     amount: "",
//     monthly_due: "",
//     branch: "",
//     duration_type: "",
//     member: "",
//   });
//   const cookies = new Cookies();
//   const role = cookies.get("emp_role");
//   const [proposedCreation, setProposedCreation] = useState({
//     proposed_date: "",
//     amount: "",
//     members: "",
//     comments: "",
//   });
//   const [chitId, setChitId] = useState("");
//   const [chitDetails, setChitDetails] = useState(null);
//   const [applicantData, setApplicantData] = useState(null);
//   const transferedData = useSelector(
//     (state) => state.resource.globalStore.getAllTransferedApplications
//   );
//   const [updatee, setUpdatee] = useState();
//   const [branchUpdate, setBranchUpdate] = useState([]);
//   const [branchId, setBranchId] = useState();
//   const [roles, setRoles] = useState(null);
//   const [updateDepartment, setUpdateDepartment] = useState(null);
//   const [getAttributeList, setGetAttributeList] = useState([]);
//   const [attributeUpdate, setAttributeUpdate] = useState();
//   const [departId, setDepartId] = useState(null);
//   const [getDeparts, setGetDeparts] = useState([]);
//   const dispatch = useDispatch();
//   const loadingRedux = useSelector((state) => state.resource.loading);

//   useEffect(() => {
//     setChitId("");
//     setChitDetails(null);
//   }, [selectedData]);

//   const handleSelectChit = (e) => {
//     const selectedChitId = e.target.value;
//     setChitId(selectedChitId);
//     const selectedChit = selectedData?.chits_list.find(
//       (chit) => chit.chit_id === selectedChitId
//     );
//     setChitDetails(selectedChit);
//   };
//   const chitList = selectedData?.chits_list?.map((chit) => chit?.chit_id);

//   const convertChitIdsToMainType = (chitsList) => {
//     return (
//       chitsList?.map((chit, index) => ({
//         id: index + 1,
//         name: chit,
//       })) || []
//     );
//   };

//   const mainTypes = convertChitIdsToMainType(chitList);
//   const [convertAmount, setConvertAmount] = useState("");
//   const [transferQuery, setTransferQuery] = useState({
//     chit_id: "",
//     full_name: "",
//     lot_no: "",
//     applicant_id: "",
//     amount: "",
//     received_amount: "",
//     remaining_amount: "",
//     installment_due: "",
//     duration: "",
//     latest_paid_insNo: "",
//   });
//   const [inputFields, setInputFields] = useState([{ id: 1, value: "" }]);
//   const getAllBranch = useSelector((state) =>
//     getResourceCode(state, "getAllBranches")
//   );

//   // useEffect(() => {
//   //   if(!transferedData){
//   //     dispatch(fetchDynamicResource({
//   //       resourceType: "getAllTransferedApplications",
//   //     }))
//   //   }
//   // }, [transferedData]);

//   const [currentPage, setCurrentPage] = useState(0);
//   const handleNextPage = () => {
//     setCurrentPage(currentPage + 1);
//   };

//   const handlePrevPage = () => {
//     setCurrentPage(currentPage - 1);
//   };
//   const handleTransferChange = (e) => {
//     const { name, value } = e.target;
//     if (name === "chit_id") {
//       const selectedChitId = value;
//       const filteredApplications = applications.filter(
//         (application) =>
//           application.chit_id?.toLowerCase() === selectedChitId?.toLowerCase()
//       );

//       const applicantOptions = filteredApplications.map(
//         (application, index) => ({
//           id: index,
//           name: application.full_name,
//         })
//       );
//       setApplicantData(applicantOptions);
//       setTransferQuery((prev) => ({
//         ...prev,
//         chit_id: selectedChitId,
//         applicant_id: "",
//         full_name: "",
//         lot_no: "",
//         amount: "",
//         duration: "",
//         received_amount: "",
//         remaining_amount: "",
//         installment_due: "",
//         latest_paid_insNo: "",
//       }));
//     }
//     if (name === "full_name") {
//       const selectedChitId = transferQuery.chit_id;
//       const selectedApplicantName = value;

//       if (!selectedChitId) {
//         setTransferQuery((prev) => ({
//           ...prev,
//           full_name: selectedApplicantName,
//         }));
//         return;
//       }
//       const filteredApplication = applications.find(
//         (application) =>
//           application.chit_id?.toLowerCase() ===
//             selectedChitId?.toLowerCase() &&
//           application.full_name?.toLowerCase() ===
//             selectedApplicantName?.toLowerCase()
//       );

//       if (filteredApplication) {
//         const chitId = filteredApplication?.chit_id || "";
//         let chitAmount = 0;
//         if (chitId) {
//           chitAmount = Helpers.convertValue(chitId);
//         }
//         const receivedAmount = filteredApplication?.installment_dues?.reduce(
//           (sum, item) => {
//             if (item.ins_paid === "paid") {
//               return sum + (item.ins_due || 0);
//             }
//             return sum;
//           },
//           0
//         );
//         const remainingAmount = chitAmount - receivedAmount;
//         const latestPaidInstallment = filteredApplication?.installment_dues
//           ?.filter((item) => {
//             if (item?.ins_paid === "paid") {
//               const isTransferred = transferedData?.data?.data?.some(
//                 (transferItem) =>
//                   transferItem.latest_paid_insNo === item.ins_no &&
//                   transferItem.is_transfered_member === true
//               );
//               return !isTransferred;
//             }
//             return false;
//           })
//           ?.sort((a, b) => b.ins_no - a.ins_no)
//           ?.shift();

//         const duration =
//           filteredApplication?.installment_dues?.length > 0
//             ? filteredApplication?.installment_dues?.length - 1
//             : 0;
//         setTransferQuery((prev) => ({
//           ...prev,
//           full_name: selectedApplicantName,
//           applicant_id: filteredApplication?.applicant_id,
//           lot_no: filteredApplication?.lot_no,
//           amount: chitAmount,
//           duration: duration,
//           received_amount: receivedAmount,
//           remaining_amount: remainingAmount,
//           installment_due:
//             filteredApplication?.installment_dues?.[0]?.ins_due || 0,
//           latest_paid_insNo: latestPaidInstallment?.ins_no,
//           created_by: role,
//         }));
//       } else {
//         setTransferQuery((prev) => ({
//           ...prev,
//           full_name: value,
//           applicant_id: "",
//           lot_no: "",
//           amount: "",
//           duration: "",
//           received_amount: "",
//           remaining_amount: "",
//           installment_due: 0,
//           latest_paid_insNo: "",
//         }));
//       }
//     }
//     setTransferQuery((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleCancelRequest = () =>
//     setTransferQuery({ chit_id: "", full_name: "" });

//   const transferSubmit = async () => {
//     if (
//       !transferQuery.applicant_id ||
//       !transferQuery.chit_id ||
//       !transferQuery.installment_due ||
//       !transferQuery.lot_no ||
//       !transferQuery.received_amount ||
//       !transferQuery.remaining_amount ||
//       !transferQuery.amount ||
//       !transferQuery.full_name ||
//       !transferQuery.duration
//     ) {
//       toast.error("fill all the fields!");
//     } else {
//       const response = await dispatch(
//         createDynamicResource({
//           resourceType: "createTransfer",
//           customHeader: {
//             "Content-Type": "application/json",
//           },
//           data: transferQuery,
//           successMessage: "Transfer created successfully",
//           errorMessage: "Failed to create transfer",
//         })
//       );
//       if (response.payload.status === 200) {
//         await dispatch(
//           fetchDynamicResource({ resourceType: "getAllTransferedApplications" })
//         );
//         setTransferQuery({ chit_id: "", full_name: "" });
//         onClose(false);
//       }
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "amount") {
//       setConvertAmount(value);
//     } else {
//       setSeriesCreation({ ...seriesCreation, [name]: value });
//     }
//   };

//   const StringToNumberic = (e) => {
//     const { value, name } = e.target;
//     if (name !== "chit_id") return;
//     if (/\s/.test(value)) return;
//     if (value === "") {
//       setSeriesCreation({ ...seriesCreation, chit_id: "" });
//       setConvertAmount(0);
//       return;
//     }

//     const alphabets = value.match(/[a-zA-Z]/g) || [];
//     if (alphabets.length > 1) return;
//     setSeriesCreation({ ...seriesCreation, chit_id: value });

//     if (alphabets.length === 1 && /^[0-9]*\.?[0-9]*[a-zA-Z]$/.test(value)) {
//       const convertedValue = Helpers.convertToNumericValue(value);
//       setConvertAmount(Number(convertedValue).toFixed());
//     } else if (alphabets.length === 0) {
//       setConvertAmount(0);
//     }
//   };

//   const handleSubmit = async () => {
//     const updatedData = {
//       ...seriesCreation,
//       chit_id: `MC${seriesCreation.chit_id}`.toUpperCase(),
//       amount: convertAmount,
//       created_by: role,
//       updated_by: role,
//       is_group_fee: true,
//       is_transferfee: true,
//     };
//     try {
//       const response = await dispatch(
//         createDynamicResource({
//           resourceType: "createGroup",
//           data: updatedData,
//           successMessage: "Group created Successfully",
//           errorMessage: "Please fill all the mandatory fields!",
//         })
//       ).unwrap();
//       if (response?.status === 200) {
//         setSeriesCreation({
//           chit_id: "",
//           amount: "",
//           monthly_due: "",
//           member: "",
//           duration_type: "",
//           branch: "",
//         });
//         await dispatch(
//           fetchDynamicResource({
//             resourceType: "getGroups",
//           })
//         );
//         await dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
//         onClose();
//         update();
//       } else {
//         console.error(
//           "Error submitting form:",
//           response?.message || "Unknown error"
//         );
//       }
//     } catch (error) {
//       console.error("Error submitting form:", error);
//     }
//   };

//   const handleApprovedDev = async () => {
//     try {
//       const response = await dispatch(
//         createDynamicResource({
//           resourceType: "adminDecision",
//           group_id: selectedData?.group_id,
//           data: {
//             is_admin_decision: true,
//           },
//           successMessage: "Admin approved successfully",
//           errorMessage: "Failed to approve admin",
//         })
//       ).unwrap();
//       if (response?.status === 200) {
//         await dispatch(
//           fetchDynamicResource({
//             resourceType: "getGroups",
//           })
//         );
//         onClose();
//       } else {
//         console.error(
//           "Failed to approve admin:",
//           response?.message || "Unknown error"
//         );
//       }
//     } catch (error) {
//       console.error("Error while approving admin:", error);
//     }
//   };

//   const handleTransferApproved = async () => {
//     const PostData = {
//       updated_by: role,
//       ...(role === "General Manager-Development"
//         ? { transfer_first_approval: true }
//         : role === "Senior Manager-Development"
//         ? { transfer_final_approval: true }
//         : null),
//     };
//     const response = await dispatch(
//       createDynamicResource({
//         resourceType:
//           role === "General Manager-Development"
//             ? "transferFirstApproval"
//             : role === "Senior Manager-Development"
//             ? "transferFinalApproval"
//             : null,
//         applicantId: selectedData?.applicant_id,
//         data: PostData,
//         successMessage: "Transfer approved successfully",
//         errorMessage: "Failed to approve transfer",
//       })
//     );
//     if (response?.payload?.status === 200) {
//       onClose();
//     } else {
//       console.error("Failed to approve transfer");
//     }
//   };
//   const handleProposedGroup = async () => {
//     try {
//       await dispatch(
//         createDynamicResource({
//           resourceType: "proposedGroups",
//           data: proposedCreation,
//           successMessage: "Proposed created successfully",
//           errorMessage: "Failed to create branch",
//         })
//       ).unwrap();
//       await dispatch(
//         fetchDynamicResource({
//           resourceType: "getAllProposedGroups",
//         })
//       ).unwrap();
//     } catch (error) {
//       console.error("Error fetching proposed:", error);
//     }
//     onClose(false);
//   };

//   const handleProposedChange = (e) => {
//     const { name, value } = e.target;
//     const parsedValue =
//       name === "amount" || name === "members" ? parseInt(value) : value;
//     setProposedCreation((prevState) => ({
//       ...prevState,
//       [name]: parsedValue,
//     }));
//   };

//   const handleAddInput = () => {
//     setInputFields([...inputFields, { id: inputFields.length + 1, value: "" }]);
//   };

//   const handleRemoveInput = (id) => {
//     setInputFields(inputFields.filter((field) => field.id !== id));
//   };

//   const handleInputChange = (id, newValue) => {
//     setInputFields(
//       inputFields.map((field) =>
//         field.id === id ? { ...field, value: newValue } : field
//       )
//     );
//   };

//   const handleBranchAdd = async () => {
//     const newBranch = {
//       branches: inputFields.map((field) => field.value),
//       created_by: role,
//     };
//     try {
//       await dispatch(
//         createDynamicResource({
//           resourceType: "branchCreate",
//           data: newBranch,
//           successMessage: "Branch created successfully",
//           errorMessage: "Failed to create branch",
//         })
//       ).unwrap();
//       await dispatch(
//         fetchDynamicResource({ resourceType: "getAllBranches" })
//       ).unwrap();
//     } catch (error) {
//       console.error("Error fetching branch:", error);
//     }
//     setInputFields([{ id: 1, value: "" }]);
//     onClose(false);
//   };

//   const getAllBranchList = getAllBranch?.branches?.map((item) => ({
//     id: item.id,
//     name: item.branch,
//   }));

//   const handleBranchUpdate = (e) => {
//     const selectedBranch = e.target.value;
//     setBranchUpdate(selectedBranch);
//     setUpdatee(selectedBranch);
//   };

//   useEffect(() => {
//     if (updatee) {
//       const matchedBranchId = getAllBranch?.branches?.find(
//         (item) => item.branch === branchUpdate
//       )?.branch_id;

//       if (matchedBranchId) {
//         setBranchId(matchedBranchId);
//       }
//     }
//   }, [branchUpdate, updatee]);

//   const handleBranchupdate = async () => {
//     const updatedBranch = {
//       branch: updatee,
//       updated_by: role,
//     };

//     try {
//       await dispatch(
//         createDynamicResource({
//           resourceType: "updateBranch",
//           data: updatedBranch,
//           branchId: branchId,
//           customHeader: {
//             "Content-Type": "application/json",
//           },
//           successMessage: "Branch updated successfully",
//           errorMessage: "Failed to update branch",
//         })
//       ).unwrap();
//       await dispatch(
//         fetchDynamicResource({ resourceType: "getAllBranches" })
//       ).unwrap();
//     } catch (error) {
//       console.error("Error fetching branch:", error);
//     }
//     setBranchUpdate("");
//     onClose(false);
//   };

//   useEffect(() => {
//     if (branchUpdate) {
//       const matchedBranchId = getAllBranch?.branches?.find(
//         (item) => item.branch === branchUpdate
//       )?.branch_id;

//       if (matchedBranchId) {
//         setBranchId(matchedBranchId);
//       }
//     }
//   }, [branchUpdate, getAllBranch]);

//   const handleBranchDelete = async () => {
//     if (!branchId) {
//       toast.error("Please select a branch to delete.");
//       return;
//     }
//     try {
//       const response = await instance.delete(
//         `deleteBranch?branch_id=${branchId}`
//       );
//       if (response?.status === 200) {
//         await dispatch(
//           fetchDynamicResource({ resourceType: "getAllBranches" })
//         ).unwrap();
//         onClose(false);
//         toast.success(response, "Branch deleted successfully");
//       }
//     } catch (error) {
//       toast.error(error, "Error deleting branch:");
//     }
//   };

//   const handleAddDepartments = async () => {
//     const payload = {
//       department: inputFields.map((field) => field.value),
//       created_by: role,
//     };
//     try {
//       await dispatch(
//         createDynamicResource({
//           resourceType: "createEmployeeAttributes",
//           customHeader: {
//             "Content-Type": "application/json",
//           },
//           data: payload,
//           successMessage: "Department created successfully",
//           errorMessage: "Failed to create department",
//         })
//       ).unwrap();
//       await dispatch(
//         fetchDynamicResource({
//           resourceType: "getAllEmployeeAttributes",
//         })
//       ).unwrap();
//     } catch (error) {
//       console.error("Error fetching department:", error);
//     }
//     setInputFields([{ id: 1, value: "" }]);
//     onClose(false);
//   };
//   const handleAddDesignation = async () => {
//     const payload = {
//       designation: inputFields.map((field) => field.value),
//       created_by: role,
//     };
//     try {
//       await dispatch(
//         createDynamicResource({
//           resourceType: "createEmployeeAttributes",
//           customHeader: {
//             "Content-Type": "application/json",
//           },
//           data: payload,
//           successMessage: "Designation created successfully",
//           errorMessage: "Failed to create designation",
//         })
//       ).unwrap();
//       await dispatch(
//         fetchDynamicResource({
//           resourceType: "getAllEmployeeAttributes",
//         })
//       ).unwrap();
//     } catch (error) {
//       console.error("Error fetching designation:", error);
//     }
//     setInputFields([{ id: 1, value: "" }]);
//     onClose(false);
//   };

//   const handleAddRoles = async () => {
//     const payload = {
//       emp_role: inputFields.map((field) => field.value),
//       created_by: role,
//     };
//     try {
//       await dispatch(
//         createDynamicResource({
//           resourceType: "createEmployeeAttributes",
//           customHeader: {
//             "Content-Type": "application/json",
//           },
//           data: payload,
//           successMessage: "Emp Roles created successfully",
//           errorMessage: "Failed to create designation",
//         })
//       ).unwrap();
//       await dispatch(
//         fetchDynamicResource({
//           resourceType: "getAllEmployeeAttributes",
//         })
//       ).unwrap();
//     } catch (error) {
//       console.error("Error fetching emp roles:", error);
//     }
//     setInputFields([{ id: 1, value: "" }]);
//     onClose(false);
//   };

//   const handleAttributeUpdate = (e) => {
//     const selectedId = e.target.value;
//     setAttributeUpdate(selectedId);
//     setUpdateDepartment(selectedId);
//   };

//   let currentRole = "";

//   if (selectedProp === "deptUpdate" || selectedProp === "deptDeletion") {
//     currentRole = "department";
//   } else if (selectedProp === "desgUpdate" || selectedProp === "desgDeletion") {
//     currentRole = "designation";
//   } else if (selectedProp === "roleUpdate" || selectedProp === "roleDeletion") {
//     currentRole = "emp_role";
//   }

//   useEffect(() => {
//     if (currentRole) {
//       setRoles(currentRole);
//       setUpdateDepartment(null);
//       setAttributeUpdate(null);
//     }
//   }, [currentRole]);

//   const handleDepartment = async () => {
//     if (roles) {
//       try {
//         const response = await instance.get(`getAllEmployeeAttributes`);
//         if (response.status === 200) {
//           const departmentData = response.data.departments || [];
//           const designationData = response.data.designations || [];
//           const empRoleData = response.data.emp_roles || [];

//           const formattedDepartment = departmentData.map((item, index) => ({
//             id: item.id,
//             name: item.department,
//           }));

//           const formattedDesignation = designationData.map((item, index) => ({
//             id: item.id,
//             name: item.designation,
//           }));

//           const formattedEmpRole = empRoleData.map((item, index) => ({
//             id: item.id,
//             name: item.emp_role,
//           }));
//           const combinedFormattedData = {
//             department: formattedDepartment,
//             designation: formattedDesignation,
//             empRole: formattedEmpRole,
//           };
//           setGetDeparts(
//             roles == "department"
//               ? formattedDepartment
//               : roles === "designation"
//               ? formattedDesignation
//               : roles === "empRole"
//               ? formattedEmpRole
//               : null
//           );
//           setGetAttributeList(combinedFormattedData);
//         }
//       } catch (error) {
//         console.error("Error fetching employee attributes:", error);
//       }
//     }
//   };

//   useEffect(() => {
//     if (roles) {
//       handleDepartment();
//     }
//   }, [roles]);

//   useEffect(() => {
//     if (updateDepartment) {
//       const matchedDepartId = getDeparts?.find(
//         (item) => item.name === updateDepartment
//       )?.id;
//       if (matchedDepartId) {
//         setDepartId(matchedDepartId);
//       }
//     }
//   }, [updateDepartment, attributeUpdate]);

//   const handleUpdateAttribute = async () => {
//     const updated = {
//       attribute: roles,
//       newValue: attributeUpdate,
//       updated_by: role,
//     };
//     try {
//       await dispatch(
//         updateDynamicResource({
//           resourceType: "updateEmployeeAttributes",
//           data: updated,
//           id: departId,
//           customHeader: {
//             "Content-Type": "application/json",
//           },
//           successMessage: "Departments updated successfully",
//           errorMessage: "Failed to update department",
//         })
//       ).unwrap();
//       await dispatch(
//         fetchDynamicResource({
//           resourceType: "getAllEmployeeAttributes",
//         })
//       ).unwrap();
//     } catch (error) {
//       console.error("Error fetching branch:", error);
//     }
//     setAttributeUpdate("");
//     onClose(false);
//   };

//   const handleAttributeDelete = async () => {
//     try {
//       const response = await instance.delete(
//         `deleteEmployeeAttribute?attribute=${roles}&value=${updateDepartment}`
//       );
//       if (response?.status === 200) {
//         await dispatch(
//           fetchDynamicResource({
//             resourceType: "getAllEmployeeAttributes",
//           })
//         ).unwrap();
//         toast.success(response, " deleted successfully");
//         onClose(false);
//       }
//     } catch (error) {
//       toast.error(error, "Error deleting department:");
//     }
//   };

//   return (
//     <>
//     {loadingRedux && <Loader/>}
//     <Modal
//       open={open}
//       onClose={onClose}
//       sx={{
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         "& .css-i9fmh8-MuiBackdrop-root-MuiModal-backdrop": {
//           backgroundColor: "rgba(0, 10, 73, 0.70)",
//         },
//       }}
//     >
//       <Card
//         sx={{
//           background: background_color,
//           backdropFilter: "blur(10px)",
//           width: { width },
//           height: height ? height : "500px",

//           padding: padding ? padding : "10px",
//           overflowY: "scroll",
//           scrollbarWidth: "none",
//           msOverflowStyle: "none",
//           "&::-webkit-scrollbar": {
//             width: "0",
//           },
//           // position:'relative'
//         }}
//       >
//         <Typography
//           sx={{
//             textAlign: "center",
//             fontWeight: "600",
//             fontSize: "18px",
//             color: "#b1d0e0",
//             margin: "8px",
//           }}
//         >
//           {title}
//         </Typography>
//         <Typography
//           sx={{
//             textAlign: "center",
//             fontWeight: "300",
//             fontSize: "12px",
//             color: "#b1d0e0",
//             // margin: "8px",
//           }}
//         >
//           {text}
//         </Typography>
//         {selectedProp === "auction_winner_details" && (
//           <div
//             style={{
//               height: "68vh",
//               overflow: "auto",
//               scrollbarWidth: "none",
//               msOverflowStyle: "none",
//               "&::-webkit-scrollbar": {
//                 width: "0",
//               },
//             }}
//           >
//             <Grid container spacing={2}>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.full_name}
//                   isLabel
//                   label={"Name"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.ticket_id}
//                   isLabel
//                   label={"Ticket No"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.member_id}
//                   isLabel
//                   label={"Member Id"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.chit_amount}
//                   isLabel
//                   label={"Chit Amount"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.bid_amount}
//                   isLabel
//                   label={"Bid Amount"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.prize_amount}
//                   isLabel
//                   label={"Prize Amount"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.company_commission}
//                   isLabel
//                   label={"Commission"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.bid_amount}
//                   isLabel
//                   label={"Dividend"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.u_dividend_B_F}
//                   isLabel
//                   label={"U.Dividend B/F"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.dividend}
//                   isLabel
//                   label={"Net Dividend"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.u_dividend_B_F}
//                   isLabel
//                   label={"U.Dividend C/F"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.dividend_per_person}
//                   isLabel
//                   label={"Dividend Per Person"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.ins_due}
//                   isLabel
//                   label={"Installment"}
//                   size={"small"}
//                 />
//               </Grid>
//               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//                 <InputComponent
//                   value={selectedData?.status}
//                   isLabel
//                   label={"Status"}
//                   size={"small"}
//                 />
//               </Grid>
//               {/* <Grid item xl={12} lg={12} md={12} sm={12} xs={12} sx={{  position:'sticky',
//                   bottom:'0',background:'rgba(255, 255, 255, 0.13)', backdropFilter: "blur(10px)"}}>

//             </Grid> */}
//             </Grid>
//           </div>
//         )}
//         {selectedProp === "suretyCreation" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 value={selectedData?.surety_info}
//                 isLabel
//                 label={"Surety Information"}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 value={selectedData?.full_name}
//                 isLabel
//                 label={"Full Name"}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 value={selectedData?.member_name}
//                 isLabel
//                 label={"Member Name"}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 value={selectedData?.created_by}
//                 isLabel
//                 label={"created_by"}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 value={selectedData?.surety_id}
//                 isLabel
//                 label={"Surety Id"}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                 }}
//               >
//                 <TouchButton text={"ReConsider"} error onClick={onClose} />
//                 <TouchButton text={"Approved"} />
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "chargeCreation" && (
//           <Grid
//             container
//             spacing={2}
//             padding={3}
//             sx={{
//               height: "80vh",
//               overflow: "hidden",
//               overflowY: "scroll",
//               marginTop: "0.5rem",

//               "& .css-1ic19cg-MuiGrid-root": {
//                 width: "100%",
//               },
//               "&::-webkit-scrollbar": {
//                 width: "0px",
//               },
//               "&::-webkit-scrollbar-thumb": {
//                 backgroundColor: "#888",
//                 borderRadius: "10px",
//               },
//               "&::-webkit-scrollbar-thumb:hover": {
//                 backgroundColor: "#555",
//               },
//               "&::-webkit-scrollbar-track": {
//                 backgroundColor: "transparent",
//               },
//             }}
//           >
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isSearch
//                 isLabel
//                 label={"Chit ID"}
//                 data={local.Branch}
//                 onChange={handleChange}
//                 name={"branch"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DateComponent
//                 isLabel
//                 label={"Transaction Date"}
//                 onChange={handleChange}
//                 isSearch
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isSearch
//                 isLabel
//                 label={"Main Type"}
//                 data={local.mainType}
//                 onChange={handleChange}
//                 name={"branch"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isSearch
//                 isLabel
//                 label={"Sub Types"}
//                 data={local.chargesList}
//                 onChange={handleChange}
//                 name={"branch"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 isLabel
//                 label={"GST"}
//                 name={"gst"}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 isLabel
//                 label={"SGST"}
//                 name={"sgst"}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 isLabel
//                 label={"CGST"}
//                 name={"cgst"}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 isLabel
//                 label={"IGST"}
//                 name={"igst"}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 isLabel
//                 label={"Amount"}
//                 name={"amount"}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isSearch
//                 isLabel
//                 label={"Install No"}
//                 data={local.installList}
//                 onChange={handleChange}
//                 name={"branch"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <TextAreaComponent
//                 textAreaLabel={"Reason"}
//                 name={"reason"}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   marginBlockStart: "2rem",
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <TouchButton text={"Save"} />
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "paymentTrack" && (
//           <TableComponent
//             heading={local.trackStatus}
//             rows={local.trackDummyData}
//             selectedPagination
//           />
//         )}
//         {selectedProp === "userCreation" && (
//           <Grid
//             container
//             spacing={2}
//             sx={{
//               maxHeight: "80vh",
//               overflowY: "scroll",
//               scrollbarWidth: "none",
//               msOverflowStyle: "none",
//               "&::-webkit-scrollbar": {
//                 width: "0",
//               },
//             }}
//           >
//             {currentPage === 0 && (
//               <Grid
//                 container
//                 padding={2}
//                 gap={2}
//                 sx={{
//                   maxHeight: "65vh",
//                   overflowY: "scroll",
//                   scrollbarWidth: "none",
//                   msOverflowStyle: "none",
//                   "&::-webkit-scrollbar": {
//                     width: "0",
//                   },
//                 }}
//               >
//                 <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//                   <InputComponent
//                     value={selectedData.branch}
//                     isLabel
//                     label="Branch"
//                     sx={{ colors: "white" }}
//                     size="small"
//                   />
//                 </Grid>
//                 <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//                   <InputComponent
//                     value={selectedData.user_name}
//                     isLabel
//                     label="User Name"
//                     sx={{ colors: "white" }}
//                     size="small"
//                   />
//                 </Grid>
//                 <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//                   <InputComponent
//                     value={selectedData.no_of_chits}
//                     isLabel
//                     label="No of Chits"
//                     sx={{ colors: "white" }}
//                     size="small"
//                   />
//                 </Grid>
//                 <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//                   <div
//                     style={{
//                       position: "absolute",
//                       bottom: "24px",
//                       right: "24px",
//                     }}
//                   >
//                     <TouchButton text={"Next"} onClick={handleNextPage} />
//                   </div>
//                 </Grid>
//               </Grid>
//             )}
//             {currentPage === 1 && (
//               <Grid
//                 container
//                 padding={2}
//                 gap={2}
//                 sx={{
//                   maxHeight: "65vh",
//                   overflowY: "scroll",
//                   scrollbarWidth: "none",
//                   msOverflowStyle: "none",
//                   "&::-webkit-scrollbar": {
//                     width: "0",
//                   },
//                 }}
//               >
//                 <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//                   <DropDown
//                     isSearch
//                     isLabel
//                     label="Chit No"
//                     value={chitId}
//                     onChange={handleSelectChit}
//                     data={mainTypes}
//                   />
//                 </Grid>
//                 {chitDetails && (
//                   <>
//                     <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//                       <InputComponent
//                         value={chitDetails.chit_status}
//                         isLabel
//                         label="Chit Status"
//                         sx={{ colors: "white" }}
//                         size="small"
//                       />
//                     </Grid>
//                     <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//                       <InputComponent
//                         value={chitDetails.chit_value}
//                         isLabel
//                         label="Chit Value"
//                         sx={{ colors: "white" }}
//                         size="small"
//                       />
//                     </Grid>
//                     <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//                       <InputComponent
//                         value={chitDetails.amount_pending}
//                         isLabel
//                         label="Amount Pending"
//                         sx={{ colors: "white" }}
//                         size="small"
//                       />
//                     </Grid>
//                     <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//                       <InputComponent
//                         value={chitDetails.total_duration}
//                         isLabel
//                         label="Total Duration"
//                         sx={{ colors: "white" }}
//                         size="small"
//                       />
//                     </Grid>
//                     <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//                       <InputComponent
//                         value={chitDetails.remaining_duration}
//                         isLabel
//                         label="Remaining Duration"
//                         sx={{ colors: "white" }}
//                         size="small"
//                       />
//                     </Grid>
//                   </>
//                 )}
//                 <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//                   <div
//                     style={{
//                       position: "absolute",
//                       bottom: "24px",
//                       right: "24px",
//                     }}
//                   >
//                     <TouchButton text={"Previous"} onClick={handlePrevPage} />
//                   </div>
//                 </Grid>
//               </Grid>
//             )}
//           </Grid>
//         )}
//         {selectedProp === "seriesCretion" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isSearch
//                 isLabel
//                 label={"Branch"}
//                 data={local.Branch}
//                 onChange={handleChange}
//                 name={"branch"}
//                 value={selectedData?.branch || seriesCreation?.branch}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 name={"chit_id"}
//                 value={
//                   selectedData?.chit_id || seriesCreation?.chit_id.toUpperCase()
//                 }
//                 isLabel
//                 label={"Series"}
//                 onChange={StringToNumberic}
//                 prefix={selectedData?.chit_id ? "" : "MC"}
//                 sx={{ colors: "white" }}
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 isLabel
//                 label={"Amount"}
//                 value={selectedData?.amount || convertAmount}
//                 size={"small"}
//                 // onChange={handleChange}
//                 name={"amount"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 isLabel
//                 label={"Monthly Due"}
//                 value={selectedData?.monthly_due || seriesCreation?.monthly_due}
//                 number
//                 size={"small"}
//                 onChange={handleChange}
//                 name={"monthly_due"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isLabel
//                 label={"Duration Type"}
//                 data={local.duration}
//                 name={"duration_type"}
//                 disabled
//                 onChange={handleChange}
//                 value={
//                   selectedData?.duration_type || seriesCreation?.duration_type
//                 }
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 label={"Member"}
//                 isLabel
//                 size={"small"}
//                 onChange={handleChange}
//                 name={"member"}
//                 number
//                 value={selectedData?.member || seriesCreation?.member}
//                 // value={selectedData?.member || convertAmount/seriesCreation?.monthly_due}
//               />
//             </Grid>

//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                 }}
//               >
//                 {role === "Admin" && selectedData ? (
//                   <>
//                     <TouchButton text={"Reject"} error onClick={onClose} />
//                     <TouchButton text={"Accept"} onClick={handleApprovedDev} />
//                   </>
//                 ) : (
//                   <>
//                     <TouchButton text={"Cancel"} error onClick={onClose} />
//                     <TouchButton text={"Submit"} onClick={handleSubmit} />
//                   </>
//                 )}
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "transferCreation" && (
//           <Grid container spacing={2}>
//             <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//               <DropDown
//                 isSearch
//                 isLabel
//                 label={"Chit Id"}
//                 data={dropDownData}
//                 name={"chit_id"}
//                 value={transferQuery?.chit_id || selectedData?.chit_id}
//                 onChange={handleTransferChange}
//               />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//               <DropDown
//                 isSearch
//                 isLabel
//                 label={"Transferd by"}
//                 data={applicantData}
//                 name={"full_name"}
//                 value={
//                   transferQuery?.full_name || selectedData?.full_name || ""
//                 }
//                 onChange={handleTransferChange}
//               />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//               <InputComponent
//                 label={"Lot No"}
//                 isLabel
//                 size={"small"}
//                 name={"lot_no"}
//                 value={transferQuery?.lot_no || selectedData?.lot_no || ""}
//                 disabled
//               />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//               <InputComponent
//                 label={"Applicant ID"}
//                 isLabel
//                 size={"small"}
//                 name={"applicant_id"}
//                 value={
//                   transferQuery?.applicant_id ||
//                   selectedData?.applicant_id ||
//                   ""
//                 }
//                 disabled
//               />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//               <InputComponent
//                 label={"Total Amount"}
//                 isLabel
//                 size={"small"}
//                 name={"amount"}
//                 value={transferQuery?.amount || selectedData?.amount || ""}
//                 disabled
//                 number
//               />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//               <InputComponent
//                 label={"Received Amount"}
//                 isLabel
//                 size={"small"}
//                 name={"received_amount"}
//                 value={
//                   transferQuery?.received_amount ||
//                   selectedData?.received_amount ||
//                   ""
//                 }
//                 disabled
//                 number
//               />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//               <InputComponent
//                 label={"Remaining Amount"}
//                 isLabel
//                 size={"small"}
//                 name={"remaining_amount"}
//                 value={
//                   transferQuery?.remaining_amount ||
//                   selectedData?.remaining_amount ||
//                   ""
//                 }
//                 disabled
//                 number
//               />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//               <InputComponent
//                 label={"Monthly Due"}
//                 isLabel
//                 size={"small"}
//                 name={"installment_due"}
//                 value={
//                   transferQuery?.installment_due ||
//                   selectedData?.installment_due ||
//                   ""
//                 }
//                 disabled
//                 number
//               />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//               <Grid container spacing={2}>
//                 <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//                   <InputComponent
//                     size={"small"}
//                     label={"Duration"}
//                     isLabel
//                     name={"duration"}
//                     value={
//                       transferQuery?.duration || selectedData?.duration || ""
//                     }
//                     disabled
//                   />
//                 </Grid>
//                 <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//                   <InputComponent
//                     size={"small"}
//                     label={"Ins No"}
//                     isLabel
//                     name={"laattributeUpdate_paid_insNo"}
//                     value={
//                       selectedData?.latest_paid_insNo ??
//                       transferQuery?.latest_paid_insNo ??
//                       ""
//                     }
//                     disabled
//                   />
//                 </Grid>
//               </Grid>
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                 }}
//               >
//                 <Box onClick={handleCancelRequest}>
//                   <TouchButton text={"Cancel"} error onClick={onClose} />
//                 </Box>
//                 {[
//                   "emp_id",
//                   "Associates-Development",
//                   "Assistant Manager-Development",
//                   "General Manager-Development",
//                   "Senior Manager-Human Resource",
//                 ].includes(role) &&
//                   !selectedData?.chit_id && (
//                     <TouchButton text={"Submit"} onClick={transferSubmit} />
//                   )}
//                 {role == "General Manager-Development" &&
//                   selectedData?.transfer_first_approval == false && (
//                     <TouchButton
//                       text={"first Approved"}
//                       onClick={handleTransferApproved}
//                     />
//                   )}
//                 {role == "Senior Manager-Development" &&
//                   selectedData?.transfer_final_approval == false && (
//                     <TouchButton
//                       text={"final Approved"}
//                       onClick={handleTransferApproved}
//                     />
//                   )}
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "removalCreation" && (
//           <Grid container spacing={2}>
//             <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//               <DropDown isSearch isLabel label={"Branch"} data={local.Branch} />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//               <DropDown isSearch isLabel label={"Chit Id"} data={local.Branch} />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//               <InputComponent label={"Member Name"} isLabel size={"small"} />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//               <InputComponent label={"Lot No"} isLabel size={"small"} />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//               <InputComponent label={"Total Amount"} isLabel size={"small"} />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//               <InputComponent
//                 label={"Received Amount"}
//                 isLabel
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//               <div>
//                 <div
//                   style={{
//                     display: "flex",
//                     justifyContent: "space-around",
//                     gap: 2,
//                   }}
//                 >
//                   <InputComponent label={"Remaining"} isLabel size={"small"} />
//                   <InputComponent label={"Total"} isLabel size={"small"} />
//                 </div>
//               </div>
//             </Grid>
//             <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//               <InputComponent
//                 label={"Installment Due"}
//                 isLabel
//                 size={"small"}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent label={"Reason"} isLabel size={"small"} />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <TouchButton text={"Submit"} />
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "proposedCreation" && (
//           <Grid container spacing={2}>
//             <h2
//               style={{
//                 color: text_color,
//                 fontSize: 18,
//                 textAlign: "center",
//                 marginLeft: 120,
//                 padding: 5,
//                 fontFamily: "garet",
//               }}
//             >
//               Proposed Details
//             </h2>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DateComponent
//                 name={"proposed_date"}
//                 label={"Target Date"}
//                 defaultValue={
//                   selectedData?.proposed_date || proposedCreation.proposed_date
//                 }
//                 onChange={handleProposedChange}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 name={"amount"}
//                 isLabel
//                 label={"Chit Amonut"}
//                 value={selectedData?.amount || proposedCreation.amount}
//                 onChange={handleProposedChange}
//                 sx={{ colors: "white" }}
//                 size={"small"}
//                 number
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 name={"members"}
//                 isLabel
//                 label={"No of Members"}
//                 value={selectedData?.members || proposedCreation.members}
//                 onChange={handleProposedChange}
//                 size={"small"}
//                 number
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 name={"comments"}
//                 isLabel
//                 label={"Comments"}
//                 value={selectedData?.comments || proposedCreation.comments}
//                 onChange={handleProposedChange}
//                 size={"small"}
//               />
//             </Grid>

//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box onClick={handleProposedGroup}>
//                   <TouchButton text={"Submit"} />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "branchCreation" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "flex-end",
//                   marginRight: 30,
//                   marginTop: -33,
//                   marginRight: 70,
//                 }}
//               >
//                 <BsFillPlusCircleFill
//                   size={23}
//                   color="#fff"
//                   cursor={"pointer"}
//                   onClick={handleAddInput}
//                 />
//               </div>
//               {inputFields.map((field) => (
//                 <div
//                   key={field.id}
//                   style={{
//                     display: "flex",
//                     gap: 8,
//                     padding: 4,
//                     alignItems: "center",
//                   }}
//                 >
//                   <InputComponent
//                     name={`branch-${field.id}`}
//                     isLabel
//                     label={"New Branch"}
//                     sx={{ colors: "white" }}
//                     size={"small"}
//                     style={{ width: 300 }}
//                     value={field.value}
//                     onChange={(e) =>
//                       handleInputChange(field.id, e.target.value)
//                     }
//                   />
//                   <div
//                     style={{
//                       display: "grid",
//                       alignItems: "center",
//                       marginTop: 28,
//                     }}
//                   >
//                     <RiDeleteBin6Line
//                       size={23}
//                       color={inputFields.length === 1 ? "#999" : "#fff"}
//                       cursor={
//                         inputFields.length === 1 ? "not-allowed" : "pointer"
//                       }
//                       onClick={() => handleRemoveInput(field.id)}
//                       style={{
//                         pointerEvents:
//                           inputFields.length === 1 ? "none" : "auto",
//                       }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box>
//                   <TouchButton text={"Add"} onClick={handleBranchAdd} />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "branchUpdation" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isLabel
//                 label={"Branch"}
//                 data={getAllBranchList}
//                 value={branchUpdate}
//                 onChange={handleBranchUpdate}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 name={"editbranch"}
//                 isLabel
//                 label={"Edit Branch"}
//                 sx={{ colors: "white" }}
//                 size={"small"}
//                 value={updatee}
//                 onChange={(e) => setUpdatee(e.target.value)}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box>
//                   <TouchButton text={"Update"} onClick={handleBranchupdate} />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "branchDeletion" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isLabel
//                 label={"Branch"}
//                 data={getAllBranchList}
//                 value={branchUpdate}
//                 onChange={handleBranchUpdate}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               {/* <InputComponent
//                 name={"deletebranch"}
//                 isLabel
//                 label={"Delete Branch"}
//                 sx={{ colors: "white" }}
//                 size={"small"}
//                 value={branchUpdate}
//                 onChange={(e) => setBranchUpdate(e.target.value)}
//               /> */}
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box>
//                   <TouchButton text={"Delete"} onClick={handleBranchDelete} />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "deptCreation" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "flex-end",
//                   marginRight: 30,
//                   marginTop: -33,
//                   marginRight: 70,
//                 }}
//               >
//                 <BsFillPlusCircleFill
//                   size={23}
//                   color="#fff"
//                   cursor={"pointer"}
//                   onClick={handleAddInput}
//                 />
//               </div>
//               {inputFields.map((field) => (
//                 <div
//                   key={field.id}
//                   style={{
//                     display: "flex",
//                     gap: 8,
//                     padding: 4,
//                     alignItems: "center",
//                   }}
//                 >
//                   <InputComponent
//                     name={"department"}
//                     isLabel
//                     label={`New Department ${field.id}`}
//                     sx={{ colors: "white" }}
//                     size={"small"}
//                     style={{ width: 300 }}
//                     capital
//                     // value={department}
//                     // onChange={handleDepartmentChange}
//                     value={field.value}
//                     onChange={(e) =>
//                       handleInputChange(field.id, e.target.value)
//                     }
//                   />
//                   <div
//                     style={{
//                       display: "grid",
//                       alignItems: "center",
//                       marginTop: 28,
//                     }}
//                   >
//                     <RiDeleteBin6Line
//                       size={23}
//                       color={inputFields.length === 1 ? "#999" : "#fff"}
//                       cursor={
//                         inputFields.length === 1 ? "not-allowed" : "pointer"
//                       }
//                       onClick={() => handleRemoveInput(field.id)}
//                       style={{
//                         pointerEvents:
//                           inputFields.length === 1 ? "none" : "auto",
//                       }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12} mt={6}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton
//                   text={"Cancel"}
//                   error
//                   onClick={onClose}
//                   style={{ marginLeft: 1 }}
//                 />
//                 <Box>
//                   <TouchButton
//                     text={"Add"}
//                     onClick={handleAddDepartments}
//                     style={{ marginLeft: -13 }}
//                   />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "desgCreation" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "flex-end",
//                   marginRight: 30,
//                   marginTop: -33,
//                   marginRight: 70,
//                 }}
//               >
//                 <BsFillPlusCircleFill
//                   size={23}
//                   color="#fff"
//                   cursor={"pointer"}
//                   onClick={handleAddInput}
//                 />
//               </div>
//               {inputFields.map((field) => (
//                 <div
//                   key={field.id}
//                   style={{
//                     display: "flex",
//                     gap: 8,
//                     padding: 4,
//                     alignItems: "center",
//                   }}
//                 >
//                   <InputComponent
//                     name={"designations"}
//                     isLabel
//                     label={`New Designations ${field.id}`}
//                     sx={{ colors: "white" }}
//                     size={"small"}
//                     style={{ width: 300 }}
//                     capital
//                     // value={department}
//                     // onChange={handleDepartmentChange}
//                     value={field.value}
//                     onChange={(e) =>
//                       handleInputChange(field.id, e.target.value)
//                     }
//                   />
//                   <div
//                     style={{
//                       display: "grid",
//                       alignItems: "center",
//                       marginTop: 28,
//                     }}
//                   >
//                     <RiDeleteBin6Line
//                       size={23}
//                       color={inputFields.length === 1 ? "#999" : "#fff"}
//                       cursor={
//                         inputFields.length === 1 ? "not-allowed" : "pointer"
//                       }
//                       onClick={() => handleRemoveInput(field.id)}
//                       style={{
//                         pointerEvents:
//                           inputFields.length === 1 ? "none" : "auto",
//                       }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12} mt={6}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box>
//                   <TouchButton
//                     text={"Add"}
//                     onClick={handleAddDesignation}
//                     style={{ marginLeft: -13 }}
//                   />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "roleCreation" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "flex-end",
//                   marginRight: 30,
//                   marginTop: -33,
//                   marginRight: 70,
//                 }}
//               >
//                 <BsFillPlusCircleFill
//                   size={23}
//                   color="#fff"
//                   cursor={"pointer"}
//                   onClick={handleAddInput}
//                 />
//               </div>
//               {inputFields.map((field) => (
//                 <div
//                   key={field.id}
//                   style={{
//                     display: "flex",
//                     gap: 8,
//                     padding: 4,
//                     alignItems: "center",
//                   }}
//                 >
//                   <InputComponent
//                     name={"emp_role"}
//                     isLabel
//                     label={`New Roles ${field.id}`}
//                     sx={{ colors: "white" }}
//                     size={"small"}
//                     style={{ width: 300 }}
//                     // value={department}
//                     // onChange={handleDepartmentChange}
//                     capital
//                     value={field.value}
//                     onChange={(e) =>
//                       handleInputChange(field.id, e.target.value)
//                     }
//                   />
//                   <div
//                     style={{
//                       display: "grid",
//                       alignItems: "center",
//                       marginTop: 28,
//                     }}
//                   >
//                     <RiDeleteBin6Line
//                       size={23}
//                       color={inputFields.length === 1 ? "#999" : "#fff"}
//                       cursor={
//                         inputFields.length === 1 ? "not-allowed" : "pointer"
//                       }
//                       onClick={() => handleRemoveInput(field.id)}
//                       style={{
//                         pointerEvents:
//                           inputFields.length === 1 ? "none" : "auto",
//                       }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12} mt={6}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box>
//                   <TouchButton
//                     text={"Add"}
//                     onClick={handleAddRoles}
//                     style={{ marginLeft: -13 }}
//                   />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "deptUpdate" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isLabel
//                 name={"department"}
//                 label={"Update Departments"}
//                 data={getAttributeList?.department}
//                 value={updateDepartment}
//                 onChange={handleAttributeUpdate}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 name={"department"}
//                 isLabel
//                 label={"Edit Departments"}
//                 sx={{ colors: "white" }}
//                 size={"small"}
//                 value={attributeUpdate}
//                 onChange={(e) => setAttributeUpdate(e.target.value)}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box>
//                   <TouchButton
//                     text={"Update"}
//                     onClick={handleUpdateAttribute}
//                   />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "desgUpdate" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isLabel
//                 label={"Update Designation"}
//                 data={getAttributeList?.designation}
//                 value={updateDepartment}
//                 onChange={handleAttributeUpdate}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 name={"editbranch"}
//                 isLabel
//                 label={"Edit Designation"}
//                 sx={{ colors: "white" }}
//                 size={"small"}
//                 value={attributeUpdate}
//                 onChange={(e) => setAttributeUpdate(e.target.value)}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box>
//                   <TouchButton
//                     text={"Update"}
//                     onClick={handleUpdateAttribute}
//                   />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "roleUpdate" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isLabel
//                 label={"Role Designation"}
//                 data={getAttributeList?.empRole}
//                 value={updateDepartment}
//                 onChange={handleAttributeUpdate}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 name={"editbranch"}
//                 isLabel
//                 label={"Role Designation"}
//                 sx={{ colors: "white" }}
//                 size={"small"}
//                 value={attributeUpdate}
//                 onChange={(e) => setAttributeUpdate(e.target.value)}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box>
//                   <TouchButton
//                     text={"Update"}
//                     onClick={handleUpdateAttribute}
//                   />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "deptDeletion" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isLabel
//                 label={"Departments"}
//                 data={getAttributeList?.department}
//                 value={updateDepartment}
//                 onChange={handleAttributeUpdate}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 name={"deletebranch"}
//                 isLabel
//                 label={"Delete Departments"}
//                 sx={{ colors: "white" }}
//                 size={"small"}
//                 value={attributeUpdate}
//                 onChange={(e) => setAttributeUpdate(e.target.value)}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box>
//                   <TouchButton
//                     text={"Delete"}
//                     onClick={handleAttributeDelete}
//                   />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "desgDeletion" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isLabel
//                 label={"Designation"}
//                 data={getAttributeList?.designation}
//                 value={updateDepartment}
//                 onChange={handleAttributeUpdate}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 name={"deletebranch"}
//                 isLabel
//                 label={"Delete Designation"}
//                 sx={{ colors: "white" }}
//                 size={"small"}
//                 value={attributeUpdate}
//                 onChange={(e) => setAttributeUpdate(e.target.value)}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box>
//                   <TouchButton
//                     text={"Delete"}
//                     onClick={handleAttributeDelete}
//                   />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "roleDeletion" && (
//           <Grid container spacing={2}>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <DropDown
//                 isLabel
//                 label={"Roles"}
//                 data={getAttributeList?.empRole}
//                 value={updateDepartment}
//                 onChange={handleAttributeUpdate}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <InputComponent
//                 name={"deletebranch"}
//                 isLabel
//                 label={"Delete Roles"}
//                 sx={{ colors: "white" }}
//                 size={"small"}
//                 value={attributeUpdate}
//                 onChange={(e) => setAttributeUpdate(e.target.value)}
//               />
//             </Grid>
//             <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   flexWrap: "wrap",
//                   zIndex: 55555,
//                 }}
//               >
//                 <TouchButton text={"Cancel"} error onClick={onClose} />
//                 <Box>
//                   <TouchButton
//                     text={"Delete"}
//                     onClick={handleAttributeDelete}
//                   />
//                 </Box>
//               </Box>
//             </Grid>
//           </Grid>
//         )}
//         {selectedProp === "confirmation_modal" && (
//           <>
//             <Box
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 flexWrap: "wrap",
//                 padding: "15px",
//               }}
//             >
//               <TouchButton
//                 text={"Cancel"}
//                 error
//                 onClick={onClose}
//                 size={"small"}
//               />
//               <TouchButton text={"Confirm"} size={"small"} onClick={onSubmit} />
//             </Box>
//           </>
//         )}
//         {selectedProp === "auction_winner_details" && (
//           <>
//             <Box
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 flexWrap: "wrap",
//                 padding: "9px",
//               }}
//             >
//               <TouchButton
//                 text={"Reject"}
//                 error
//                 onClick={rejectSubmit}
//                 size={"small"}
//               />
//               <TouchButton
//                 text={"Approved"}
//                 size={"small"}
//                 onClick={onSubmit}
//               />
//             </Box>
//           </>
//         )}
//       </Card>
//     </Modal>
//     </>
//   );
// };

// export default ModalComponent;

import { Box, Card, Dialog, Grid, Modal, Typography } from "@mui/material";
import React, { Fragment, useEffect, useState } from "react";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import { background_color, font_color, text_color } from "../utills/style";
import TouchButton from "./Buttons/TouchButton";
import { instance } from "../utills/instance";
import DateComponent from "./DateComponent";
import TextAreaComponent from "./TextAreaComponent";
import TableComponent from "./TableComponent";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";
import Helpers from "../utills/Helpers";
import { useDispatch, useSelector } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
  updateDynamicResource,
} from "../redux/resourceSlice";
import Loader from "./loader/Loader";
import { RiDeleteBin6Line } from "react-icons/ri";
import { BsFillPlusCircleFill } from "react-icons/bs";
import local from "../utills/LocalDatabase";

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
          application.chit_id?.toLowerCase() === selectedChitId?.toLowerCase()
      );
      const applicantOptions = filteredApplications.map(
        (application, index) => ({
          id: index,
          name: application.full_name,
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
      }));
    }
    if (name === "full_name") {
      const selectedChitId = transferQuery.chit_id;
      const selectedApplicantName = value;

      if (!selectedChitId) {
        setTransferQuery((prev) => ({
          ...prev,
          full_name: selectedApplicantName,
        }));
        return;
      }
      const filteredApplication = applications.find(
        (application) =>
          application.chit_id?.toLowerCase() ===
            selectedChitId?.toLowerCase() &&
          application.full_name?.toLowerCase() ===
            selectedApplicantName?.toLowerCase()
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
        const latestPaidInstallment = filteredApplication?.installment_dues
          ?.filter((item) => {
            if (item?.ins_paid === "paid") {
              const isTransferred = transferedData?.data?.data?.some(
                (transferItem) =>
                  transferItem.latest_paid_insNo === item.ins_no &&
                  transferItem.is_transfered_member === true
              );
              return !isTransferred;
            }
            return false;
          })
          ?.sort((a, b) => b.ins_no - a.ins_no)
          ?.shift();

        const duration =
          filteredApplication?.installment_dues?.length > 0
            ? filteredApplication?.installment_dues?.length - 1
            : 0;
        setTransferQuery((prev) => ({
          ...prev,
          full_name: selectedApplicantName,
          applicant_id: filteredApplication?.applicant_id,
          lot_no: filteredApplication?.lot_no,
          amount: chitAmount,
          duration: duration,
          received_amount: receivedAmount,
          remaining_amount: remainingAmount,
          installment_due:
            filteredApplication?.installment_dues?.[0]?.ins_due || 0,
          latest_paid_insNo: latestPaidInstallment?.ins_no,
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
          application.chit_id?.toLowerCase() === selectedChitId?.toLowerCase()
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
              selectedMember.name.split(" (")[1]?.replace(")", "")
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
          console.log("remainingAmount===", remainingAmount);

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
            latest_paid_insNo: latestPaidIns?.ins_no ?? "NIL",
          }));
        }
      }
    }
  };

  console.log(removalQuery, "removalQuery");
  const handleRemovalSubmit = async () => {
    if (
      !removalQuery.chit_id ||
      !removalQuery.full_name ||
      !removalQuery.amount ||
      !removalQuery.received_amount ||
      !removalQuery.remaining_amount ||
      !removalQuery.applicant_id ||
      !removalQuery.duration ||
      !removalQuery.lot_no ||
      !removalQuery.removal_reason
    ) {
      toast.error("fill all the fields!");
    } else {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "removeApplication",
          customHeader: {
            "Content-Type": "application/json",
          },
          data: removalQuery,
          successMessage: "Removal created successfully",
          errorMessage: "Failed to create Removal",
        })
      );
      if (response.payload.status === 200) {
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
      !transferQuery.chit_id ||
      !transferQuery.installment_due ||
      !transferQuery.lot_no ||
      !transferQuery.received_amount ||
      !transferQuery.remaining_amount ||
      !transferQuery.amount ||
      !transferQuery.full_name ||
      !transferQuery.duration
    ) {
      toast.error("fill all the fields!");
    } else {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createTransfer",
          customHeader: {
            "Content-Type": "application/json",
          },
          data: transferQuery,
          successMessage: "Transfer created successfully",
          errorMessage: "Failed to create transfer",
        })
      );
      if (response.payload.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllTransferedApplications" })
        );
        setTransferQuery({ chit_id: "", full_name: "" });
        onClose(false);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "amount") {
      setConvertAmount(value);
    } else {
      setSeriesCreation({ ...seriesCreation, [name]: value });
    }
  };

  const StringToNumberic = (e) => {
    const { value, name } = e.target;
    if (name !== "chit_id") return;
    if (/\s/.test(value)) return;
    if (value === "") {
      setSeriesCreation({ ...seriesCreation, chit_id: "" });
      setConvertAmount(0);
      return;
    }

    const alphabets = value.match(/[a-zA-Z]/g) || [];
    if (alphabets.length > 1) return;
    setSeriesCreation({ ...seriesCreation, chit_id: value });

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
      updated_by: role,
      is_group_fee: true,
      is_transferfee: true,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createGroup",
          data: updatedData,
          successMessage: "Group created Successfully",
          errorMessage: "Please fill all the mandatory fields!",
        })
      ).unwrap();
      if (response?.status === 200) {
        setSeriesCreation({
          chit_id: "",
          amount: "",
          monthly_due: "",
          member: "",
          duration_type: "",
          branch: "",
        });
        await dispatch(
          fetchDynamicResource({
            resourceType: "getGroups",
          })
        );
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
          group_id: selectedData?.group_id,
          data: {
            is_admin_decision: true,
          },
          successMessage: "Admin approved successfully",
          errorMessage: "Failed to approve admin",
        })
      ).unwrap();
      if (response?.status === 200) {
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
      await dispatch(
        createDynamicResource({
          resourceType: "proposedGroups",
          data: proposedCreation,
          successMessage: "Proposed created successfully",
          errorMessage: "Failed to create branch",
        })
      ).unwrap();
      await dispatch(
        fetchDynamicResource({
          resourceType: "getAllProposedGroups",
        })
      ).unwrap();
    } catch (error) {
      console.error("Error fetching proposed:", error);
    }
    onClose(false);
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
    fetchResourceType,
    successMessage,
    errorMessage
  ) => {
    const payload = {
      [entityType]: inputFields.map((field) => field.value),
      created_by: role,
    };

    try {
      await dispatch(
        createDynamicResource({
          resourceType,
          customHeader: { "Content-Type": "application/json" },
          data: payload,
          successMessage,
          errorMessage,
        })
      ).unwrap();

      await dispatch(
        fetchDynamicResource({
          resourceType: fetchResourceType,
        })
      ).unwrap();
    } catch (error) {
      console.error(`Error creating ${entityType}:`, error);
    }

    setInputFields([{ id: 1, value: "" }]);
    onClose(false);
  };

  const handleAddDepartments = () =>
    handleAddEntity(
      "department",
      "createEmployeeAttributes",
      "getAllEmployeeAttributes",
      "Department created successfully",
      "Failed to create department"
    );

  const handleAddDesignation = () =>
    handleAddEntity(
      "designation",
      "createEmployeeAttributes",
      "getAllEmployeeAttributes",
      "Designation created successfully",
      "Failed to create designation"
    );

  const handleAddRoles = () =>
    handleAddEntity(
      "emp_role",
      "createEmployeeAttributes",
      "getAllEmployeeAttributes",
      "Emp Roles created successfully",
      "Failed to create roles"
    );

  const handleBranchAdd = () =>
    handleAddEntity(
      "branches",
      "branchCreate",
      "getAllBranches",
      "Branch created successfully",
      "Failed to create branch"
    );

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
          branchId: branchId,
          customHeader: {
            "Content-Type": "application/json",
          },
          successMessage: "Branch updated successfully",
          errorMessage: "Failed to update branch",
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
      const response = await instance.delete(
        `deleteBranch?branch_id=${branchId}`
      );
      if (response?.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllBranches" })
        ).unwrap();
        onClose(false);
        toast.success(response, "Branch deleted successfully");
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
      await dispatch(
        updateDynamicResource({
          resourceType: "updateEmployeeAttributes",
          data: updated,
          id: departId,
          customHeader: {
            "Content-Type": "application/json",
          },
          successMessage: "Departments updated successfully",
          errorMessage: "Failed to update department",
        })
      ).unwrap();
      await dispatch(
        fetchDynamicResource({
          resourceType: "getAllEmployeeAttributes",
        })
      ).unwrap();
    } catch (error) {
      console.error("Error fetching branch:", error);
    }
    setAttributeUpdate("");
    onClose(false);
  };

  const handleAttributeDelete = async () => {
    try {
      const response = await instance.delete(
        `deleteEmployeeAttribute?attribute=${roles}&value=${updateDepartment}`
      );
      if (response?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllEmployeeAttributes",
          })
        ).unwrap();
        toast.success(response, " deleted successfully");
        onClose(false);
      }
    } catch (error) {
      toast.error(error, "Error deleting department:");
    }
  };

  const handleFirstRemoval = () => {
    alert("First Removal");
  };
  const handleFinalRemoval = () => {
    alert("Final Removal");
  };
  const getCancelText = (selectedProp, role) => {
    const suitRemoveProps  = selectedData ? Object.keys(selectedData).length : 0
    const specialCases = {
      auction_winner_details: "Rejected",
      suretyCreation: "ReConsider",
      seriesCretion: role === "Admin" ? "Reject" : "Cancel",
      suitRemovalCreation: suitRemoveProps === 0 ? "Cancel" : "Reject" ,
      
    };
    return specialCases[selectedProp] || "Cancel";
  };

  const getActionText = (selectedProp, role, selectedData) => {
    if (selectedProp === "seriesCretion")
      return role === "Admin" ? "Accept" : "Submit";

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

    return (
      {
        auction_winner_details: "Approve",
        confirmation_modal: "Confirm",
        suretyCreation: "Approve",
        chargeCreation: "Save",
        removalCreation: "Submit",
        proposedCreation: "Submit",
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
    selectedProp === "auction_winner_details"
      ? rejectSubmit
      : selectedProp === "transferCreation"
      ? handleCancelRequest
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
        suretyCreation: null,
        chargeCreation: null,
        removalCreation: null,
        proposedCreation: handleProposedGroup,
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
        suitRemovalCreation: handleRemovalSubmit
          ? handleFinalRemoval
          : handleFirstRemoval,
      }[selectedProp] || null
    );
  };

  const heightMapping = {
    branchCreation: "150px",
    desgCreation: "150px",
    deptCreation: "150px",
    roleCreation: "150px",
  };

  const customHeight = heightMapping[selectedProp] || height || "60vh";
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
              overflow: "auto",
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
                    value={selectedData?.ticket_id}
                    isLabel
                    label={"Ticket No"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.member_id}
                    isLabel
                    label={"Member Id"}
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
                    value={selectedData?.bid_amount}
                    isLabel
                    label={"Dividend"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.u_dividend_B_F}
                    isLabel
                    label={"U.Dividend B/F"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.dividend}
                    isLabel
                    label={"Net Dividend"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    value={selectedData?.u_dividend_B_F}
                    isLabel
                    label={"U.Dividend C/F"}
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
                    value={selectedData?.status}
                    isLabel
                    label={"Status"}
                    size={"small"}
                  />
                </Grid>
                {/* <Grid item xl={12} lg={12} md={12} sm={12} xs={12} sx={{  position:'sticky',
                  bottom:'0',background:'rgba(255, 255, 255, 0.13)', backdropFilter: "blur(10px)"}}>
              
            </Grid> */}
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
                  <DropDown
                    isSearch
                    isLabel
                    label={"Chit ID"}
                    data={local.Branch}
                    onChange={handleChange}
                    name={"branch"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DateComponent
                    isLabel
                    label={"Transaction Date"}
                    onChange={handleChange}
                    isSearch
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Main Type"}
                    data={local.mainType}
                    onChange={handleChange}
                    name={"branch"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Sub Types"}
                    data={local.chargesList}
                    onChange={handleChange}
                    name={"branch"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"GST"}
                    name={"gst"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"SGST"}
                    name={"sgst"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"CGST"}
                    name={"cgst"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"IGST"}
                    name={"igst"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Amount"}
                    name={"amount"}
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Install No"}
                    data={local.installList}
                    onChange={handleChange}
                    name={"branch"}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <TextAreaComponent
                    textAreaLabel={"Reason"}
                    name={"reason"}
                    size={"small"}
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
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <DropDown
                    isSearch
                    isLabel
                    label={"Branch"}
                    data={local.Branch}
                    onChange={handleChange}
                    name={"branch"}
                    value={selectedData?.branch || seriesCreation?.branch}
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    name={"chit_id"}
                    value={
                      selectedData?.chit_id ||
                      seriesCreation?.chit_id.toUpperCase()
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
                    value={selectedData?.amount || convertAmount}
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
                      selectedData?.monthly_due || seriesCreation?.monthly_due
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
                      seriesCreation?.duration_type
                    }
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <InputComponent
                    label={"Member"}
                    isLabel
                    size={"small"}
                    onChange={handleChange}
                    name={"member"}
                    number
                    value={selectedData?.member || seriesCreation?.member}
                  />
                </Grid>
              </Grid>
            )}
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
                    value={transferQuery?.amount || selectedData?.amount || ""}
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
                    value={
                      transferQuery?.received_amount ||
                      selectedData?.received_amount ||
                      ""
                    }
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
                    value={
                      transferQuery?.remaining_amount ||
                      selectedData?.remaining_amount ||
                      ""
                    }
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
                      transferQuery?.installment_due ||
                      selectedData?.installment_due ||
                      ""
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
                          transferQuery?.duration ||
                          selectedData?.duration ||
                          ""
                        }
                        disabled
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                      <InputComponent
                        size={"small"}
                        label={"Ins No"}
                        isLabel
                        name={"laattributeUpdate_paid_insNo"}
                        value={
                          selectedData?.latest_paid_insNo ??
                          transferQuery?.latest_paid_insNo ??
                          ""
                        }
                        disabled
                      />
                    </Grid>
                  </Grid>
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
                <h2
                  style={{
                    color: text_color,
                    fontSize: 18,
                    textAlign: "center",
                    marginLeft: 120,
                    padding: 5,
                    fontFamily: "garet",
                  }}
                >
                  Proposed Details
                </h2>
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
                    <InputComponent label={"Total"} isLabel size={"small"} />
                  </div>
                  {inputFields.map((field) => (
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
                        name={`branch-${field.id}`}
                        isLabel
                        label={"New Branch"}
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
                  {inputFields.map((field) => (
                    <div
                      key={field.id}
                      style={{
                        display: "flex",
                        gap: 8,
                        padding: "6px 0px",
                        alignItems: "center",
                      }}
                    >
                      <InputComponent
                        name={"department"}
                        isLabel
                        label={`New Department ${field.id}`}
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
                  {inputFields.map((field) => (
                    <div
                      key={field.id}
                      style={{
                        display: "flex",
                        gap: 8,
                        padding: "6px 0px",
                        alignItems: "center",
                      }}
                    >
                      <InputComponent
                        name={"designations"}
                        isLabel
                        label={`New Designations ${field.id}`}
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
                  {inputFields.map((field) => (
                    <div
                      key={field.id}
                      style={{
                        display: "flex",
                        gap: 8,
                        padding: "6px 0px",
                        alignItems: "center",
                      }}
                    >
                      <InputComponent
                        name={"emp_role"}
                        isLabel
                        label={`New Roles ${field.id}`}
                        sx={{ colors: "white" }}
                        size={"small"}
                        style={{ width: 300 }}
                        // value={department}
                        // onChange={handleDepartmentChange}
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
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              padding: "1rem 0px",
              marginTop: "1rem",
            }}
          >
            {getCancelText(selectedProp, role) && (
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
