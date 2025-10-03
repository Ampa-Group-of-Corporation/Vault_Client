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
import { useBranchForm } from "../hooks/modelForms/useBranchForm";
import { useAttributeForm } from "../hooks/modelForms/useAttributeForm.js";
import BranchForm from "./modelComponent/BranchForm";
import AttributeForm from "./modelComponent/AttributeForm";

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
  action,
  label,
}) => {
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const dashboardForm = useGroupForm({ onClose, role, selectedData });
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
  const mdApprovalForm = useMDApprovalForm({
    onClose,
    selectedData,
    setShowForm,
    label,
  });
  const brsForm = useBRSForm({ onClose, selectedData, role });
  const chargeColForm = useChargeColForm({ onClose, selectedData, role });
  const branchForm = useBranchForm({ onClose, dropDownData, role });
  const attributeForm = useAttributeForm({
    onClose,
    role,
    dropDownData,
    update,
    label,
  });
  const [chitId, setChitId] = useState("");
  const [chitDetails, setChitDetails] = useState(null);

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

  const [currentPage, setCurrentPage] = useState(0);

  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits")
  );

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

  const handleNextPage = () => {
    setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    setCurrentPage(currentPage - 1);
  };

  // const getCancelText = (selectedProp, role) => {
  //   const suitRemoveProps = selectedData ? Object.keys(selectedData).length : 0;
  //   const specialCases = {
  //     suretyCreation: "ReConsider",
  //   };
  //   return specialCases[selectedProp] ?? "Cancel";
  // };

  const getActionText = (selectedProp) => {
    return (
      {
        confirmation_modal: "Confirm",
        bid_confirmation_modal: "Yes",
      }[selectedProp] || ""
    );
  };

  const getActionHandler = (selectedProp, role, selectedData) => {
    return (
      {
        confirmation_modal: onSubmit,
        bid_confirmation_modal: onSubmit,
        // suretyCreation: null,
        // chargeCreation: handleProcessingFeesCollect,
      }[selectedProp] || null
    );
  };

  const customHeight = height || "60vh";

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
            width: width,
            height: height || "500px",
            padding: padding ? padding : "10px",
            overflowY: "scroll",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              width: "0",
            },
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
            }}
          >
            {text}
          </Typography>

          <>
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
                customHeight={customHeight}
              />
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
            {selectedProp === "auction_winner_details" && (
              <AuctionWinnerDetails
                selectedData={selectedData}
                customHeight={customHeight}
                onSubmit={onSubmit}
                onCancel={onClose}
                onReject={rejectSubmit}
                role={role}
              />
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
                selectedData={selectedData}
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
                role={role}
                print={onPrint}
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
            {selectedProp === "ceo_consent_form" && (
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
                customHeight={customHeight}
              />
            )}
            {selectedProp === "branchCrudOperations" && (
              <BranchForm
                values={branchForm.inputFields}
                dropDownData={dropDownData}
                branchUpdate={branchForm.branchUpdate}
                action={action}
                update={branchForm.update}
                onChange={branchForm.updateInputFieldValue}
                onAdd={branchForm.addInputField}
                onRemove={branchForm.removeInputField}
                onDelete={branchForm.deleteBranch}
                onUpdate={branchForm.updateBranch}
                onSelectBranch={branchForm.selectBranch}
                onUpdateBranch={branchForm.updateBranchNameInput}
                customHeight={customHeight}
                onCreate={branchForm.addBranch}
                onCancel={branchForm.resetForm}
              />
            )}
            {selectedProp === "AttributeCurdOperation" && (
              <AttributeForm
                values={attributeForm.inputFields}
                action={action}
                label={label}
                onAdd={attributeForm.addInputField}
                onRemove={attributeForm.removeInputField}
                onChange={attributeForm.updateInputFieldValue}
                onCreate={
                  label === "Departments"
                    ? attributeForm.addDepartments
                    : label === "Designations"
                    ? attributeForm.addDesignation
                    : attributeForm.addRoles
                }
                onSelectBranch={attributeForm.selectAttribute}
                onUpdate={attributeForm.handleAttributeUpdate}
                onDelete={attributeForm.handleAttributeDelete}
                onCancel={attributeForm.resetForm}
                dropDownData={dropDownData}
                onUpdateInputField={attributeForm.attributeUpdate}
                onUpdateAttribute={attributeForm.updateAttributeNameInput}
                update={attributeForm.updateDepartment}
              />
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
            {(selectedProp === "confirmation_modal" ||
              selectedProp === "bid_confirmation_modal") && (
              <Grid item xl={12}>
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
                  <TouchButton
                    text={"Cancel"}
                    error
                    onClick={onClose}
                    size="small"
                    touchStyle={{ padding: "6px 16px" }}
                  />
                  <TouchButton
                    success
                    variant="contained"
                    text={getActionText(selectedProp)}
                    onClick={getActionHandler(selectedProp)}
                    size="small"
                    touchStyle={{ padding: "6px 16px" }}
                  />
                </Box>
              </Grid>
            )}
          </>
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
