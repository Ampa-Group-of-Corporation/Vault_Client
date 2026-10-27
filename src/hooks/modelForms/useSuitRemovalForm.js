import { useEffect, useState } from "react";
import Helpers from "../../utills/Helpers";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import LocalDatabase from "../../utills/LocalDatabase";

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
    received_amount: 0,
    remaining_amount: "",
    applicant_id: "",
    latest_paid_insNo: "",
    duration: "",
    remaining_duration: "",
    lot_no: "",
    removal_reason: "",
    removal_doc: "",
    branch: "",
    penalty_percent: 1,
    penalty_amount: "",
    gst_penalty: "",
    penalty_charges: "",
    final_amount_to_pay: "",
  };
  const defaultPenalty = {
    penalty_percent: 1,
    penalty_amount: "",
    gst_penalty: "",
    penalty_charges: "",
    final_amount_to_pay: "",
  };
  const [removalQuery, setRemovalQuery] = useState(initialSuitRemovalDetails);
  const [penaltyDetails, setPenaltyDetails] = useState(defaultPenalty);
  const [removalData, setRemovalData] = useState([]);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

  function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }

  const handleRemovalChange = async (e) => {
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
          application.app_status === "Final Level Approved" &&
          application.is_auction_winner === false,
      );
      const applicantOptions = filteredApplications?.map(
        (application, index) => ({
          id: index,
          name: `${application.full_name} (${application.lot_no})`,
        }),
      );

      const sortedData = applicantOptions?.sort((a, b) => {
        const numA = Number(a.name.match(/MFC-(\d+)/)?.[1] || 0);
        const numB = Number(b.name.match(/MFC-(\d+)/)?.[1] || 0);

        return numA - numB;
      });

      const winnerKeys = new Set(
        winnerList?.map((w) => `${w.lot_no}::${w.chit_id}`) ?? [],
      );

      const filteredApplicants = sortedData?.filter((item) => {
        const lot = removeId(item.name);
        const key = `${lot}::${value}`;
        return !winnerKeys.has(key);
      });

      setRemovalData(filteredApplicants);
      setRemovalQuery({
        ...initialSuitRemovalDetails,
        chit_id: selectedChitId,
      });
    }

    if (name === "full_name") {
      const selectedChitId = removalQuery.chit_id;
      const selectedApplicantName = value;
      const user_name = selectedApplicantName.split("(")[0].trim();
      const code = selectedApplicantName.match(/\(([^)]+)\)/)?.[1] || "";

      if (!selectedChitId) {
        setRemovalQuery((prev) => ({
          ...prev,
          full_name: user_name,
        }));
        return;
      }

      const filteredApplication = applications?.find(
        (application) =>
          application.chit_id?.toLowerCase() ===
            selectedChitId?.toLowerCase() &&
          application.lot_no?.toLowerCase() === code?.toLowerCase() &&
          application.app_status === "Final Level Approved" &&
          application.is_auction_winner === false,
      );

      if (filteredApplication) {
        const chitAmount = Helpers.convertValue(filteredApplication.chit_id);
        // const receivedAmount = filteredApplication?.last_ins
        //   ? Number(filteredApplication?.opening_balance)
        //   : filteredApplication?.installment_dues?.reduce(
        //       (sum, item) =>
        //         item.ins_paid === "paid"
        //           ? sum + (Number(item.ins_due) || 0)
        //           : sum,
        //       0,
        //     );

        // const validInstallments =
        //   filteredApplication?.installment_dues?.filter(
        //     (inst) => inst.ins_no !== 0,
        //   ) || [];

        // const fullyPaidAmount = validInstallments.reduce(
        //   (total, inst) =>
        //     inst.ins_paid === "paid"
        //       ? total + Number(inst.ins_actual_due || 0)
        //       : total,
        //   0,
        // );

        // const partiallyPaidAmount = validInstallments.reduce((total, inst) => {
        //   if (
        //     inst.ins_paid !== "paid" &&
        //     Array.isArray(inst.partial_payment) &&
        //     inst.partial_payment.length > 0
        //   ) {
        //     return (
        //       total +
        //       inst.partial_payment.reduce(
        //         (sum, p) => sum + Number(p.amount_paid || 0),
        //         0,
        //       )
        //     );
        //   }
        //   return total;
        // }, 0);

        // const receivedAmount = filteredApplication?.last_ins
        //   ? Number(filteredApplication?.opening_balance)
        //   : fullyPaidAmount + partiallyPaidAmount;

        // const remainingAmount = Number(chitAmount || 0) - receivedAmount;

        const lastIns = filteredApplication?.last_ins || 0;
        const openingBalance = filteredApplication?.installment_dues?.find(
          (inst) => inst.ins_no == lastIns,
        )?.opening_balance;

        const validInstallments =
          filteredApplication?.installment_dues?.filter(
            (inst) => inst.ins_no !== 0,
          ) || [];

        const nextInstallment = [...validInstallments]
          .sort((a, b) => a.ins_no - b.ins_no)
          .find((inst) => inst.ins_paid !== "paid");

        const nextInstallmentDividend = nextInstallment?.ins_dividend || 0;

        const installmentsAfterLastPaidInstallment =
          filteredApplication?.installment_dues?.filter(
            (inst) => inst.ins_no !== 0 && inst.ins_no > lastIns,
          ) || [];

        let fetchedExcess = 0;

        if (filteredApplication?.applicant_id) {
          try {
            const excess = await dispatch(
              fetchDynamicResource({
                resourceType: "getApplicantExcess",
                params: { applicant_id: filteredApplication.applicant_id },
              }),
            ).unwrap();
            fetchedExcess = Number(excess?.data?.data?.excess_amount ?? 0);
          } catch (error) {
            console.error("Failed to fetch applicant excess:", error);
            fetchedExcess = 0;
          }
        }

        const nextInsAfterLastIns = [...installmentsAfterLastPaidInstallment]
          .sort((a, b) => a.ins_no - b.ins_no)
          .find((inst) => inst.ins_paid !== "paid");

        const nextInsAfterLastInsDividend =
          nextInsAfterLastIns?.ins_dividend || 0;

        const fullyPaidAmount = validInstallments.reduce(
          (total, inst) =>
            inst.ins_paid === "paid"
              ? total +
                Number(inst.ins_due || 0) +
                Number(inst.ins_dividend || 0)
              : total,
          0,
        );

        const paidAmountWithAfterLastPaid =
          installmentsAfterLastPaidInstallment.reduce(
            (total, inst) =>
              inst.ins_paid === "paid"
                ? total +
                  Number(inst.ins_due || 0) +
                  Number(inst.ins_dividend || 0)
                : total,
            0,
          );

        const partiallyPaidAmount = validInstallments.reduce((total, inst) => {
          if (
            inst.ins_paid !== "paid" &&
            Array.isArray(inst.partial_payment) &&
            inst.partial_payment.length > 0
          ) {
            return (
              total +
              inst.partial_payment.reduce(
                (sum, p) => sum + Number(p.amount_paid || 0),
                0,
              )
            );
          }
          return total;
        }, 0);

        const receivedAmount = filteredApplication?.last_ins
          ? paidAmountWithAfterLastPaid +
            Number(openingBalance || 0) +
            partiallyPaidAmount +
            Number(nextInsAfterLastInsDividend || 0) +
            Number(fetchedExcess ?? 0)
          : fullyPaidAmount +
            partiallyPaidAmount +
            Number(nextInstallmentDividend || 0) +
            Number(fetchedExcess ?? 0);

        const remainingAmount = Number(chitAmount || 0) - receivedAmount;

        const duration = filteredApplication?.installment_dues?.length ?? 0;

        const originalDuration =
          duration > 0
            ? duration -
              (filteredApplication?.certain_app_fee === "yes" ? 1 : 0)
            : 0;

        // const singleActualDue = filteredApplication?.installment_dues?.find(
        //   (item) => item.ins_no == 1,
        // )?.ins_actual_due;

        const latestPaidIns =
          filteredApplication?.installment_dues
            ?.filter((item) => {
              if (item?.ins_paid === "paid") {
                const isTransferred = dropDownData[1]?.data?.data?.some(
                  (transferItem) =>
                    transferItem.latest_paid_insNo === item.ins_no,
                );
                return !isTransferred;
              }
              return false;
            })
            ?.sort((a, b) => b.ins_no - a.ins_no)
            ?.shift() || 0;

        const installment_num =
          latestPaidIns == 0 ? latestPaidIns : latestPaidIns.ins_no;

        const remainingInstallments =
          filteredApplication?.last_ins &&
          installment_num <= filteredApplication?.last_ins
            ? originalDuration - filteredApplication.last_ins
            : originalDuration - installment_num;

        // const remainingAmount = remainingInstallments * singleActualDue;
        // ========== PENALTY CALCULATIONS ==========

        // 1. Penalty Amount = 1% of Chit Amount
        const penaltyAmount = Math.round(chitAmount * 0.01);

        // 2. GST Penalty = 18% of Penalty Amount
        const gstPenalty = Math.round(penaltyAmount * 0.18);

        // 3. Penalty Charges = Penalty Amount + GST Penalty
        const penaltyCharges = penaltyAmount + gstPenalty;

        // 4. Settlement Amount = Received Amount - Penalty Charges
        const settlementAmount = receivedAmount - Number(penaltyCharges);

        setRemovalQuery((prev) => ({
          ...prev,
          full_name: user_name,
          lot_no: filteredApplication.lot_no,
          amount: chitAmount,
          branch: filteredApplication?.branch,
          received_amount: Number(receivedAmount),
          remaining_amount: remainingAmount,
          duration: originalDuration,
          applicant_id: filteredApplication.applicant_id,
          latest_paid_insNo:
            filteredApplication?.last_ins &&
            installment_num <= filteredApplication?.last_ins
              ? filteredApplication?.last_ins
              : installment_num,
          penalty_percent: removalQuery.penalty_percent,
          penalty_amount: penaltyAmount,
          gst_penalty: gstPenalty,
          penalty_charges: penaltyCharges,
          final_amount_to_pay: settlementAmount,
          remaining_duration: remainingInstallments,
        }));
      }
    }
    if (name === "received_amount") {
      setRemovalQuery((prev) => ({
        ...prev,
        received_amount: Number(value),
        final_amount_to_pay: Number(value) - removalQuery.penalty_charges,
      }));
    }
  };

  useEffect(() => {
    if (selectedData) {
      setPenaltyDetails({
        penalty_percent: Number(selectedData.penalty_percent || 1),
        penalty_amount: Number(selectedData.penalty_amount || 0),
        gst_penalty: Number(selectedData.gst_penalty || 0),
        penalty_charges: Number(selectedData.penalty_charges || 0),
        final_amount_to_pay: Number(selectedData.final_amount_to_pay || 0),
      });
    }
  }, [selectedData]);

  const handleUpdateChanges = (e) => {
    const { name, value } = e.target;

    if (name === "penalty_percent") {
      if (value === 0) {
        setPenaltyDetails((prev) => ({
          ...prev,
          penalty_percent: 0,
          penalty_amount: 0,
          gst_penalty: 0,
          penalty_charges: 0,
          final_amount_to_pay: Number(selectedData?.received_amount || 0),
        }));
        return;
      }

      const penaltyAmount = Math.round(
        Number(selectedData?.amount || 0) * (value / 100),
      );

      const gstPenalty = Math.round(penaltyAmount * 0.18);
      const penaltyCharges = penaltyAmount + gstPenalty;
      const finalAmountToPay =
        Number(selectedData?.received_amount || 0) - penaltyCharges;

      setPenaltyDetails((prev) => ({
        ...prev,
        penalty_percent: value,
        penalty_amount: penaltyAmount,
        gst_penalty: gstPenalty,
        penalty_charges: penaltyCharges,
        final_amount_to_pay: finalAmountToPay,
      }));
    }
  };

  const updatePenaltyCharges = async () => {
    const payload = {
      ...penaltyDetails,
      penalty_percent: Number(penaltyDetails.penalty_percent),
      updated_by: role,
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updatePenaltyAmount",
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: payload,
        }),
      );
      if (response.payload.data.status === 200) {
        onClose();
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllRemovedApplication" }),
        );
        setPenaltyDetails(defaultPenalty);
      }
    } catch (e) {
      console.log(e, "Something went wrong");
    }
  };

  const handleFileChange = (formType, key, file) => {
    const updateState = (setStateFunction) => {
      setStateFunction((prevData) => ({
        ...prevData,
        [key]: file || null,
      }));
    };

    if (formType === "removal_doc") {
      updateState(setRemovalQuery);

      if (file) {
        setErrorValidation((prevErrors) => {
          const updatedErrors = { ...prevErrors };
          delete updatedErrors[key];
          return updatedErrors;
        });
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
    const finalData = Helpers.createFormData(removalQuery);
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "removeApplication",
          data: finalData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),
      );
      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllRemovedApplication" }),
        );
        setRemovalQuery({ chit_id: "", full_name: "" });
        onClose(false);
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };

  const handleFormSubmission = () => {
    if (LocalDatabase.development.includes(role) && !selectedData?.chit_id) {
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
    penaltyDetails,
    handleRemovalChange,
    handleFormSubmission,
    handleRemovalFormCancel,
    handleFileChange,
    handleUpdateChanges,
    updatePenaltyCharges,
    errorValidation,
  };
}
