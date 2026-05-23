import { useMemo, useState } from "react";
import Cookies from "universal-cookie";
import {
  createDefaultSurety,
  defaultApplicantQuery,
  initialDocuments,
  initialSuitCaseFormData,
} from "../constants";

export const useApplicationFormState = ({ data = [], selectedData }) => {
  const cookies = useMemo(() => new Cookies(), []);

  const [selected, setSelected] = useState(data?.[0]?.name || "");
  const [errorValidation, setErrorValidation] = useState({});
  const [selectedDocuments, setSelectedDocuments] = useState(initialDocuments);
  const [editApplication, setEditApplication] = useState(selectedData || {});
  const [editGroupCreation, setEditGroupCreation] = useState(
    selectedData || {},
  );
  const [caseValue, setCaseValue] = useState(initialSuitCaseFormData);

  const [newHrData, setNewHrData] = useState({
    ...defaultApplicantQuery,
    ref_amt: "",
    ot_applicable: "",
    emp_rights: "",
    age: "",
    is_active: "",
    created_by: "",
    email: "",
    emp_role: "",
    reporting_manager: "",
    date_of_joining: "",
    designation: "",
    department: "",
    pan_number: "",
    password: "",
    epf_number: "",
    alter_mobile_no: "",
  });

  const [newApplicationForm, setNewApplicationForm] = useState({
    ...defaultApplicantQuery,
    smart_card_no: "",
    replacement_for_transfer: false,
    substitute_application: false,
    customer_type: "",
    removal_by: "",
    is_igst: false,
    chit_id: "",
    lot_no: "",
    email: "",
    spouse_name: "",
    occupation: "",
    source_income: "",
    monthly_income: 0,
    other_income: 0,
    nominee_name: "",
    nominee_relation: "",
    nominee_contact: "",
    nominee_address: "",
    introducer_type: "",
    alt_mobile_no: "",
    updated_by: "",
    canvasser_comment: "",
    is_gst: false,
    gst_no: "",
    certain_app_fee: "no",
  });

  const defaultSurety = useMemo(
    () => createDefaultSurety(cookies.get("employee_role")),
    [cookies],
  );

  const [finalPaymentSurety, setFinalPaymentSurety] = useState(defaultSurety);

  return {
    cookies,
    selected,
    setSelected,
    errorValidation,
    setErrorValidation,
    selectedDocuments,
    setSelectedDocuments,
    editApplication,
    setEditApplication,
    editGroupCreation,
    setEditGroupCreation,
    caseValue,
    setCaseValue,
    newHrData,
    setNewHrData,
    newApplicationForm,
    setNewApplicationForm,
    finalPaymentSurety,
    setFinalPaymentSurety,
    defaultSurety,
  };
};
