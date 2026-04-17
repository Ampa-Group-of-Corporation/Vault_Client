// import { useDispatch } from "react-redux";
// import {
//   createDynamicResource,
//   fetchDynamicResource,
// } from "../../redux/resourceSlice";
// import { useState } from "react";
// import Helpers from "../../utills/Helpers";
// import moment from "moment";

// export function useChargeForm({ applications, onClose, selectedData }) {
//   const initialPaymentDetails = {
//     chit_id: "",
//     lot_no: "",
//     amount_type: "Charges",
//     is_igst: false,
//     charge_type: "",
//     total_amt: "",
//     basic_amt: "",
//     gst_amt: "",
//     comments: "",
//     amount: "",
//     arbitration_fee: "",
//     advocate_fee: "",
//     charge_created_date:""
//   };

//   const [paymentValue, setpaymentValue] = useState(initialPaymentDetails);
//   const [lotList, setLotList] = useState([]);
//   const [errorValidation, setErrorValidation] = useState({});
//   const dispatch = useDispatch();

//   const resetForm = () => {
//     setpaymentValue(initialPaymentDetails);
//     setLotList([]);
//     setErrorValidation({});
//   };

//   function removeId(str) {
//     return str.match(/\(([^)]+)\)/)?.[1];
//   }

//   function removeName(str) {
//     return str.split("(")[0].trim();
//   }

//   const handlePaymentChanges = (e) => {
//     const { name, value } = e.target;

//     setErrorValidation((prevErrors) => {
//       const updatedErrors = { ...prevErrors };
//       if (value && value.toString().trim() !== "") {
//         delete updatedErrors[name];
//       }
//       return updatedErrors;
//     });

//     if (name === "chit_id") {
//       const selectedChitId = value;
//       const filteredApplications = applications?.filter(
//         (application) =>
//           application.chit_id?.toLowerCase() ===
//             selectedChitId?.toLowerCase() &&
//           application.app_first_approval === true &&
//           application.app_final_approval === true
//       );

//       const applicantOptions = filteredApplications?.map(
//         (application, index) => ({
//           id: index,
//           name: `${application.full_name} (${application.lot_no})`,
//         })
//       );
//       const winnerNamesSet = new Set(
//         selectedData?.[1]?.map((winner) => winner.full_name) || []
//       );
//       const winningApplicants = applicantOptions?.filter((applicant) => {
//         const applicantName = removeName(applicant.name);
//         return winnerNamesSet.has(applicantName);
//       });
//       setLotList(winningApplicants);
//       setpaymentValue((prev) => ({
//         ...prev,
//         chit_id: selectedChitId,
//       }));
//       return;
//     }

//     if (name === "is_igst") {
//       const isChecked = e.target.checked;
//       setpaymentValue((prev) => ({ ...prev, is_igst: isChecked }));
//       return;
//     }

//     setpaymentValue((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const selectedApplication = applications?.find(
//     (app) =>
//       app.chit_id?.toString().toLowerCase() ===
//         paymentValue?.chit_id?.toString().toLowerCase() &&
//       app.lot_no?.toString().toLowerCase() ===
//         removeId(paymentValue.lot_no)?.toString().toLowerCase() &&
//       app.app_first_approval === true &&
//       app.app_final_approval === true
//   );

//   const applicantId = selectedApplication?.applicant_id;

//   const handleChargeSubmit = async () => {
//     const isIndividualCharge =
//       paymentValue.charge_type === "Notice Charge" ||
//       paymentValue.charge_type === "Suit Charge";

//     const basicCharges = [
//       "Notice Charge",
//       "Incidental Charges",
//       "P/V Advocate Charge",
//     ];
//     const isBasicCharge = basicCharges.includes(paymentValue.charge_type);
//     const payload = {
//       chit_id: paymentValue.chit_id,
//       lot_no: removeId(paymentValue?.lot_no),
//       full_name: removeName(paymentValue?.lot_no),
//       amount_type: "Charges",
//       comments: paymentValue.comments,
//       charge_created_date:moment(paymentValue?.charge_created_date).format("YYYY-MM-DD"),
//       charge_type:
//         paymentValue.charge_type === "P/V Advocate Charge"
//           ? "Property Advocate Charges"
//           : paymentValue.charge_type,
//       charge_values: isBasicCharge
//         ? {
//             basic_amt: Number(paymentValue.basic_amt),
//             gst_amt: Number(paymentValue.gst_amt),
//             total_amt:
//               Number(paymentValue.basic_amt) + Number(paymentValue.gst_amt),
//             is_igst: paymentValue.is_igst,
//           }
//         : {
//             arbitration_fee: Number(paymentValue.arbitration_fee),
//             advocate_fee: Number(paymentValue.advocate_fee),
//             paper_publication_fee: {
//               basic_amt: Number(paymentValue.basic_amt),
//               gst_amt: Number(paymentValue.gst_amt),
//               total_amt:
//                 Number(paymentValue.basic_amt) + Number(paymentValue.gst_amt),
//               is_igst: paymentValue.is_igst,
//             },
//           },
//     };
//     const resourceType = isIndividualCharge
//       ? "createIndividualCharges"
//       : "createPaymentCharges";
//     const getChargesResource = isIndividualCharge
//       ? "getAllIndividualCharges"
//       : "getAllPaymentCharges";

