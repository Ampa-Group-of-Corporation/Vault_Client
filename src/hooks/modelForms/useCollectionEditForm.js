import { useEffect, useState } from "react";
import Helpers from "../../utills/Helpers";
import {
  updateDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";
import moment from "moment";

export function useCollectionEditForm({
  onClose,
  role,
  selectedData,
  bankingList = [],
  dropDownData = [],
  onUpdated,
  //   sortedChit = [],
  getLotList = [],
  handleScroll,
  loading = false,
  itemsToShow,
  setShowPreview,
}) {
  const dispatch = useDispatch();
  const Cookie = new Cookies();

  const branch = Cookie.get("branch") || "";
  const emp_id = Cookie.get("emp_id") || "";

  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const getBrancheList = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  useEffect(() => {
    if (!getBrancheList) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getBrancheList]);

  const getInitialCollectionDetails = () => {
    const paymentType =
      selectedData?.payment_type ||
      selectedData?.property_advocate_charge_value?.payment_type ||
      selectedData?.incidental_charge_value?.payment_type ||
      selectedData?.partial_payment?.[0]?.payment_type ||
      {};

    return {
      ins_paid_date:
        selectedData?.ins_paid_date ||
        selectedData?.installments?.[0]?.ins_paid_date ||
        selectedData?.property_advocate_charge_value?.charge_paid_date ||
        selectedData?.incidental_charge_value?.charge_paid_date ||
        "",
      mode_of_payment:
        selectedData?.mode_of_payment ||
        selectedData?.property_advocate_charge_value?.mode_of_payment ||
        selectedData?.incidental_charge_value?.mode_of_payment ||
        selectedData?.partial_payment?.[0]?.mode_of_payment ||
        "",

      chit_id: "",
      lot_no: "",

      payment_type: {
        deposit_bank: paymentType?.deposit_bank || "",
        source_bank: paymentType?.source_bank || "",
        "cheque-trans_no": paymentType?.["cheque-trans_no"] || "",
        "cheque-trans_date": paymentType?.["cheque-trans_date"] || "",
        cheque_status: "Realized",
      },
    };
  };

  const [collectionDetails, setCollectionDetails] = useState(
    getInitialCollectionDetails(),
  );
  const [changedFields, setChangedFields] = useState({});

  const [errorValidation, setErrorValidation] = useState({});

  const editingId = selectedData?._id || selectedData?.id || null;

  const headOffice = ["mayiladuturai", "head office"].includes(
    branch?.toLowerCase(),
  );

  const allBankDetails = headOffice
    ? [
        ...new Map(
          getBrancheList?.branches
            ?.flatMap((b) => b.bank_details || [])
            .map((item) => [item.bank_account, item]),
        ).values(),
      ]
    : getBrancheList?.branches?.find((b) => b.branch === branch)
        ?.bank_details || [];

  const addDefaultDetails = getBrancheList?.branches
    ?.find((item) => item.branch === "Mayiladuturai")
    ?.bank_details?.find(
      (item) => item.account_type?.trim().toUpperCase() === "DEFAULT",
    );

  const defaultMerge = [addDefaultDetails, ...allBankDetails];

  const uniqueBanks = [
    ...new Map(
      (defaultMerge || [])
        .filter(Boolean)
        .filter((item) => item?.bank_account)
        .map((item) => [item.bank_account, item]),
    ).values(),
  ];

  const sortedChit = getAllChits?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.name,
    };
  });

  const bankList = uniqueBanks?.map((item, i) => ({
    id: `${i + 1}`,
    name: item.bank_account,
  }));

  useEffect(() => {
    if (!selectedData) {
      setCollectionDetails(getInitialCollectionDetails());
      setErrorValidation({});
      return;
    }
    const paymentType =
      selectedData?.payment_type ||
      selectedData?.property_advocate_charge_value?.payment_type ||
      selectedData?.incidental_charge_value?.payment_type ||
      selectedData?.partial_payment?.[0]?.payment_type ||
      {};

    setCollectionDetails({
      ins_paid_date:
        selectedData?.ins_paid_date ||
        selectedData?.installments?.[0]?.ins_paid_date ||
        selectedData?.property_advocate_charge_value?.charge_paid_date ||
        selectedData?.incidental_charge_value?.charge_paid_date ||
        "",
      mode_of_payment:
        selectedData?.mode_of_payment ||
        selectedData?.property_advocate_charge_value?.mode_of_payment ||
        selectedData?.incidental_charge_value?.mode_of_payment ||
        selectedData?.partial_payment?.[0]?.mode_of_payment ||
        "",
      chit_id: selectedData?.chit_id || "",
      lot_no: selectedData?.lot_no || "",
      payment_type: {
        deposit_bank: paymentType?.deposit_bank || "",
        source_bank: paymentType?.source_bank || "",
        "cheque-trans_no": paymentType?.["cheque-trans_no"] || "",
        "cheque-trans_date": paymentType?.["cheque-trans_date"] || "",
        cheque_status: "Realized",
      },
    });

    setErrorValidation({});
  }, [selectedData]);

  //   const handleChange = (e) => {
  //     const { name, value } = e.target;

  //     setCollectionDetails((prev) => {
  //       if (name.startsWith("payment_type.")) {
  //         const childName = name.replace("payment_type.", "");

  //         return {
  //           ...prev,
  //           payment_type: {
  //             ...(prev.payment_type || {}),
  //             [childName]: value,
  //           },
  //         };
  //       }

  //       return {
  //         ...prev,
  //         [name]: value,
  //       };
  //     });

  //     setErrorValidation((prevErrors) => {
  //       const updatedErrors = { ...prevErrors };

  //       if (
  //         value !== undefined &&
  //         value !== null &&
  //         String(value).trim() !== ""
  //       ) {
  //         delete updatedErrors[name];
  //       }

  //       return updatedErrors;
  //     });
  //   };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // When payment mode changes, clear all previous payment details
    if (name === "mode_of_payment") {
      setCollectionDetails((prev) => ({
        ...prev,
        mode_of_payment: value,
        payment_type: {
          deposit_bank: "",
          source_bank: "",
          "cheque-trans_no": "",
          "cheque-trans_date": "",
          cheque_status: "Realized",
        },
      }));

      // Clear changed payment fields also
      setChangedFields((prev) => ({
        ...prev,
        mode_of_payment: value,
        payment_type: {
          deposit_bank: "",
          source_bank: "",
          "cheque-trans_no": "",
          "cheque-trans_date": "",
          cheque_status: "Realized",
        },
      }));

      // Clear payment-related validation errors
      setErrorValidation((prevErrors) => {
        const updatedErrors = { ...prevErrors };

        delete updatedErrors["payment_type.deposit_bank"];
        delete updatedErrors["payment_type.source_bank"];
        delete updatedErrors["payment_type.cheque-trans_no"];
        delete updatedErrors["payment_type.cheque-trans_date"];

        return updatedErrors;
      });

      return;
    }

    // Normal payment_type fields
    setCollectionDetails((prev) => {
      if (name.startsWith("payment_type.")) {
        const childName = name.replace("payment_type.", "");

        return {
          ...prev,
          payment_type: {
            ...(prev.payment_type || {}),
            [childName]: value,
          },
        };
      }

      return {
        ...prev,
        [name]: value,
      };
    });

    // Track changed fields
    setChangedFields((prev) => {
      if (name.startsWith("payment_type.")) {
        const childName = name.replace("payment_type.", "");

        return {
          ...prev,
          payment_type: {
            ...(prev.payment_type || {}),
            [childName]: value,
          },
        };
      }

      return {
        ...prev,
        [name]: value,
      };
    });

    // Error handling
    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };

      if (
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ""
      ) {
        delete updatedErrors[name];
      }

      return updatedErrors;
    });
  };

  //   const buildPayload = () => {
  //     const paymentType = collectionDetails?.payment_type || {};
  //     const mode = collectionDetails?.mode_of_payment || "";

  //     const insPaidDate =
  //       collectionDetails?.ins_paid_date ||
  //       selectedData?.ins_paid_date ||
  //       selectedData?.installments?.[0]?.ins_paid_date ||
  //       "";

  //     const basePayload = {
  //       receipt_no: Array.isArray(selectedData?.receipt_no)
  //         ? selectedData.receipt_no[0] || ""
  //         : selectedData?.receipt_no || "",
  //       emp_id,
  //       paid_date: insPaidDate ? moment(insPaidDate).format("YYYY-MM-DD") : "",
  //       mode_of_payment: mode,
  //     };

  //     if (["Cheque", "NEFT"].includes(mode)) {
  //       basePayload.payment_type = {
  //         deposit_bank: paymentType?.deposit_bank || "",
  //         source_bank: paymentType?.source_bank || "",
  //         "cheque-trans_no": paymentType?.["cheque-trans_no"] || "",
  //         "cheque-trans_date": paymentType?.["cheque-trans_date"]
  //           ? moment(paymentType["cheque-trans_date"]).format("YYYY-MM-DD")
  //           : "",
  //         cheque_status: "Realized",
  //       };
  //     }

  //     return basePayload;
  //   };

  const buildPayload = () => {
    const payload = {
      receipt_no: Array.isArray(selectedData?.receipt_no)
        ? selectedData.receipt_no[0] || ""
        : selectedData?.receipt_no || "",
      emp_id,
    };

    if (changedFields?.ins_paid_date !== undefined) {
      payload.paid_date = changedFields.ins_paid_date
        ? moment(changedFields.ins_paid_date).format("YYYY-MM-DD")
        : "";
    }

    if (changedFields?.mode_of_payment !== undefined) {
      payload.mode_of_payment = changedFields.mode_of_payment;
    }
    if (changedFields?.payment_type) {
      const paymentType = {};

      Object.entries(changedFields.payment_type).forEach(([key, value]) => {
        paymentType[key] =
          key === "cheque-trans_date" && value
            ? moment(value).format("YYYY-MM-DD")
            : value;
      });

      if (Object.keys(paymentType).length > 0) {
        payload.payment_type = paymentType;
      }
    }

    return payload;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();

    const mode = collectionDetails?.mode_of_payment;

    const requiredData = {
      ins_paid_date: collectionDetails?.ins_paid_date,
      mode_of_payment: mode,
    };

    const { isValid, errorValidation: validationErrors } =
      Helpers.validateAllFields(requiredData);

    if (!isValid) {
      setErrorValidation(validationErrors);
      toast.error("Please fill all required fields");
      return;
    }

    if (["Cheque", "NEFT", "Client Transfer"].includes(mode)) {
      const paymentType = collectionDetails?.payment_type || {};

      if (!paymentType?.deposit_bank) {
        setErrorValidation((prev) => ({
          ...prev,
          "payment_type.deposit_bank": "Deposit Bank is required",
        }));

        toast.error("Please select Deposit Bank");
        return;
      }

      if (!paymentType?.["cheque-trans_no"]) {
        setErrorValidation((prev) => ({
          ...prev,
          "payment_type.cheque-trans_no": "Cheque/Transaction No is required",
        }));

        toast.error("Please enter Cheque/Transaction No");
        return;
      }

      if (!paymentType?.["cheque-trans_date"]) {
        setErrorValidation((prev) => ({
          ...prev,
          "payment_type.cheque-trans_date":
            "Cheque/Transaction Date is required",
        }));

        toast.error("Please select Cheque/Transaction Date");
        return;
      }
    }

    const payload = buildPayload();

    const updateApi =
      dropDownData?.[1] === "BRSCharge"
        ? "editBrs"
        : dropDownData?.[1] === "paymentCharge"
          ? "editPayment"
          : "editInstallment";
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: updateApi,
          data: payload,
        }),
      );
      const status =
        response?.payload?.data?.status ?? response?.payload?.status;

      if (status === 200 || status === 201) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllPaidInstallments",
          }),
        );
        await onUpdated?.();

        setCollectionDetails(getInitialCollectionDetails());
        setChangedFields({});
        setErrorValidation({});
        onClose?.();

        return;
      }
    } catch (error) {
      console.error("Receipt update error:", error);
    } finally {
      setShowPreview?.(false);
    }
  };

  const handleClearForm = () => {
    setCollectionDetails(getInitialCollectionDetails());
    setErrorValidation({});
    setShowPreview?.(false);
    onClose?.();
  };

  return {
    collectionDetails,
    selectedData,
    handleChange,
    handleSubmit,
    handleClearForm,
    errorValidation,
    bankingList: bankList,
    sortedChit,
    getLotList,
    handleScroll,
    loading,
    itemsToShow,
  };
}
