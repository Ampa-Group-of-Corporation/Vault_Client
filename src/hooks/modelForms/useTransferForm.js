import { useEffect, useState } from "react";
import Helpers from "../../utills/Helpers";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import { useDispatch } from "react-redux";

export function useTransferForm({
  onClose,
  role,
  applications,
  selectedData,
  dropDownData,
  winnerList,
}) {
  const initialtransferDetails = {
    chit_id: "",
    full_name: "",
    branch: "",
    lot_no: "",
    applicant_id: "",
    amount: "",
    received_amount: "",
    remaining_amount: "",
    installment_due: "",
    duration: "",
    latest_paid_insNo: "",
    transfer_reason: "",
    transfer_doc: "",
  };
  const [transferQuery, setTransferQuery] = useState(initialtransferDetails);
  const [applicantData, setApplicantData] = useState(null);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

  function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }

  const handleTransferChange = async (e) => {
    const { name, value } = e.target;

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    if (name === "chit_id") {
      const selectedChitId = value;

      const filteredApplications = applications?.filter(
        (application) =>
          application.chit_id?.toLowerCase() ===
            selectedChitId?.toLowerCase() &&
          application.app_status === "Final Level Approved",
      );
      const applicantOptions = filteredApplications.map(
        (application, index) => ({
          id: index,
          name: `${application.full_name} (${application?.lot_no})`,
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

      const filteredApplicants = sortedData.filter((item) => {
        const lot = removeId(item.name);
        const key = `${lot}::${value}`;
        return !winnerKeys.has(key);
      });

      setApplicantData(filteredApplicants);
      setTransferQuery((prev) => ({
        ...prev,
        ...initialtransferDetails,
        chit_id: selectedChitId,
      }));

      return;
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

      const filteredApplication = applications?.find(
        (application) =>
          application.chit_id?.toLowerCase() ===
            selectedChitId?.toLowerCase() &&
          application.lot_no?.toLowerCase() === code?.toLowerCase() &&
          application.app_status === "Final Level Approved",
      );
      console.log(filteredApplication, "filteredApplication-=-=");
      if (filteredApplication) {
        const chitId = filteredApplication?.chit_id || "";
        const chitAmount = chitId ? Helpers.convertValue(chitId) : 0;
        const lastIns = filteredApplication?.last_ins || 0;
        const openingBalance = filteredApplication?.installment_dues?.find(
          (inst) => inst.ins_no == lastIns,
        )?.opening_balance;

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

        const totalCollectedAmount = filteredApplication?.last_ins
          ? paidAmountWithAfterLastPaid +
            Number(openingBalance || 0) +
            partiallyPaidAmount +
            Number(nextInsAfterLastInsDividend || 0) +
            Number(fetchedExcess ?? 0)
          : fullyPaidAmount +
            partiallyPaidAmount +
            Number(nextInstallmentDividend || 0) +
            Number(fetchedExcess ?? 0);

        const remainingAmount = Number(chitAmount || 0) - totalCollectedAmount;

        const getLatestPaidInstallment = (key) => {
          const paidInstallments = filteredApplication?.installment_dues
            ?.filter(
              (item) =>
                item?.ins_paid === "paid" &&
                !dropDownData[1]?.data?.data?.some(
                  (transferItem) =>
                    transferItem.latest_paid_insNo === item[key] &&
                    transferItem.is_transfered_member,
                ),
            )
            ?.sort((a, b) => b[key] - a[key]);

          return paidInstallments?.length > 0
            ? paidInstallments[0]
            : { [key]: 0 };
        };

        const latestPaidInstallment = getLatestPaidInstallment("ins_no");
        const targetInsNo =
          filteredApplication?.last_ins &&
          latestPaidInstallment?.ins_no <= filteredApplication?.last_ins
            ? filteredApplication?.last_ins
            : latestPaidInstallment?.ins_no;

        const latestPaidIns = filteredApplication?.installment_dues?.find(
          (item) => item.ins_no === 1,
        )?.ins_actual_due;

        const duration = filteredApplication?.installment_dues?.length ?? 0;

        const originalDuration =
          duration > 0
            ? duration -
              (filteredApplication?.certain_app_fee === "yes" ? 1 : 0)
            : 0;

        setTransferQuery((prev) => ({
          ...prev,
          full_name: user_name,
          applicant_id: filteredApplication?.applicant_id,
          lot_no: filteredApplication?.lot_no,
          branch: filteredApplication?.branch,
          amount: chitAmount,
          duration: originalDuration,
          received_amount: totalCollectedAmount,
          remaining_amount: remainingAmount,
          installment_due: latestPaidIns,
          latest_paid_insNo: targetInsNo,
          transfer_reason: prev?.transfer_reason,
          created_by: role,
        }));
      } else {
        setTransferQuery((prev) => ({
          ...prev,
          full_name: value,
          applicant_id: "",
          lot_no: "",
          amount: "",
          branch: "",
          duration: "",
          received_amount: "",
          remaining_amount: "",
          installment_due: 0,
          latest_paid_insNo: "",
          transfer_reason: "",
        }));
      }

      return;
    }

    setTransferQuery((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (formType, key, file) => {
    const updateState = (setStateFunction) => {
      setStateFunction((prevData) => ({
        ...prevData,
        [key]: file || null,
      }));
    };

    if (formType === "transfer_doc") {
      updateState(setTransferQuery);

      if (file) {
        setErrorValidation((prevErrors) => {
          const updatedErrors = { ...prevErrors };
          delete updatedErrors[key];
          return updatedErrors;
        });
      }
    }
  };

  const transferSubmit = async () => {
    const { isValid, errorValidation } =
      Helpers.validateAllFields(transferQuery);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }

    const finalData = Helpers.createFormData(transferQuery);
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createTransfer",
          data: finalData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),
      );
      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllTransferedApplications",
          }),
        );
        setTransferQuery(initialtransferDetails);
        onClose();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleTransferApproved = async () => {
    const PostData = {
      updated_by: role,
      ...(role === "General Manager-Development"
        ? { transfer_first_approval: true }
        : role === "Senior Manager-Development"
          ? {
              transfer_final_approval: true,
            }
          : null),
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType:
            role === "General Manager-Development"
              ? "transferFirstApproval"
              : role === "Senior Manager-Development"
                ? "transferFinalApproval"
                : null,
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: PostData,
        }),
      );
      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllTransferedApplications",
          }),
        );
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllApplicationDetails",
          }),
        );
        onClose();
      } else {
        console.error("Failed to approve transfer");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleFormSubmission = () => {
    const isDevRole = [
      "Associates-Development",
      "Assistant Manager-Development",
      "General Manager-Development",
      "Senior Manager-Development",
    ].includes(role);

    if (isDevRole && !selectedData?.chit_id) {
      return transferSubmit();
    }

    if (
      role === "General Manager-Development" &&
      !selectedData?.transfer_first_approval
    ) {
      return handleTransferApproved();
    }

    if (
      role === "Senior Manager-Development" &&
      selectedData?.transfer_first_approval &&
      !selectedData?.transfer_final_approval
    ) {
      return handleTransferApproved();
    }
    onClose();
  };

  const handleTransferFormCancel = () => {
    setTransferQuery(initialtransferDetails);
    onClose();
    setErrorValidation({});
  };

  return {
    transferQuery,
    applicantData,
    handleTransferChange,
    handleFormSubmission,
    handleTransferFormCancel,
    handleFileChange,
    errorValidation,
  };
}