//     const commonFields = {
//       chit_id: paymentValue.chit_id,
//       lot_no: paymentValue.lot_no,
//       charge_type: paymentValue.charge_type,
//       comments: paymentValue.comments,
//       charge_created_date:paymentValue?.charge_created_date
//     };

//     const chargeFields = isBasicCharge
//       ? {
//           basic_amt: paymentValue.basic_amt,
//           gst_amt: paymentValue.gst_amt,
//         }
//       : {
//           arbitration_fee: paymentValue.arbitration_fee,
//           advocate_fee: paymentValue.advocate_fee,
//           basic_amt: paymentValue.basic_amt,
//           gst_amt: paymentValue.gst_amt,
//         };

//     const fieldsToValidate = { ...commonFields, ...chargeFields };

//     const { isValid, errorValidation } =
//       Helpers.validateAllFields(fieldsToValidate);
//     if (!isValid) {
//       setErrorValidation(errorValidation);
//       return;
//     }
//     try {
//       const response = await dispatch(
//         createDynamicResource({
//           resourceType: resourceType,
//           params: { applicant_id: applicantId },
//           data: payload,
//         })
//       );
//       if (response.payload?.data?.status === 201) {
//         await dispatch(
//           fetchDynamicResource({ resourceType: "getAllApplications" })
//         );
//         await dispatch(
//           fetchDynamicResource({ resourceType: getChargesResource })
//         );
//         resetForm();
//         onClose();
//       }
//     } catch (error) {
//       console.error("An error occurred:", error);
//     }
//   };

//   const handleCancel = () => {
//     resetForm();
//     onClose();
//   };

//   return {
//     paymentValue,
//     lotList,
//     handlePaymentChanges,
//     handleChargeSubmit,
//     handleCancel,
//     errorValidation,
//     resetForm,
//   };
// }

import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import { useState } from "react";
import Helpers from "../../utills/Helpers";
import moment from "moment";

