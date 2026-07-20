import { useEffect, useState } from "react";
import Helpers from "../../utills/Helpers";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import { useDispatch } from "react-redux";
import Cookies from "universal-cookie";
import Swal from "sweetalert2";
import moment from "moment";
import { toast } from "react-toastify";

export function useDividendRevokedForm({
  onClose,
  selectedData,
  dropDownData,
}) {
  const initialRevokedDividendDetails = {
    chit_id: dropDownData?.chit_id ?? "",
    ins_no: selectedData?.ins_no ?? "",
    lot_no: selectedData?.lot_no ?? "",
    ins_status: selectedData?.ins_status ?? "",
    ins_paid: selectedData?.ins_paid,
    ins_dividend: selectedData?.ins_dividend ?? "",
    dividend_revoked: true,
    dividend_revoked_date: "",
    dividend_revoked_reason: "",
  };
  const [revokedQuery, setRevokedQuery] = useState(
    initialRevokedDividendDetails,
  );
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const role = cookies.get("emp_role");

  const handleRevokedDividendChange = (e) => {
    const { name, value } = e.target;

    setRevokedQuery((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    setRevokedQuery((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleResetRevokedDivident = () => {
    setRevokedQuery(initialRevokedDividendDetails);
    onClose();
    setErrorValidation({});
  };

  const handleRevokedDividend = async () => {
    if (
      role !== "Senior Manager-Individual" &&
      role !== "General Manager-Individual" &&
      role !== "Assistant Manager-Individual" &&
      role !== "Associates-Individual"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to revoked dividend",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const { dividend_revoked_reason, ins_status, ...restQuerys } = revokedQuery;
    const { isValid, errorValidation } = Helpers.validateAllFields(restQuerys);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    const payload = {
      ...revokedQuery,
      dividend_revoked_date: moment(revokedQuery?.dividend_revoked_date).format(
        "YYYY-MM-DD",
      ),
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createDividendRevoke",
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: revokedQuery,
        }),
      );
      if (response.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllDividends",
          }),
        );
        handleResetRevokedDivident();
      }
    } catch (e) {
      console.log(e);
    }
  };

  return {
    revokedQuery,
    errorValidation,
    handleResetRevokedDivident,
    handleRevokedDividendChange,
    handleRevokedDividend,
  };
}
