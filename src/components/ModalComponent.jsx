import { Box, Card, Grid, Modal, Typography } from "@mui/material";
import React, { useState } from "react";
import TouchButton from "./Buttons/TouchButton";
import Cookies from "universal-cookie";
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
import { useOpeningBalForm } from "../hooks/modelForms/useOpeningBalForm.js";
import OpeiningBalanceForm from "./modelComponent/OpeningBalanceForm.jsx";
import { useAccountHeadForm } from "../hooks/modelForms/useAccountHeadForm.js";
import AccountHeaderForm from "./modelComponent/AccountHeaderForm.jsx";
import GroupedChequeForm from "./modelComponent/GroupedChequeForm.jsx";
import { useGroupedChequeForm } from "../hooks/modelForms/useGroupedChequeForm.js";
import BranchDetailView from "./modelComponent/BranchDetailView.jsx";
import DividendModalForm from "./modelComponent/DividendModalForm.jsx";
import { useDividendForm } from "../hooks/modelForms/useDividendForm.js";
import TextAreaComponent from "./TextAreaComponent.jsx";
import UserListForm from "./modelComponent/UserListForm.jsx";
import ForemanProfitForm from "./modelComponent/ForemanProfitForm.js";
import DividendProvided from "./modelComponent/DividendProvided.jsx";
import DividendRevokedForm from "./modelComponent/DividendRevokedForm.jsx";
import { useDividendRevokedForm } from "../hooks/modelForms/useDividendRevokedForm.js";
import RejectedForm from "./modelComponent/RejectedForm.jsx";
import AccountTransactionForm from "./modelComponent/AccountTransactionForm.jsx";
import AccountUpdateTransactionForm from "./modelComponent/AccountUpdateTransactionForm.jsx";
import CanvasserForm from "./modelComponent/CanvasserForm.jsx";
import { useCanvasserForm } from "../hooks/modelForms/useCanvasserForm.js";
import CollectionEditForm from "./modelComponent/CollectionEditForm.jsx";
import { useCollectionEditForm } from "../hooks/modelForms/useCollectionEditForm.js";
import CancelReceiptForm from "./modelComponent/CancelReceipt.jsx";
import { useCancelReceiptForm } from "../hooks/modelForms/useCancelReceiptForm.js";
import PrizeMoneyForm from "./modelComponent/PrizeMoneyForm.jsx";
import { usePrizeMoneyForm } from "../hooks/modelForms/usePrizeMoneyForm.js";