export function useChargeForm({ applications, onClose, selectedData }) {
  const initialPaymentDetails = {
    chit_id: "",
    lot_no: "",
    amount_type: "Charges",
    is_igst: false,
    charge_type: "",
    total_amt: "",
    basic_amt: "",
    gst_amt: "",
    comments: "",
    amount: "",
    arbitration_fee: "",
    advocate_fee: "",
    // charge_created_date: "",
    incidental_charge_value: {
      basic_amt: "",
      gst_amt: "",
      total_amt: "",
      is_igst: false,
      charge_created_date: "",
      charge_type: "",
    },
    property_advocate_charge_value: {
      basic_amt: "",
      gst_amt: "",
      total_amt: "",
      is_igst: false,
      charge_created_date: "",
      charge_type: "",
    },
  };

  const [paymentValue, setpaymentValue] = useState(initialPaymentDetails);
  const [lotList, setLotList] = useState([]);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

  const resetForm = () => {
    setpaymentValue(initialPaymentDetails);
    setLotList([]);
    setErrorValidation({});
  };

  function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }

  function removeName(str) {
    return str.split("(")[0].trim();
  }

  const handlePaymentChanges = (e) => {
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
          application.app_first_approval === true &&
          application.app_final_approval === true,
      );

      const applicantOptions = filteredApplications?.map(
        (application, index) => ({
          id: index,
          name: `${application.full_name} (${application.lot_no})`,
        }),
      );
      const winnerNamesSet = new Set(
        selectedData?.[1]?.map((winner) => winner.full_name) || [],
      );
      const winningApplicants = applicantOptions?.filter((applicant) => {
        const applicantName = removeName(applicant.name);
        return winnerNamesSet.has(applicantName);
      });
      setLotList(winningApplicants);
      setpaymentValue((prev) => ({
        ...prev,
        chit_id: selectedChitId,
      }));
      return;
    }

    if (name === "is_igst") {
      const isChecked = e.target.checked;
      setpaymentValue((prev) => ({ ...prev, is_igst: isChecked }));
      return;
    }

    setpaymentValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const selectedApplication = applications?.find(
    (app) =>
      app.chit_id?.toString().toLowerCase() ===
        paymentValue?.chit_id?.toString().toLowerCase() &&
      app.lot_no?.toString().toLowerCase() ===
        removeId(paymentValue.lot_no)?.toString().toLowerCase() &&
      app.app_first_approval === true &&
      app.app_final_approval === true,
  );

  const applicantId = selectedApplication?.applicant_id;

  const handleChargeSubmit = async () => {
    const isIndividualCharge =
      paymentValue.charge_type === "Notice Charge" ||
      paymentValue.charge_type === "Suit Charge";

    const basicCharges = [
      "Notice Charge",
      "Incidental Charges",
      "Property Advocate Charges",
    ];
    const isBasicCharge = basicCharges.includes(paymentValue.charge_type);
    const payload = {
      chit_id: paymentValue.chit_id,
      lot_no: removeId(paymentValue?.lot_no),
      full_name: removeName(paymentValue?.lot_no),
      amount_type: "Charges",
      comments: paymentValue.comments,
      ...(paymentValue.charge_type === "Incidental Charges"
        ? {
            // incidental_charge_value: {
            //   charge_created_date: moment(
            //     paymentValue?.charge_created_date,
            //   ).format("DD-MM-YYYY"),
            // },
            charge_created_date: moment(
              paymentValue?.charge_created_date,
            ).format("DD-MM-YYYY"),
          }
        : paymentValue.charge_type === "Property Advocate Charges"
          ? {
              // property_advocate_charge_value: {
              //   charge_created_date: moment(
              //     paymentValue?.charge_created_date,
              //   ).format("DD-MM-YYYY"),
              // },
              charge_created_date: moment(
                paymentValue?.charge_created_date,
              ).format("DD-MM-YYYY"),
            }
          : {
              charge_created_date: moment(
                paymentValue?.charge_created_date,
              ).format("DD-MM-YYYY"),
            }),
      charge_type:
        paymentValue.incidental_charge_value.charge_type ||
        paymentValue.property_advocate_charge_value.charge_type ||
        paymentValue.charge_type,

      charge_values: isBasicCharge
        ? {
            basic_amt: Number(paymentValue.basic_amt),
            gst_amt: Number(paymentValue.gst_amt),
            total_amt:
              Number(paymentValue.basic_amt) + Number(paymentValue.gst_amt),
            is_igst: paymentValue.is_igst,
          }
        : {
            arbitration_fee: Number(paymentValue.arbitration_fee),
            advocate_fee: Number(paymentValue.advocate_fee),
            paper_publication_fee: {
              basic_amt: Number(paymentValue.basic_amt),
              gst_amt: Number(paymentValue.gst_amt),
              total_amt:
                Number(paymentValue.basic_amt) + Number(paymentValue.gst_amt),
              is_igst: paymentValue.is_igst,
            },
          },
    };
    const resourceType = isIndividualCharge
      ? "createIndividualCharges"
      : "createPaymentCharges";
    const getChargesResource = isIndividualCharge
      ? "getAllIndividualCharges"
      : "getAllPaymentCharges";

    const commonFields = {
      chit_id: paymentValue.chit_id,
      lot_no: paymentValue.lot_no,
      charge_type: paymentValue.charge_type,
      // comments: paymentValue.comments,
      // charge_created_date:paymentValue?.charge_created_date
      ...(paymentValue.charge_type === "Incidental Charges"
        ? {
            incidental_charge_value: {
              charge_created_date: moment(
                paymentValue?.charge_created_date,
              ).format("DD-MM-YYYY"),
            },
          }
        : paymentValue.charge_type === "Property Advocate Charges"
          ? {
              property_advocate_charge_value: {
                charge_created_date: moment(
                  paymentValue?.charge_created_date,
                ).format("DD-MM-YYYY"),

              },
            }
          : {
              charge_created_date: moment(
                paymentValue?.charge_created_date,
              ).format("DD-MM-YYYY"),
            }),
    };

    const chargeFields = isBasicCharge
      ? {
          basic_amt: paymentValue.basic_amt,
          gst_amt: paymentValue.gst_amt,
        }
      : {
          arbitration_fee: paymentValue.arbitration_fee,
          advocate_fee: paymentValue.advocate_fee,
          basic_amt: paymentValue.basic_amt,
          gst_amt: paymentValue.gst_amt,
        };

    const fieldsToValidate = { ...commonFields, ...chargeFields };

    const { isValid, errorValidation } =
      Helpers.validateAllFields(fieldsToValidate);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: resourceType,
          params: { applicant_id: applicantId },
          data: payload,
        }),
      );
      if (response.payload?.data?.status === 201) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" }),
        );
        await dispatch(
          fetchDynamicResource({ resourceType: getChargesResource }),
        );
        resetForm();
        onClose();
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  return {
    paymentValue,
    lotList,
    handlePaymentChanges,
    handleChargeSubmit,
    handleCancel,
    errorValidation,
    resetForm,
  };
}
 