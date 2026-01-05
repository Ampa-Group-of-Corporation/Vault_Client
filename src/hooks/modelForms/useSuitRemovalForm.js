import { useEffect, useState } from "react";
import Helpers from "../../utills/Helpers";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";

export function useSuitRemovalForm({
  onClose,
  role,
  applications,
  selectedData,
  onSubmit,
  dropDownData,
  winnerList,
}) {
  const initialSuitRemovalDetails = {
    chit_id: "",
    full_name: "",
    amount: "",
    received_amount: "",
    remaining_amount: "",
    applicant_id: "",
    latest_paid_insNo: "",
    duration: "",
    remaining_duration: "",
    lot_no: "",
    removal_reason: "",
  };
  const [removalQuery, setRemovalQuery] = useState(initialSuitRemovalDetails);
  const [removalData, setRemovalData] = useState([]);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

  function removeName(str) {
    return str.split("(")[0].trim();
  }

  // const handleRemovalChange = (e) => {
  //   const { name, value } = e.target;

  //   setErrorValidation((prevErrors) => {
  //     const updatedErrors = { ...prevErrors };
  //     if (value && value.toString().trim() !== "") {
  //       delete updatedErrors[name];
  //     }
  //     return updatedErrors;
  //   });

  //   setRemovalQuery((prev) => ({
  //     ...prev,
  //     [name]: value,
  //   }));

  //   if (name === "chit_id") {
  //     const selectedChitId = value;
  //     const filteredApplications = applications?.filter(
  //       (application) =>
  //         application.chit_id?.toLowerCase() ===
  //           selectedChitId?.toLowerCase() &&
  //         application.app_first_approval === true &&
  //         application.app_final_approval === true
  //     );

  //     const applicantOptions = filteredApplications?.map(
  //       (application, index) => ({
  //         id: index,
  //         name: `${application.full_name} (${application.lot_no})`,
  //       })
  //     );
  //     const winnerNamesSet = new Set(
  //       winnerList?.map((winner) => winner.full_name) || []
  //     );
  //     const winningApplicants = applicantOptions?.filter((applicant) => {
  //       const applicantName = removeName(applicant.name);
  //       return !winnerNamesSet.has(applicantName);
  //     });
  //     setRemovalData(winningApplicants);
  //     setRemovalQuery((prev) => ({
  //       ...prev,
  //       ...initialSuitRemovalDetails,
  //       chit_id: selectedChitId,
  //     }));
  //   }

  //   if (name === "full_name") {
  //     const selectedMember = removalData.find(
  //       (member) => member.name === value
  //     );

  //     if (selectedMember) {
  //       const filteredApplication = applications.find(
  //         (application) =>
  //           application.full_name === selectedMember.name.split(" (")[0] &&
  //           application.lot_no ===
  //             selectedMember.name.split(" (")[1]?.replace(")", "") &&
  //           application.app_first_approval === true &&
  //           application.app_final_approval === true
  //       );

  //       if (filteredApplication) {
  //         const chitAmount = Helpers.convertValue(filteredApplication.chit_id);
  //         const receivedAmount = filteredApplication?.installment_dues?.reduce(
  //           (sum, item) =>
  //             item.ins_paid === "paid"
  //               ? sum + (Number(item.ins_due) || 0)
  //               : sum,
  //           0
  //         );
  //         const remainingAmount = chitAmount - receivedAmount;
  //         const duration =
  //           filteredApplication?.installment_dues?.length === 0
  //             ? 0
  //             : filteredApplication?.installment_dues?.length - 1;
  //         const latestPaidIns = filteredApplication?.installment_dues
  //           ?.filter((item) => {
  //             if (item?.ins_paid === "paid") {
  //               const isTransferred = dropDownData[1]?.data?.data?.some(
  //                 (transferItem) =>
  //                   transferItem.latest_paid_insNo === item.ins_no
  //               );
  //               return !isTransferred;
  //             }
  //             return false;
  //           })
  //           ?.sort((a, b) => b.ins_no - a.ins_no)
  //           ?.shift();

  //         setRemovalQuery((prev) => ({
  //           ...prev,
  //           full_name: value,
  //           lot_no: filteredApplication.lot_no,
  //           amount: chitAmount,
  //           received_amount: receivedAmount,
  //           remaining_amount: remainingAmount,
  //           duration: duration,
  //           applicant_id: filteredApplication.applicant_id,
  //           latest_paid_insNo: latestPaidIns?.ins_no,
  //         }));
  //       }
  //     }
  //   }
  // };

  const handleRemovalChange = (e) => {
    const { name, value } = e.target;

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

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
      const winnerNamesSet = new Set(
        winnerList?.map((winner) => winner.full_name) || []
      );

      const winningApplicants = applicantOptions?.filter((applicant) => {
        const applicantName = removeName(applicant.name);
        return !winnerNamesSet.has(applicantName);
      });

      setRemovalData(winningApplicants);
      setRemovalQuery({
        ...initialSuitRemovalDetails,
        chit_id: selectedChitId,
      });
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
            application.app_final_approval === true &&
            application.is_auction_winner === true 
        );

        if (filteredApplication) {
          const chitAmount = Helpers.convertValue(filteredApplication.chit_id);

          const receivedAmount = filteredApplication?.installment_dues?.reduce(
            (sum, item) =>
              item.ins_paid === "paid"
                ? sum + (Number(item.ins_due) || 0)
                : sum,
            0
          );

          // const remainingAmount = chitAmount - receivedAmount;

          const remainingAmount = filteredApplication?.installment_dues?.reduce(
            (sum, item) =>
              item.ins_paid === "unpaid"
                ? sum + (Number(item.ins_due) || 0)
                : sum,
            0
          );

          const duration =
            filteredApplication?.installment_dues?.length === 0
              ? 0
              : filteredApplication?.installment_dues?.length - 1;

          const latestPaidIns = filteredApplication?.installment_dues
            ?.filter((item) => {
              if (item?.ins_paid === "paid") {
                const isTransferred = dropDownData[1]?.data?.data?.some(
                  (transferItem) =>
                    transferItem.latest_paid_insNo === item.ins_no
                );
                return !isTransferred;
              }
              return false;
            })
            ?.sort((a, b) => b.ins_no - a.ins_no)
            ?.shift();

          // ========== PENALTY CALCULATIONS ==========

          // 1. Penalty Amount = 1% of Chit Amount
          const penaltyAmount = Math.round(chitAmount * 0.01);

          // 2. GST Penalty = 18% of Penalty Amount
          const gstPenalty = Math.round(penaltyAmount * 0.18);

          // 3. Penalty Charges = Penalty Amount + GST Penalty
          const penaltyCharges = penaltyAmount + gstPenalty;

          // 4. Settlement Amount = Received Amount - Penalty Charges
          const settlementAmount = receivedAmount - penaltyCharges;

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
            penalty_amount: penaltyAmount,
            gst_penalty: gstPenalty,
            penalty_charges: penaltyCharges,
            settlement_amount: settlementAmount,
            remaining_duration: filteredApplication?.remaining_duration,
          }));
        }
      }
    }
  };

  const handleRemovalSubmit = async () => {
    const { isValid, errorValidation } =
      Helpers.validateAllFields(removalQuery);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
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
    } catch (e) {
      Helpers.notifyError(e);
    }
  };

  const handleFormSubmission = () => {
    const isDevRole = [
      "emp_id",
      "Associates-Suit & Recovery",
      "Assistant Manager-Suit & Recovery",
      "Senior Manager-Individual",
      "General Manager-Individual",
      "Senior Manager-Development",
    ].includes(role);

    if (isDevRole && !selectedData?.chit_id) {
      return handleRemovalSubmit();
    } else {
      return onSubmit();
    }
  };

  const handleRemovalFormCancel = () => {
    setRemovalQuery(initialSuitRemovalDetails);
    onClose();
    setErrorValidation({});
  };
  return {
    removalQuery,
    removalData,
    handleRemovalChange,
    handleFormSubmission,
    handleRemovalFormCancel,
    errorValidation,
  };
}
