import { useEffect, useState } from "react";
import Helpers from "../../utills/Helpers";
import {
  createDynamicResource,
  updateDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";
import moment from "moment";

export function useCanvasserForm({ onClose, role, selectedData }) {
  const dispatch = useDispatch();

  const Cookie = new Cookies();

  const branch = Cookie.get("branch");
  const emp_id = Cookie.get("emp_id");
  const fullName = Cookie.get("emp_name");
  const isViewMode = role === "Super Admin";

  const getInitialCanvasserDetails = () => ({
    employee_id: emp_id || "",
    branch: branch || "",
    full_name: fullName || "",
    date: "",
    customer_name: "",
    time_in: "",
    purpose_of_visit: "",
    chit_application_obtained: "",
    chit_id: "",
    // chit_value: "",
    application_type: "",
    mobile_number: "",
    // details_of_customer: "",
  });

  const [seriesCreation, setSeriesCreation] = useState(
    getInitialCanvasserDetails(),
  );

  const [errorValidation, setErrorValidation] = useState({});

  const editingId = selectedData?._id || selectedData?.id || null;
  const isEditMode = Boolean(editingId);

  useEffect(() => {
    if (selectedData) {
      setSeriesCreation({
        employee_id: selectedData.employee_id || emp_id || "",
        branch: selectedData.branch || branch || "",
        full_name: selectedData.full_name || fullName || "",
        date: selectedData.date || "",
        customer_name: selectedData.customer_name || "",
        time_in: selectedData.time_in || "",
        purpose_of_visit: selectedData.purpose_of_visit || "",
        chit_application_obtained:
          selectedData.chit_application_obtained === true
            ? "Yes"
            : selectedData.chit_application_obtained === false
              ? "No"
              : "",
        chit_id: selectedData.chit_id || "",
        // chit_value:
        //   selectedData.chit_value !== undefined &&
        //   selectedData.chit_value !== null
        //     ? String(selectedData.chit_value)
        //     : "",
        application_type: selectedData.application_type || "",
        mobile_number: selectedData.mobile_number || "",
        // details_of_customer: selectedData.details_of_customer || "",
      });
    } else {
      setSeriesCreation(getInitialCanvasserDetails());
    }
    setErrorValidation({});
  }, [selectedData]);

  const isDateLocked = (() => {
    if (!selectedData?.date) return false;

    const selectedDate = moment(selectedData.date).startOf("day");
    const today = moment().startOf("day");

    return today.diff(selectedDate, "days") >= 1;
  })();

  console.log("isDateLocked..",isDateLocked);
  

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSeriesCreation((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };

      if (
        value !== undefined &&
        value !== null &&
        value.toString().trim() !== ""
      ) {
        delete updatedErrors[name];
      }

      return updatedErrors;
    });
  };

  const buildPayload = () => ({
    employee_id: emp_id,
    branch: branch,
    full_name: fullName,
    date: seriesCreation.date,
    customer_name: seriesCreation.customer_name,
    time_in: seriesCreation.time_in,
    purpose_of_visit: seriesCreation.purpose_of_visit,
    chit_application_obtained:
      seriesCreation.chit_application_obtained === "Yes" ? true : false,
    chit_id: seriesCreation.chit_id,
    // chit_value: Number(seriesCreation.chit_value),
    application_type: seriesCreation.application_type.toLowerCase(),
    mobile_number: seriesCreation.mobile_number,
    details_of_customer: seriesCreation.details_of_customer,
  });

  const handleSubmit = async (e) => {
    e?.preventDefault();

    // const allowedRoles = [
    //   "Senior Manager-Development",
    //   "General Manager-Development",
    //   "Associates-Development",
    //   "Assistant Manager-Development",
    // ];

    // if (!allowedRoles.includes(role)) {
    //   Swal.fire({
    //     title: "Warning",
    //     text: "You are not authorized to create a canvasser activity",
    //     icon: "warning",
    //     confirmButtonText: "Ok",
    //   });

    //   return;
    // }

    const { isValid, errorValidation: validationErrors } =
      Helpers.validateAllFields(seriesCreation);

    if (!isValid) {
      setErrorValidation(validationErrors);
      toast.error("Please fill all required fields");
      return;
    }

    const payload = buildPayload();

    try {
      const response = isEditMode
        ? await dispatch(
            updateDynamicResource({
              resourceType: "updateCanvasserActivity",
              params: {
                id: selectedData.id,
              },
              data: payload,
            }),
          )
        : await dispatch(
            createDynamicResource({
              resourceType: "createCanvasserActivity",
              data: payload,
            }),
          );
      const status =
        response?.payload?.data?.status ?? response?.payload?.status;

      if (status === 200 || status === 201) {
        // toast.success(
        //   isEditMode
        //     ? "Canvasser activity updated successfully"
        //     : "Canvasser activity created successfully",
        // );

        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllCanvasserActivities",
          }),
        );
        setSeriesCreation(getInitialCanvasserDetails());
        setErrorValidation({});
        onClose?.();

        return;
      }
      const errorMessage =
        response?.payload?.data?.message ||
        response?.payload?.message ||
        "Something went wrong. Please try again.";

      toast.error(errorMessage);

      console.error("Canvasser API error:", response);
    } catch (error) {
      console.error("Canvasser submit error:", error);

      toast.error(error?.message || "Error submitting canvasser activity");
    }
  };

  const handleClearForm = () => {
    setSeriesCreation(getInitialCanvasserDetails());
    setErrorValidation({});
    onClose?.();
  };

  return {
    seriesCreation,
    selectedData,
    isEditMode,
    isViewMode,
    handleChange,
    handleSubmit,
    handleClearForm,
    errorValidation,
    isDateLocked,
  };
}