const ModalComponent = ({
  open,
  onClose,
  title,
  selectedData,
  onUpdated,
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
  onPreview,
  rocNum,
  setShowForm,
  action,
  label,
  previewPages,
  setShowPreview,
  winnerList,
  bankingList,
  onFinalApprove,
  isInput,
  onChange,
  state,
  name,
  error,
  getAllCheques,
  closeOnOutsideClick = true,
  onEdit,
}) => {
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const employee = cookies.get("emp_name");
  const employee_id = cookies.get("emp_id");
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const dashboardForm = useGroupForm({ onClose, role, selectedData });
  const bankForm = useBankForm({ onClose, dropDownData, role });
  const canvasserForm = useCanvasserForm({ onClose, role, selectedData });
  const collectionEditForm = useCollectionEditForm({
    onClose,
    role,
    selectedData,
    bankingList,
    dropDownData,
    setShowPreview,
    onUpdated,
    // sortedChit,
    // getLotList,
  });
  const cancelReceiptForm = useCancelReceiptForm({
    onClose,
    role,
    selectedData,
    dropDownData,
  });
  const transferForm = useTransferForm({
    onClose,
    applications,
    role,
    selectedData,
    dropDownData,
    winnerList,
  });
  const suitRemovalForm = useSuitRemovalForm({
    onClose,
    role,
    applications,
    onSubmit,
    selectedData,
    dropDownData,
    winnerList,
  });
  const dividendForm = useDividendForm({
    onClose,
    selectedData,
    applications,
    onSubmit,
    dropDownData,
  });
  const revokedDividendForm = useDividendRevokedForm({
    onClose,
    selectedData,
    dropDownData,
  });
  const chargeForm = useChargeForm({
    onClose,
    role,
    selectedData,
    applications,
    employee,
    employee_id,
  });
  const proposedForm = useProposedForm({ onClose, update });
  const paymentForm = usePaymentForm({
    onClose,
    selectedData,
    setShowForm,
    role,
    update,
    employee,
    dropDownData,
  });
  const prizeMoneyForm = usePrizeMoneyForm({
    onClose,
    selectedData,
    setShowForm,
    role,
    update,
    employee,
    dropDownData,
    onFinalApprove,
  });
  const mdApprovalForm = useMDApprovalForm({
    onClose,
    selectedData,
    setShowForm,
    label,
  });
  const brsForm = useBRSForm({
    onClose,
    selectedData,
    role,
    employee,
    employee_id,
    onPrint,
    onPreview,
    applications,
    rocNum,
  });
  const chargeColForm = useChargeColForm({
    onClose,
    selectedData,
    role,
    employee,
    employee_id,
    onPrint,
    onPreview,
    rocNum,
  });
  const branchForm = useBranchForm({
    onClose,
    dropDownData,
    role,
    selectedData,
  });
  const attributeForm = useAttributeForm({
    onClose,
    role,
    dropDownData,
    update,
    label,
  });
  const openingBalForm = useOpeningBalForm({
    setShowForm,
    selectedData,
    onClose,
    dropDownData,
  });
  const accountHeadForm = useAccountHeadForm({
    setShowForm,
    selectedData,
    onClose,
    dropDownData,
  });
  const groupedCheque = useGroupedChequeForm({
    employee,
    dropDownData,
    onClose,
  });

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
      }[selectedProp] || null
    );
  };

  const customHeight = height || "65vh";

  const pageBackgrounds = [
    "https://res.cloudinary.com/djceg0ozc/image/upload/v1726732215/rwcvoqn9o77rjqyo8mfl.png",
    "https://res.cloudinary.com/djceg0ozc/image/upload/v1726732326/gbhpfnaew18drqqnno4j.png",
    "https://res.cloudinary.com/djceg0ozc/image/upload/v1726732326/gbhpfnaew18drqqnno4j.png",
  ];

  let content = null;

  if (selectedProp === "seriesCretion") {
    content = (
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
        errors={dashboardForm.errorValidation}
      />
    );
  } else if (selectedProp === "canvasserCretion") {
    content = (
      <CanvasserForm
        values={canvasserForm.seriesCreation}
        customHeight={customHeight}
        selectedData={selectedData}
        role={role}
        isViewMode={canvasserForm.isViewMode}
        isDateLocked={canvasserForm.isDateLocked}
        onChange={canvasserForm.handleChange}
        onSubmit={canvasserForm.handleSubmit}
        onCancel={canvasserForm.handleClearForm}
        errors={canvasserForm.errorValidation}
      />
    );
  } else if (selectedProp === "collectionEditCretion") {
    content = (
      <CollectionEditForm
        values={collectionEditForm.collectionDetails}
        customHeight={customHeight}
        selectedData={selectedData}
        dropDownData={dropDownData}
        role={role}
        onChange={collectionEditForm.handleChange}
        onSubmit={collectionEditForm.handleSubmit}
        onCancel={collectionEditForm.handleClearForm}
        errors={collectionEditForm.errorValidation}
        bankingList={collectionEditForm.bankingList}
        sortedChit={collectionEditForm.sortedChit}
        getLotList={collectionEditForm.getLotList}
        // onUpdated={onUpdated}
      />
    );
  } else if (selectedProp === "cancelReceiptFrom") {
    content = (
      <CancelReceiptForm
        values={cancelReceiptForm.cancelReason}
        customHeight={customHeight}
        selectedData={selectedData}
        role={role}
        onChange={cancelReceiptForm.handleChange}
        onSubmit={cancelReceiptForm.handleSubmit}
        onCancel={cancelReceiptForm.handleClearForm}
        errors={cancelReceiptForm.errorValidation}
        onEdit={onEdit}
      />
    );
  } else if (selectedProp === "transferCreation") {
    content = (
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
        errors={transferForm.errorValidation}
        onFileChange={transferForm.handleFileChange}
      />
    );
  } else if (selectedProp === "suitRemovalCreation") {
    content = (
      <SuitRemovalForm
        values={suitRemovalForm.removalQuery}
        role={role}
        customHeight={customHeight}
        selectedData={selectedData}
        dropDownData={dropDownData}
        onChange={suitRemovalForm.handleRemovalChange}
        onSubmit={suitRemovalForm.handleFormSubmission}
        onFinalApprove={onFinalApprove}
        onCancel={suitRemovalForm.handleRemovalFormCancel}
        removalData={suitRemovalForm.removalData}
        errors={suitRemovalForm.errorValidation}
        onFileChange={suitRemovalForm.handleFileChange}
        bankDetails={bankingList}
        setShowForm={setShowForm}
        update={update}
        penalty={suitRemovalForm.penaltyDetails}
        updatePenalty={suitRemovalForm.updatePenaltyCharges}
        onChangePenalty={suitRemovalForm.handleUpdateChanges}
      />
    );
  } else if (selectedProp === "DividendCreation") {
    content = (
      <DividendModalForm
        values={dividendForm.dividendQuery}
        onFileChange={dividendForm.handleFileChange}
        onChange={dividendForm.handleDividentChange}
        onSubmit={dividendForm.handleGrandDivident}
        onCancel={dividendForm.handleResetDivident}
        errors={dividendForm.errorValidation}
        role={role}
        customHeight={customHeight}
        selectedData={selectedData}
      />
    );
  } else if (selectedProp === "RevokedDividendCreation") {
    content = (
      <DividendRevokedForm
        values={revokedDividendForm.revokedQuery}
        onChange={revokedDividendForm.handleRevokedDividendChange}
        onSubmit={revokedDividendForm.handleRevokedDividend}
        onCancel={revokedDividendForm.handleResetRevokedDivident}
        errors={revokedDividendForm.errorValidation}
        role={role}
        customHeight={customHeight}
        selectedData={selectedData}
        dropDownData={dropDownData}
      />
    );
  } else if (selectedProp === "auction_winner_details") {
    content = (
      <AuctionWinnerDetails
        selectedData={selectedData}
        customHeight={customHeight}
        onSubmit={onSubmit}
        onCancel={onClose}
        onReject={rejectSubmit}
        role={role}
        groupDetail={dropDownData}
      />
    );
  } else if (selectedProp === "auction_dividend_provided") {
    content = (
      <DividendProvided
        selectedData={selectedData}
        customHeight={customHeight}
        onSubmit={onSubmit}
        onCancel={onClose}
        onReject={rejectSubmit}
        role={role}
        groupDetail={dropDownData}
      />
    );
  } else if (selectedProp === "ForemanCreation") {
    content = (
      <ForemanProfitForm
        selectedData={selectedData}
        customHeight={customHeight}
        onSubmit={onSubmit}
        onCancel={onClose}
        role={role}
        onChange={onChange}
        state={state}
        name={name}
      />
    );
  } else if (selectedProp === "banking_details") {
    content = (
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
    );
  } else if (selectedProp === "PaymentEntryCreation") {
    content = (
      <PaymentForm
        values={paymentForm.paymentValue}
        customHeight={customHeight}
        Label={paymentForm.actionLabel}
        onChange={paymentForm.handlePaymentChanges}
        onSubmit={paymentForm.handleSubmit}
        onCancel={paymentForm.handlePaymentCancel}
        selectedData={selectedData}
        errors={paymentForm.errorValidation}
        role={role}
        bankDetails={bankingList}
        dropDownData={[dropDownData, paymentForm.getLotList]}
        chequeEntries={paymentForm.chequeEntries}
        noOfCheques={paymentForm.noOfCheques}
        handleNoOfChequesChange={paymentForm.handleNoOfChequesChange}
        handleChequeEntryChange={paymentForm.handleChequeEntryChange}
      />
    );
  } else if (selectedProp === "PrizeMoneyCreation") {
    content = (
      <PrizeMoneyForm
        customHeight={customHeight}
        onChange={prizeMoneyForm.handlePrizeMoneyChanges}
        onSubmit={prizeMoneyForm.handlePrizeMoneySubmit}
        onUpdate={prizeMoneyForm.handlePrizeUpdate}
        onCancel={prizeMoneyForm.handlePrizeMoneyCancel}
        selectedData={selectedData}
        errors={prizeMoneyForm.errorValidation}
        role={role}
        noOfPrizeMoney={prizeMoneyForm.noOfPrizeMoney}
        handleNoOfPrizeMoneyChange={prizeMoneyForm.handleNoOfPrizeMoneyChange}
        prizeMoneyEntries={prizeMoneyForm.prizeMoneyEntries}
        prizeMoneyLotLists={prizeMoneyForm.prizeMoneyLotLists}
        handlePrizeMoneyEntryChange={prizeMoneyForm.handlePrizeMoneyEntryChange}
        sortedChit={prizeMoneyForm.sortedChit}
        pendingDues={prizeMoneyForm.pendingDues}
        onFinalApprove={prizeMoneyForm.handleFinalApprove}
        adjustmentDate={prizeMoneyForm.adjustmentDate}
        onAdjustmentDateChange={prizeMoneyForm.handleAdjustmentDateChange}
        isChitHolderApproved={prizeMoneyForm.isChitHolderApproved}
      />
    );
  } else if (selectedProp === "BRSChargeCreation") {
    content = (
      <BRSForm
        values={brsForm.chequeValues}
        onChange={brsForm.handleChangeCheque}
        onSubmit={brsForm.handleSubmit}
        onCancel={brsForm.handleCancel}
        sms={brsForm.handleSendSMS}
        label={brsForm.actionLabel}
        customHeight={customHeight}
        selectedData={selectedData}
        selectedBranch={applications}
        dropDownData={dropDownData}
        errors={brsForm.errorValidation}
        print={onPrint}
        preview={onPreview}
        bankDetails={bankingList}
        getAllCheques={getAllCheques}
        rocNum={rocNum}
        onEdit={onEdit}
        isDues={brsForm.isDues}
      />
    );
  } else if (selectedProp === "GroupedChitCreation") {
    content = (
      <GroupedChequeForm
        values={groupedCheque.groupedChitDetails}
        onChange={groupedCheque.handleGroupedChitchange}
        onFileChange={groupedCheque.handleFileChange}
        onSubmit={groupedCheque.handleGroupedChitSave}
        onCancel={groupedCheque.handleCancelGroupedChit}
        customHeight={customHeight}
        selectedData={selectedData}
        dropDownData={dropDownData}
        errors={groupedCheque.errorValidation}
        role={employee}
      />
    );
  } else if (selectedProp === "paymentChargeCreation") {
    content = (
      <ChargeColForm
        values={chargeColForm.collectionValues}
        onChange={chargeColForm.handleChargeColChange}
        onSubmit={chargeColForm.handleSubmit}
        onCancel={chargeColForm.handleClearChargeCol}
        label={chargeColForm.actionLabel}
        selectedData={selectedData}
        customHeight={customHeight}
        role={employee}
        print={onPrint}
        preview={onPreview}
        sms={chargeColForm.handleSendSMS}
        errors={chargeColForm.errorValidation}
        bankDetails={bankingList}
        rocNum={rocNum}
        isDues={chargeColForm.isDues}
        onEdit={onEdit}
      />
    );
  } else if (selectedProp === "userCreation") {
    content = <UserListForm selectedData={selectedData} onClose={onClose} />;
  } else if (selectedProp === "ceo_consent_form") {
    content = (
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
        errors={mdApprovalForm.errorValidation}
        label={label}
        role={role}
      />
    );
  } else if (selectedProp === "branchCrudOperations") {
    content = (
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
    );
  } else if (selectedProp === "branchDetailsForm") {
    content = (
      <BranchDetailView
        selectedData={selectedData}
        dropDownData={dropDownData}
        values={branchForm.inputFields}
        bankFields={branchForm.bankFields}
        customHeight={customHeight}
        onAdd={branchForm.addBankField}
        onCancel={branchForm.resetForm}
        onRemove={branchForm.deleteBankField}
        onSubmitForm={branchForm.onSubmitForm}
        updateBankField={branchForm.updateBankField}
        onSelectBranch={branchForm.selectBranch}
        setEditedIndex={branchForm.setEditedIndex}
        editedIndex={branchForm.editedIndex}
        addNewbank={branchForm.addNewbank}
      />
    );
  } else if (selectedProp === "AttributeCurdOperation") {
    content = (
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
    );
  } else if (selectedProp === "ChargeFormCreation") {
    content = (
      <ChargeForm
        values={chargeForm.paymentValue}
        lotList={chargeForm.lotList}
        getAllChits={selectedData?.[0]}
        customHeight={customHeight}
        onChange={chargeForm.handlePaymentChanges}
        onSubmit={chargeForm.handleChargeSubmit}
        onDelete={chargeForm.handleRemoveCharge}
        onCancel={chargeForm.handleCancel}
        errors={chargeForm.errorValidation}
        selectedData={selectedData}
      />
    );
  } else if (selectedProp === "proposedCreation") {
    content = (
      <ProposedForm
        values={proposedForm.proposedValue}
        onChange={proposedForm.handleProposedChanges}
        onSubmit={proposedForm.handleProposedGroup}
        onCancel={proposedForm.handleCancelproposed}
        selectedData={selectedData}
        customHeight={customHeight}
        errors={proposedForm.errorValidation}
      />
    );
  } else if (selectedProp === "rejected_confirmation") {
    content = (
      <RejectedForm
        values={state}
        onChange={onChange}
        onSubmit={onSubmit}
        onCancel={onClose}
        selectedData={dropDownData}
        customHeight={customHeight}
        errors={error}
      />
    );
  } else if (
    selectedProp === "bid_confirmation_modal" ||
    selectedProp === "confirmation_modal"
  ) {
    content = (
      <>
        {isInput && (
          <TextAreaComponent
            name={name}
            size={"small"}
            value={state}
            onChange={onChange}
            style={{
              height: "100px",
              maxHeight: "250px",
            }}
            error={error}
          />
        )}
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
      </>
    );
  } else if (selectedProp === "preview_ledger_docs") {
    content = (
      <>
        <div className="chit-preview-container">
          <div
            className="preview-page-wrapper"
            style={{
              backgroundImage: `url(${pageBackgrounds[currentPageIndex]})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center",
              width: "1840px",
              height: "893px",
            }}
          >
            <div
              dangerouslySetInnerHTML={{
                __html: previewPages[currentPageIndex],
              }}
            />
          </div>

          <div className="preview-controls">
            <button
              onClick={() =>
                setCurrentPageIndex((prev) => Math.max(prev - 1, 0))
              }
              disabled={currentPageIndex === 0}
            >
              ← Previous
            </button>

            <span className="page-indicator">
              Page {currentPageIndex + 1} of {previewPages.length}
            </span>

            <button
              onClick={() =>
                setCurrentPageIndex((prev) =>
                  Math.min(prev + 1, previewPages.length - 1),
                )
              }
              disabled={currentPageIndex === previewPages.length - 1}
            >
              Next →
            </button>
          </div>

          <button onClick={() => setShowPreview(false)} className="close-btn">
            X
          </button>

          <style jsx>{`
            .chit-preview-container {
              padding: 20px;
              background: #ffffffff;
              font-family: Arial, sans-serif;
              max-width: 100%;
              overflow-x: hidden;
            }

            .preview-page-wrapper {
              width: 1836px;
              height: 385px;
              position: relative;
              margin: 0 auto;
              background-color: #fff;
              border: 1px solid #ccc;
              background-repeat: no-repeat;
              background-size: cover;
              background-position: center;
            }

            @media (max-width: 1900px) {
              .preview-page-wrapper {
                transform: scale(0.5);
                transform-origin: top center;
                left: -432px;
              }
            }

            .preview-controls {
              display: flex;
              justify-content: center;
              align-items: center;
              gap: 20px;
              margin: 20px 0;
              position: relative;
              top: -400px;
            }

            .preview-controls button {
              padding: 8px 16px;
              font-size: 14px;
              cursor: pointer;
            }

            .preview-controls button:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }

            .page-indicator {
              font-weight: bold;
              min-width: 120px;
              text-align: center;
            }

            .close-btn {
              right: 10px;
              top: 33px;
              display: block;
              margin: 20px auto;
              padding: 10px 20px;
              background: #e74c3c;
              color: white;
              border: none;
              border-radius: 4px;
              cursor: pointer;
              position: absolute;
            }

            .close-btn:hover {
              background: #c0392b;
            }

            @media print {
              .preview-controls,
              .close-btn {
                display: none !important;
              }
              .preview-page-wrapper {
                transform: none !important;
                width: 1836px !important;
                height: 892px !important;
                box-shadow: none;
              }
            }
          `}</style>
        </div>
      </>
    );
  } else if (selectedProp === "openingBalanceCreation") {
    content = (
      <>
        <OpeiningBalanceForm
          values={openingBalForm.balanceValues}
          errors={openingBalForm.errorValidation}
          onChange={openingBalForm.handleFormChange}
          onSubmit={openingBalForm.handleCreateOpeningBal}
          onCancel={openingBalForm.handleClearForm}
          selectedData={selectedData}
          dropDownData={dropDownData}
          customHeight={customHeight}
        />
      </>
    );
  } else if (selectedProp === "AccountsHeaderCreation") {
    content = (
      <>
        <AccountHeaderForm
          values={accountHeadForm.accountingValues}
          errors={accountHeadForm.errorValidation}
          onChange={accountHeadForm.handleFormChange}
          onSubmit={accountHeadForm.CreateAccountingHead}
          onCancel={accountHeadForm.handleClearForm}
          selectedData={selectedData}
          dropDownData={dropDownData}
          customHeight={customHeight}
          selectedDocuments={accountHeadForm.selectedDocuments}
        />
      </>
    );
  } else if (selectedProp === "add_transaction_details") {
    content = (
      <>
        <AccountTransactionForm
          values={state}
          errors={error}
          onChange={onChange}
          onSubmit={onSubmit}
          onCancel={onClose}
          dropDownData={dropDownData}
          customHeight={customHeight}
        />
      </>
    );
  } else if (selectedProp === "update_transaction_details") {
    content = (
      <>
        <AccountUpdateTransactionForm
          values={state}
          errors={error}
          onChange={onChange}
          onSubmit={onSubmit}
          onCancel={onClose}
          dropDownData={dropDownData}
          customHeight={customHeight}
          selectedData={selectedData}
        />
      </>
    );
  } else {
    content = <div>No form available</div>;
  }

  return (
    <>
      <Modal
        open={open}
        // onClose={onClose}
        onClose={(event, reason) => {
          if (!closeOnOutsideClick && reason === "backdropClick") {
            return;
          }
          onClose?.();
        }}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          "& .css-i9fmh8-MuiBackdrop-root-MuiModal-backdrop": {
            backgroundColor: "rgba(0, 10, 73, 0.70)",
          },
          "& .css-919eu4": {
            backgroundColor: "rgba(0, 10, 73, 0.70)",
          },
        }}
      >
        <Card
          sx={{
            background: background_color,
            backdropFilter: "blur(10px)",
            width: width,
            // height: height || "550px",
            // height: customHeight,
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
          {content}
        </Card>
      </Modal>
    </>
  );
};

export default ModalComponent;
