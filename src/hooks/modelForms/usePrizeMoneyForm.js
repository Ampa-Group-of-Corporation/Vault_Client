import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  createDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useDispatch } from "react-redux";
import moment from "moment";

export function usePrizeMoneyForm({
  onClose,
  selectedData,
  role,
  dropDownData,
}) {
  const dispatch = useDispatch();
  const [noOfPrizeMoney, setNoOfPrizeMoney] = useState(1);
  const [prizeMoneyEntries, setPrizeMoneyEntries] = useState([
    {
      chit_id: "",
      lot_no: "",
      installments: [],
      settlement_amt: "",
    },
  ]);
  const [isChitHolderApproved, setIsChitHolderApproved] = useState(
    selectedData?.is_chit_holder_approved === true,
  );
  const [adjustmentDate, setAdjustmentDate] = useState(
    moment().format("YYYY-MM-DD"),
  );
  const [errorValidation, setErrorValidation] = useState({});
  const [prizeMoneyLotLists, setPrizeMoneyLotLists] = useState([]);
  const [pendingDues, setPendingDues] = useState({});

  const sortedChit = Array.isArray(dropDownData?.[1])
    ? dropDownData[1].map((item, idx) => ({
        id: idx + 1,
        name: item?.name,
      }))
    : [];

  const buildLotList = (chitId) => {
    const lotList = Array.isArray(dropDownData?.[0])
      ? dropDownData[0].filter(
          (dataItem) => String(dataItem?.chit_id) === String(chitId),
        )
      : [];

    return Array.from(
      new Map(
        lotList
          .filter(
            (dataItem) => dataItem?.lot_no && dataItem?.lot_no !== "MFC-00",
          )
          .map((dataItem) => {
            const lotNo = String(dataItem.lot_no);

            return [
              lotNo,
              {
                id: lotNo,
                name: `${dataItem?.full_name} (${lotNo})`,
              },
            ];
          }),
      ).values(),
    );
  };

  const buildInstallmentList = (chitId, lotNo) => {
    const selectedItem = Array.isArray(dropDownData?.[0])
      ? dropDownData[0].find(
          (dataItem) =>
            String(dataItem?.chit_id) === String(chitId) &&
            String(dataItem?.lot_no) === String(lotNo),
        )
      : null;

    const unpaidDues =
      selectedItem?.installment_dues?.filter(
        (dueItem) => dueItem?.ins_paid === "unpaid",
      ) || [];

    let installmentList = unpaidDues.map((dueItem) => ({
      id: String(dueItem?.ins_no),
      name: String(dueItem?.ins_no),
      ins_due: Number(dueItem?.ins_due || 0),
    }));

    installmentList.sort((a, b) => Number(a.id) - Number(b.id));

    if (selectedItem?.last_ins) {
      installmentList = installmentList.filter(
        (dueItem) => Number(dueItem.id) > Number(selectedItem.last_ins),
      );
    }

    return installmentList;
  };

  useEffect(() => {
    setIsChitHolderApproved(selectedData?.is_chit_holder_approved === true);
  }, [selectedData]);

  useEffect(() => {
    const receivers = selectedData?.payment_details?.receivers;

    if (Array.isArray(receivers) && receivers.length > 0) {
      const formattedEntries = receivers.map((item) => ({
        chit_id: item?.chit_id || "",
        lot_no: item?.lot_no || "",
        installments: Array.isArray(item?.ins_no)
          ? item.ins_no.map((ins) => String(ins))
          : [],
        settlement_amt: Number(item?.settlement_amt || 0),
      }));

      setPrizeMoneyEntries(formattedEntries);
      setNoOfPrizeMoney(formattedEntries.length);
      setAdjustmentDate(
        selectedData?.payment_details?.adjustment_date
          ? moment(selectedData.payment_details.adjustment_date).format(
              "YYYY-MM-DD",
            )
          : moment().format("YYYY-MM-DD"),
      );

      const lotLists = formattedEntries.map((entry) =>
        buildLotList(entry?.chit_id),
      );

      setPrizeMoneyLotLists(lotLists);

      const duesByIndex = {};
      formattedEntries.forEach((entry, index) => {
        duesByIndex[index] = buildInstallmentList(
          entry?.chit_id,
          entry?.lot_no,
        );
      });

      setPendingDues(duesByIndex);
    } else {
      setPrizeMoneyEntries([
        {
          chit_id: "",
          lot_no: "",
          installments: [],
          settlement_amt: "",
        },
      ]);

      setNoOfPrizeMoney(1);
      setPrizeMoneyLotLists([]);
      setPendingDues({});
      setAdjustmentDate("");
    }
  }, [selectedData, dropDownData]);

  const handleAdjustmentDateChange = (e) => {
    const value = e?.target?.value || "";
    setAdjustmentDate(value);
  };

  const handleNoOfPrizeMoneyChange = (e) => {
    const count = Number(e?.target?.value) || 0;

    if (count > 8) {
      toast.info("The maximum number of Prize Money Adjustments allowed is 8.");
      return;
    }

    setNoOfPrizeMoney(count);
    setPrizeMoneyEntries((prev) => {
      const previous = Array.isArray(prev) ? prev : [];

      if (count > previous.length) {
        const newEntries = Array.from(
          {
            length: count - previous.length,
          },
          () => ({
            chit_id: "",
            lot_no: "",
            installments: [],
            settlement_amt: "",
          }),
        );

        return [...previous, ...newEntries];
      }
      return previous.slice(0, count);
    });
  };

  function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }

  const handlePrizeMoneyEntryChange = (index, field, value) => {
    setPrizeMoneyEntries((prev) =>
      prev.map((item, i) => {
        if (i !== index) {
          return item;
        }

        if (field === "chit_id") {
          const filteredLotList = buildLotList(value);
          const sortedData = filteredLotList?.sort((a, b) => {
            const numA = Number(a.name.match(/MFC-(\d+)/)?.[1] || 0);
            const numB = Number(b.name.match(/MFC-(\d+)/)?.[1] || 0);
            return numA - numB;
          });
          console.log(filteredLotList, "filteredLotList-=-");
          setPrizeMoneyLotLists((prevLists) => {
            const updatedLists = Array.isArray(prevLists) ? [...prevLists] : [];
            updatedLists[index] = sortedData;
            return updatedLists;
          });

          setPendingDues((prev) => ({
            ...prev,
            [index]: [],
          }));

          return {
            ...item,
            chit_id: value,
            lot_no: "",
            installments: [],
            settlement_amt: "",
          };
        }

        if (field === "lot_no") {
          const rawValue = String(value);
          const selectedLotNo = removeId(rawValue);

          const installmentList = buildInstallmentList(
            item?.chit_id,
            selectedLotNo,
          );

          setPendingDues((prev) => ({
            ...prev,
            [index]: installmentList,
          }));

          return {
            ...item,
            lot_no: selectedLotNo,
            installments: [],
            settlement_amt: "",
          };
        }

        if (field === "installments") {
          const selectedInstallments = Array.isArray(value)
            ? value.map((ins) => String(ins))
            : value
              ? [String(value)]
              : [];

          const currentIndexDues = Array.isArray(pendingDues?.[index])
            ? pendingDues[index]
            : [];

          const totalSettlementAmount = selectedInstallments.reduce(
            (sum, installmentNo) => {
              const matchedDue = currentIndexDues.find(
                (dueItem) => String(dueItem?.id) === String(installmentNo),
              );

              return sum + Number(matchedDue?.ins_due || 0);
            },
            0,
          );

          return {
            ...item,
            installments: selectedInstallments,
            settlement_amt: totalSettlementAmount,
          };
        }

        return {
          ...item,
          [field]: value,
        };
      }),
    );
  };

  const handlePrizeMoneySubmit = async () => {
    const paymentType = prizeMoneyEntries
      .filter(
        (item) =>
          item?.chit_id &&
          item?.lot_no &&
          Array.isArray(item?.installments) &&
          item.installments.length > 0 &&
          Number(item?.settlement_amt) > 0,
      )
      .map((item) => ({
        applicant_id: selectedData?.applicant_id || "",
        chit_id: item?.chit_id || "",
        lot_no: item?.lot_no || "",
        settlement_amt: Number(item?.settlement_amt || 0),
        installments: (item?.installments || []).map((ins) => Number(ins)),
      }));

    const payload = {
      adjustment_date: adjustmentDate,
      mode_of_payment: "Chit Holder Adjustment",
      payment_type: paymentType,
    };
    const payingAmt = paymentType?.reduce(
      (acc, item) => acc + item.settlement_amt,
      0,
    );
    if (selectedData?.final_amount_to_pay < payingAmt) {
      toast.info("Paying amount exceeds the maximum payable amount.");
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "chitHolderAdjustment",
          params: {
            removal_applicant_id: selectedData?.applicant_id,
          },
          data: payload,
        }),
      );

      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllRemovedApplication",
          }),
        );

        handlePrizeMoneyCancel();
        return;
      }
    } catch (error) {
      console.error("CREATE ERROR:", error);
    }
  };

  const handlePrizeUpdate = async () => {
    const receivers = prizeMoneyEntries
      .filter(
        (item) =>
          item?.chit_id &&
          item?.lot_no &&
          Array.isArray(item?.installments) &&
          item.installments.length > 0 &&
          Number(item?.settlement_amt) > 0,
      )
      .map((item) => ({
        applicant_id: selectedData?.applicant_id || "",
        chit_id: item?.chit_id || "",
        lot_no: item?.lot_no || "",
        settlement_amt: Number(item?.settlement_amt || 0),
        ins_no: (item?.installments || []).map((ins) => Number(ins)),
        mode_of_payment: "Chit Holder Adjustment",
      }));

    if (!receivers.length) {
      toast.error(
        "Please select at least one valid Chit, Lot and Installment.",
      );

      return;
    }

    const payload = {
      adjustment_date: adjustmentDate,
      receivers,
    };

    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updatechitHolderAdjustment",
          params: {
            removal_applicant_id: selectedData?.applicant_id,
            id: selectedData?.id,
          },
          data: payload,
        }),
      );

      const status =
        response?.payload?.data?.status ?? response?.payload?.status;

      if (status === 200 || status === 201) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllRemovedApplication",
          }),
        );
        handlePrizeMoneyCancel();
        return;
      }
    } catch (error) {
      console.error("UPDATE ERROR:", error);
    }
  };

  const handleFinalApprove = async () => {
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "finalapproveChitHolderAdjustment",
          params: {
            removal_applicant_id: selectedData?.applicant_id,
          },
          data: {
            is_chit_holder_approved: true,
          },
        }),
      );

      const status =
        response?.payload?.data?.status ?? response?.payload?.status;

      if (status === 200 || status === 201) {
        setIsChitHolderApproved(true);
        onClose();
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllRemovedApplication",
          }),
        );
        return;
      }
    } catch (error) {
      console.error("FINAL APPROVE ERROR:", error);
    }
  };

  const handlePrizeMoneyCancel = () => {
    setPrizeMoneyEntries([]);
    setPrizeMoneyLotLists([]);
    setPendingDues({});
    setErrorValidation({});
    onClose();
  };

  return {
    handlePrizeMoneySubmit,
    handlePrizeMoneyCancel,
    handlePrizeMoneyChanges: () => {},
    handlePrizeUpdate,
    handleFinalApprove,
    isChitHolderApproved,
    errorValidation,
    sortedChit,
    noOfPrizeMoney,
    prizeMoneyEntries,
    prizeMoneyLotLists,
    pendingDues,
    handleNoOfPrizeMoneyChange,
    handlePrizeMoneyEntryChange,
    adjustmentDate,
    handleAdjustmentDateChange,
  };
}
