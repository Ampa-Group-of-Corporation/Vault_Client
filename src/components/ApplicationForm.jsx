import {
  Box,
  Button,
  Card,
  Checkbox,
  Dialog,
  Grid,
  InputAdornment,
  Typography,
} from "@mui/material";
import React, { useEffect, useState, useMemo, useRef } from "react";
import SideBarTab from "./SideBarTab";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import SubmitButton from "./Buttons/SubmitButton";
import FileUpload from "./FileUpload";
import Helpers from "../utills/Helpers";
import DateComponent from "./DateComponent";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  fetchDynamicResource,
  createDynamicResource,
  getResourceCode,
  updateDynamicResource,
  deleteDynamicResource,
} from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import {
  background_color,
  font_color,
  text_color,
  success,
  font1,
  delete_bg_color,
  bg_color,
  btn_color,
} from "../utills/style";
import CheckBoxComponent from "./CheckBoxComponent";
import TextAreaComponent from "./TextAreaComponent";
import Loader from "../components/loader/Loader";
import RangeSlider from "./RangeSlider";
import TimeComponent from "./TimeComponent";
import SweetAlert from "./SweetAlert";
import TableComponent from "./TableComponent";
import TouchButton from "./Buttons/TouchButton";
import instance from "../utills/instance";
import moment, { months } from "moment";
import { GoPlusCircle } from "react-icons/go";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";
import NavigationButton from "./NavigationButton";
import { IoArrowBackCircle } from "react-icons/io5";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import local from "../utills/LocalDatabase";
import useValidation from "../middleware/useValidation";
import ModalComponent from "./ModalComponent";
import { RiDeleteBin6Line } from "react-icons/ri";
import { TiDocumentAdd } from "react-icons/ti";
import axios from "axios";
import { reset } from "canvas-confetti";
import { FilePreview } from "./FilePreviewService";
import { downloadIntimationPDF } from "../pages/Reports/IntimationReport";

const dataHeading = [
  { id: 1, head: "applicant_id" },
  { id: 2, head: "employee_name" },
  { id: 3, head: "branch" },
  { id: 4, head: "chit_id" },
  { id: 5, head: "lot_no" },
  { id: 6, head: "consent_letter" },
];

const empStatus = [
  { id: 1, name: "Probation" },
  { id: 2, name: "Confirmed" },
  { id: 3, name: "Relieved" },
  { id: 4, name: "Terminated" },
  { id: 5, name: "Absconded" },
];

const customerType = [
  { id: 1, name: "old" },
  { id: 2, name: "new" },
];

const paymentTrackHeading = [
  { id: 1, head: "mode_of_pay" },
  { id: 2, head: "paying_amount" },
  { id: 3, head: "cheque_no" },
  { id: 4, head: "cheque_bank_name" },
  {
    id: 5,
    head: "cheque_date",
    transform: (e) => {
      return moment(e).utc().format("DD-MM-YYYY");
    },
  },
  {
    id: 6,
    head: "is_cheque_handed",
    transform: (e) => {
      return e === true ? "Yes" : "No";
    },
    change: () => "Cheque Hand Over",
  },
];

const PropertySecurity = [
  "house_property",
  "vacant_site",
  "flat_apartment",
  "commercial_property",
];

const ApplicationForm = ({
  data,
  hoverIndex,
  setHoverIndex,
  modalForm,
  modelApplication,
  selectedData,
  openTransferModal,
  closeModal,
  updateApi,
  goBackToTable,
  configrationText,
  back,
  getAllAttribute,
  groupedData,
  updateData,
  employeeList,
  setShowForm,
  getInstallment,
  excessAmount,
  selectBulk,
  isWinner,
  onPrint,
  // onPreview,
  setShowPreview,
  setPreviewPages,
  initiated,
  previewPages,
  showPreview,
  getGroup,
  bankingList,
  rocNo,
  isTransfer,
  onSpecialPermissionSubmit,
  isSpecialMember,
}) => {
  const [selected, setSelected] = useState(data[0].name);
  const [sliderValue, setSliderValue] = useState([5, 100]);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [introducerType, setIntroducerType] = useState(null);
  const [itemsToShow, setItemsToShow] = useState(10);
  const [isFetching, setIsFetching] = useState(false);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedSurity, setSelectedSurity] = useState(null);
  const [finalSelectedSurity, setFinalSelectedSurity] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedPersonalSurety, setSelectedPersonalSurety] = useState(null);
  const [finalPersonalSurety, setFinalPersonalSurety] = useState(null);
  const [selectedPersonalProperty, setSelectedPersonalProperty] =
    useState(null);
  const [finalPersonalProperty, setFinalPersonalProperty] = useState(null);
  const [editSelectedDocuments, setEditSelectedDocuments] = useState([]);
  const [getLotList, setGetLotList] = useState([]);
  const [transferdBy, setTransferedBy] = useState(null);
  const [removalBy, setRemovalBy] = useState(null);
  const [searchValue, setSearchValue] = useState(null);
  const [suretyData, setSuretyData] = useState(null);
  const [triggerSuretyAlert, setTriggerSuretyAlert] = React.useState(false);
  const [triggerErrorAlert, setTriggerErrorAlert] = React.useState(false);
  const [triggerRequestAlert, setTriggerRequestAlert] = React.useState(false);
  const [refCode, setRefCode] = useState(null);
  const [getLotno, setGetLotno] = useState(null);
  const [allEmployeeData, setAllEmployeeData] = useState(null);
  const [transferChits, setTransferChits] = useState([]);
  const [triggerReconsidertAlert, setTriggerReconsiderAlert] =
    React.useState(false);
  const [triggerRejectedtAlert, setTriggerRejectedtAlert] =
    React.useState(false);
  const [editApplication, setEditApplication] = useState(selectedData);
  const [selectedLot, setSelectedLot] = useState(null);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [errorValidation, setErrorValidation] = useState({});
  const [error, setError] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState({});
  const [editGroupCreation, setEditGroupCreation] = useState(selectedData);
  const [terminationDate, setTerminationDate] = useState("");
  const [firstAuctionDate, setFirstAuctionDate] = useState("");
  const [nextAuctionDate, setNextAuctionDate] = useState("");
  const [selectedSeries, setSelectedSeries] = useState(null);
  const [suretyApplicantOption, setSuretyApplicantOptions] = useState({});
  const [filteredApps, setFilteredApps] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [openDocs, setOpenDocs] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const getGroups = useSelector((state) => getResourceCode(state, "getGroups"));
  const [chequeStatus, setChequeStatus] = useState({
    status: "Realized",
  });
  const suitStatus = [
    { id: 1, name: "opened" },
    { id: 2, name: "closed" },
    { id: 3, name: "in_progress" },
  ];
  const [modalConfig, setModalConfig] = useState({
    open: false,
    type: "",
  });
  const [inputFields, setInputFields] = useState([
    { id: 1, value: "", file: null, lable: "" },
  ]);

  const getAllApplications = useSelector((state) =>
    getResourceCode(state, "getAllApplications"),
  );
  const loadingRedux = useSelector((state) => state.resource.loading);
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );
  const suitCharges = useSelector((state) =>
    getResourceCode(state, "getChargeDetailsById"),
  );
  const { pathname } = useLocation();
  const currentIndex = data.findIndex((item) => item.name === selected);

  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );

  const [isAddTaxDetailsOpen, setIsAddTaxDetailsOpen] = useState(false);
  const { id } = useParams();
  const dispatch = useDispatch();
  const [reconsiderInputValue, setReconsiderInputValue] = useState("");
  const [rejectedInputValue, setRejectedInputValue] = useState("");
  const [paymentSurety, setPaymentSurety] = useState(false);
  const [selectedProperties, setSelectedProperties] = useState(null);
  const [selectedfinalProperties, setSelectedFinalProperties] = useState(null);
  const [numberOfPolicy, setNumberOfPolicy] = useState(0);
  const [policyData, setPolicyData] = useState([]);
  const [numberOfGuaranty, setNumberOfGuaranty] = useState(0);
  const [GuarantyData, setGuarantyData] = useState([]);
  const [numberOfSurety, setNumberOfSurety] = useState(0);
  const [numberoffinalSurety, setNumberOfFinalSurety] = useState(0);
  const [SuretyfinalData, setSuretyFinalData] = useState([]);
  const [SuretysetData, setSuretysetData] = useState([]);
  const [getConsentForm, getSetConsentForm] = useState(null);
  const [finalSuretySetdata, setfinalSuretySetdata] = useState([]);
  const [futuredDues, setFuturedDues] = useState(0);
  const [finalSuretyDetails, setFinalSuretyDetails] = useState({});
  const [showWinnerDetails, setShowWinnerDetails] = useState([]);
  const [isFinalSuretyAvailable, setIsFinalSuretyAvailable] = useState(false);
  const { duration, bankDetails = {}, rocDetails = {} } = selectedData || {};
  const isDynamicGroupPath = pathname.startsWith("/development/groups/");
  const recentTaxDetails = (() => {
    try {
      return JSON.parse(selectedData?.updated_tax || "[]");
    } catch {
      console.error("Error parsing updated_tax");
      return [];
    }
  })();

  useEffect(() => {
    if (typeof selectedData == "object") {
      const docFields = Object.keys(selectedData)
        .filter((key) => key.startsWith("doc_") && key.endsWith("_file"))
        .reduce((acc, key, index) => {
          if (selectedData[key]) {
            acc.push({
              id: index + 1,
              file: selectedData[key],
              value: `Document ${index + 1}`,
              label: `Document ${index + 1}`,
            });
          }
          return acc;
        }, []);

      if (docFields.length !== 0) {
        setInputFields(docFields);
      }
    }
  }, [selectedData]);

  // const updated_tax = selectedData?.updated_tax || "[]";
  // let recentTaxDetails = [];

  // try {
  //   recentTaxDetails = JSON.parse(updated_tax);
  // } catch (error) {
  //   console.error("Error parsing updated_tax:", error);
  // }

  const latestUpdate = recentTaxDetails?.length
    ? recentTaxDetails.reduce((latest, current) => {
        return new Date(latest?.updateAt) > new Date(current?.updateAt)
          ? latest
          : current;
      })
    : null;

  const [rocData, setRocData] = useState(
    rocDetails[0] || {
      registration_office_name: "",
      nearest_police_station: "",
      pso_no: "",
      pso_date: "",
      registration_no: "",
      registration_date: "",
      pso_doc: "",
      registration_doc: "",
    },
  );
  const [finalsuretyDoc, setFinalSuretyDoc] = useState({
    final_surety_type: "",
    document_upload: "",
  });
  const [taxData, setTaxData] = useState(latestUpdate || {});
  const [lot, setLOT] = useState(false);
  const [lotList, setLotList] = useState(null);
  const [pricedValue, setPricedValue] = useState(null);
  const getFetchAuctionApplications = useSelector((state) =>
    getResourceCode(state, "fetchAuctionApplications"),
  );
  const [collectState, setCollectState] = useState({
    selectedMode: "",
    dropdownValue: "",
    selectedDeposit: "",
    selectedChargedValue: false,
  });

  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const rights = cookies.get("emp_rights");
  const cashierExecutive = cookies.get("emp_name");
  const gridRef = useRef(null);
  const navigate = useNavigate();
  const defaultQuery = {
    full_name: "",
    branch: "",
    dob: "",
    father_name: "",
    spouse_name: "",
    gender: "",
    marital_status: "",
    salutation: "",
    city: "",
    address: "",
    state: "",
    country: "India",
    pincode: "",
    mobile_no: "",
    aadhar_no: "",
  };
  const [newHrData, setNewHrData] = useState({
    ...defaultQuery,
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
    ...defaultQuery,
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
    monthly_income: "",
    other_income: "",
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
  const ins_number = selectBulk
    ? editApplication?.map((item) => item?.ins_no)
    : editApplication?.ins_no;

  const [collectionDetails, setCollectionDetails] = useState({
    ins_no: selectBulk
      ? editApplication?.map((item) => item?.ins_no)
      : editApplication?.ins_no,
    ins_paid_date: "",
    amount_type: Number(ins_number) === 0 ? "charges" : "monthly_subscription",
    charge_type: "",
    mode_of_payment: "",
    excess_amount: selectBulk
      ? editApplication?.reduce(
          (acc, item) => acc + Number(item?.excess_amount || 0),
        )
      : editApplication?.excess_amount,
    chit_id: "",
    lot_no: "",
    receipt_no: "",
    amount_paid: "",
    payment_type: {
      deposit_bank: "",
      source_bank: "",
      "cheque-trans_no": "",
      "cheque-trans_date": "",
      cheque_status: "Realized",
    },
    cashier_comment: "",
    cashier_executive: "",
  });

  const [finalPaymentSurety, setFinalPaymentSurety] = useState({
    final_surety_type: "",
    months: "",
    property_type: "",
    type: "",
    document_holder: "",
    registration_no: "",
    registration_date: "",
    document_date: "",
    document_no: "",
    no_of_charges: "",
    no_of_diminution: "",
    personal_surety_type: "",
    employee_type: "",
    no_of_guarantee: "",
    is_salary_slip: "",
    is_income_tax_paper: "",
    chit_id: editApplication?.chit_id,
    lot_no: editApplication?.lot_no,
    future_dues: "",
    full_name: editApplication?.full_name,
    termination_date: "",
    other_settlement: false,
    other_chit_id: "",
    other_full_name: "",
    other_settlement_amt: "",
    remaining_duration: "",
    final_amount: "",
    final_divident: "",
    final_total: "",
    address: "",
    other_surety_type: "",
    bank_name: "",
    bank_guarantee_no: "",
    bank_guarantee_amt: "",
    issue_date: "",
    valid_date: "",
    no_of_policy: "",
    prize_amount: "",
    guarantee_amount: "",
    guarantee_no: "",
    no_of_split_guarantee: "",
    amt_paid_to_sub: "",
    sep_deposit_amt: "",
    sep_deposit_no: "",
    sep_maturity_amt: "",
    sep_deposit_maturity_date: "",
    interest_rate: "",
    total_weight: "",
    valuation_amt: "",
    locker_location: "",
    no_of_item: "",
    final_surety_comment: "",
    created_by: cookies.get("employee_role"),
  });

  const initialDocuments = [
    "Personal Photo*",
    "Aadhar Card*",
    "Bank Passbook*",
    "Signature Img*",
  ];
  const [selectedDocuments, setSelectedDocuments] = useState(initialDocuments);
  const [filteredData, setFilteredData] = useState({
    chit_id: selectedData?.[0]?.chit_id,
    applicant_id: "",
    full_name: "",
    auction_no: selectedData?.[0]?.auction_no,
    lot_no: "",
    auction_message: "",
    auction_attachments: "",
  });

  useEffect(() => {
    if (newApplicationForm?.is_gst === "yes") {
      setSelectedDocuments((prev) => {
        if (!prev.includes("GST Document*")) {
          return [...prev, "GST Document*"];
        }
        return prev;
      });
    } else {
      setSelectedDocuments((prev) =>
        prev.filter((doc) => doc !== "GST Document*"),
      );
    }
  }, [newApplicationForm?.is_gst]);

  const GroupDuration = getGroup?.find(
    (item) => item.chit_id === editApplication?.chit_id,
  )?.duration;

  useEffect(() => {}, [inputFields]);

  useEffect(() => {
    if (numberOfSurety <= 0) {
      setSuretysetData([]);

      setFinalSuretyDetails((prev) => {
        const updated = { ...prev };

        if (prev.final_surety_type === "property_security") {
          updated.property_security_value = {
            ...prev.property_security_value,
            property_charges: [],
          };
        }

        if (prev.final_surety_type === "chit_undertaking") {
          const chitValue = JSON.parse(prev.chit_undertaking_value || "{}");
          chitValue.prized_chit = {
            ...chitValue.prized_chit,
            charges_value: [],
          };
          updated.chit_undertaking_value = JSON.stringify(chitValue);
        }

        if (prev.final_surety_type === "full_settlement") {
          const settlementValue = JSON.parse(
            prev.full_settlement_value || "{}",
          );
          settlementValue.diminution_values = [];
          updated.full_settlement_value = JSON.stringify(settlementValue);
        }

        if (prev.final_surety_type === "personal_surety") {
          const personalValue = JSON.parse(prev.personal_surety_value || "{}");
          personalValue.guarantee_values = [];
          updated.personal_surety_value = JSON.stringify(personalValue);
        }
        return updated;
      });
      return;
    }

    const createEmptyPolicy = () => {
      switch (finalPaymentSurety?.final_surety_type) {
        case "full_settlement":
          return {
            chit_id: "",
            full_name: "",
            future_dues: "",
            termination_date: "",
            settlement_amt: "",
          };

        case "personal_surety":
          return {
            ...(finalPaymentSurety?.personal_surety_type ===
              "employee_surety" && {
              employer_name: "",
              monthly_income: "",
              net_salary: "",
            }),
            ...(finalPaymentSurety?.personal_surety_type ===
              "business_surety" && {
              annual_income: "",
              business_category: "",
            }),
            name: "",
            address: "",
            aadhar_no: "",
            phone_no: "",
          };

        case "property_security":
          return {
            pledged_chit_id: "",
            pledged_name: "",
            pledged_future_due: "",
          };

        case "chit_undertaking":
          return {
            chit_id: "",
            full_name: "",
            termination_date: "",
            future_dues: "",
          };

        case "continuous_property":
          return {
            chit_id: "",
            full_name: "",
            termination_date: "",
            future_dues: null,
            document_type: "",
          };

        case "others":
          return {
            ...(finalPaymentSurety?.other_surety_type === "lic_policy" && {
              policy_holder_name: "",
              policy_no: "",
              policy_registration_no: "",
              registration_date: "",
              surrender_value: "",
            }),
            ...(finalPaymentSurety?.other_surety_type === "sip_guarantee" && {
              split_guarantee_no: "",
              split_amt: "",
              maturity_date: "",
              maturity_amt: "",
            }),
            ...(finalPaymentSurety?.other_surety_type === "gold_guarantee" && {
              item_name: "",
              item_weight: "",
            }),
          };

        default:
          return {};
      }
    };

    const existingData = Array.isArray(finalSuretySetdata)
      ? finalSuretySetdata
      : [];
    const currentLength = existingData.length;

    let newPolicies = [];

    if (numberOfSurety > currentLength) {
      const additionalEntries = numberOfSurety - currentLength;
      const newEntries = Array.from(
        { length: additionalEntries },
        createEmptyPolicy,
      );
      newPolicies = [...existingData, ...newEntries];
    } else if (numberOfSurety < currentLength) {
      newPolicies = existingData.slice(0, numberOfSurety);
    } else {
      newPolicies = existingData;
    }

    if (JSON.stringify(newPolicies) !== JSON.stringify(existingData)) {
      setSuretysetData(newPolicies);

      setFinalSuretyDetails((prev) => {
        const updated = { ...prev };

        if (prev.final_surety_type === "property_security") {
          updated.property_security_value = {
            ...prev.property_security_value,
            property_charges: newPolicies,
          };
        }

        if (prev.final_surety_type === "chit_undertaking") {
          const chitValue = JSON.parse(prev.chit_undertaking_value || "{}");
          chitValue.prized_chit = {
            ...chitValue.prized_chit,
            charges_value: newPolicies,
          };
          updated.chit_undertaking_value = JSON.stringify(chitValue);
        }

        if (prev.final_surety_type === "full_settlement") {
          const settlementValue = JSON.parse(
            prev.full_settlement_value || "{}",
          );
          settlementValue.diminution_values = newPolicies;
          updated.full_settlement_value = JSON.stringify(settlementValue);
        }

        if (prev.final_surety_type === "personal_surety") {
          const personalValue = JSON.parse(prev.personal_surety_value || "{}");
          personalValue.guarantee_values = newPolicies;
          updated.personal_surety_value = JSON.stringify(personalValue);
        }

        if (
          prev.final_surety_type === "others" &&
          prev.other_surety_type === "gold_guarantee"
        ) {
          const guaranteeData = JSON.parse(prev.gold_guarantee_value || "{}");
          guaranteeData.item_details = newPolicies;
          updated.gold_guarantee_value = JSON.stringify(guaranteeData);
        }

        if (
          prev.final_surety_type === "others" &&
          prev.other_surety_type === "sip_guarantee"
        ) {
          const guaranteeData = JSON.parse(prev.sip_guarantee_value || "{}");
          guaranteeData.split_guarantee_details = newPolicies;
          updated.sip_guarantee_value = JSON.stringify(guaranteeData);
        }

        if (
          prev.final_surety_type === "others" &&
          prev.other_surety_type === "lic_policy"
        ) {
          const guaranteeData = JSON.parse(prev.lic_policy_value || "{}");
          guaranteeData.policy_details = newPolicies;
          updated.lic_policy_value = JSON.stringify(guaranteeData);
        }

        return updated;
      });
    }
  }, [
    numberOfSurety,
    finalPaymentSurety?.final_surety_type,
    finalPaymentSurety?.personal_surety_type,
    finalPaymentSurety?.other_surety_type,
    finalSuretySetdata, // Added to dependencies
  ]);

  useEffect(() => {
    const finalType = finalSuretyDetails?.final_surety_type;
    const otherType = finalSuretyDetails?.other_surety_type;

    let selectedData = [];

    if (finalType === "property_security") {
      selectedData =
        finalSuretyDetails?.property_security_value?.property_charges || [];
    }

    if (finalType === "chit_undertaking") {
      const chitCharges = JSON.parse(
        finalSuretyDetails?.chit_undertaking_value || "{}",
      );
      selectedData = chitCharges?.prized_chit?.charges_value || [];
    }

    if (finalType === "full_settlement") {
      const settlement = JSON.parse(
        finalSuretyDetails?.full_settlement_value || "{}",
      );
      selectedData = settlement?.diminution_values || [];
    }

    if (finalType === "personal_surety") {
      const guarantee = JSON.parse(
        finalSuretyDetails?.personal_surety_value || "{}",
      );
      selectedData = guarantee?.guarantee_values || [];
    }

    if (finalType === "others" && otherType === "gold_guarantee") {
      const guarantee = JSON.parse(
        finalSuretyDetails?.gold_guarantee_value || "{}",
      );
      selectedData = guarantee?.item_details || [];
    }

    if (finalType === "others" && otherType === "sip_guarantee") {
      const guarantee = JSON.parse(
        finalSuretyDetails?.sip_guarantee_value || "{}",
      );
      selectedData = guarantee?.split_guarantee_details || [];
    }

    if (finalType === "others" && otherType === "lic_policy") {
      const guarantee = JSON.parse(
        finalSuretyDetails?.lic_policy_value || "{}",
      );
      selectedData = guarantee?.policy_details || [];
    }

    if (
      selectedData.length &&
      JSON.stringify(selectedData) !== JSON.stringify(finalSuretySetdata)
    ) {
      setfinalSuretySetdata(selectedData);
    }
  }, [finalSuretyDetails, finalPaymentSurety?.final_surety_type]);

  useEffect(() => {
    setFinalSuretyDetails((prev) => {
      const finalType = finalPaymentSurety?.final_surety_type;
      const otherType = finalPaymentSurety?.other_surety_type;

      let updatedDetails = { ...prev };

      if (finalType === "property_security") {
        const currentCharges =
          prev.property_security_value?.property_charges || [];
        if (
          JSON.stringify(currentCharges) !== JSON.stringify(finalSuretySetdata)
        ) {
          updatedDetails.property_security_value = {
            ...prev.property_security_value,
            property_charges: finalSuretySetdata,
          };
        }
      }
      if (finalType === "chit_undertaking") {
        const chitValue = JSON.parse(prev.chit_undertaking_value || "{}");
        const currentChitValue = chitValue?.prized_chit?.charges_value || [];
        if (
          JSON.stringify(currentChitValue) !==
          JSON.stringify(finalSuretySetdata)
        ) {
          chitValue.prized_chit = {
            ...chitValue.prized_chit,
            charges_value: finalSuretySetdata,
          };
          updatedDetails.chit_undertaking_value = JSON.stringify(chitValue);
        }
      }
      if (finalType === "full_settlement") {
        const fullSettlementData = JSON.parse(
          prev.full_settlement_value || "{}",
        );
        const currentDiminution = fullSettlementData?.diminution_values || [];
        if (
          JSON.stringify(currentDiminution) !==
          JSON.stringify(finalSuretySetdata)
        ) {
          fullSettlementData.diminution_values = finalSuretySetdata;
          updatedDetails.full_settlement_value =
            JSON.stringify(fullSettlementData);
        }
      }

      if (finalType === "personal_surety") {
        const guaranteeData = JSON.parse(prev.personal_surety_value || "{}");
        const currentGuarantees = guaranteeData?.guarantee_values || [];
        if (
          JSON.stringify(currentGuarantees) !==
          JSON.stringify(finalSuretySetdata)
        ) {
          guaranteeData.guarantee_values = finalSuretySetdata;
          updatedDetails.personal_surety_value = JSON.stringify(guaranteeData);
        }
      }

      if (finalType === "others" && otherType === "gold_guarantee") {
        const guaranteeData = JSON.parse(prev.gold_guarantee_value || "{}");
        const currentitems = guaranteeData?.item_details || [];
        if (
          JSON.stringify(currentitems) !== JSON.stringify(finalSuretySetdata)
        ) {
          guaranteeData.item_details = finalSuretySetdata;
          updatedDetails.gold_guarantee_value = JSON.stringify(guaranteeData);
        }
      }

      if (finalType === "others" && otherType === "sip_guarantee") {
        const guaranteeData = JSON.parse(prev.sip_guarantee_value || "{}");
        const currentitems = guaranteeData?.split_guarantee_details || [];
        if (
          JSON.stringify(currentitems) !== JSON.stringify(finalSuretySetdata)
        ) {
          guaranteeData.split_guarantee_details = finalSuretySetdata;
          updatedDetails.sip_guarantee_value = JSON.stringify(guaranteeData);
        }
      }

      if (finalType === "others" && otherType === "lic_policy") {
        const guaranteeData = JSON.parse(prev.lic_policy_value || "{}");
        const currentitems = guaranteeData?.policy_details || [];
        if (
          JSON.stringify(currentitems) !== JSON.stringify(finalSuretySetdata)
        ) {
          guaranteeData.policy_details = finalSuretySetdata;
          updatedDetails.lic_policy_value = JSON.stringify(guaranteeData);
        }
      }

      return updatedDetails;
    });
  }, [finalSuretySetdata, finalPaymentSurety?.final_surety_type]);

  useEffect(() => {
    const existingGuarantyData = Array.isArray(GuarantyData)
      ? GuarantyData
      : [];
    const currentLength = existingGuarantyData.length;

    if (numberOfGuaranty > 0) {
      let newGuarantyData = [];

      if (numberOfGuaranty > currentLength) {
        const additionalEntries = numberOfGuaranty - currentLength;
        const newEntries = Array.from({ length: additionalEntries }, () => ({
          guaranty_number: "",
          amount: "",
          date_of_matured: "",
        }));
        newGuarantyData = [...existingGuarantyData, ...newEntries];
      } else if (numberOfGuaranty < currentLength) {
        newGuarantyData = existingGuarantyData.slice(0, numberOfGuaranty);
      } else {
        newGuarantyData = existingGuarantyData;
      }

      if (
        JSON.stringify(newGuarantyData) !== JSON.stringify(existingGuarantyData)
      ) {
        setGuarantyData(newGuarantyData);
      }
    } else {
      if (existingGuarantyData.length > 0) {
        setGuarantyData([]);
      }
    }
  }, [numberOfGuaranty]);

  useEffect(() => {
    if (!getAllApplications?.length || !finalSuretySetdata?.length) return;

    const preFiltered = {};
    const preOptions = {};

    finalSuretySetdata.forEach((item, index) => {
      const chitId = item.pledged_chit_id || item.chit_id;
      if (!chitId) return;

      const selectedChitId = chitId.toLowerCase();

      // Filter for this chit_id
      const filtered =
        getAllApplications.filter(
          (app) => app.chit_id?.toLowerCase() === selectedChitId,
        ) || [];

      // Build dropdown options
      const applicantOptions = filtered
        ?.filter(
          (app) =>
            !app.lot_no?.startsWith("MFC-00") &&
            !(
              String(app.chit_id).toLowerCase() ===
                String(editApplication?.chit_id).toLowerCase() &&
              String(app.lot_no) === String(editApplication?.lot_no)
            ),
        )
        ?.map((application, i) => ({
          id: i,
          name: `${application.lot_no} (${application.full_name})`,
        }));

      // Store per index
      preFiltered[index] = filtered;
      preOptions[index] = applicantOptions;
    });

    // Set both once
    setFilteredApps(preFiltered);
    setSuretyApplicantOptions(preOptions);
  }, [getAllApplications, finalSuretySetdata]);

  useEffect(() => {
    if (numberoffinalSurety > 0) {
      const newPolicies = Array.from({ length: numberoffinalSurety }, () => ({
        guaranty_number: "",
        amount: "",
        date_of_matured: "",
      }));
      setSuretyFinalData(newPolicies);
    } else {
      setSuretyFinalData([]);
    }
  }, [numberoffinalSurety]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (
          editApplication?.applicant_id &&
          selected === "final_payment_surety"
        ) {
          const response = await dispatch(
            fetchDynamicResource({
              resourceType: `getFinalSurety/${editApplication.applicant_id}`,
            }),
          );
          setIsFinalSuretyAvailable(
            !!response?.payload?.data?.final_surety_type,
          );
          if (response.meta.requestStatus === "fulfilled") {
            setFinalSuretyDetails(response?.payload?.data);

            const winnerResponse = await dispatch(
              fetchDynamicResource({
                resourceType: "allAuctionWinnerDetails",
              }),
            );
            setShowWinnerDetails(
              winnerResponse?.payload?.data?.filter(
                (item) => item.applicant_id === selectedData?.applicant_id,
              ),
            );
          }
        }
      } catch (e) {
        console.log(e);
      }
    };
    fetchData();
  }, [editApplication?.applicant_id, selected]);

  const handleChangeFinalSurety = (e) => {
    const { name, type, value, checked } = e.target;
    const finalValue = type === "checkbox" ? checked : value;

    const suretyType = finalSuretyDetails?.final_surety_type;
    const otherType = finalSuretyDetails?.other_surety_type;
    const nestedFieldsMap = {
      type: ["property_value", "type"],
      document_holder: ["property_value", "property_data", "document_holder"],
      registration_no: ["property_value", "property_data", "registration_no"],
      registration_date: [
        "property_value",
        "property_data",
        "registration_date",
      ],
      document_no: ["property_value", "property_data", "document_no"],
      document_date: ["property_value", "property_data", "document_date"],
    };

    const numericValue = Number(value);

    if (name === "months" && GroupDuration && numericValue > GroupDuration) {
      return;
    }

    setFinalSuretyDetails((prev) => ({
      ...prev,
      [name]: numericValue,
    }));

    setFinalSuretyDetails((prev) => {
      let updated = { ...prev };

      const personalSuretyFields = [
        "address",
        "employee_type",
        "is_income_tax_paper",
        "is_salary_slip",
      ];

      const bankGuaranteeFields = [
        "bank_name",
        "bank_guarantee_no",
        "bank_guarantee_amt",
        "issue_date",
        "valid_date",
        // "final_surety_comment",
      ];

      const sipGuaranteeFields = [
        "bank_name",
        "issue_date",
        "valid_date",
        "prize_amount",
        "guarantee_amount",
        "guarantee_no",
        "no_of_split_guarantee",
        "amt_paid_to_sub",
        "sep_deposit_amt",
        "sep_deposit_no",
        "sep_maturity_amt",
        "sep_deposit_maturity_date",
        "interest_rate",
        // "final_surety_comment",
      ];

      const goldenGuaranteeFields = [
        "total_weight",
        "valuation_amt",
        "locker_location",
        "no_of_item",
        // "final_surety_comment",
      ];

      if (personalSuretyFields.includes(name)) {
        const current = JSON.parse(prev.personal_surety_value || "{}");
        updated.personal_surety_value = JSON.stringify({
          ...current,
          [name]: ["is_income_tax_paper", "is_salary_slip"].includes(name)
            ? value === "yes"
            : value,
        });
      }

      if (sipGuaranteeFields.includes(name)) {
        const current = JSON.parse(prev.sip_guarantee_value || "{}");
        updated.sip_guarantee_value = JSON.stringify({
          ...current,
          [name]: value,
        });
      }

      if (bankGuaranteeFields.includes(name)) {
        const current = JSON.parse(prev.bank_guarantee_value || "{}");
        updated.bank_guarantee_value = JSON.stringify({
          ...current,
          [name]: value,
        });
      }

      if (goldenGuaranteeFields.includes(name)) {
        const current = JSON.parse(prev.gold_guarantee_value || "{}");
        const updatedValue =
          name === "valuation_amt" || name === "no_of_item"
            ? Number(value)
            : value;

        updated.gold_guarantee_value = JSON.stringify({
          ...current,
          [name]: updatedValue,
        });
      }

      if (name === "personal_surety_type") {
        updated.personal_surety_value = JSON.stringify({});
        updated.personal_surety_type = value;
      }

      if (name === "termination_date") {
        const current = JSON.parse(prev.chit_undertaking_value || "{}");
        updated.chit_undertaking_value = JSON.stringify({
          ...current,
          non_prized_chit: {
            ...(current.non_prized_chit || {}),
            termination_date: value,
          },
        });
      }
      if (name === "no_of_diminution") {
        setNumberOfSurety(value);
        const current = JSON.parse(prev.full_settlement_value || "{}");
        updated.full_settlement_value = JSON.stringify({
          ...current,
          no_of_diminution: Number(value),
        });
      }
      if (name === "no_of_split_guarantee") {
        setNumberOfSurety(value);
        const current = JSON.parse(prev.sip_guarantee_value || "{}");
        updated.sip_guarantee_value = JSON.stringify({
          ...current,
          no_of_split_guarantee: Number(value),
        });
      }
      if (name === "no_of_item") {
        setNumberOfSurety(value);
        const current = JSON.parse(prev.gold_guarantee_value || "{}");
        updated.gold_guarantee_value = JSON.stringify({
          ...current,
          no_of_item: Number(value),
        });
      }
      if (name === "no_of_policy") {
        setNumberOfSurety(value);
        const current = JSON.parse(prev.lic_policy_value || "{}");
        updated.lic_policy_value = JSON.stringify({
          ...current,
          no_of_policy: Number(value),
        });
      }
      if (name === "no_of_guarantee") {
        setNumberOfSurety(value);
        const current = JSON.parse(prev.personal_surety_value || "{}");
        updated.personal_surety_value = JSON.stringify({
          ...current,
          no_of_guarantee: Number(value),
        });
      }
      if (
        [
          "chit_id",
          "lot_no",
          "future_dues",
          "termination_date",
          "remaining_duration",
          "other_chit_id",
          "other_full_name",
          "other_settlement_amt",
        ].includes(name) &&
        suretyType === "final_settlement"
      ) {
        const current = JSON.parse(prev.final_settlement_value || "{}");

        const updatedFinalSettlement = {
          ...current,
          [name]: value,
        };
        updated.final_settlement_value = JSON.stringify(updatedFinalSettlement);
      }
      if (name === "other_settlement") {
        const current = JSON.parse(prev.final_settlement_value || "{}");
        if (!finalValue) {
          delete current.other_chit_id;
          delete current.other_full_name;
          delete current.other_settlement_amt;
        }
        updated.final_settlement_value = JSON.stringify({
          ...current,
          [name]: finalValue,
        });
      }
      if (["final_divident", "final_total", "final_amount"].includes(name)) {
        const current = JSON.parse(prev.chit_undertaking_value || "{}");

        const updatedCreditValues = {
          ...(current?.non_prized_chit?.chit_credit?.credit_values || {}),
          ...(name === "final_divident" && { Dividened: value }),
          ...(name === "final_total" && { Total: value }),
          ...(name === "final_amount" && { Amount: value }),
        };

        updated.chit_undertaking_value = JSON.stringify({
          ...current,
          non_prized_chit: {
            ...(current.non_prized_chit || {}),
            chit_credit: {
              ...(current.non_prized_chit?.chit_credit || {}),
              credit_values: updatedCreditValues,
            },
          },
        });
      }
      if (name === "no_of_charges" && suretyType === "chit_undertaking") {
        setNumberOfSurety(Number(value));
        const current = JSON.parse(prev.chit_undertaking_value || "{}");
        updated.chit_undertaking_value = JSON.stringify({
          ...current,
          prized_chit: {
            ...current.prized_chit,
            no_of_charges: value,
          },
        });
      }

      if (name === "property_type" || name === "no_of_charges") {
        if (name === "no_of_charges") setNumberOfSurety(Number(value));

        updated.property_security_value = {
          ...prev.property_security_value,
          [name]: value,
        };
      } else if (nestedFieldsMap[name]) {
        const path = nestedFieldsMap[name];
        let temp = { ...prev.property_security_value };

        let current = temp;
        for (let i = 0; i < path.length - 1; i++) {
          current[path[i]] = { ...current[path[i]] };
          current = current[path[i]];
        }
        current[path[path.length - 1]] = value;

        if (name === "type") {
          temp.property_value = {
            ...temp.property_value,
            type: value,
          };
        }
        const typeValue =
          name === "type"
            ? value
            : prev.property_security_value?.property_value?.type;

        if (typeValue !== "mere_deposit") {
          delete temp.property_value?.property_data?.document_no;
          delete temp.property_value?.property_data?.document_date;
        } else {
          delete temp.property_value?.property_data?.registration_no;
          delete temp.property_value?.property_data?.registration_date;
        }
        updated.property_security_value = temp;
      } else if (name === "final_surety_comment") {
        if (suretyType === "property_security") {
          updated.property_security_value = {
            ...prev.property_security_value,
            final_surety_comment: value,
          };
        } else if (suretyType === "undertaking") {
          const current = JSON.parse(prev.undertaking_values || "{}");
          updated.undertaking_values = JSON.stringify({
            ...current,
            final_surety_comment: value,
          });
        } else if (suretyType === "personal_surety") {
          const current = JSON.parse(prev.personal_surety_value || "{}");
          updated.personal_surety_value = JSON.stringify({
            ...current,
            final_surety_comment: value,
          });
        } else if (suretyType === "chit_undertaking") {
          const current = JSON.parse(prev.chit_undertaking_value || "{}");
          updated.chit_undertaking_value = JSON.stringify({
            ...current,
            final_surety_comment: value,
          });
        } else if (suretyType === "full_settlement") {
          const current = JSON.parse(prev.full_settlement_value || "{}");
          updated.full_settlement_value = JSON.stringify({
            ...current,
            final_surety_comment: value,
          });
        } else if (suretyType === "final_settlement") {
          const current = JSON.parse(prev.final_settlement_value || "{}");
          updated.final_settlement_value = JSON.stringify({
            ...current,
            final_surety_comment: value,
          });
        } else if (suretyType === "others" && otherType === "sip_guarantee") {
          const current = JSON.parse(prev.sip_guarantee_value || "{}");
          updated.sip_guarantee_value = JSON.stringify({
            ...current,
            final_surety_comment: value,
          });
        } else if (suretyType === "others" && otherType === "lic_policy") {
          const current = JSON.parse(prev.lic_policy_value || "{}");
          updated.lic_policy_value = JSON.stringify({
            ...current,
            final_surety_comment: value,
          });
        } else if (suretyType === "others" && otherType === "gold_guarantee") {
          const current = JSON.parse(prev.gold_guarantee_value || "{}");
          updated.gold_guarantee_value = JSON.stringify({
            ...current,
            final_surety_comment: value,
          });
        } else if (suretyType === "others" && otherType === "own_signature") {
          const current = JSON.parse(prev.own_signature_value || "{}");
          updated.own_signature_value = JSON.stringify({
            ...current,
            final_surety_comment: value,
          });
        }
      } else if (["months"].includes(name)) {
        const current = JSON.parse(prev.undertaking_values || "{}");
        updated.undertaking_values = JSON.stringify({
          ...current,
          [name]: value,
        });
      } else {
        updated[name] = value;
      }
      return updated;
    });
  };

  const personalSurety = JSON.parse(
    finalSuretyDetails?.personal_surety_value || "{}",
  );
  const isSalarySlip = personalSurety?.is_salary_slip;
  const isIncomeTax = personalSurety?.is_income_tax_paper;
  const handleUpdateFinalSurety = async () => {
    const payload = {
      ...finalSuretyDetails,
      updated_by: cookies.get("employee_role"),
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updateFinalSurety",
          params: {
            applicant_id: finalSuretyDetails?.applicant_id,
          },
          data: payload,
        }),
      );
      if (response.payload.data.status === 200) {
        setShowForm(false);
      }
    } catch (e) {
      console.log(e);
    }
  };

  const handlePreviewed = (value) => {
    setOpenDocs(value);
    setIsOpened(true);
  };

  const closeModaled = () => {
    setIsOpened(false);
  };

  const handlePreview = (data) => {
    setSelectedImage(data);
    setIsOpen(true);
  };
  const closePreviewModel = () => {
    setIsOpen(false);
    setSelectedImage(null);
  };

  useEffect(() => {
    if (!filteredData?.chit_id) return;
    dispatch(
      fetchDynamicResource({
        resourceType: "fetchAuctionApplications",
        params: {
          chit_id: filteredData.chit_id,
          ins_no: filteredData.ins_no,
          auction_no: filteredData.auction_no,
        },
      }),
    );
  }, [dispatch, filteredData.chit_id]);

  const alterName =
    (newApplicationForm.salutation || editApplication?.salutation) === "m/s"
      ? "Company Name"
      : "Full Name";

  const handleSpecialPermissonChange = (e) => {
    const { name, value } = e.target;

    if (name === "full_name") {
      const user_name = value.split("(")[0].trim();
      const applicant_id = value.match(/\(([^)]+)\)/)?.[1] || "";
      const selectedMember = getFetchAuctionApplications.find(
        (item) => item.applicant_id === applicant_id,
      );

      if (selectedMember) {
        setFilteredData((prev) => ({
          ...prev,
          applicant_id: applicant_id,
          full_name: user_name,
          lot_no: selectedMember.lot_no,
          auction_no: filteredData.auction_no,
          auction_attachments: selectedMember.auction_attachments,
          auction_message: selectedMember.auction_message || "",
        }));
      } else {
        setFilteredData((prev) => ({
          ...prev,
          full_name: user_name,
          applicant_id: applicant_id,
        }));
      }
    } else {
      setFilteredData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSpecialPermissonFileChange = (formType, key, file) => {
    const updateState = (setStateFunction) => {
      setStateFunction((prevData) => ({
        ...prevData,
        [key]: file || null,
      }));
    };

    if (formType === "auction_attachments") {
      updateState(setFilteredData);

      if (file) {
        setErrorValidation((prevErrors) => {
          const updatedErrors = { ...prevErrors };
          delete updatedErrors[key];
          return updatedErrors;
        });
      }
    }
  };

  const installmentsData = (getFetchAuctionApplications ?? [])
    .filter(
      (member) =>
        member.installment_dues?.some(
          (due) => due.ins_paid?.toLowerCase() === "unpaid",
        ) && !isSpecialMember?.includes(member?.applicant_id),
    )
    .map((member, index) => ({
      id: index + 1,
      name: `${member.full_name} (${member.applicant_id})`,
    }));

  const handleSpecialPermissionSubmit = async () => {
    if (onSpecialPermissionSubmit) {
      const success = await onSpecialPermissionSubmit(filteredData);
      if (success) {
        setFilteredData({
          chit_id: "",
          applicant_id: "",
          full_name: "",
          auction_no: "",
          lot_no: "",
          auction_message: "",
          auction_attachments: "",
        });
      }
    }
  };

  const handleDltfinalsurety = async () => {
    try {
      const response = await dispatch(
        deleteDynamicResource({
          resourceType: "deleteFinalSurety",
          params: {
            applicant_id: editApplication?.applicant_id,
          },
        }),
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
      }
    } catch (e) {
      console.log(e, "error in delete final surety");
    }
  };

  const handleFinalSurety = (e) => {
    const { name, value } = e.target;

    const numberOf = [
      "no_of_diminution",
      "no_of_guarantee",
      "no_of_charges",
      "no_of_policy",
      "no_of_item",
      "no_of_split_guarantee",
    ];
    if (numberOf.includes(name)) {
      const num = Number(value);
      if (num > 10) return;
      setNumberOfSurety(num);
    }
    if (name === "final_surety_type") {
      setFinalSelectedSurity(Helpers.transform(value));
      setNumberOfSurety(0);
    }
    if (name === "property_type") setFinalPersonalProperty(value);
    if (name === "type") setSelectedFinalProperties(value);
    if (name === "personal_surety_type") setFinalPersonalSurety(value);
    if (numberOf.includes(name)) setNumberOfSurety(value);
    if (name === "other_chit_id") {
      setFinalPaymentSurety((prev) => ({
        ...prev,
        other_full_name: "",
      }));
    }

    const numericValue = Number(value);
    if (name === "months" && GroupDuration && numericValue > GroupDuration) {
      return;
    }

    setFinalPaymentSurety((prev) => ({
      ...prev,
      [name]: numericValue,
    }));

    setFinalPaymentSurety((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const documentList = Array.isArray(finalSuretyDetails?.document_upload)
    ? finalSuretyDetails.document_upload
        .map((item, index) => `${index + 1} : ${item}`)
        .join("\n") + "\n"
    : "";

  useEffect(() => {
    if (finalSuretyDetails?.final_surety_type) {
      setFinalSuretyDoc((prev) => ({
        ...prev,
        final_surety_type: finalSuretyDetails.final_surety_type,
      }));
    }
  }, [finalSuretyDetails?.final_surety_type]);

  const isYes = (val) => {
    return val === "yes";
  };
  let personalSuretyFields = {};

  if (finalPaymentSurety.final_surety_type === "personal_surety") {
    const type = finalPaymentSurety.personal_surety_type;
    personalSuretyFields = {
      personal_surety_type: type,
      personal_surety_value: {
        no_of_guarantee: Number(finalPaymentSurety.no_of_guarantee),
        ...(type === "employee_surety" && {
          employee_type: finalPaymentSurety.employee_type,
          is_salary_slip: isYes(finalPaymentSurety.is_salary_slip),
          guarantee_values: SuretysetData,
        }),
        ...(type === "business_surety" && {
          is_income_tax_paper: isYes(finalPaymentSurety.is_income_tax_paper),
          guarantee_values: SuretysetData,
        }),
        ...(type === "spouse_surety" || type === "pensioner_surety"
          ? {
              address: finalPaymentSurety.address,
            }
          : {}),
        final_surety_comment: finalPaymentSurety.final_surety_comment,
      },
    };
  }

  const isRegistered = [
    "registered_memorandum",
    "registered_security_bond",
  ].includes(
    finalPaymentSurety?.type ||
      finalSuretyDetails?.property_security_value?.property_value?.type,
  );
  const isMere = ["mere_deposit"].includes(
    finalPaymentSurety?.type ||
      finalSuretyDetails?.property_security_value?.property_value?.type,
  );

  const handleFinalSurtySave = async () => {
    const postData = {
      final_surety_type: Helpers.transform(
        finalPaymentSurety.final_surety_type,
      ),
      ...(Helpers.transform(finalPaymentSurety.final_surety_type) ===
        "undertaking" && {
        undertaking_values: {
          months: Number(finalPaymentSurety.months),
          final_surety_comment: finalPaymentSurety.final_surety_comment,
        },
      }),
      ...(Helpers.transform(finalPaymentSurety.final_surety_type) ===
        "full_settlement" && {
        full_settlement_value: {
          diminution_values: SuretysetData,
          no_of_diminution: Number(finalPaymentSurety.no_of_diminution),
          final_surety_comment: finalPaymentSurety.final_surety_comment,
        },
      }),
      ...(Helpers.transform(finalPaymentSurety.final_surety_type) ===
        "personal_surety" && personalSuretyFields),
      ...(Helpers.transform(finalPaymentSurety.final_surety_type) ===
        "property_security" && {
        property_security_value: {
          property_type: finalPaymentSurety?.property_type,
          no_of_charges: Number(finalPaymentSurety?.no_of_charges),
          property_value: {
            type: finalPaymentSurety?.type,
            property_data: {
              document_holder: finalPaymentSurety?.document_holder,
              ...((finalPaymentSurety?.type === "registered_memorandum" ||
                finalPaymentSurety?.type === "registered_security_bond") && {
                registration_no: finalPaymentSurety?.registration_no,
                registration_date: finalPaymentSurety?.registration_date,
              }),
              ...(finalPaymentSurety?.type === "mere_deposit" && {
                document_no: finalPaymentSurety?.document_no,
                document_date: finalPaymentSurety?.document_date,
              }),
            },
          },
          property_charges: SuretysetData,
          final_surety_comment: finalPaymentSurety.final_surety_comment,
        },
      }),
      ...(Helpers.transform(finalPaymentSurety?.final_surety_type) ===
        "final_settlement" && {
        final_settlement_value: {
          chit_id: finalPaymentSurety?.chit_id,
          lot_no: finalPaymentSurety?.lot_no,
          full_name: finalPaymentSurety?.full_name,
          termination_date: finalPaymentSurety?.termination_date,
          future_dues: Number(finalPaymentSurety?.future_dues),
          remaining_duration: Number(finalPaymentSurety?.remaining_duration),
          other_settlement: finalPaymentSurety?.other_settlement,
          ...(finalPaymentSurety?.other_settlement === true && {
            other_chit_id: finalPaymentSurety?.other_chit_id,
            other_full_name: finalPaymentSurety?.other_full_name,
            other_settlement_amt: Number(
              finalPaymentSurety?.other_settlement_amt,
            ),
          }),
          final_surety_comment: finalPaymentSurety.final_surety_comment,
        },
      }),
      ...(Helpers.transform(finalPaymentSurety?.final_surety_type) ===
        "chit_undertaking" && {
        chit_undertaking_value: {
          non_prized_chit: {
            chit_id: finalPaymentSurety?.chit_id,
            full_name: finalPaymentSurety?.full_name,
            termination_date: finalPaymentSurety?.termination_date,
            chit_credit: {
              credit_values: {
                Amount: finalPaymentSurety?.final_amount,
                Dividened: finalPaymentSurety?.final_divident,
                Total: finalPaymentSurety?.final_total,
              },
            },
          },
          prized_chit: {
            no_of_charges: Number(finalPaymentSurety?.no_of_charges),
            charges_value: SuretysetData,
          },
          final_surety_comment: finalPaymentSurety.final_surety_comment,
        },
      }),
      ...(Helpers.transform(finalPaymentSurety?.final_surety_type) ===
        "continuous_property" && {
        continuous_property_value: {
          no_of_charges: Number(finalPaymentSurety?.no_of_charges),
          charges_datas: SuretysetData,
          final_surety_comment: finalPaymentSurety.final_surety_comment,
        },
      }),
      ...(finalPaymentSurety?.final_surety_type === "others" &&
        finalPaymentSurety?.other_surety_type === "bank_guarantee" && {
          other_surety_type: finalPaymentSurety?.other_surety_type,
          bank_guarantee_value: {
            bank_name: finalPaymentSurety?.bank_name,
            bank_guarantee_no: finalPaymentSurety?.bank_guarantee_no,
            bank_guarantee_amt: Number(finalPaymentSurety?.bank_guarantee_amt),
            issue_date: finalPaymentSurety?.issue_date,
            valid_date: finalPaymentSurety?.valid_date,
            final_surety_comment: finalPaymentSurety.final_surety_comment,
          },
        }),
      ...(finalPaymentSurety?.final_surety_type === "others" &&
        finalPaymentSurety?.other_surety_type === "own_signature" && {
          other_surety_type: finalPaymentSurety?.other_surety_type,
          own_signature_value: {
            final_surety_comment: finalPaymentSurety.final_surety_comment,
          },
        }),
      ...(finalPaymentSurety?.final_surety_type === "others" &&
        finalPaymentSurety?.other_surety_type === "lic_policy" && {
          other_surety_type: finalPaymentSurety?.other_surety_type,
          lic_policy_value: {
            no_of_policy: Number(finalPaymentSurety?.no_of_policy),
            policy_details: SuretysetData,
            final_surety_comment: finalPaymentSurety.final_surety_comment,
          },
        }),
      ...(finalPaymentSurety?.final_surety_type === "others" &&
        finalPaymentSurety?.other_surety_type === "sip_guarantee" && {
          other_surety_type: finalPaymentSurety?.other_surety_type,

          sip_guarantee_value: {
            final_surety_comment: finalPaymentSurety?.final_surety_comment,
            bank_name: finalPaymentSurety?.bank_name,
            issued_date: finalPaymentSurety?.issue_date,
            valid_date: finalPaymentSurety?.valid_date,
            prize_amount: Number(finalPaymentSurety?.prize_amount),
            guarantee_amount: Number(finalPaymentSurety?.guarantee_amount),
            guarantee_no: finalPaymentSurety?.guarantee_no,
            no_of_split_guarantee: Number(
              finalPaymentSurety?.no_of_split_guarantee,
            ),
            amt_paid_to_sub: Number(finalPaymentSurety?.amt_paid_to_sub),
            sep_deposit_amt: Number(finalPaymentSurety?.sep_deposit_amt),
            sep_deposit_no: finalPaymentSurety?.sep_deposit_no,
            sep_maturity_amt: Number(finalPaymentSurety?.sep_maturity_amt),
            sep_deposit_maturity_date:
              finalPaymentSurety?.sep_deposit_maturity_date,
            interest_rate: Number(finalPaymentSurety?.interest_rate),
            split_guarantee_details: SuretysetData,
          },
        }),
      ...(finalPaymentSurety?.final_surety_type === "others" &&
        finalPaymentSurety?.other_surety_type === "gold_guarantee" && {
          other_surety_type: finalPaymentSurety?.other_surety_type,
          gold_guarantee_value: {
            total_weight: finalPaymentSurety?.total_weight,
            no_of_item: Number(finalPaymentSurety?.no_of_item),
            valuation_amt: Number(finalPaymentSurety?.valuation_amt),
            locker_location: finalPaymentSurety?.locker_location,
            item_details: SuretysetData,
            final_surety_comment: finalPaymentSurety?.final_surety_comment,
          },
        }),
      created_by: cookies.get("emp_role"),
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createFinalSurety",
          params: {
            applicant_id: editApplication?.applicant_id,
          },
          data: postData,
        }),
      );
      if (response?.payload?.data?.status === 201) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllApplications",
          }),
        );
      }
    } catch (e) {
      console.log(e);
    }
  };

  const handleFinalSuretyApprove = async () => {
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "suretyApproval",
          params: {
            applicant_id: finalSuretyDetails?.applicant_id,
          },
          data: {
            final_surety_approved: true,
          },
        }),
      );
      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllApplications",
          }),
        );
        setShowForm(false);
      }
    } catch (e) {
      console.log(e, "error in final surety approve");
    }
  };

  useEffect(() => {
    if (!getGroups) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getGroups",
        }),
      );
    }
  }, [dispatch, getGroups]);

  useEffect(() => {
    const maxAmount = selectBulk
      ? Number(
          Math.abs(
            editApplication?.reduce(
              (acc, item) => acc + Number(item?.ins_due),
              0,
            ),
          ),
        )
      : Number(editApplication?.ins_due);

    if (maxAmount && !collectionDetails?.amount_paid) {
      setCollectionDetails((prev) => ({
        ...prev,
        amount_paid: maxAmount,
      }));
    }
  }, [selectBulk, editApplication]);

  useEffect(() => {
    setCollectionDetails((prev) => {
      const newExcess = excessAmount > 0 ? excessAmount : prev?.excess_amount;
      if (prev.excess_amount === newExcess) return prev;
      return {
        ...prev,
        excess_amount: newExcess,
      };
    });
  }, [excessAmount]);

  const handleCollectionChange = ({ target: { name, value } }) => {
    try {
      if (name === "amount_paid") {
        if (value === "") {
          setCollectionDetails((prev) => ({
            ...prev,
            amount_paid: "",
          }));
          return;
        }

        const enteredValue = Number(value);
        const maxAmount = selectBulk
          ? Math.abs(
              editApplication?.reduce(
                (acc, item) => acc + Number(item?.ins_actual_due),
                0,
              ),
            )
          : Number(editApplication?.ins_actual_due);

        if (enteredValue > maxAmount) {
          return;
        }
        setCollectionDetails((prev) => ({
          ...prev,
          amount_paid: enteredValue,
        }));
        return;
      }

      if (name === "chit_id") {
        const filteredApplications = getAllApplications?.filter(
          (app) => app.chit_id === value && app.lot_no !== "MFC-00",
        );
        setGetLotList(
          filteredApplications?.map((app, index) => ({
            id: index + 1,
            name: `${app.full_name}(${app.lot_no})`,
          })),
        );
      }
      if (name.startsWith("payment_type.")) {
        const fieldName = name.split(".")[1];
        setCollectionDetails((prev) => ({
          ...prev,
          payment_type: {
            ...prev.payment_type,
            [fieldName]: value,
          },
        }));
        return;
      }

      setCollectState((prev) => ({
        ...prev,
        selectedChargedValue:
          name === "amount_type"
            ? value === "charges"
            : prev.selectedChargedValue,
        selectedMode: name === "mode_of_payment" ? value : prev.selectedMode,
        dropdownValue: name === "charge_type" ? value : prev.dropdownValue,
      }));

      setCollectionDetails((prev) => ({
        ...prev,
        [name]: value,
      }));
    } catch (error) {
      console.error("Error in form handling:", error);
    }
  };
  const departmentType = getAllAttribute?.departments
    ?.filter((item) => item?.department !== null && item?.department !== "NULL")
    ?.map((depart) => ({
      id: depart?.id,
      name: depart?.department,
    }));
  const designationType = getAllAttribute?.designations
    ?.filter(
      (item) => item?.designation !== null && item?.designation !== "NULL",
    )
    ?.map((desc) => ({
      id: desc?.id,
      name: desc?.designation,
    }));

  const employeeRole = getAllAttribute?.emp_roles
    ?.filter((item) => item?.emp_role !== null && item?.emp_role !== "NULL")
    ?.map((desc) => ({
      item: desc?.id,
      name: desc?.emp_role,
    }));

  const handleIntimationSubmit = () => {
    if (!getGroups || getGroups?.length === 0) {
      setError("No groups data available");
      return;
    }

    const selectedGroup = getGroups?.find(
      (g) => g.chit_id === selectedData?.chit_id,
    );
    if (!selectedGroup) {
      setError("Group not found");
      return;
    }
    downloadIntimationPDF(selectedGroup);
  };

  const handleSaveCollection = async () => {
    // if (role !== "Cashier-Collection") return;

    const insDue = Number(editApplication?.ins_due) || 0;
    const amountPaid = Number(collectionDetails?.amount_paid) || 0;
    const excess = Number(collectionDetails?.excess_amount) || 0;

    const pending = Math.max(insDue - amountPaid, 0);
    const useFromExcess = Math.min(pending, excess);

    const finalAmountPaid = amountPaid + useFromExcess;
    const finalExcess = excess - useFromExcess;

    const selectedInsNums = selectBulk
      ? editApplication.map((i) => i.ins_no).sort((a, b) => a - b)
      : [editApplication?.ins_no];

    const minSelected = Math.min(...selectedInsNums);
    const previousUnpaid = getInstallment?.find(
      (item) => item.ins_no < minSelected && item.ins_paid !== "paid",
    );

    if (previousUnpaid) {
      toast.error(`Installment ${previousUnpaid.ins_no} must be paid first`);
      return;
    }

    let missingUnpaid = null;

    for (let i = 0; i < selectedInsNums.length - 1; i++) {
      const start = selectedInsNums[i];
      const end = selectedInsNums[i + 1];

      for (let num = start + 1; num < end; num++) {
        const found = getInstallment?.find((item) => item.ins_no === num);

        if (found && found.ins_paid !== "paid") {
          missingUnpaid = num;
          break;
        }
      }

      if (missingUnpaid) break;
    }

    if (missingUnpaid) {
      toast.error(`Installment ${missingUnpaid} is not paid`);
      return;
    }
    const formatPaidDate = (selectedDate) => {
      const now = moment();
      return moment(selectedDate)
        .set({
          hour: now.hour(),
          minute: now.minute(),
          second: now.second(),
        })
        .format("YYYY-MM-DDTHH:mm:ssZ");
    };

    const payload = {
      ins_no: collectionDetails.ins_no,
      receipt_no: collectionDetails.receipt_no,
      ins_paid_date: formatPaidDate(collectionDetails.ins_paid_date),
      amount_type: collectionDetails.amount_type,
      mode_of_payment: collectionDetails.mode_of_payment,
      ...(collectionDetails.amount_type === "charges" && {
        charge_type: collectionDetails.charge_type,
      }),
      ...(["NEFT", "Client Transfer", "Cheque"].includes(
        collectionDetails.mode_of_payment,
      ) && {
        payment_type: {
          deposit_bank: collectionDetails.payment_type.deposit_bank,
          "cheque-trans_no": collectionDetails.payment_type["cheque-trans_no"],
          "cheque-trans_date":
            collectionDetails.payment_type["cheque-trans_date"],
          ...(collectionDetails.mode_of_payment === "Cheque" && {
            source_bank: collectionDetails.payment_type.source_bank,
          }),
          cheque_status: collectionDetails.payment_type.cheque_status,
        },
      }),
      ...(collectionDetails.mode_of_payment === "Prize Money Adjustment" && {
        chit_id: collectionDetails.chit_id,
        lot_no: removeId(collectionDetails.lot_no),
      }),
      excess_amount: finalExcess,
      amount_paid: finalAmountPaid,
      cashier_executive: cashierExecutive,
      cashier_comment: collectionDetails.cashier_comment,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "markInstallmentAsPaid",
          params: {
            applicant_id: selectBulk
              ? editApplication[0]?.applicant_id
              : editApplication?.applicant_id,
          },
          data: payload,
        }),
      ).unwrap();
      if (response?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllUnpaidDues",
          }),
        );
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllPaidInstallments",
          }),
        );
        setCollectionDetails({
          ins_no: "",
          ins_paid_date: "",
          amount_type: "",
          charge_type: "",
          mode_of_payment: "",
          chit_id: "",
          lot_no: "",
          amount_paid: "",
          payment_type: {
            deposit_bank: "",
            source_bank: "",
            "cheque-trans_no": "",
            "cheque-trans_date": "",
          },
          cashier_comment: "",
          cashier_executive: "",
        });
      }
    } catch (e) {
      console.log("Error: " + e.message);
    }
  };

  const branchLists = getAllBranch?.branches?.map((item) => ({
    id: `${item.id}`,
    name: `${item.branch}`,
  }));
  const [showIGST, setShowIGST] = useState(false);

  const allowedBranches = ["Puducherry", "Puducherry Villianur", "Karaikal"];

  const convertToValue = (inputString) => {
    if (inputString) {
      const match = Helpers.convertValue(inputString);
      return Math.round(match * 0.005);
    }
    return 0;
  };

  const getAllEmployees = useSelector(
    (state) => state.resource.globalStore.getAllEmployees,
  );

  //   setAllEmployeeData(allEmployee);
  // }, [getAllEmployees]);

  // useEffect(() => {
  //   if (!getAllEmployees) {
  //     dispatch(fetchDynamicResource({ resourceType: "getAllEmployees" }));
  //   }
  // }, [dispatch, getAllEmployees]);

  const handleAddInput = () => {
    setInputFields((prevFields) => {
      if (prevFields.length >= 5) {
        return prevFields;
      }

      const lastField = prevFields[prevFields.length - 1];
      const isNameEmpty = lastField.value.trim() === "";
      const isFileEmpty = !lastField.file;

      if (isNameEmpty || isFileEmpty) {
        return prevFields.map((field, idx) =>
          idx === prevFields.length - 1
            ? {
                ...field,
                error:
                  isNameEmpty && isFileEmpty
                    ? "Please enter document name and upload a file"
                    : isNameEmpty
                      ? "Please enter document name"
                      : "Please upload a file",
              }
            : field,
        );
      }

      return [
        ...prevFields,
        {
          id: prevFields.length + 1,
          value: "",
          file: null,
          error: "",
          label: `doc_${prevFields.length + 1}`,
        },
      ];
    });
  };

  const handleRemoveInput = (id) => {
    setInputFields(inputFields.filter((field) => field.id !== id));
  };

  const handleCaseInput = (id, newValue) => {
    setInputFields((prev) =>
      prev.map((field) =>
        field.id === id
          ? {
              ...field,
              value: newValue,
              error:
                field.file && newValue.trim() === ""
                  ? "Please enter document name"
                  : "",
            }
          : field,
      ),
    );
  };

  const handleInputChange = (e) => {
    // if (role === "senior_manager") return;

    const { name, type, value, checked } = e.target;

    if (name === "password") {
      if (!/^[a-zA-Z0-9@#$%^&*]*$/.test(value)) return;
      if (value.length > 8) return;
    }
    const integerFields = [];

    setErrorMessage((prevErrors) => {
      const newErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete newErrors[name];
      }
      return newErrors;
    });

    if (name) {
      if (pathname === "/hr") {
        if (name === "marital_status") {
          setSelectedStatus(value);
          if (["unmarried", "divorced"].includes(value)) {
            setNewHrData((prev) => ({
              ...prev,
              spouse_name: "",
            }));
          }
        }
        if (name === "introducer_type") {
          setIntroducerType(value);
        }
        setNewHrData((prev) => ({
          ...prev,
          [name]: value,
        }));
      } else {
        setNewApplicationForm((prev) => {
          let parsedValue = integerFields.includes(name)
            ? parseInt(value || "0", 10)
            : value;

          if (integerFields.includes(name)) {
            if (value === "") {
              parsedValue = "";
            } else if (/^\d*$/.test(value)) {
              parsedValue = parseInt(value, 10);
            } else {
              return prev;
            }
          }
          if (name === "branch") {
            const isAllowed = allowedBranches.includes(value);
            setShowIGST(isAllowed);
            setNewApplicationForm((prev) => ({
              ...prev,
              branch: value,
              is_igst: isAllowed,
            }));
          }
          if (name === "replacement_for_transfer") {
            parsedValue =
              value === "yes" ? true : value === "no" ? false : prev[name];
            setLOT(parsedValue);
          }
          if (name === "substitute_application") {
            const isYes =
              value === "yes" ? true : value === "no" ? false : prev[name];
            setNewApplicationForm((prev) => {
              const updatedState = {
                ...prev,
                substitute_application: isYes,
                lot_no: "",
                removal_by: "",
              };

              if (isYes && prev.chit_id) {
                dispatch(
                  fetchDynamicResource({
                    resourceType: "getAllRemovedApplication",
                  }),
                );
              } else {
                setGetLotList([]);
              }

              return updatedState;
            });
          }
          if (name === "employee_name") {
            const selectedEmployee = employeeList?.find(
              (e) => e.full_name === value,
            );
            setRefCode(value);
            setNewApplicationForm((prev) => ({
              ...prev,
              ref_code: selectedEmployee?.ref_code || "",
            }));
          }

          if (name === "lot_no") {
            if (newApplicationForm.substitute_application === "yes") {
              setNewApplicationForm((prev) => ({
                ...prev,
                removal_by: removeName(value),
                lot_no: removeId(value),
              }));
            } else {
              setNewApplicationForm((prev) => ({
                ...prev,
                lot_no: value,
              }));
            }
          }
          if (name === "marital_status") {
            setSelectedStatus(value);
            if (["unmarried", "divorced"].includes(value)) {
              setNewApplicationForm((prev) => ({
                ...prev,
                spouse_name: "",
              }));
            }
          }
          if (pathname === "/hr/employeelist") {
            setEditApplication((prev) => ({
              ...prev,
              [name]: value,
            }));
          } else if (pathname === "/hr") {
            setNewHrData((prev) => ({
              ...prev,
              [name]: value,
            }));
          } else {
            setNewApplicationForm((prev) => ({
              ...prev,
              [name]: value,
            }));
          }
          if (name === "introducer_type") {
            setIntroducerType(value);
          }
          if (name === "replacement_for_transfer" && !parsedValue) {
            delete newApplicationForm.lot_no;
          }
          return {
            ...prev,
            [name]: parsedValue,
          };
        });
      }

      if (name === "chit_id") {
        setLotList([]);
        setNewApplicationForm((prev) => ({
          ...prev,
          employee_share: convertToValue(value),
          lot_no: "",
        }));
      }
      if (name === "introducer_type") setSelectedState(value);
    }
  };

  const getRemoval = useSelector((state) =>
    getResourceCode(state, "getAllRemovedApplication"),
  ) || { data: [] };

  useEffect(() => {
    if (getRemoval?.data?.length === 0) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllRemovedApplication",
        }),
      );
    }
  }, [dispatch, getRemoval?.data?.length > 0]);

  useEffect(() => {
    if (
      newApplicationForm.substitute_application === "yes" &&
      newApplicationForm.chit_id &&
      getRemoval?.data?.length > 0
    ) {
      const filteredLots = getRemoval?.data
        .filter(
          (item) =>
            item.chit_id === newApplicationForm.chit_id &&
            item.removal_final_approval &&
            !item.is_substitute_application,
        )
        .map((application, index) => ({
          id: index,
          name: `${application.full_name} (${application.lot_no})`,
          value: application.lot_no,
          fullData: application,
        }));

      setGetLotList(filteredLots);
    }
  }, [
    getRemoval?.data,
    newApplicationForm.chit_id,
    newApplicationForm.substitute_application,
  ]);

  const isDisabled = ["unmarried", "divorced"].includes(selectedStatus);
  const isAbled = ["married", "widowed"].includes(selectedStatus);
  const handleSuretyChange = (e) => {
    // if (role === "senior_manager") return;

    const { name, value } = e.target;

    if (name === "property_value") {
      setSelectedProperties(value);
    }
    if (name === "surety_type") {
      setSelectedSurity(value);
      setPricedValue(null);
    }
    if (name === "property_type") {
      setSelectedPersonalProperty(value);
    }
    if (name === "personal_surety") {
      setSelectedPersonalSurety(value);
    }
    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });
    if (name === "surety_chit_id") {
      setEditApplication((prev) => ({
        ...prev,
        surety_lot_no: "",
      }));
    }

    const numericValue = Number(value);
    if (
      name === "undertaking_months" &&
      GroupDuration &&
      numericValue > GroupDuration
    ) {
      return;
    }

    setEditApplication((prev) => ({
      ...prev,
      [name]: numericValue,
    }));

    setEditApplication((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // const handleSuretyChange = (e) => {
  //   const { name, value } = e.target;

  //   if (name === "property_value") setSelectedProperties(value);
  //   if (name === "surety_type") {
  //     setSelectedSurity(value);
  //     setPricedValue(null);
  //   }
  //   if (name === "property_type") setSelectedPersonalProperty(value);
  //   if (name === "personal_surety") setSelectedPersonalSurety(value);

  //   if (name === "surety_chit_id") {
  //     setEditApplication((prev) => ({
  //       ...prev,
  //       surety_lot_no: "",
  //     }));
  //   }

  //   if (
  //     [
  //       "employee_type",
  //       "annual_salary",
  //       "no_of_guarantee",
  //       "surety_address",
  //     ].includes(name)
  //   ) {
  //     setEditApplication((prev) => ({
  //       ...prev,
  //       personal_surety_value: {
  //         ...prev.personal_surety_value,
  //         [name]: value,
  //       },
  //     }));
  //   } else {
  //     setEditApplication((prev) => ({
  //       ...prev,
  //       [name]: value,
  //     }));
  //   }
  // };

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  const cachedData = useMemo(() => getAllChits, []);

  const pledgedChitIds =
    finalSuretyDetails?.property_security_value?.property_charges?.map(
      (charge) => charge?.pledged_chit_id?.toLowerCase(),
    ) || [];

  const parsedChit = JSON.parse(
    finalSuretyDetails?.chit_undertaking_value || "{}",
  );
  const chargesChitIds =
    parsedChit?.prized_chit?.charges_value?.map((charge) =>
      charge?.chit_id?.toLowerCase(),
    ) || [];

  const parsedFull = JSON.parse(
    finalSuretyDetails?.full_settlement_value || "{}",
  );
  const chargesFullsets =
    parsedFull?.diminution_values?.map((charge) =>
      charge?.chit_id?.toLowerCase(),
    ) || [];

  const parsedFinal = JSON.parse(
    finalSuretyDetails?.final_settlement_value || "{}",
  );
  const chargesFinalsets = parsedFinal?.other_chit_id?.toLowerCase();

  const filteredApplications = getAllApplications?.filter((application) => {
    const appChitId = application.chit_id?.toLowerCase();
    return (
      // appChitId === selectedLot?.toLowerCase() ||
      appChitId === editApplication?.surety_chit_id?.toLowerCase() ||
      appChitId === finalPaymentSurety?.other_chit_id?.toLowerCase() ||
      pledgedChitIds.includes(appChitId) ||
      chargesChitIds.includes(appChitId) ||
      chargesFullsets.includes(appChitId) ||
      appChitId === chargesFinalsets
    );
  });

  function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }
  const removeName = (str) => str?.split("(")[0]?.trim();

  const handleSuretysetChange = (index, field, value) => {
    if (field === "chit_id" || field === "pledged_chit_id") {
      setSelectedLot((prev) => ({
        ...prev,
        [index]: value,
      }));

      const selectedChitId = value?.toLowerCase();

      const filteredApplications = getAllApplications?.filter((application) => {
        const appChitId = application.chit_id?.toLowerCase();
        return (
          appChitId === selectedChitId ||
          appChitId === editApplication?.surety_chit_id?.toLowerCase() ||
          appChitId === finalPaymentSurety?.other_chit_id?.toLowerCase() ||
          pledgedChitIds.includes(appChitId) ||
          chargesChitIds.includes(appChitId) ||
          chargesFullsets.includes(appChitId) ||
          appChitId === chargesFinalsets
        );
      });

      const applicantOptions = filteredApplications
        ?.filter(
          (app) =>
            !app.lot_no?.startsWith("MFC-00") &&
            !(
              String(app.chit_id).toLowerCase() ===
                String(editApplication?.chit_id).toLowerCase() &&
              String(app.lot_no) === String(editApplication?.lot_no)
            ),
        )
        ?.map((application, i) => ({
          id: i,
          name: `${application.lot_no} (${application.full_name})`,
        }));

      setSuretysetData((prev) =>
        prev.map((policy, i) =>
          i === index
            ? {
                ...policy,
                [field]: value,
                ...(field === "pledged_chit_id"
                  ? { pledged_name: "", pledged_future_due: "" }
                  : { full_name: "", future_dues: "" }),
              }
            : policy,
        ),
      );

      setSuretyApplicantOptions((prev) => ({
        ...prev,
        [index]: applicantOptions || [],
      }));

      setFilteredApps((prev) => ({
        ...prev,
        [index]: filteredApplications || [],
      }));

      return;
    }

    setSuretysetData((prev) =>
      prev.map((policy, i) => {
        if (i !== index) return policy;

        const lotNo = removeName(value);
        const filteredList = filteredApps?.[index] || [];

        const futureDues =
          filteredList.find((item) => item.lot_no === lotNo)?.future_dues || 0;

        switch (field) {
          case "pledged_name":
            return {
              ...policy,
              pledged_name: value,
              pledged_future_due: futureDues,
            };

          case "full_name":
            return {
              ...policy,
              full_name: value,
              future_dues: futureDues,
            };

          default:
            return { ...policy, [field]: value };
        }
      }),
    );
  };

  const handleSuretyupdateChange = (index, field, value) => {
    const removeName = (str) => str.split("(")[0].trim();

    // Update the future dues for lot-based selections
    const lotNo = removeName(value);
    const futureDuesByChit = filteredApps?.[index]?.find(
      (item) => item.lot_no === lotNo,
    )?.future_dues;

    setFuturedDues(futureDuesByChit || 0);

    setFinalSuretyDetails((prev) => {
      const updatedSuretyData = (
        prev.final_surety_type === "property_security"
          ? prev.property_security_value?.property_charges
          : prev.final_surety_type === "chit_undertaking"
            ? JSON.parse(prev.chit_undertaking_value || "{}")?.prized_chit
                ?.charges_value
            : prev.final_surety_type === "full_settlement"
              ? JSON.parse(prev.full_settlement_value || "{}")
                  ?.diminution_values
              : prev.final_surety_type === "personal_surety"
                ? JSON.parse(prev.personal_surety_value || "{}")
                    ?.guarantee_values
                : prev.final_surety_type === "others" &&
                    prev.other_surety_type === "gold_guarantee"
                  ? JSON.parse(prev.gold_guarantee_value || "{}")?.item_details
                  : prev.final_surety_type === "others" &&
                      prev.other_surety_type === "sip_guarantee"
                    ? JSON.parse(prev.sip_guarantee_value || "{}")
                        ?.split_guarantee_details
                    : prev.final_surety_type === "others" &&
                        prev.other_surety_type === "lic_policy"
                      ? JSON.parse(prev.lic_policy_value || "{}")
                          ?.policy_details
                      : null
      )?.map((item, i) => {
        if (i !== index) return item;

        // 🟢 Handle chit selection
        if (field === "pledged_chit_id" || field === "chit_id") {
          const selectedChitId = value?.toLowerCase();

          // Filter applications only for this chit_id
          const filtered =
            getAllApplications?.filter(
              (app) => app.chit_id?.toLowerCase() === selectedChitId,
            ) || [];

          // Generate applicant options for dropdown
          const applicantOptions = filtered
            ?.filter(
              (app) =>
                !app.lot_no?.startsWith("MFC-00") &&
                !(
                  String(app.chit_id).toLowerCase() ===
                    String(editApplication?.chit_id).toLowerCase() &&
                  String(app.lot_no) === String(editApplication?.lot_no)
                ),
            )
            ?.map((application, i) => ({
              id: i,
              name: `${application.lot_no} (${application.full_name})`,
            }));

          // Update per-index filtered data
          setSelectedLot((prev) => ({ ...prev, [index]: value }));
          setFilteredApps((prev) => ({ ...prev, [index]: filtered }));
          setSuretyApplicantOptions((prev) => ({
            ...prev,
            [index]: applicantOptions,
          }));

          // Reset dependent fields
          if (field === "pledged_chit_id") {
            return {
              ...item,
              pledged_chit_id: value,
              pledged_name: "",
              pledged_future_due: "",
            };
          }

          if (field === "chit_id") {
            return {
              ...item,
              chit_id: value,
              lot_no: "",
              full_name: "",
              future_dues: "",
            };
          }
        }

        // 🟢 Handle pledged_name selection — fetch future dues for this index
        if (field === "pledged_name") {
          return {
            ...item,
            pledged_name: value,
            pledged_future_due: futureDuesByChit || 0,
          };
        }

        // 🟢 Handle lot_no/full_name selection (normal chit)
        if (["lot_no", "full_name"].includes(field)) {
          return {
            ...item,
            [field]: value,
            future_dues: futureDuesByChit || 0,
          };
        }

        // Default case for all other fields
        return { ...item, [field]: value };
      });

      // Preserve your complex final_surety_type structure updates
      const update = (key, val) => ({ ...prev, [key]: val });

      if (prev.final_surety_type === "property_security") {
        return update("property_security_value", {
          ...prev.property_security_value,
          property_charges: updatedSuretyData,
        });
      }

      if (prev.final_surety_type === "chit_undertaking") {
        const chitValue = JSON.parse(prev.chit_undertaking_value || "{}");
        chitValue.prized_chit.charges_value = updatedSuretyData;
        return update("chit_undertaking_value", JSON.stringify(chitValue));
      }

      if (prev.final_surety_type === "full_settlement") {
        const chitValue = JSON.parse(prev.full_settlement_value || "{}");
        chitValue.diminution_values = updatedSuretyData;
        return update("full_settlement_value", JSON.stringify(chitValue));
      }

      if (prev.final_surety_type === "personal_surety") {
        const chitValue = JSON.parse(prev.personal_surety_value || "{}");
        chitValue.guarantee_values = updatedSuretyData;
        return update("personal_surety_value", JSON.stringify(chitValue));
      }

      if (
        prev.final_surety_type === "others" &&
        prev.other_surety_type === "gold_guarantee"
      ) {
        const chitValue = JSON.parse(prev.gold_guarantee_value || "{}");
        chitValue.item_details = updatedSuretyData;
        return update("gold_guarantee_value", JSON.stringify(chitValue));
      }

      if (
        prev.final_surety_type === "others" &&
        prev.other_surety_type === "sip_guarantee"
      ) {
        const chitValue = JSON.parse(prev.sip_guarantee_value || "{}");
        chitValue.split_guarantee_details = updatedSuretyData;
        return update("sip_guarantee_value", JSON.stringify(chitValue));
      }

      if (
        prev.final_surety_type === "others" &&
        prev.other_surety_type === "lic_policy"
      ) {
        const chitValue = JSON.parse(prev.lic_policy_value || "{}");
        chitValue.policy_details = updatedSuretyData;
        return update("lic_policy_value", JSON.stringify(chitValue));
      }

      return prev;
    });

    // Mirror data in local state
    setfinalSuretySetdata((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  };

  const applicantOptions = filteredApplications
    ?.filter(
      (app) =>
        !app.lot_no?.startsWith("MFC-00") &&
        !(
          String(app.chit_id).toLowerCase() ===
            String(editApplication?.chit_id).toLowerCase() &&
          String(app.lot_no) === String(editApplication?.lot_no)
        ),
    )
    ?.map((application, i) => ({
      id: i,
      name: `${application.lot_no} (${application.full_name})`,
    }));

  const loadMoreItems = () => {
    if (isFetching || loading || itemsToShow >= cachedData?.length) return;
    setIsFetching(true);
    setLoading(true);
    setTimeout(() => {
      setItemsToShow((prev) => Math.min(prev + 10, cachedData?.length));
      setIsFetching(false);
      setLoading(false);
    }, 1000);
  };

  const handleScroll = (e) => {
    const bottom =
      e.target.scrollHeight - e.target.scrollTop <= e.target.clientHeight + 50;
    if (bottom && !isFetching && !loading) {
      loadMoreItems();
    }
  };

  const filteredApplicationOption = suretyApplicantOption?.[0];

  const handleSaveSurety = async () => {
    if (
      role !== "General Manager-Development" &&
      role !== "Associates-Development" &&
      role !== "Senior Manager-Development"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const postData = {
      updated_by: role,
      surety_type: Helpers.transform(editApplication.surety_type),
      surety_comment: editApplication.surety_comment,
      ...([
        "chit_undertaking",
        "full_settlement",
        "continuous_property",
        "final_settlement",
      ].includes(editApplication.surety_type || selectedSurity) && {
        surety_chit_id: editApplication.surety_chit_id,
        surety_future_due: editApplication.surety_future_due,
        surety_lot_no: editApplication.surety_lot_no,
      }),
      ...((editApplication.surety_type === "undertaking" ||
        selectedSurity === "undertaking") && {
        undertaking_months: editApplication.undertaking_months,
      }),

      ...((editApplication.surety_type === "property_security" ||
        selectedSurity === "property_security") && {
        property_type: editApplication.property_type,
        property_value: editApplication.property_value,
      }),

      ...((editApplication.surety_type === "personal_surety" ||
        selectedSurity === "personal_surety") && {
        personal_surety_type: editApplication?.personal_surety_type,
        surety_address: editApplication?.surety_address,
        ...(["employee_surety", "business_surety"].includes(
          editApplication?.personal_surety_type,
        )
          ? {
              no_of_guarantee: editApplication?.no_of_guarantee,
              annual_salary: editApplication?.annual_salary,
            }
          : {}),
        ...(editApplication?.personal_surety_type === "employee_surety"
          ? {
              employee_type: editApplication?.employee_type,
            }
          : {}),
      }),
      ...((editApplication.surety_type === "others" ||
        selectedSurity === "others") && {
        // surety_attachment: editApplication.surety_attachment,
        other_surety_type: editApplication.other_surety_type,
      }),
    };
    const getapplicant = getAllApplications?.find(
      (item) =>
        item.chit_id === editApplication?.chit_id &&
        item.lot_no === removeId(editApplication?.lot_no),
    )?.applicant_id;

    const isTransferUpdated = isTransfer?.[0]
      ? {
          ...editApplication,
          ...postData,
          replacement_for_transfer: true,
          lot_no: removeId(editApplication?.lot_no),
          country: "India",
        }
      : postData;

    const finalData = Helpers.createFormData(isTransferUpdated);
    const headers = {
      "Content-Type": "multipart/form-data",
    };
    if (!isTransfer?.[0]) {
      const { isValid, errorValidation } =
        Helpers.validateAllFields(isTransferUpdated);
      if (!isValid) {
        setErrorValidation(errorValidation);
        return;
      }
    }
    const updateTransferApplic = isTransfer?.[0]
      ? "updateTransferApplication"
      : `updateSuretyDetails/${editApplication?.applicant_id}`;
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: updateTransferApplic,
          data: finalData,
          params: {
            applicant_id: isTransfer?.[0] ? getapplicant : null,
          },
          headers: headers,
        }),
      ).unwrap();
      if (response?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" }),
        );
      }
    } catch (error) {
      console.error("Error updating surety details:", error);
    }
  };

  const handleFirstApproval = async () => {
    if (role !== "General Manager-Development") {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "firstApplicationApproval",
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: {
            app_first_approval: true,
          },
        }),
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" }),
        );
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };
  const handleReconsider = async (inputValue) => {
    if (role !== "General Manager-Development") {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const updatedReconsiderData = {
      reconsider_app: true,
      reconsider_reason: inputValue,
    };
    setTriggerReconsiderAlert(false);
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "firstApplicationApproval",
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: updatedReconsiderData,
        }),
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" }),
        );
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (editApplication?.applicant_id && selected === "md_details") {
          const response = await instance.get(
            `getConsentForm?applicant_id=${editApplication.applicant_id}`,
          );
          if (response?.status === 200) {
            getSetConsentForm(response?.data?.data);
          }
        }
      } catch (e) {
        console.log(e);
      }
    };
    fetchData();
  }, [editApplication?.applicant_id, selected]);

  const handleFinalApproval = async () => {
    if (role !== "Senior Manager-Development") {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to approve an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }

    if (editApplication?.app_first_approval === false) {
      Swal.fire({
        title: "Warning",
        text: "First approval not approved yet!",
        icon: "warning",
        confirmButtonText: "OK",
      });
      return;
    }
    const payload = {
      app_final_approval: true,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "finalApplicationApproval",
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: payload,
        }),
      );
      if (response?.payload?.data?.status === 200) {
        Swal.fire({
          title: "Success",
          text: "Application Final Approval and Installment updated successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" }),
        );
        const preAppResponse = await dispatch(
          fetchDynamicResource({
            resourceType: `preApplication`,
            params: {
              applicant_id: selectedData?.applicant_id,
              chit_id: selectedData?.chit_id,
              ...(!selectedData?.substitute_application && {
                replacement_for_transfer:
                  selectedData?.replacement_for_transfer,
              }),
            },
          }),
        );
        if (preAppResponse?.payload?.data?.installments?.length > 0) {
          await dispatch(
            fetchDynamicResource({ resourceType: "getAllUnpaidDues" }),
          );
        }
      }
    } catch (error) {
      console.error("An error occurred:", error);
      Swal.fire({
        title: "Error",
        text:
          error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };
  const { min, max } = editApplication?.installment_range || {};
  const insNo = min === max ? min : [min, max];

  const handleCollectionApproval = async () => {
    if (role !== "Branch Manager-Collection") {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const postData = {
      ins_no: insNo,
      receipt_no: editApplication?.receipt_no,
      ins_approval: true,
      updated_by: role,
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "installmentApproval",
          params: {
            applicant_id: editApplication?.applicant_id,
            receipt_no: editApplication?.receipt_no,
          },
          data: postData,
        }),
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" }),
        );
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllPaidInstallments" }),
        );
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };
  const handlePaidFirstApproval = async () => {
    if (role !== "General Manager-Individual") {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const postData = {
      ins_no: insNo,
      ins_first_approval: true,
      updated_by: role,
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "firstInstallmentApproval",
          params: {
            applicant_id: editApplication?.applicant_id,
            receipt_no: editApplication?.receipt_no,
            receipt_no: editApplication?.receipt_no,
          },
          data: postData,
        }),
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" }),
        );
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllPaidInstallments" }),
        );
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };

  const handleFormSubmit = () => {
    alert("CEO submitted successfully");
  };
  const handlePaySubmit = () => {
    alert("CEO submitted successfully");
  };
  const handlePaidFinalApproval = async () => {
    if (role !== "Senior Manager-Individual") {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    if (editApplication?.ins_first_approval == false) {
      Swal.fire({
        title: "Warning",
        text: "First level approval not approved yet!",
        icon: "warning",
        confirmButtonText: "OK",
      });
      return;
    }
    const postData = {
      ins_no: insNo,
      ins_final_approval: true,
      updated_by: role,
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "finalInstallmentApproval",
          params: {
            applicant_id: editApplication?.applicant_id,
            receipt_no: editApplication?.receipt_no,
          },
          data: postData,
        }),
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" }),
        );
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllPaidInstallments" }),
        );
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };
  const handleRejected = async (inputValue) => {
    if (role !== "Senior Manager-Development") {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to rejected the application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const updatedRejectedData = {
      reject_app: true,
      reject_reason: inputValue,
    };
    setTriggerRejectedtAlert(false);
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "finalApplicationApproval",
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: updatedRejectedData,
        }),
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" }),
        );
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };

  const handleSubmit = async () => {
    const { isValidation, sanitizedData, errors } = validateAndSanitizeData(
      newHrData,
      // ["aadhar_no", "email", "pincode", "mobile_no", "pan_number"],
      ["mobile_no"],
      { maritalStatus: selectedStatus },
    );

    if (!isValidation) {
      showValidationErrors(errors);
      return;
    }
    const postData = {
      ...newHrData,
      created_by: role,
      ref_amt: 0,
      is_active: true,
    };

    const formData = Helpers.createFormData(postData);

    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createEmployee",
          data: formData,
          headers: { "Content-Type": "multipart/form-data" },
        }),
      );

      if (response?.payload?.data?.status === 200) {
        const listRes = await dispatch(
          fetchDynamicResource({
            resourceType: "getAllEmployees",
          }),
        );
        const employees =
          listRes?.payload?.data?.data || listRes?.payload?.data || [];

        const createdEmployee = employees.find(
          (emp) => emp.email === newHrData.email,
        );

        const empId = createdEmployee.emp_id;
        const password = createdEmployee.password;

        await Swal.fire({
          title: "Employee Created Successfully",
          html: `
               <div style="font-size:14px; line-height:1.3">
              <b>Kindly note down the Credential for Future Reference</b><br/>
               <br/>
               <div style="display:flex;justify-content:center;">
               <div style="width:90px;text-align:center;"><b>Emp-ID:</b></div>
               <div><b>${empId}</b></div>
               </div>

               <div style="display:flex;justify-content:center;">
               <div style="width:90px;text-align:center;"><b>Password:</b></div>
               <div><b>${password}</b></div>
               </div>
                </div>
              `,
          icon: "success",
          confirmButtonText: "OK",
          customClass: {
            popup: "compact-swal",
          },
          width: "50vw",
          allowOutsideClick: false,
        });

        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllEmployees",
          }),
        );

        navigate("/hr/employeelist");
        setShowForm(false);

        setNewHrData({
          ...defaultQuery,
          ot_applicable: "",
          emp_rights: "",
          is_active: true,
          emp_role: "",
          reporting_manager: "",
          date_of_joining: "",
          designation: "",
          department: "",
          password: "",
          epf_number: "",
          pan_number: "",
        });
      }
    } catch (e) {
      console.log(e);
    }
  };

  // const handleSelectedSurety = (e) => {
  //   const input = e.target.value;
  //   setSearchValue(input);
  //   if (input.length === 14) {
  //     const matchedSurety = local.getAllSuretyMembers.find(
  //       (surety) => surety.aadhar_no === input
  //     );
  //     if (matchedSurety) {
  //       setSuretyData({
  //         aadhar_no: matchedSurety.aadhar_no,
  //         member_name: matchedSurety.member_name,
  //         surety_id: matchedSurety.surety_id,
  //       });
  //       if (
  //         matchedSurety?.surety_id === null ||
  //         matchedSurety?.surety_id === "" ||
  //         matchedSurety?.surety_id === undefined
  //       ) {
  //         setTriggerSuretyAlert(true);
  //       }
  //     } else {
  //       setSuretyData({ member_name: "", surety_id: "" });
  //       setTriggerErrorAlert(true);
  //     }
  //   } else {
  //     setSuretyData({ member_name: "", surety_id: "" });
  //   }
  // };

  const commonPersonalFields = [
    "branch",
    "salutation",
    ...(newApplicationForm.salutation !== "m/s" &&
    editApplication?.salutation !== "m/s"
      ? ["dob", "marital_status"]
      : []),
    "gender",
    "full_name",
  ];

  const commonAddressFields = [
    "address",
    "state",
    // "country",
    "pincode",
    "mobile_no",
    "city",
  ];

  const commonRolesFields = [
    "emp_role",
    "department",
    "designation",
    "emp_rights",
    // "pan_number",
    "reporting_manager",
    "date_of_joining",
    "password",
    "ot_applicable",
    // "epf_number",
  ];

  const specificPersonalFields =
    pathname === "/hr"
      ? ["email"]
      : pathname === "/development/application"
        ? [
            // "other_income",
            "chit_id",
            "lot_no",
            ...(newApplicationForm.salutation !== "m/s" &&
            editApplication?.salutation !== "m/s"
              ? ["father_name", "aadhar_no"]
              : []),
            "canvasser_comment",
            "occupation",
            "source_income",
            "monthly_income",
            "customer_type",
            "certain_app_fee",
            ...(isAbled &&
            newApplicationForm.salutation !== "m/s" &&
            editApplication?.salutation !== "m/s"
              ? ["spouse_name"]
              : []),
            ...(isTransfer?.[0] ? ["lot_no"] : []),
            ...(newApplicationForm?.is_gst === "yes" ||
            ["yes", true].includes(editApplication?.is_gst)
              ? ["gst_no"]
              : []),
          ]
        : [];

  const specificOtherDetailsFields =
    pathname === "/development/application"
      ? [
          "introducer_type",
          ...(introducerType === "employee"
            ? ["employee_name", "employee_share"]
            : []),
          ...(introducerType === "agent"
            ? ["agent_name", "agent_commission"]
            : []),
        ]
      : [];

  const specificAddressFields =
    pathname === "/hr" ? ["country", "city", "state", "mobile_no"] : [];

  const requiredFields = {
    personal_details: [...commonPersonalFields, ...specificPersonalFields],
    address_details: [...specificAddressFields],
    "roles&rights": [...commonRolesFields],
    other_details: [...commonAddressFields, ...specificOtherDetailsFields],
  };

  const isEditApplicant = editApplication?.branch
    ? editApplication
    : newApplicationForm;

  const validateFields = (section) => {
    const newErrors = {};
    const dataToValidate = pathname === "/hr" ? newHrData : isEditApplicant;
    const fieldsToValidate = requiredFields[section] || [];

    const hrPaths = ["/hr", "/hr/employeelist"];
    // if (
    //   (pathname === "/development/application" &&
    //     selected === "personal_details" &&
    //     !isEditApplicant?.dob) ||
    //   (hrPaths.includes(pathname) &&
    //     selected === "personal_details" &&
    //     !newHrData?.dob)
    // ) {
    //   newErrors.dob = "Date of Birth is required";
    // }

    // if (
    //   hrPaths.includes(pathname) &&
    //   selected === "roles&rights" &&
    //   !newHrData?.date_of_joining
    // ) {
    //   newErrors.date_of_joining = "Date of joining is required";
    // }

    // if (
    //   hrPaths.includes(pathname) &&
    //   selected === "roles&rights" &&
    //   (!newHrData?.password  || newHrData?.password.length < 8)
    // ) {
    //   newErrors.password = "Password must be at least 8 characters long";
    // }

    // if (hrPaths.includes(pathname) && selected === "roles&rights") {
    //   if (!newHrData?.pan_number) {
    //     newErrors.pan_number = "PAN number is required";
    //   } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(newHrData.pan_number)) {
    //     newErrors.pan_number = "Invalid PAN format (Example: ABCDE1234F)";
    //   }
    // }

    fieldsToValidate.forEach((field) => {
      const value = dataToValidate[field];
      if (!value || value.toString().trim() === "") {
        const formattedField = field
          .replace(/_/g, " ")
          .replace(/([a-z])([A-Z])/g, "$1 $2");
        newErrors[field] =
          `${Helpers.transformString(formattedField)} is required*`;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrorMessage(newErrors);
      return false;
    }
    setErrorMessage({});
    return true;
  };

  const getIntroducer = employeeList?.map((e, index) => ({
    id: index + 1,
    name: e.full_name,
  }));

  const filteredReportingManagers = employeeList
    ?.filter((emp) => emp?.emp_role === newHrData?.emp_role)
    ?.map((emp, index) => ({
      id: index + 1,
      name: emp.full_name,
    }));

  const isHRPath = pathname === "/hr" || pathname === "/hr/employeelist";
  const formData = isHRPath ? newHrData : newApplicationForm;

  const formLabel = isHRPath
    ? local.commonApplicationLabels
    : [
        ...local.commonApplicationLabels,
        { id: 9, name: "Passport", key: "passport" },
        ...(newApplicationForm.is_gst === "yes" ||
        ["yes", true].includes(editApplication?.is_gst)
          ? [{ id: 10, name: "GST Document*", key: "gst_doc" }]
          : []),
      ];

  const handleFileChange = (formType, key, file) => {
    console.log("formType:", formType, "key", key, "file", file);
    const updateState = (setStateFunction) => {
      setStateFunction((prevData) => {
        const updatedData = {
          ...prevData,
          [key]: file || null,
          // [key]: Array.isArray(file) ? file : [file],
        };
        return updatedData;
      });
    };
    if (formType === "newHrData") {
      updateState(setNewHrData);
    } else if (formType === "newApplicationForm") {
      updateState(setNewApplicationForm);
    } else if (formType === "editDetails") {
      updateState(setEditApplication);
    } else if (formType === "roc_file") {
      updateState(setRocData);
    } else if (formType === "final_surety_doc") {
      updateState(setFinalSuretyDoc);
    }
  };

  const handleDocumentChange = (event) => {
    const { value } = event.target;
    const newSelectedDocuments = [...value];
    const editNewDocuments = [...value];
    const updatedApplication = { ...newApplicationForm };
    const updateEditApplication = { ...editApplication };

    formLabel.forEach((label) => {
      const key = label.key;

      if (!newSelectedDocuments.includes(label.name)) {
        updatedApplication[key] = null;
        handleFileChange("newApplicationForm", key, null);
      }

      if (!editNewDocuments.includes(label.name)) {
        updateEditApplication[key] = null;
        handleFileChange("editDetails", key, null);
      }
    });

    setSelectedDocuments(newSelectedDocuments);
    setNewApplicationForm(updatedApplication);

    if (editNewDocuments.length === 0) {
      setEditApplication({});
      setEditSelectedDocuments([]);
    } else {
      setEditApplication(updateEditApplication);
      setEditSelectedDocuments(editNewDocuments);
    }
  };

  useEffect(() => {
    if (editApplication) {
      const matchedLabels = formLabel.filter((label) => {
        const key = label.key;
        return editApplication[key];
      });
      setEditSelectedDocuments(matchedLabels?.map((label) => label.name));
    }
  }, []);

  const { validateAndSanitizeData, showValidationErrors } = useValidation();

  useEffect(() => {
    if (getAllApplications) {
      const chitId = editApplication?.chit_id || lotList;
      const filteredApplications = getAllApplications?.filter(
        (app) => app.chit_id === chitId && app.transfered_member === true,
      );
      setGetLotList(
        filteredApplications?.map((app, index) => ({
          id: index + 1,
          name: app.lot_no,
        })),
      );
      setTransferedBy(
        filteredApplications?.find(
          (app) => app.lot_no === newApplicationForm?.lot_no,
        )?.full_name || "",
      );
      setRemovalBy(
        filteredApplications?.find(
          (app) => app.lot_no === newApplicationForm?.lot_no,
        )?.full_name || "",
      );
    }
  }, [
    editApplication,
    getAllApplications,
    lotList,
    newApplicationForm?.lot_no,
  ]);

  const handleUploadMultipleDoc = async () => {
    const payload = Helpers.createFormData(finalsuretyDoc);
    const headers = {
      "Content-Type": "multipart/form-data",
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: `finalSurety/uploadSuretyDocuments/${editApplication?.applicant_id}`,
          data: payload,
          headers: headers,
        }),
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({
            resourceType: "getFinalSurety",
          }),
        );
      }
    } catch (e) {
      console.log(e, "error from upload multiple doc");
    }
  };

  const resetForm = () => {
    setSelected(data[0]?.name || "");
    setSelectedDocuments(initialDocuments);
    setSelectedState(null);
    setNewApplicationForm({
      ...defaultQuery,
      smart_card_no: "",
      replacement_for_transfer: false,
      substitute_application:false,
      is_igst: false,
      chit_id: "",
      email: "",
      spouse_name: "",
      occupation: "",
      source_income: "",
      monthly_income: "",
      other_income: "",
      nominee_name: "",
      nominee_relation: "",
      nominee_contact: "",
      nominee_address: "",
      introducer_type: "",
      employee_name: "",
      ref_code: "",
      employee_share: "",
      alt_mobile_no: "",
      created_by: "",
      updated_by: "",
      canvasser_comment: "",
      lot_no: "",
    });
  };

  const handleSaveApplication = async () => {
    if (
      role !== "Senior Manager-Development" &&
      role !== "General Manager-Development" &&
      role !== "Associates-Development" &&
      role !== "Assistant Manager-Development"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }

    if (
      !validateFields("personal_details") ||
      !validateFields("other_details")
    ) {
      toast.error("Please fill in all required fields before submitting.");
      return;
    }

    const { isValidation, sanitizedData, errors } = validateAndSanitizeData(
      newApplicationForm,
      [
        ...(newApplicationForm.salutation !== "m/s" ? ["aadhar_no"] : []),
        "pincode",
        "mobile_no",
      ],
      { maritalStatus: selectedStatus },
    );

    if (!isValidation) {
      showValidationErrors(errors);
      return;
    }

    const requiredDocs = [
      { name: "Aadhar", value: newApplicationForm.aadhar_card },
      { name: "Signature", value: newApplicationForm.signature },
      ...(newApplicationForm.is_gst === "yes"
        ? [{ name: "GST Certificate", value: newApplicationForm.gst_doc }]
        : []),
    ];

    const missingDocs = requiredDocs
      .filter(
        (doc) =>
          !doc.value ||
          !(
            doc.value instanceof File ||
            (Array.isArray(doc.value) && doc.value.length > 0)
          ),
      )
      .map((doc) => doc.name);

    if (missingDocs.length > 0) {
      toast.error(`Please upload: ${missingDocs.join(", ")}`);
      return;
    }

    const postData = {
      ...newApplicationForm,
      ...(lot
        ? {
            lot_no: newApplicationForm.lot_no,
            transfer_by: transferdBy,
            removal_by: removalBy,
          }
        : { lot_no: Helpers.formatLotId(newApplicationForm.lot_no) }),
      created_by: role,
      certain_app_fee: newApplicationForm.certain_app_fee,
      is_gst: newApplicationForm.is_gst === "yes" ? true : false,
      substitute_application:
        newApplicationForm.substitute_application === "yes" ? true : false,
      aadhar_no: newApplicationForm.aadhar_no.replace(/\s/g, ""),
      ...(newApplicationForm?.introducer_type === "employee"
        ? {
            employee_name: newApplicationForm.employee_name,
            employee_share: newApplicationForm.employee_share,
            ref_code: newApplicationForm.ref_code,
          }
        : newApplicationForm?.introducer_type === "agent"
          ? {
              agent_name: newApplicationForm.agent_name,
              agent_commission: newApplicationForm.agent_commission,
            }
          : {}),
    };

    const formData = Helpers.createFormData(postData);
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createApplication",
          data: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),
      );
      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" }),
        );
        resetForm();
      }
    } catch (e) {
      console.log(e, "something Wrong create the application");
    }
  };

  const customClass = {
    container: "swal-container-custom",
  };
  const {
    account_no,
    deposit_amount,
    deposit_bank_name,
    deposit_date,
    deposit_type,
    maturity_date,
  } = bankDetails[0] ? bankDetails[0] : {};
  const [allAuctions, setAllAuctions] = useState([]);

  const getSecondAuctionDate = async (date) => {
    const formatedDate = date;
    const payload = {
      duration: editGroupCreation.duration,
      chit_id: editGroupCreation.chit_id,
      amount: editGroupCreation.amount,
      group_id: editGroupCreation.group_id,
      bid_range: editGroupCreation?.bid_range,
      // auction_start_time: editGroupCreation?.auction_start_time,
      // auction_end_time: editGroupCreation.auction_end_time,
      auction_time: editGroupCreation?.auction_time,
    };

    try {
      const response = await instance.post(
        `/getSecondAuctionDate?commencement_date=${formatedDate}`,
        payload,
      );
      if (response.status === 200) {
        setAllAuctions(response.data);
        setNextAuctionDate(
          new Date(response.data[1]?.auction_date).toISOString(),
        );
      }
    } catch (e) {
      console.log(e);
    }
  };
  const handleCommencement = (date) => {
    if (role === "Admin") return;
    const { value } = date?.target;
    getSecondAuctionDate(value);
    const formatDateToKolkata = (value) => {
      if (!value) return "";
      return value;
    };

    const formattedDate = formatDateToKolkata(value);

    setEditGroupCreation({
      ...editGroupCreation,
      commencement_date: formattedDate,
    });
    setFirstAuctionDate(formattedDate);

    const addMonthsToDate = (date, months) => {
      if (!moment(date).isValid()) return "Invalid Date";
      return moment(date).add(months, "months").utcOffset("+05:30");
      // .format("DD-MM-YYYY");
    };

    const nextAuction = addMonthsToDate(formattedDate, 1);

    setNextAuctionDate(nextAuction);
  };

  useEffect(() => {
    if (editGroupCreation?.commencement_date && duration && !isNaN(duration)) {
      const calculateTerminationDate = () => {
        const commencementDate = editGroupCreation?.commencement_date;
        if (!moment(commencementDate).isValid()) return "Invalid Date";
        return moment(commencementDate)
          .add(parseInt(duration), "months")
          .utcOffset("+05:30");
        // .format("DD-MM-YYYY");
      };

      const updatedTerminationDate = calculateTerminationDate();

      setEditGroupCreation({
        ...editGroupCreation,
        termination_date: moment(updatedTerminationDate).format(),
        // termination_date: updatedTerminationDate?.toISOString(),
      });
      setTerminationDate(updatedTerminationDate);
    }
  }, [editGroupCreation?.commencement_date, duration]);

  const [timeError, setTimeError] = useState("");

  const handleTimeChange = (formatted) => {
    setEditGroupCreation({
      ...editGroupCreation,
      auction_time: formatted,
    });
    setTimeError("");
  };

  const handleRequestClick = () => {
    setTriggerRequestAlert(true);
  };

  const handleApplicationEdit = (e) => {
    // if (role === "Senior Manager-Development") return;

    const { name, value } = e.target;
    const integerFields = [];

    setErrorMessage((prevErrors) => {
      const newErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete newErrors[name];
      }
      return newErrors;
    });

    let parsedValue = value;

    if (integerFields.includes(name)) {
      parsedValue = parseInt(value, 10);
    }

    if (name === "branch") {
      setTransferChits(
        isTransfer?.[2]?.filter((chit) => chit.branch === value),
      );
      const isAllowed = allowedBranches.includes(value);
      setShowIGST(isAllowed);
      setEditApplication((prev) => ({
        ...prev,
        branch: value,
        is_igst: isAllowed,
        chit_id: "",
      }));
    }

    if (name === "chit_id") {
      const employeeShare = convertToValue(value);
      setEditApplication((prev) => {
        return {
          branch: prev?.branch || "",
          chit_id: value,
          employee_share: employeeShare,
          canvasser_comment: "",
        };
      });
    }

    if (name === "lot_no") {
      const cleared = Object.keys(editApplication || {}).reduce((acc, key) => {
        acc[key] = null;
        return acc;
      }, {});

      const updatedApp = {
        ...cleared,
        chit_id: editApplication?.chit_id,
        branch: editApplication?.branch,
        lot_no: removeId(value),
        transfer_by: removeName(value),
        employee_share: editApplication?.employee_share,
      };

      setEditApplication(updatedApp);
      setEditSelectedDocuments(initialDocuments);
    }

    if (name === "is_gst") {
      parsedValue =
        value === "yes" ? true : value === "no" ? false : prev[name];
      setEditApplication((prev) => ({
        ...prev,
        is_gst: parsedValue,
      }));
      setEditSelectedDocuments((prev) => {
        if (value === "yes") {
          return [...prev, "GST Document*"];
        } else {
          return prev.filter((doc) => doc !== "GST Document*");
        }
      });
    }

    if (name === "employee_name") {
      const selectedEmployee = employeeList?.find((e) => e.full_name === value);
      setRefCode(value);
      setEditApplication((prev) => ({
        ...prev,
        ref_code: selectedEmployee?.ref_code || "",
      }));
    }
    if (name === "lot_no") {
      setGetLotno(value);
    }
    if (name === "marital_status") {
      setSelectedStatus(value);
      if (["unmarried", "divorced"].includes(value)) {
        setEditApplication((prev) => ({
          ...prev,
          spouse_name: "",
        }));
      }
    }
    if (name === "introducer_type") {
      setIntroducerType(value);
    }
    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    setEditApplication((prevState) => ({
      ...prevState,
      [name]: parsedValue,
    }));
  };

  const filteredTransferChits = transferChits?.map((chit, index) => {
    return {
      id: index + 1,
      name: chit.chit_id,
    };
  });

  const filteredTransferLots = isTransfer?.[2]?.filter(
    (chit) =>
      chit.branch === editApplication?.branch &&
      chit.chit_id === editApplication?.chit_id,
  );

  const listOfLotNos = filteredTransferLots?.map((lot, index) => {
    return {
      id: index + 1,
      name: `${lot.full_name}(${lot.lot_no})`,
    };
  });

  const handleEditAppUpdate = async () => {
    if (
      role == "Senior Manager-Human Resource" &&
      role == "General Manager-Human Resource" &&
      role !== "General Manager-Development" &&
      role !== "Associates-Development" &&
      role !== "Senior Manager-Development" &&
      role !== "Admin"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }

    const fieldsToValidate = [
      ...(editApplication?.salutation !== "m/s" ? ["aadhar_no"] : []),
      "mobile_no",
    ];

    const { isValidation, sanitizedData, errors } = validateAndSanitizeData(
      editApplication,
      fieldsToValidate,
      { maritalStatus: selectedStatus },
    );

    if (!isValidation) {
      showValidationErrors(errors);
      return;
    }

    const requiredDocs = [
      { name: "Aadhar", value: editApplication.aadhar_card },
      { name: "Signature", value: editApplication.signature },
      ...(["yes", true].includes(editApplication?.is_gst)
        ? [{ name: "GST Certificate", value: editApplication.gst_doc }]
        : []),
    ];

    const missingDocs = requiredDocs
      .filter(
        (doc) =>
          !doc.value ||
          !(
            doc.value instanceof File ||
            (Array.isArray(doc.value) && doc.value.length > 0)
          ),
      )
      .map((doc) => doc.name);

    if (missingDocs.length > 0 && !isHRPath) {
      toast.error(`Please upload: ${missingDocs.join(", ")}`);
      return;
    }
    const postData = {
      ...editApplication,
      country: "India",
      ...(isTransfer?.[0] && !isHRPath && { replacement_for_transfer: true }),
      ...(lot === true ? { lot_no: getLotno } : {}),
      updated_by: role,
    };

    const formData = Helpers.createFormData(postData);
    const Resource = isHRPath ? updateDynamicResource : createDynamicResource;
    try {
      const response = await dispatch(
        Resource({
          resourceType: isHRPath ? "updateEmployee" : "updateApplication",
          data: formData,
          params: {
            applicant_id: !isHRPath ? editApplication?.applicant_id : null,
            emp_id: isHRPath ? editApplication?.emp_id : null,
          },
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),
      ).unwrap();
      if (response?.data?.status === 200) {
        setShowForm(false);
        if (!isHRPath) {
          await dispatch(
            fetchDynamicResource({ resourceType: "getAllApplications" }),
          );
        } else {
          await dispatch(
            fetchDynamicResource({ resourceType: "getAllEmployees" }),
          );
        }
        updateData();
      }
    } catch (e) {
      console.log(e.message);
    }
  };

  const handleCompletePayment = async () => {
    if (editApplication?.payment_status !== "Payment Completed") {
      Helpers.notifyError(
        "Cannot update payment. Please set Payment Status → Payment Completed.",
      );
      return;
    }

    const payload = {
      withdrawan_date: editApplication?.withdrawan_date,
      payment_status: editApplication?.payment_status,
    };

    const { isValid, errorValidation } = Helpers.validateAllFields(payload);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "completingPayment",
          params: {
            applicant_id:
              editApplication[1]?.applicant_id ||
              editApplication[0]?.applicant_id,
            trans_id:
              editApplication[1]?.trans_id || editApplication[0]?.trans_id,
          },
          data: payload,
        }),
      );
      if (response?.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllPaymentCharges",
          }),
        );
        setShowForm(false);
      }
    } catch (e) {
      console.log(e, "something went wrong");
    }
  };

  const filterPayload = () => {
    const {
      tax_announcement_date,
      group_fee_amt,
      group_gst_amt,
      transfer_fee_amt,
      transfer_gst_amt,
    } = taxData;

    const filteredTaxData = {};
    if (tax_announcement_date)
      filteredTaxData.tax_announcement_date = moment(
        tax_announcement_date,
      ).format();
    if (group_fee_amt) filteredTaxData.group_fee_amt = group_fee_amt;
    if (group_gst_amt) filteredTaxData.group_gst_amt = group_gst_amt;
    if (transfer_fee_amt) filteredTaxData.transfer_fee_amt = transfer_fee_amt;
    if (transfer_gst_amt) filteredTaxData.transfer_gst_amt = transfer_gst_amt;

    const {
      transfer_cgst_amt,
      transfer_fee_amt: editTransferFeeAmt,
      transfer_gst_amt: editTransferGstAmt,
      transfer_sgst_amt,
      updated_tax,
      group_cgst_amt,
      group_sgst_amt,
      tax_announcement_date: editTaxAnnouncementDate,
      group_fee_amt: editGroupFeeAmt,
      group_gst_amt: editGroupGstAmt,
      ...filteredEditGroupCreation
    } = editGroupCreation;

    const updatedPayload = {
      ...filteredEditGroupCreation,
      is_transferfee: editGroupCreation.is_transferfee,
      commencement_date: moment(editGroupCreation.commencement_date).format(),
      first_auction_date: moment(editGroupCreation.commencement_date).format(),
      next_auction_date: nextAuctionDate
        ? moment(nextAuctionDate).format()
        : moment(editGroupCreation.next_auction_date).format(), // must channge when auction api
      bid_range: `${sliderValue[0]}-${sliderValue[1]}`,
      auction_data: allAuctions,
      ...filteredTaxData,
    };
    return updatedPayload;
  };
  useEffect(() => {
    if (editGroupCreation?.bid_range) {
      const savedRange = editGroupCreation.bid_range.split("-")?.map(Number);
      setSliderValue(savedRange);
    }
  }, [editGroupCreation]);

  const updateGroupDetails = async () => {
    if (role === "admin") return;
    try {
      const payload = {
        ...filterPayload(),
        updated_by: role,
      };
      const response = await dispatch(
        createDynamicResource({
          resourceType: "updateGroup",
          params: {
            group_id: editGroupCreation?.group_id,
          },
          data: payload,
        }),
      ).unwrap();
      if (response?.data?.status === 200) {
        closeModal(false);
        await dispatch(
          fetchDynamicResource({
            resourceType: "getGroups",
          }),
        );
      } else {
        console.error(
          "Error saving changes:",
          response?.message || "Unknown error",
        );
      }
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };

  const ref = useRef({ ...taxData });

  const handleCloseTaxDetails = () => {
    setTaxData({ ...ref.current });
    setIsAddTaxDetailsOpen(false);
  };

  const handleAddTaxDetailsOpen = () => {
    setTaxData({
      ...taxData,
      tax_announcement_date: "",
      group_fee_amt: "",
      group_gst_amt: "",
      transfer_fee_amt: "",
      transfer_gst_amt: "",
    });
    setIsAddTaxDetailsOpen(true);
  };

  const handlePaymentSurety = () => {
    setPaymentSurety(!paymentSurety);
  };

  const handleEditTax = (e) => {
    if (role === "Admin") return;
    const { name, value } = e.target;
    setTaxData((prevTax) => ({
      ...prevTax,
      [name]: value,
    }));
    // setIsAddTaxDetailsOpen(true);
  };

  const prev = dayjs(
    latestUpdate?.tax_announcement_date
      ? latestUpdate.tax_announcement_date
      : null,
  );
  const today = dayjs();

  const addTaxDetails = async () => {
    if (role === "Admin") return;
    try {
      const response = await instance.post(
        `addTaxDetails?group_id=${editGroupCreation.group_id}`,
        taxData,
      );
      if (response.status === 200) {
        toast.success("Tax details created successfully!");
      }
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };

  const handleRocChange = (event) => {
    if (role === "Admin") return;
    const { name, value } = event.target;
    setRocData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleRocSubmit = async () => {
    if (role === "Admin") return;
    const postData = {
      ...rocData,
      pso_date: moment(rocData.pso_date).format(),
      registration_date: moment(rocData.registration_date).format(),
    };

    const formData = Helpers.createFormData(postData);

    if (rocDetails.length > 0) {
      try {
        const response = await instance.post(
          `/updateRocDetails?group_id=${editGroupCreation.group_id}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } },
        );
        if (response.status === 200) {
          toast.success("ROC updated successfully!");
          await dispatch(
            fetchDynamicResource({
              resourceType: "getGroups",
            }),
          );
          closeModal(false);
          updateApi();
        }
      } catch (error) {
        console.error("Error saving changes:", error);
      }
    } else {
      try {
        const response = await instance.post(
          `/createRocDetail?group_id=${editGroupCreation.group_id}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } },
        );
        if (response.status === 200) {
          toast.success("ROC created successfully!");
          await dispatch(
            fetchDynamicResource({
              resourceType: "getGroups",
            }),
          );
          closeModal(false);
          updateApi();
        }
      } catch (error) {
        console.error("Error saving changes:", error);
      }
    }
  };

  const lastInsPaidDate =
    editApplication?.partial_payment?.at(-1)?.ins_paid_date ?? null;

  function handleConfiguration(configrationText, index) {
    if (
      configrationText === "group_update" &&
      selected !== "group_roc_details"
    ) {
      updateGroupDetails();
    } else if (
      configrationText === "group_update" &&
      selected === "group_roc_details"
    ) {
      handleRocSubmit();
    } else if (
      configrationText === "application_created" &&
      selected === "document_details"
    ) {
      handleSaveApplication();
    } else if (
      configrationText === "application_update" &&
      selected === "document_details"
    ) {
      handleEditAppUpdate();
    } else if (
      configrationText === "employee_created" &&
      selected === "document_details"
    ) {
      handleSubmit();
    } else if (configrationText === "auction_future_update") {
      updateAuctionDetails();
    } else if (
      configrationText === "application_update" &&
      selected === "relieving_details"
    ) {
      handleEditAppUpdate();
    } else if (
      configrationText === "suit_recovery_created" &&
      selected === "suit_case_details"
    ) {
      // handleSuitsCaseSubmit();
    } else if (
      configrationText === "suit_recovery_created" &&
      selected === "lawyer_details"
    ) {
      // handleLawyerDetailsSubmit();
      handleSuitsCaseSubmit();
    } else if (
      configrationText === "suit_recovery_created" &&
      selected === "case_proceeding_details"
    ) {
    } else if (
      configrationText === "suit_recovery_created" &&
      selected === "case_document_details"
    ) {
      // handleCaseProceedingDetailsSubmit();
    } else if (
      configrationText === "suit_recovery_created" &&
      selected !== "guarantor_details"
    ) {
      // handleGuarantorDetailsSubmit();
    } else if (
      configrationText === "suit_recovery_updated" &&
      selected === "suit_case_details"
    ) {
      // handleSuitsCaseSubmit();
    } else if (
      configrationText === "suit_recovery_updated" &&
      selected === "lawyer_details"
    ) {
      // handleLawyerDetailsSubmit();
      // handleSuitsCaseSubmit()
    } else if (
      configrationText === "suit_recovery_updated" &&
      selected === "case_proceeding_details"
    ) {
      // handleCaseProceedingDetailsSubmit();
    } else if (
      configrationText === "suit_recovery_updated" &&
      selected === "case_document_details"
    ) {
      handleCaseProceedingDetailsSubmit();
    } else if (
      configrationText === "suit_recovery_updated" &&
      selected !== "guarantor_details"
    ) {
      // handleGuarantorDetailsSubmit();
    } else if (
      configrationText === "auction_details_created" &&
      selected === "auction_intimation_details"
    ) {
      handleIntimationSubmit();
    } else {
      console.log("Nothing is there!");
    }
  }

  const handleNextAuctiondate = (date) => {
    setEditGroupCreation({
      ...editGroupCreation,
      next_auction_date: date.target.value,
    });
  };

  const updateAuctionDetails = async () => {
    const payload = {
      delayed_auction_date: moment(
        editGroupCreation?.delayed_auction_date,
      ).utc(),
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "updateAuctionDetails",
          params: {
            auction_no: selectedData[0]?.auction_no,
            chit_id: selectedData[0]?.chit_id,
          },
          data: payload,
        }),
      );
      if (response?.payload?.data?.status === 200) {
        if (response?.payload?.data?.status === 200) {
          await updateApi();
          setTimeout(async () => {
            await updateApi();
            goBackToTable();
          }, 500);
        }
      }
    } catch (error) {
      console.log("error while updating auctiondate :", error.message);
    }
  };

  const openMDModal = () => setModalConfig({ open: true, type: "md" });
  const openCEOModal = () => setModalConfig({ open: true, type: "ceo" });
  const openPayModal = () => setModalConfig({ open: true, type: "pay" });
  const handleCloseForm = () => setModalConfig({ open: false, type: "" });
  const initialFormData = {
    chitId: "",
    lotNo: "",
    applicantId: "",
    memberName: "",
    paymentMade: "",
    remaining_duration: "",
    future_dues: "",
    interest: "",
    total_interest: "",
    interest_day: "",
    diminution_days: "",
    net_due: "",
    court: "",
    lawyer_name: "",
    filing_date: "",
    suit_status: "",
    notes: "",
    recovery_date: "",
    amount_through_advocate: "",
    recovery_type: "",
    canvasser_name: "",
    recovery_mode: "",
    cheque_no: "",
    cheque_date: "",
    deposit_bank: "",
    source_bank: "",
  };
  const [caseValue, setCaseValue] = useState(initialFormData);
  const [fullName, setFullName] = useState([]);

  const [applicantId, setApplicantId] = useState([]);

  useEffect(() => {
    if (caseValue.chitId && caseValue.lotNo && caseValue.applicantId) {
      getChargeDetails();
    }
  }, [caseValue.chitId, caseValue.lotNo, caseValue.applicantId]);

  const handleCaseChanges = (e) => {
    const { name, value } = e.target;

    if (name === "chitId") {
      const filteredApplications = getAllApplications?.filter(
        (app) => app.chit_id?.toLowerCase() === value.toLowerCase(),
      );
      const applicantOptions = filteredApplications?.map((app, index) => ({
        id: index,
        name: app.lot_no,
        applicantId: app.applicant_id,
      }));
      setLotList(applicantOptions);
      const applicantName = filteredApplications
        ?.filter(
          (app, index) =>
            app.notice_charge_value !== null || app.suit_charge_values !== null,
        )
        ?.map((app, index) => {
          return {
            id: index,
            name: app.full_name,
            lotNo: app?.lot_no,
            applicantId: app.applicant_id,
            remaining_duration: app.remaining_duration,
            future_dues: app.future_dues,
          };
        });

      setFullName(applicantName);
      const applicantID = filteredApplications?.map((app, index) => ({
        id: index,
        name: `${app.applicant_id}`,
      }));
      setApplicantId(applicantID);
      setCaseValue((prev) => ({
        ...prev,
        chitId: value,
        lotNo: "",
        memberName: "",
        applicantId: "",
      }));
      return;
    }

    if (name === "memberName") {
      let filterApplicaLot = fullName.filter((param) => param.name === value);
      getChargeDetails(filterApplicaLot);
      setCaseValue((prev) => {
        let update = {
          ...prev,
          applicantId: filterApplicaLot[0].applicantId,
          lotNo: filterApplicaLot[0].lotNo,
          remaining_duration: filterApplicaLot[0].remaining_duration,
          future_dues: filterApplicaLot[0].future_dues,
          net_due: 0,
        };
        return update;
      });
    }

    if (name === "interest") {
      if (!/^\d{0,3}$/.test(value)) return;
    }

    setCaseValue((prev) => {
      const updatedValues = { ...prev, [name]: value };
      if (name === "memberName") {
        const selectedChitId = updatedValues.chitId;
        const selectedApplicantName = value;

        if (selectedChitId) {
          const filteredApplication = getAllApplications.find(
            (app) =>
              app.chit_id?.toLowerCase() === selectedChitId.toLowerCase() &&
              app.full_name?.toLowerCase() ===
                selectedApplicantName.toLowerCase(),
          );

          if (filteredApplication) {
            updatedValues.lotNo = filteredApplication.lot_no || "";
          } else {
            updatedValues.lotNo = "";
          }
        }
      }

      // --- Calculation Section ---
      const futureDues = parseFloat(updatedValues.future_dues || 0);
      const interestRate = parseFloat(updatedValues.interest || 0);
      const diminutionDays = parseFloat(updatedValues.diminution_days || 0);

      const totalInterest = (futureDues * interestRate) / 100;

      const year = new Date().getFullYear();
      const daysInYear =
        (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;

      const interestPerDay = !isNaN(totalInterest)
        ? totalInterest / daysInYear
        : 0;

      const interestDiminution = interestPerDay * diminutionDays;

      const netDue =
        totalInterest -
        interestDiminution +
        futureDues +
        caseValue.recovery_charges;

      updatedValues.total_interest = isNaN(totalInterest)
        ? ""
        : totalInterest.toFixed(2);

      updatedValues.interest_day = isNaN(interestPerDay)
        ? ""
        : interestPerDay.toFixed(2);
      // : Math.floor(interestPerDay);

      updatedValues.net_due = isNaN(netDue)
        ? ""
        : // netDue.toFixed(2);
          Math.floor(netDue);
      return updatedValues;
    });
  };

  console.log(editApplication, "editapplication");

  const getChargeDetails = async (param) => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getChargeDetailsById",
          params: {
            chit_id: caseValue.chitId,
            lot_no: param[0].lotNo,
            applicant_id: param[0].applicantId,
          },
        }),
      ).unwrap();

      if (response?.data) {
        const calculateItemTotal = (chargeValues, is_paid) => {
          if (is_paid) return 0;
          if ("total_amt" in chargeValues) {
            return chargeValues.total_amt || 0;
          }

          return Object.values(chargeValues).reduce((sum, value) => {
            if (typeof value === "number") {
              return sum + value;
            } else if (value && typeof value === "object" && value.total_amt) {
              return sum + value.total_amt;
            }
            return sum;
          }, 0);
        };

        const calculate_suit_charge = response.data.data.map((item) => ({
          ...item,
          total_amount: calculateItemTotal(
            item.charge_values,
            item.is_indiv_charge_paid,
          ),
        }));

        const grandTotal = calculate_suit_charge.reduce(
          (sum, item) => sum + item.total_amount,
          0,
        );

        setCaseValue((prev) => ({
          ...prev,
          recovery_charges: grandTotal,
        }));
      } else {
        console.error(
          "Error fetching charge details:",
          response?.message || "Unknown error",
        );
      }
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  const [selectedFileNames, setSelectedFileNames] = useState([]);

  const handleSuitFilesChange = (id, event) => {
    const file = event.target.files[0];
    setInputFields((prev) =>
      prev.map((field) => {
        if (field.id === id) {
          const hasName = field.value.trim() !== "";
          return {
            ...field,
            file: file,
            error: hasName ? "" : "Please enter document name",
          };
        }
        return field;
      }),
    );
  };

  const handleSuitsCaseSubmit = async () => {
    const payload = {
      chit_id: caseValue.chitId,
      lot_no: caseValue.lotNo,
      recovery_charge: caseValue.recovery_charges,
      remaining_duration: caseValue.remaining_duration,
      future_dues: caseValue.future_dues,
      interest: caseValue.interest,
      interest_per_day: caseValue.interest_day,
      total_interest: caseValue.total_interest,
      diminustion_days: caseValue.diminution_days,
      net_due: caseValue.net_due,
      court_name: caseValue.court,
      lawyer_name: caseValue.lawyer_name,
      filing_date: caseValue.filing_date,
      suit_status: caseValue.suit_status,
      notes: caseValue.notes,
    };

    if (!caseValue?.chitId || !caseValue?.memberName || !caseValue?.interest) {
      toast.error("Missing required fields");
    } else {
      try {
        const response = await dispatch(
          createDynamicResource({
            resourceType: "filingSuitsCases",
            data: payload,
          }),
        );
        if (response?.payload.data.status === 201) {
          setCaseValue({
            chit_id: "",
            member_name: "",
            payment_made: "",
            remaining_duration: "",
            future_dues: "",
            interest: "",
            total_interest: "",
            interest_day: "",
            diminution_days: "",
            net_due: "",
            court_name: "",
            lawyer_name: "",
            filing_date: "",
            suit_status: "",
            notes: "",
          });
          closeModal(false);
          updateApi();
          await dispatch(
            fetchDynamicResource({
              resourceType: "getGroups",
            }),
          );
          closeModal(false);
        } else {
          console.error(
            "Error submitting form:",
            response?.message || "Unknown error",
          );
        }
      } catch (error) {
        console.error("Error submitting form:", error);
      }
    }
  };
  const handleCaseProceedingDetailsSubmit = async () => {
    const docs = {};
    inputFields.forEach((file, idx) => {
      if (file) {
        docs[`doc_${idx + 1}_file`] = file.file;
      }
    });
    const updatedData = {
      recovery_date:
        caseValue.recovery_date ||
        selectedData.recovery_details[selectedData.recovery_details?.length - 1]
          ?.recovery_date,
      amt_thr_advocate:
        caseValue.amount_through_advocate ||
        selectedData.recovery_details[selectedData.recovery_details?.length - 1]
          ?.amt_thr_advocate,
      recovery_type:
        caseValue.recovery_type ||
        selectedData.recovery_details[selectedData.recovery_details?.length - 1]
          ?.recovery_type,
      canvasser_name: caseValue.canvasser_name || selectedData.canvasser_name,
      recovery_mode:
        caseValue.recovery_mode ||
        selectedData.recovery_details[selectedData.recovery_details?.length - 1]
          ?.recovery_mode,
      ...docs,
      cheque_no: caseValue.cheque_no,
      cheque_date: caseValue.cheque_date,
      deposit_bank: caseValue.deposit_bank,
      source_bank: caseValue.source_bank,
    };

    let payload = Helpers.createFormData(updatedData);

    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "recoveryDetails",
          data: payload,
          params: { applicant_id: selectedData.applicant_id },
        }),
      );

      if (response?.payload.data.status === 200) {
        setCaseValue({
          recovery_date: "",
          amount_through_advocate: "",
          recovery_type: "",
          canvasser_name: "",
          recovery_mode: "",
          cheque_no: "",
          cheque_date: "",
          deposit_bank: "",
          source_bank: "",
        });
        toast.success("Suit Case details submitted successfully..!");
        closeModal(false);
        updateApi();
        await dispatch(
          fetchDynamicResource({
            resourceType: "getGroups",
          }),
        );
        closeModal(false);
        await dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
        closeModal(false);
      } else {
        console.error(
          "Error submitting form:",
          response?.message || "Unknown error",
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  //   const lengthOfGroup = getGroup?.find((item) => item.chit_id === newApplicationForm.chit_id)?.duration
  //   const length = Number(lengthOfGroup)
  //   const result = Array.from({ length}, (_, i) => ({
  //   id: i + 1,
  //   name: i + 1
  // }));

  const isEditMode = Object.keys(editApplication ?? {}).length > 0;
  const isGroup =
    Array.isArray(editApplication?.rocDetails) &&
    editApplication.rocDetails.length > 0;

  return (
    <>
      {loadingRedux && <Loader />}
      {modalForm && (
        <Grid container spacing={2} sx={{ height: "95vh" }}>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <Typography
              variant="h6"
              sx={{
                textAlign: "center",
                color: "#b1d0e0",
                fontWeight: "600",
                fontFamily: "Garet",
                padding: "3px",
                marginTop: "5px",
              }}
            >
              {Helpers.transformString(selected)}
            </Typography>
          </Grid>
          <Grid
            item
            xl={2}
            lg={2}
            md={2}
            sm={2}
            xs={2}
            sx={{
              width: "100%",
              height: "10vh",
              textAlign: {
                xs: "center",
                sm: "center",
                md: "start",
              },
              "&.css-13llpr4": {
                minHeight: 80,
              },
              "& .MuiPaper-root": {
                display: {
                  xs: "none",
                  sm: "none",
                  md: "block",
                },
              },
              height: "0vh",
            }}
          >
            <SideBarTab
              hoverIndex={hoverIndex}
              setHoverIndex={setHoverIndex}
              tabs={data}
              setSelectedtab={setSelected}
              gridRef={gridRef}
              validateFields={validateFields}
              selectedData={selectedData}
              sidebarStyle={{
                ".css-13llpr4": {
                  minHeight: 130,
                },
              }}
            />
          </Grid>
          <Grid item xl={10} lg={10} md={10} sm={12} xs={12}>
            <Grid
              ref={gridRef}
              sx={{
                height: "68vh",
                overflow: "auto",
                "& .css-1ic19cg-MuiGrid-root": {
                  width: "100%",
                },
                "&::-webkit-scrollbar": {
                  width: "1px",
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: background_color,
                  borderRadius: "10px",
                },
                "&::-webkit-scrollbar-thumb:hover": {
                  backgroundColor: "#555",
                },
                "&::-webkit-scrollbar-track": {
                  backgroundColor: "transparent",
                },
              }}
            >
              {selected === "auction_basic_details" &&
                (pathname === "/auction/future" ||
                  pathname === "/auction/completed") && (
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Chit Id"}
                        size={"small"}
                        value={
                          selectedData[0]?.chit_id || selectedData?.chit_id
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Amount"}
                        size={"small"}
                        value={Helpers.priceFormate(
                          selectedData[0]?.amount || selectedData?.amount || 0,
                        )}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Total Members"}
                        size={"small"}
                        value={
                          selectedData[0]?.groupDetails.member ||
                          selectedData?.groupDetails.member
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Duration"}
                        size={"small"}
                        value={
                          selectedData[0]?.groupDetails.duration ||
                          selectedData?.groupDetails.duration
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label={"Auction Date"}
                        size={"small"}
                        value={
                          selectedData[0]?.auction_date ||
                          selectedData?.auction_date
                        }
                        disabled
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <TimeComponent
                        timeLabel={"Auction Time"}
                        value={
                          selectedData[0]?.groupDetails?.auction_time ||
                          selectedData?.groupDetails?.auction_time
                        }
                        disabled
                      />
                    </Grid>
                    {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <TimeComponent
                        timeLabel={"End Time"}
                        size={"small"}
                        value={
                          selectedData[0]?.groupDetails?.auction_end_time ||
                          selectedData?.groupDetails?.auction_end_time
                        }
                        disabled
                      />
                    </Grid> */}
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Min Bid Amount"}
                        size={"small"}
                        value={Helpers.priceFormate(
                          selectedData[0]?.groupDetails?.min_bid_amount ||
                            selectedData?.groupDetails?.min_bid_amount ||
                            0,
                        )}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Max Bid Amount"}
                        size={"small"}
                        value={Helpers.priceFormate(
                          selectedData[0]?.groupDetails?.max_bid_amount ||
                            selectedData?.groupDetails?.max_bid_amount ||
                            0,
                        )}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Min Prize Amount"}
                        size={"small"}
                        value={Helpers.priceFormate(
                          selectedData[0]?.groupDetails?.max_prize_amount ||
                            selectedData?.groupDetails?.max_prize_amount ||
                            0,
                        )}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Max Prize Amount"}
                        size={"small"}
                        value={Helpers.priceFormate(
                          selectedData[0]?.groupDetails?.min_prize_amount ||
                            selectedData?.groupDetails?.min_prize_amount ||
                            0,
                        )}
                      />
                    </Grid>
                    {selectedData[1]?.auction_status === "Delayed Auction" && (
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          label={"Delayed Auction Date"}
                          size={"small"}
                          value={selectedData[1]?.delayed_auction_date}
                          onChange={(e) => {
                            setEditGroupCreation({
                              ...editGroupCreation,
                              delayed_auction_date: e?.target?.value,
                            });
                          }}
                        />
                      </Grid>
                    )}
                    <>
                      {selectedData[1]?.auction_status === "Delayed Auction" &&
                        selectedData[1]?.delayed_auction_date === null && (
                          <Grid container py={2}>
                            <Grid
                              item
                              xs={12}
                              sx={{
                                display: "flex",
                                justifyContent: "flex-end",
                              }}
                            >
                              <TouchButton
                                text="Update"
                                onClick={updateAuctionDetails}
                              />
                            </Grid>
                          </Grid>
                        )}
                    </>
                  </Grid>
                )}
              {selected === "auction_intimation_details" &&
                pathname === "/auction/completed" && (
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Chit Id"}
                        size={"small"}
                        value={
                          selectedData[0]?.chit_id || selectedData?.chit_id
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Auction No"}
                        size={"small"}
                        value={"01"}
                      />
                    </Grid>
                  </Grid>
                )}
              {selected === "participants_details" &&
                (pathname === "/auction/future" ||
                  pathname === "/auction/completed") && (
                  <>
                    <TableComponent
                      heading={groupedData?.participants_heading}
                      rows={groupedData?.participants}
                      loading={loadingRedux}
                    />
                  </>
                )}
              {selected === "auction_rejected_tender" &&
                (pathname === "/auction/future" ||
                  pathname === "/auction/completed") && (
                  <>
                    <TableComponent
                      heading={groupedData?.rejected_heading}
                      rows={groupedData?.rejected}
                      loading={loadingRedux}
                    />
                  </>
                )}
              {selected === "special_member_permissions" &&
                (pathname === "/auction/future" ||
                  pathname === "/auction/completed") && (
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label="Chit Id"
                        name="chit_id"
                        size={"small"}
                        value={filteredData.chit_id}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        isLabel
                        label="Member Name"
                        data={installmentsData}
                        name="full_name"
                        value={
                          selectedData?.full_name ||
                          filteredData.full_name ||
                          ""
                        }
                        onChange={handleSpecialPermissonChange}
                        validationMessage="Full Name is Required *"
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"Auction No"}
                        isLabel
                        size={"small"}
                        name={"auction_no"}
                        value={
                          selectedData[0]?.auction_no ||
                          filteredData.auction_no ||
                          ""
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <FileUpload
                        labels={["Auction Attachments"]}
                        data={filteredData?.auction_attachments}
                        formType={"auction_attachments"}
                        onFileChange={handleSpecialPermissonFileChange}
                        // errorText={errors.auction_attachments}
                      />
                    </Grid>
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <TextAreaComponent
                        textAreaLabel={"Message to MD"}
                        name="auction_message"
                        value={
                          selectedData[0]?.auction_message ||
                          filteredData.auction_message
                        }
                        onChange={handleSpecialPermissonChange}
                        style={{
                          minHeight: "150px",
                        }}
                      />
                    </Grid>
                    <Grid container py={2}>
                      <Grid
                        item
                        xs={12}
                        sx={{
                          display: "flex",
                          justifyContent: "flex-end",
                          marginTop: "10px",
                        }}
                      >
                        <TouchButton
                          text="Submit"
                          onClick={handleSpecialPermissionSubmit}
                        />
                      </Grid>
                    </Grid>
                  </Grid>
                )}
              {selected === "winner_details" &&
                (pathname === "/auction/future" ||
                  pathname === "/auction/completed") && (
                  <>
                    <TableComponent
                      heading={groupedData?.winner_heading}
                      rows={groupedData?.winner}
                      loading={loadingRedux}
                    />
                  </>
                )}
              {selected === "group_basic_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Branch"}
                      isLabel
                      size={"small"}
                      name={"branch"}
                      value={editGroupCreation?.branch}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Chit ID"}
                      isLabel
                      size={"small"}
                      name={"chit_id"}
                      value={editGroupCreation?.chit_id}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Amount"}
                      isLabel
                      size={"small"}
                      name={"amount"}
                      value={Helpers.priceFormate(editGroupCreation?.amount)}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Duration Type"}
                      isLabel
                      size={"small"}
                      name={"duration_type"}
                      value={editGroupCreation?.duration_type}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Duration"}
                      isLabel
                      size={"small"}
                      name={"duration"}
                      value={duration}
                    />
                  </Grid>

                  <Grid
                    item
                    xl={6}
                    lg={6}
                    md={6}
                    sm={12}
                    xs={12}
                    mt={2}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Grid container spacing={1}>
                      <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                        <CheckBoxComponent
                          checkLabel="Group Fee"
                          name="is_group_fee"
                          checked={editGroupCreation.is_group_fee}
                          onChange={() =>
                            setEditGroupCreation({
                              ...editGroupCreation,
                              is_group_fee: !editGroupCreation.is_group_fee,
                            })
                          }
                          size={"small"}
                          disabled={[true]}
                          index={0}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                        <CheckBoxComponent
                          checkLabel={"Transfer Fee"}
                          name="is_transferfee"
                          checked={editGroupCreation.is_transferfee}
                          onChange={() =>
                            // setIsTransferFee(!isTransferFee)
                            setEditGroupCreation({
                              ...editGroupCreation,
                              is_transferfee: !editGroupCreation.is_transferfee,
                            })
                          }
                          size={"small"}
                          disabled={[true]}
                          index={0}
                        />
                      </Grid>
                    </Grid>
                  </Grid>

                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label={"Commencement Date"}
                      name={"commencement_date"}
                      value={editGroupCreation?.commencement_date}
                      onChange={handleCommencement}
                      isEdit
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label={"Termination Date"}
                      name="termination_date"
                      value={editGroupCreation?.termination_date}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Members"}
                      isLabel
                      size={"small"}
                      name={"member"}
                      value={editGroupCreation?.member}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Monthly Due"}
                      isLabel
                      size={"small"}
                      name={"monthly_due"}
                      value={editGroupCreation?.monthly_due}
                    />
                  </Grid>
                </Grid>
              )}
              {selected === "auction_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <TimeComponent
                      timeLabel={"Auction Time"}
                      value={editGroupCreation?.auction_time}
                      onChange={handleTimeChange}
                    />
                  </Grid>
                  {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <TimeComponent
                      timeLabel={"Auction End Time"}
                      value={editGroupCreation?.auction_end_time}
                      onChange={handleEndTimeChange}
                    />
                    {timeError && (
                      <div style={{ color: "red" }}>{timeError}</div>
                    )}
                  </Grid> */}
                  {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label={"First Auction Date"}
                      name={"first_auction_date"}
                      disabled
                      value={editGroupCreation?.commencement_date}
                    />
                  </Grid> */}
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label={"Next Auction Date"}
                      name={"next_auction_date"}
                      value={
                        nextAuctionDate
                          ? nextAuctionDate
                          : editGroupCreation?.next_auction_date
                      }
                    />
                  </Grid>
                  <>
                    <RangeSlider
                      onChange={(event, newValue) =>
                        setSliderValue(newValue || editGroupCreation?.bid_range)
                      }
                      sliderValue={sliderValue}
                      rangeLabel={"Bid Range"}
                    />
                  </>
                </Grid>
              )}
              {selected === "tax_details" && (
                <div>
                  <Grid
                    container
                    spacing={2}
                    sx={{ width: "100%" }}
                    p={1}
                    mt={-2}
                    ml={-1}
                  >
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12} ml={25}>
                      {isAddTaxDetailsOpen ? (
                        <div>
                          <TouchButton
                            text={"Save"}
                            onClick={addTaxDetails}
                            style={{
                              float: "right",
                              marginTop: 0,
                              marginLeft: 2,
                            }}
                          />
                          <IoArrowBackCircle
                            onClick={handleCloseTaxDetails}
                            style={{ float: "right" }}
                            size={30}
                            color="#ffff"
                            cursor={"pointer"}
                          />
                        </div>
                      ) : (
                        <GoPlusCircle
                          onClick={handleAddTaxDetailsOpen}
                          style={{ float: "right" }}
                          size={25}
                          color="#ffff"
                          cursor={"pointer"}
                        />
                      )}
                    </Grid>
                  </Grid>
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label={"Tax Announcement Date"}
                        name={"tax_announcement_date"}
                        value={taxData?.tax_announcement_date}
                        maxDate={today}
                        minDate={prev}
                        onChange={handleEditTax}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"Group Fee"}
                        isLabel
                        size={"small"}
                        name={"group_fee_amt"}
                        disabled={!editGroupCreation.is_group_fee}
                        value={taxData?.group_fee_amt}
                        number
                        onChange={(e) =>
                          setTaxData({
                            ...taxData,
                            group_fee_amt: e.target.value,
                          })
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"Transfer Fee"}
                        isLabel
                        size={"small"}
                        name={"transfer_fee_amt"}
                        disabled={!editGroupCreation.is_transferfee}
                        value={taxData?.transfer_fee_amt}
                        number
                        onChange={(e) =>
                          setTaxData({
                            ...taxData,
                            transfer_fee_amt: e.target.value,
                          })
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"GST for Group Fee"}
                        isLabel
                        size={"small"}
                        name={"group_gst_amt"}
                        disabled={!editGroupCreation.is_group_fee}
                        value={taxData?.group_gst_amt}
                        number
                        onChange={(e) =>
                          setTaxData({
                            ...taxData,
                            group_gst_amt: e.target.value,
                          })
                        }
                      />
                      <p
                        style={{
                          color: font_color,
                          fontSize: 10,
                          fontFamily: "garet",
                          fontWeight: "600",
                          padding: 1,
                        }}
                      >
                        [ Include SGST + CGST Amount ]
                      </p>
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"GST for Transfer"}
                        isLabel
                        size={"small"}
                        name={"transfer_gst_amt"}
                        disabled={!editGroupCreation.is_transferfee}
                        value={taxData?.transfer_gst_amt}
                        number
                        onChange={(e) =>
                          setTaxData({
                            ...taxData,
                            transfer_gst_amt: e.target.value,
                          })
                        }
                      />
                      <p
                        style={{
                          color: font_color,
                          fontSize: 10,
                          fontFamily: "garet",
                          fontWeight: "600",
                          padding: 1,
                        }}
                      >
                        [ Include SGST + CGST Amount ]
                      </p>
                    </Grid>
                  </Grid>
                  {isAddTaxDetailsOpen && (
                    <TableComponent
                      heading={local.heading}
                      rows={recentTaxDetails}
                      loading={loadingRedux}
                      // selectedPagination={selected}
                    />
                  )}
                </div>
              )}
              {selected === "group_deposit_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Account Number"}
                      isLabel
                      size={"small"}
                      value={account_no || ""}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Deposit Amount"}
                      isLabel
                      size={"small"}
                      value={deposit_amount}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Deposit Date"}
                      isLabel
                      size={"small"}
                      value={
                        deposit_amount
                          ? moment(deposit_date).format("DD-MM-YYYY")
                          : null
                      }
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Deposit Bank"}
                      isLabel
                      size={"small"}
                      value={deposit_bank_name}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Deposit Type"}
                      isLabel
                      size={"small"}
                      value={deposit_type}
                      disabled
                    />
                  </Grid>

                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Maturity Date"}
                      isLabel
                      size={"small"}
                      value={
                        maturity_date
                          ? moment(maturity_date).format("DD-MM-YYYY")
                          : null
                      }
                      disabled
                    />
                  </Grid>
                </Grid>
              )}
              {selected === "group_roc_details" && (
                <div>
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        isLabel
                        label={"Registration Office"}
                        isSearch
                        data={local.registrationOffice}
                        name={"registration_office_name"}
                        value={rocData?.registration_office_name}
                        onChange={handleRocChange}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        isLabel
                        label={"Nearest Police Station"}
                        isSearch
                        data={local.nearestPolice}
                        name={"nearest_police_station"}
                        value={rocData?.nearest_police_station}
                        onChange={handleRocChange}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"PSO No"}
                        isLabel
                        numericspl
                        size={"small"}
                        name={"pso_no"}
                        value={rocData?.pso_no}
                        onChange={handleRocChange}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label={"PSO Date"}
                        name={"pso_date"}
                        value={rocData?.pso_date}
                        onChange={handleRocChange}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"Registration No"}
                        isLabel
                        numericspl
                        size={"small"}
                        name={"registration_no"}
                        value={rocData?.registration_no}
                        onChange={handleRocChange}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label={"Registration Date"}
                        name={"registration_date"}
                        value={rocData?.registration_date}
                        onChange={handleRocChange}
                      />
                    </Grid>
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: { xs: "column", sm: "row" },
                          alignItems: { xs: "stretch", sm: "flex-end" },
                          gap: 2,
                        }}
                      >
                        <FileUpload
                          labels={["PSO Document"]}
                          data={rocData}
                          onFileChange={handleFileChange}
                          formType={"roc_file"}
                        />
                        {editApplication?.rocDetails?.length > 0 && (
                          <TouchButton
                            text="View"
                            onClick={() => handlePreviewed("pso_docs")}
                            sx={{ width: { xs: "100%", sm: "auto" } }}
                          />
                        )}
                      </Box>
                    </Grid>
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: { xs: "column", sm: "row" },
                          alignItems: { xs: "stretch", sm: "flex-end" },
                          gap: 2,
                        }}
                      >
                        <FileUpload
                          labels={["Registration Document"]}
                          data={rocData}
                          onFileChange={handleFileChange}
                          formType={"roc_file"}
                        />
                        {editApplication?.rocDetails?.length > 0 && (
                          <TouchButton
                            text="View"
                            onClick={() => handlePreviewed("roc_docs")}
                            sx={{ width: { xs: "100%", sm: "auto" } }}
                          />
                        )}
                      </Box>
                    </Grid>
                  </Grid>
                </div>
              )}
              {selected === "suit_case_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    {!selectedData?.chit_id ? (
                      <DropDown
                        isLabel
                        label="Chit Id"
                        isSearch
                        name={"chitId"}
                        data={getAllChits}
                        value={caseValue.chitId}
                        onChange={handleCaseChanges}
                      />
                    ) : (
                      <InputComponent
                        isLabel
                        label={"Chit Id"}
                        name={"chitId"}
                        value={selectedData?.chit_id}
                        size={"small"}
                        disabled
                      />
                    )}
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    {selectedData.full_name ? (
                      <InputComponent
                        isLabel
                        label={"Member Name"}
                        name={"memberName"}
                        value={selectedData?.full_name}
                        size={"small"}
                        disabled
                      />
                    ) : (
                      <DropDown
                        isLabel
                        label={"Member Name"}
                        data={fullName}
                        name={"memberName"}
                        value={caseValue.memberName}
                        onChange={handleCaseChanges}
                        disabled={!selectedData?.chit_id ? false : true}
                      />
                    )}
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Lot No"}
                      name={"lot_no"}
                      value={caseValue?.lotNo || selectedData.lot_no}
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Recovery Charges"}
                      name={"recovery_charges"}
                      value={
                        caseValue?.recovery_charges ||
                        selectedData?.recovery_charge
                      }
                      // value={selectedData?.total_dues?.length}
                      onChange={handleCaseChanges}
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Remaining Duration"}
                      value={
                        selectedData.remaining_duration
                          ? String(selectedData.remaining_duration)
                          : caseValue?.remaining_duration !== undefined
                            ? String(caseValue.remaining_duration)
                            : "" || String(selectedData.remaining_duration)
                      }
                      // value={selectedData?.installment_dues?.length}
                      size={"small"}
                      name={"remaining_duration"}
                      onChange={handleCaseChanges}
                      number
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Future Dues"}
                      name={"future_dues"}
                      value={
                        selectedData.future_dues
                          ? selectedData.future_dues
                          : caseValue?.future_dues !== undefined
                            ? String(caseValue.future_dues)
                            : ""
                      }
                      // value={selectedData?.future_dues?.length}
                      onChange={handleCaseChanges}
                      size={"small"}
                      number
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Interest"}
                      name={"interest"}
                      value={caseValue?.interest || selectedData.interest}
                      onChange={handleCaseChanges}
                      size={"small"}
                      number
                      prefixEnd="%"
                      disabled={selectedData.interest ? true : false}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Total Interest"}
                      value={
                        caseValue?.total_interest ||
                        selectedData?.total_interest
                      }
                      onChange={handleCaseChanges}
                      name={"total_interest"}
                      size={"small"}
                      number
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Interest/Day"}
                      value={
                        caseValue?.interest_day ||
                        selectedData?.interest_per_day
                      }
                      onChange={handleCaseChanges}
                      name={"interest_day"}
                      size={"small"}
                      number
                      disable
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Diminution Days"}
                      value={
                        caseValue?.diminution_days ||
                        selectedData?.diminustion_days
                      }
                      size={"small"}
                      name={"diminution_days"}
                      onChange={handleCaseChanges}
                      number
                      disabled={selectedData?.diminustion_days ? true : false}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Net Due"}
                      value={caseValue?.net_due || selectedData?.net_due}
                      size={"small"}
                      name={"net_due"}
                      onChange={handleCaseChanges}
                      number
                      disabled
                    />
                  </Grid>
                </Grid>
              )}
              {selected === "lawyer_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Court"}
                      name={"court"}
                      value={caseValue.court || selectedData.court_name}
                      onChange={handleCaseChanges}
                      size={"small"}
                      disabled={selectedData?.court_name ? true : false}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Lawyer Name"}
                      name={"lawyer_name"}
                      value={caseValue.lawyer_name || selectedData.lawyer_name}
                      onChange={handleCaseChanges}
                      size={"small"}
                      disabled={selectedData?.lawyer_name ? true : false}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label={"Filing Date"}
                      value={caseValue.filing_date || selectedData.filing_date}
                      onChange={handleCaseChanges}
                      size={"small"}
                      name={"filing_date"}
                      disabled={selectedData.filing_date ? true : false}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    {selectedData.suit_status ? (
                      <InputComponent
                        isLabel
                        label={"Suit Status"}
                        value={selectedData?.suit_status}
                        size={"small"}
                        name={"suit_status"}
                        onChange={handleCaseChanges}
                        disabled
                      />
                    ) : (
                      <DropDown
                        isLabel
                        label={"Suit Status"}
                        data={suitStatus}
                        name={"suit_status"}
                        value={caseValue.suit_status}
                        onChange={handleCaseChanges}
                      />
                    )}
                  </Grid>
                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <TextAreaComponent
                      textAreaLabel={"Notes"}
                      onChange={handleCaseChanges}
                      value={caseValue.notes || selectedData?.notes}
                      name={"notes"}
                      disabled={selectedData.notes ? true : false}
                    />
                  </Grid>
                </Grid>
              )}
              {selected === "case_proceeding_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label={"Recovery Date"}
                      value={
                        caseValue.recovery_date ||
                        selectedData.recovery_details == null
                          ? caseValue.recovery_date
                          : selectedData.recovery_details[
                              selectedData.recovery_details?.length - 1
                            ]?.recovery_date
                      }
                      onChange={handleCaseChanges}
                      name={"recovery_date"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Amount Through Advocate"}
                      name={"amount_through_advocate"}
                      value={
                        caseValue.amount_through_advocate ||
                        selectedData.recovery_details == null
                          ? caseValue.amount_through_advocate
                          : selectedData.recovery_details[
                              selectedData.recovery_details?.length - 1
                            ].amt_thr_advocate
                      }
                      onChange={handleCaseChanges}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      label="Recovery Type"
                      isLabel
                      data={local.recoveryType}
                      name="recovery_type"
                      value={
                        caseValue.recovery_type ||
                        selectedData.recovery_details == null
                          ? caseValue.recovery_type
                          : selectedData.recovery_details[
                              selectedData.recovery_details?.length - 1
                            ].recovery_type
                      }
                      onChange={handleCaseChanges}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    {selectedData.canvasser_name ? (
                      <InputComponent
                        isLabel
                        label={"Canvasser Name"}
                        name={"canvasser_name"}
                        value={selectedData.canvasser_name}
                        onChange={handleCaseChanges}
                        size={"small"}
                        disabled
                      />
                    ) : (
                      <DropDown
                        label="Canvasser Name"
                        isSearch
                        isLabel
                        data={employeeList}
                        name="canvasser_name"
                        value={
                          caseValue.canvasser_name ||
                          selectedData.recovery_details == null
                            ? caseValue.canvasser_name
                            : selectedData.recovery_details[
                                selectedData.recovery_details?.length - 1
                              ].canvasser_name
                        }
                        onChange={handleCaseChanges}
                      />
                    )}
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      label="Recovery Mode"
                      isLabel
                      data={local.suitModeOfPayment}
                      name="recovery_mode"
                      value={
                        caseValue.recovery_mode ||
                        selectedData.recovery_details == null
                          ? caseValue.recovery_mode
                          : selectedData.recovery_details[
                              selectedData.recovery_details?.length - 1
                            ].recovery_mode
                      }
                      onChange={handleCaseChanges}
                    />
                  </Grid>
                  {(caseValue.recovery_mode === "Cheque" ||
                    (selectedData.recovery_details != null &&
                      selectedData.recovery_details[
                        selectedData.recovery_details?.length - 1
                      ].recovery_mode == "Cheque")) && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          label="Deposit Bank"
                          isLabel
                          data={bankingList}
                          name={"deposit_bank"}
                          onChange={handleCaseChanges}
                          value={
                            caseValue.deposit_bank ||
                            selectedData.recovery_details == null
                              ? caseValue.deposit_bank
                              : selectedData.recovery_details[
                                  selectedData.recovery_details?.length - 1
                                ].deposit_bank
                          }
                        />
                      </Grid>
                      {caseValue.recovery_mode === "Cheque" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Source Bank"
                              name="source_bank"
                              value={
                                caseValue.source_bank ||
                                selectedData.recovery_details == null
                                  ? caseValue.source_bank
                                  : selectedData.recovery_details[
                                      selectedData.recovery_details?.length - 1
                                    ].source_bank
                              }
                              size="small"
                              onChange={handleCaseChanges}
                            />
                          </Grid>
                        </>
                      )}
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Cheque/Trans No"
                          name="cheque_no"
                          value={
                            caseValue.cheque_no ||
                            selectedData.recovery_details == null
                              ? caseValue.cheque_no
                              : selectedData.recovery_details[
                                  selectedData.recovery_details?.length - 1
                                ].cheque_no
                          }
                          size="small"
                          onChange={handleCaseChanges}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          label="Cheque/Trans Date"
                          name="cheque_date"
                          value={
                            caseValue.cheque_date ||
                            selectedData.recovery_details == null
                              ? caseValue.cheque_date
                              : selectedData.recovery_details[
                                  selectedData.recovery_details?.length - 1
                                ].cheque_date
                          }
                          onChange={handleCaseChanges}
                        />
                      </Grid>
                    </>
                  )}
                </Grid>
              )}
              {selected === "guarantor_details" && !isFinalSuretyAvailable ? (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      isLabel
                      label={"Surety Type"}
                      data={local.surety_type}
                      name={"final_surety_type"}
                      value={finalPaymentSurety.final_surety_type}
                      onChange={handleFinalSurety}
                    />
                  </Grid>
                  {finalSelectedSurity === "undertaking" && (
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"No. of Months"}
                        size={"small"}
                        name={"months"}
                        value={finalPaymentSurety.months}
                        onChange={handleFinalSurety}
                        number
                      />
                    </Grid>
                  )}
                  {finalSelectedSurity === "property_security" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Property Type"}
                          data={local.finalSecurityDrop}
                          name={"property_type"}
                          value={finalPaymentSurety?.property_type}
                          onChange={handleFinalSurety}
                        />
                      </Grid>
                      <Grid
                        container
                        sx={{
                          paddingTop: "16px",
                          paddingLeft: "24px",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.5rem",
                          flexDirection: "column",
                        }}
                      >
                        <Grid
                          sx={{
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          <Checkbox
                            name="type"
                            value="registered_security_bond"
                            checked={
                              finalPaymentSurety?.type ===
                                "registered_security_bond" ||
                              selectedfinalProperties ===
                                "registered_security_bond"
                            }
                            onChange={handleFinalSurety}
                            sx={{ color: "white" }}
                          />
                          <p
                            style={{
                              fontSize: "1rem",
                              color: "#b1d0e0",
                              fontWeight: 400,
                              fontFamily: "Garet",
                            }}
                          >
                            Registered Security Bond
                          </p>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            fontFamily: "Garet",
                          }}
                        >
                          <Checkbox
                            name="type"
                            value="mere_deposit"
                            checked={
                              finalPaymentSurety?.property_value ===
                                "mere_deposit" ||
                              selectedfinalProperties === "mere_deposit"
                            }
                            onChange={handleFinalSurety}
                            sx={{ color: "white" }}
                          />
                          <p
                            style={{
                              fontSize: "1rem",
                              color: "#b1d0e0",
                              fontWeight: 400,
                            }}
                          >
                            Mere Deposit
                          </p>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            fontFamily: "Garet",
                          }}
                        >
                          <Checkbox
                            name="type"
                            value="registered_memorandum"
                            checked={
                              finalPaymentSurety?.property_value ===
                                "registered_memorandum" ||
                              selectedfinalProperties ===
                                "registered_memorandum"
                            }
                            onChange={handleFinalSurety}
                            sx={{ color: "white" }}
                          />
                          <p
                            style={{
                              fontSize: "1rem",
                              color: "#b1d0e0",
                              fontWeight: 400,
                            }}
                          >
                            Registered Memorandum
                          </p>
                        </Grid>
                      </Grid>
                      {(isRegistered || isMere) && (
                        <Grid
                          container
                          paddingLeft={"1rem"}
                          paddingTop={"1rem"}
                          spacing={2}
                        >
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Document Holder"}
                              name={"document_holder"}
                              value={finalPaymentSurety?.document_holder}
                              size={"small"}
                              onChange={handleFinalSurety}
                              letter
                            />
                          </Grid>
                          {isRegistered && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Registration Number"}
                                  name={"registration_no"}
                                  value={finalPaymentSurety.registration_no}
                                  size={"small"}
                                  onChange={handleFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label={"Registration Date"}
                                  name={"registration_date"}
                                  value={finalPaymentSurety.registration_date}
                                  size={"small"}
                                  onChange={handleFinalSurety}
                                />
                              </Grid>
                            </>
                          )}
                          {isMere && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Document Number"}
                                  name={"document_no"}
                                  value={finalPaymentSurety?.document_no}
                                  size={"small"}
                                  onChange={handleFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label={"Document Date"}
                                  name={"document_date"}
                                  value={finalPaymentSurety?.document_date}
                                  size={"small"}
                                  onChange={handleFinalSurety}
                                />
                              </Grid>
                            </>
                          )}
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Charges"
                              size="small"
                              name="no_of_charges"
                              value={finalPaymentSurety?.no_of_charges}
                              onChange={handleFinalSurety}
                              number
                            />
                          </Grid>
                          <Grid container pl={2} pt={2} spacing={2}>
                            {SuretysetData.map((guaranty, index) => (
                              <Grid
                                container
                                paddingTop={2}
                                spacing={2}
                                key={index}
                                sx={{
                                  border: "2px solid #31396c",
                                  padding: "10px",
                                  margin: " 12px 0px 0px 16px",
                                }}
                              >
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    isSearch
                                    label={"Pledged Chit ID"}
                                    size={"small"}
                                    data={getAllChits}
                                    name={"pledged_chit_id"}
                                    value={guaranty?.pledged_chit_id}
                                    onChange={(e) => {
                                      handleSuretysetChange(
                                        index,
                                        "pledged_chit_id",
                                        e.target.value,
                                      );
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Pledged Lot No"}
                                    data={suretyApplicantOption[index] || []}
                                    name={"pledged_name"}
                                    value={guaranty?.pledged_name}
                                    onChange={(e) =>
                                      handleSuretysetChange(
                                        index,
                                        "pledged_name",
                                        e.target.value,
                                      )
                                    }
                                    isSearch
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Futured Due"
                                    size="small"
                                    name="pledged_future_due"
                                    value={
                                      SuretysetData[index]
                                        ?.pledged_future_due || 0
                                    }
                                    onChange={(e) =>
                                      handleSuretysetChange(
                                        index,
                                        "pledged_future_due",
                                        e.target.value,
                                      )
                                    }
                                    number
                                  />
                                </Grid>
                              </Grid>
                            ))}
                          </Grid>
                        </Grid>
                      )}
                    </>
                  )}
                  {finalSelectedSurity === "personal_surety" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Personal / Business Type"}
                          data={local.personalSurety}
                          name={"personal_surety_type"}
                          value={finalPaymentSurety?.personal_surety_type}
                          onChange={handleFinalSurety}
                        />
                      </Grid>
                      {["employee_surety", "business_surety"].includes(
                        finalPersonalSurety,
                      ) ? (
                        <>
                          {finalPersonalSurety === "employee_surety" && (
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label="Employee Type"
                                data={local.employeeType}
                                name="employee_type"
                                value={finalPaymentSurety?.employee_type}
                                onChange={handleFinalSurety}
                              />
                            </Grid>
                          )}
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Number of Guarantee"
                              size="small"
                              name="no_of_guarantee"
                              value={finalPaymentSurety?.no_of_guarantee}
                              onChange={handleFinalSurety}
                              number
                            />
                          </Grid>
                          <Grid container pl={2} pt={2} spacing={2}>
                            {SuretysetData.map((guaranty, index) => (
                              <Grid
                                container
                                paddingTop={2}
                                spacing={2}
                                key={index}
                                sx={{
                                  border: "2px solid #31396c",
                                  padding: "10px",
                                  margin: " 12px 0px 0px 16px",
                                }}
                              >
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Name"
                                    name={"name"}
                                    value={guaranty.name}
                                    size={"small"}
                                    onChange={(e) =>
                                      handleSuretysetChange(
                                        index,
                                        "name",
                                        e.target.value,
                                      )
                                    }
                                  />
                                </Grid>
                                {finalPersonalSurety === "employee_surety" && (
                                  <>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label="Employer Name"
                                        name={"employer_name"}
                                        value={guaranty.employer_name}
                                        size={"small"}
                                        onChange={(e) =>
                                          handleSuretysetChange(
                                            index,
                                            "employer_name",
                                            e.target.value,
                                          )
                                        }
                                      />
                                    </Grid>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label="Net Salary"
                                        value={guaranty.net_salary}
                                        size={"small"}
                                        onChange={(e) =>
                                          handleSuretysetChange(
                                            index,
                                            "net_salary",
                                            e.target.value,
                                          )
                                        }
                                        number
                                      />
                                    </Grid>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label="Monthly Income"
                                        size="small"
                                        value={guaranty.monthly_income}
                                        onChange={(e) =>
                                          handleSuretysetChange(
                                            index,
                                            "monthly_income",
                                            e.target.value,
                                          )
                                        }
                                        number
                                      />
                                    </Grid>
                                  </>
                                )}
                                {finalPersonalSurety === "business_surety" && (
                                  <>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label="Business Category"
                                        value={guaranty.business_category}
                                        size={"small"}
                                        onChange={(e) =>
                                          handleSuretysetChange(
                                            index,
                                            "business_category",
                                            e.target.value,
                                          )
                                        }
                                      />
                                    </Grid>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label="Business Annual Salary"
                                        value={guaranty.annual_income}
                                        size={"small"}
                                        onChange={(e) =>
                                          handleSuretysetChange(
                                            index,
                                            "annual_income",
                                            e.target.value,
                                          )
                                        }
                                        number
                                      />
                                    </Grid>
                                  </>
                                )}
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Phone Number"
                                    value={guaranty?.phone_no}
                                    size={"small"}
                                    onChange={(e) =>
                                      handleSuretysetChange(
                                        index,
                                        "phone_no",
                                        e.target.value,
                                      )
                                    }
                                    number
                                    maxLength={10}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Aadhar Number"
                                    value={guaranty.aadhar_no}
                                    size={"small"}
                                    onChange={(e) =>
                                      handleSuretysetChange(
                                        index,
                                        "aadhar_no",
                                        e.target.value,
                                      )
                                    }
                                    adhar
                                    maxLength={12}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Address"
                                    value={guaranty.address}
                                    size={"small"}
                                    onChange={(e) =>
                                      handleSuretysetChange(
                                        index,
                                        "address",
                                        e.target.value,
                                      )
                                    }
                                  />
                                </Grid>
                              </Grid>
                            ))}
                          </Grid>
                          {finalPersonalSurety === "business_surety" ? (
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label="Business IT Paper"
                                name={"is_income_tax_paper"}
                                value={finalPaymentSurety?.is_income_tax_paper}
                                data={local.dropdown}
                                onChange={handleFinalSurety}
                              />
                            </Grid>
                          ) : finalPersonalSurety === "employee_surety" ? (
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label="Salary Slip"
                                name={"is_salary_slip"}
                                value={finalPaymentSurety.is_salary_slip}
                                data={local.dropdown}
                                onChange={handleFinalSurety}
                              />
                            </Grid>
                          ) : null}
                        </>
                      ) : ["spouse_surety", "pensioner_surety"].includes(
                          finalPaymentSurety?.personal_surety_type,
                        ) ? (
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <TextAreaComponent
                            isLabel
                            textAreaLabel="Address"
                            name="address"
                            value={finalPaymentSurety?.address || ""}
                            onChange={handleFinalSurety}
                            size="small"
                          />
                        </Grid>
                      ) : null}
                    </>
                  )}
                  {finalSelectedSurity === "others" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Others"}
                          data={local.otherstype}
                          name={"other_surety_type"}
                          value={finalPaymentSurety?.other_surety_type}
                          onChange={handleFinalSurety}
                        />
                      </Grid>
                      {finalPaymentSurety?.other_surety_type ===
                        "bank_guarantee" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Bank Name"}
                              name={"bank_name"}
                              value={finalPaymentSurety?.bank_name}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              name={"bank_guarantee_no"}
                              label={"Bank Guarantee Number"}
                              value={finalPaymentSurety?.bank_guarantee_no}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Bank Guarantee Amount"}
                              name={"bank_guarantee_amt"}
                              value={finalPaymentSurety?.bank_guarantee_amt}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              isLabel
                              label={"Issue Date"}
                              name={"issue_date"}
                              value={finalPaymentSurety?.issue_date}
                              onChange={handleFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              isLabel
                              label={"Valid Upto"}
                              name={"valid_date"}
                              value={finalPaymentSurety?.valid_date}
                              onChange={handleFinalSurety}
                            />
                          </Grid>
                        </>
                      )}
                      {finalPaymentSurety?.other_surety_type ===
                        "gold_guarantee" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Total Weight"}
                              name={"total_weight"}
                              value={finalPaymentSurety?.total_weight}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Valuation Amount"}
                              name={"valuation_amt"}
                              value={finalPaymentSurety?.valuation_amt}
                              onChange={handleFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Locker Location"}
                              name={"locker_location"}
                              value={finalPaymentSurety?.locker_location}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Number Of Items"}
                              placeholder="Enter number of items"
                              name={"no_of_item"}
                              value={numberOfSurety}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          {SuretysetData.map((guaranty, index) => (
                            <Grid
                              container
                              paddingTop={2}
                              spacing={2}
                              key={index}
                              sx={{
                                border: "2px solid #31396c",
                                padding: "10px",
                                margin: " 12px 0px 0px 16px",
                              }}
                            >
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Item Name"
                                  value={guaranty.item_name}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "item_name",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Item Weight"
                                  value={guaranty.item_weight}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "item_weight",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                            </Grid>
                          ))}
                        </>
                      )}
                      {finalPaymentSurety?.other_surety_type ===
                        "sip_guarantee" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Bank Name"}
                              name={"bank_name"}
                              value={finalPaymentSurety?.bank_name}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              isLabel
                              label={"Issued Date"}
                              name={"issue_date"}
                              value={finalPaymentSurety?.issue_date}
                              onChange={handleFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              isLabel
                              label={"Valid Upto"}
                              name={"valid_date"}
                              value={finalPaymentSurety?.valid_date}
                              onChange={handleFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Prize Amount"}
                              name={"prize_amount"}
                              value={finalPaymentSurety?.prize_amount}
                              onChange={handleFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Guarantee Amount"}
                              name={"guarantee_amount"}
                              value={finalPaymentSurety?.guarantee_amount}
                              onChange={handleFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Guarantee Number"}
                              name={"guarantee_no"}
                              value={finalPaymentSurety?.guarantee_no}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Split Guarantee"}
                              placeholder="Enter number of guarantee"
                              name={"no_of_split_guarantee"}
                              value={numberOfSurety}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          {SuretysetData.map((guaranty, index) => (
                            <Grid
                              container
                              paddingTop={2}
                              spacing={2}
                              key={index}
                              sx={{
                                border: "2px solid #31396c",
                                padding: "10px",
                                margin: " 12px 0px 0px 16px",
                              }}
                            >
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Guarantee Number"
                                  value={guaranty.split_guarantee_no}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "split_guarantee_no",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Amount"
                                  value={guaranty.split_amt}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "split_amt",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Maturity Amount"
                                  value={guaranty.maturity_amt}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "maturity_amt",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  label="Date Of Maturity"
                                  value={guaranty.maturity_date}
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "maturity_date",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                            </Grid>
                          ))}
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Amount Paid to Subscriber"}
                              name={"amt_paid_to_sub"}
                              value={finalPaymentSurety?.amt_paid_to_sub}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Separate Deposit Amount"}
                              name={"sep_deposit_amt"}
                              value={finalPaymentSurety?.sep_deposit_amt}
                              onChange={handleFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Separate Deposit Number"}
                              name={"sep_deposit_no"}
                              value={finalPaymentSurety?.sep_deposit_no}
                              onChange={handleFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Separate Maturity Amount"}
                              name={"sep_maturity_amt"}
                              value={finalPaymentSurety?.sep_maturity_amt}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              label="Separate deposite Maturity Date"
                              name={"sep_deposit_maturity_date"}
                              value={
                                finalPaymentSurety?.sep_deposit_maturity_date
                              }
                              onChange={handleFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Intrest Rate"}
                              name={"interest_rate"}
                              value={finalPaymentSurety?.interest_rate}
                              onChange={handleFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                        </>
                      )}
                      {finalPaymentSurety?.other_surety_type ===
                        "lic_policy" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Number Of Policies"}
                              name={"no_of_policy"}
                              value={numberOfSurety}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          {SuretysetData.map((policy, index) => (
                            <Grid
                              container
                              paddingTop={2}
                              spacing={2}
                              key={index}
                              sx={{
                                border: "2px solid #31396c",
                                padding: "10px",
                                margin: " 12px 0px 0px 16px",
                              }}
                            >
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Policy Holder Name"
                                  value={policy.policy_holder_name}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "policy_holder_name",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Policy Number"
                                  value={policy.policy_no}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "policy_no",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Registration Number"
                                  value={policy.policy_registration_no}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "policy_registration_no",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  label="Registration Date"
                                  value={policy.registration_date}
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "registration_date",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Surrounder Value"
                                  value={Number(policy.surrender_value)}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "surrender_value",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                            </Grid>
                          ))}
                        </>
                      )}
                    </>
                  )}
                  {finalSelectedSurity === "chit_undertaking" && (
                    <>
                      <Grid
                        container
                        spacing={2}
                        p={2}
                        sx={{
                          border: "2px solid #31396c",
                          padding: "10px",
                          margin: " 12px 0px 0px 16px",
                        }}
                      >
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <h1
                            style={{
                              fontFamily: "Garet",
                              fontSize: "1rem",
                              fontWeight: 600,
                              color: "#adcbdd",
                            }}
                          >
                            Non Priced & Chit Credit :
                          </h1>
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Chit Id"}
                            name={"chit_id"}
                            value={finalPaymentSurety?.chit_id}
                            onChange={handleFinalSurety}
                            size={"small"}
                            disabled
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Full Name"}
                            name={"full_name"}
                            value={finalPaymentSurety?.full_name}
                            onChange={handleFinalSurety}
                            size={"small"}
                            disabled
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DateComponent
                            label={"Termination Date"}
                            name={"termination_date"}
                            value={finalPaymentSurety?.termination_date}
                            onChange={handleFinalSurety}
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Amount"}
                            name={"final_amount"}
                            value={finalPaymentSurety.final_amount}
                            size={"small"}
                            onChange={handleFinalSurety}
                            number
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Divident"}
                            name={"final_divident"}
                            value={finalPaymentSurety.final_divident}
                            size={"small"}
                            onChange={handleFinalSurety}
                            number
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Total"}
                            size={"small"}
                            name={"final_total"}
                            value={finalPaymentSurety.final_total}
                            onChange={handleFinalSurety}
                            number
                          />
                        </Grid>
                      </Grid>
                      <Grid
                        container
                        spacing={2}
                        p={2}
                        sx={{
                          border: "2px solid #31396c",
                          padding: "10px",
                          margin: " 12px 0px 0px 16px",
                        }}
                      >
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <h1
                            style={{
                              fontFamily: "Garet",
                              fontSize: "1rem",
                              fontWeight: 600,
                              color: "#adcbdd",
                            }}
                          >
                            Priced :
                          </h1>
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Number of Charges"
                            size="small"
                            name={"no_of_charges"}
                            value={finalPaymentSurety?.no_of_charges}
                            onChange={handleFinalSurety}
                            number
                          />
                        </Grid>
                        {SuretysetData.map((guaranty, index) => (
                          <Grid
                            container
                            paddingTop={2}
                            spacing={2}
                            key={index}
                            sx={{
                              border: "2px solid #31396c",
                              padding: "10px",
                              margin: " 12px 0px 0px 16px",
                            }}
                          >
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Chit Id"}
                                data={getAllChits}
                                value={guaranty?.chit_id}
                                onChange={(e) => {
                                  handleSuretysetChange(
                                    index,
                                    "chit_id",
                                    e.target.value,
                                  );
                                }}
                                isSearch
                                onScroll={handleScroll}
                                loading={loading}
                                itemsToShow={itemsToShow}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Full Name"}
                                data={suretyApplicantOption[index] || []}
                                value={guaranty?.full_name}
                                onChange={(e) => {
                                  handleSuretysetChange(
                                    index,
                                    "full_name",
                                    e.target.value,
                                  );
                                }}
                                isSearch
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DateComponent
                                label={"Termination Date"}
                                value={guaranty?.termination_date}
                                onChange={(e) => {
                                  handleSuretysetChange(
                                    index,
                                    "termination_date",
                                    e.target.value,
                                  );
                                }}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Futur Dues"}
                                size={"small"}
                                value={SuretysetData[index]?.future_dues || 0}
                                onChange={(e) =>
                                  handleSuretysetChange(
                                    index,
                                    "future_dues",
                                    e.target.value,
                                  )
                                }
                                disabled
                                number
                              />
                            </Grid>
                          </Grid>
                        ))}
                      </Grid>
                    </>
                  )}
                  {finalSelectedSurity === "full_settlement" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Diminution"
                          size="small"
                          name="no_of_diminution"
                          value={finalPaymentSurety.no_of_diminution}
                          onChange={handleFinalSurety}
                          number
                        />
                      </Grid>
                      <Grid container pl={2} pt={2} spacing={2}>
                        {SuretysetData.map((guaranty, index) => (
                          <Grid
                            container
                            paddingTop={2}
                            spacing={2}
                            key={index}
                            sx={{
                              border: "2px solid #31396c",
                              padding: "10px",
                              margin: "12px 0px 0px 16px",
                            }}
                          >
                            {" "}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Chit Id"}
                                data={getAllChits}
                                name={"chit_id"}
                                value={guaranty.chit_id}
                                onChange={(e) =>
                                  handleSuretysetChange(
                                    index,
                                    "chit_id",
                                    e.target.value,
                                  )
                                }
                                isSearch
                                onScroll={handleScroll}
                                loading={loading}
                                itemsToShow={itemsToShow}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Lot No"}
                                data={applicantOptions}
                                name={"full_name"}
                                value={guaranty?.full_name}
                                onChange={(e) =>
                                  handleSuretysetChange(
                                    index,
                                    "full_name",
                                    e.target.value,
                                  )
                                }
                                isSearch
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DateComponent
                                label={"Termination Date"}
                                name={"termination_date"}
                                value={guaranty.termination_date}
                                onChange={(e) => {
                                  handleSuretysetChange(
                                    index,
                                    "termination_date",
                                    e.target.value,
                                  );
                                }}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label="Settlement Amount"
                                size="small"
                                name={"settlement_amt"}
                                value={guaranty.settlement_amt}
                                onChange={(e) => {
                                  handleSuretysetChange(
                                    index,
                                    "settlement_amt",
                                    e.target.value,
                                  );
                                }}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label="Future Due "
                                size="small"
                                name={"future_dues"}
                                value={SuretysetData[index]?.future_due || 0}
                                onChange={(e) => {
                                  handleSuretysetChange(
                                    index,
                                    "future_dues",
                                    e.target.value,
                                  );
                                }}
                                number
                                disabled
                              />
                            </Grid>
                          </Grid>
                        ))}
                      </Grid>
                    </>
                  )}
                  {finalSelectedSurity === "continuous_property" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Charges"
                          size="small"
                          name="no_of_charges"
                          value={finalPaymentSurety?.no_of_charges}
                          onChange={handleFinalSurety}
                          number
                        />
                      </Grid>
                      <Grid container pl={2} pt={2} spacing={2}>
                        {SuretysetData.map((guaranty, index) => (
                          <Grid
                            container
                            paddingTop={2}
                            spacing={2}
                            key={index}
                            sx={{
                              border: "2px solid #31396c",
                              padding: "10px",
                              margin: " 12px 0px 0px 16px",
                            }}
                          >
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                isSearch
                                label={"Chit ID"}
                                size={"small"}
                                data={getAllChits}
                                name={"chit_id"}
                                value={guaranty?.chit_id}
                                onChange={(e) => {
                                  handleSuretysetChange(
                                    index,
                                    "chit_id",
                                    e.target.value,
                                  );
                                }}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Lot No"}
                                data={suretyApplicantOption[index] || []}
                                name={"full_name"}
                                value={guaranty?.full_name}
                                onChange={(e) =>
                                  handleSuretysetChange(
                                    index,
                                    "full_name",
                                    e.target.value,
                                  )
                                }
                                isSearch
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DateComponent
                                label={"Termination Date"}
                                name={"termination_date"}
                                value={guaranty.termination_date}
                                onChange={(e) => {
                                  handleSuretysetChange(
                                    index,
                                    "termination_date",
                                    e.target.value,
                                  );
                                }}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Futured Due"}
                                size={"small"}
                                name={"future_dues"}
                                value={SuretysetData[index]?.future_dues || 0}
                                onChange={(e) =>
                                  handleSuretysetChange(
                                    index,
                                    "future_dues",
                                    e.target.value,
                                  )
                                }
                                number
                                disabled
                              />
                            </Grid>
                            <Grid
                              container
                              sx={{
                                paddingTop: "16px",
                                pl: "0.5rem",
                                display: "flex",
                                gap: "1rem",
                              }}
                            >
                              <Grid
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                }}
                              >
                                <Checkbox
                                  name="document_type"
                                  value="security_bond_reg"
                                  checked={
                                    guaranty?.document_type ===
                                    "security_bond_reg"
                                  }
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "document_type",
                                      e.target.value,
                                    )
                                  }
                                  sx={{ color: "white" }}
                                />
                                <p
                                  style={{
                                    fontSize: "1rem",
                                    color: "#b1d0e0",
                                    fontWeight: 400,
                                  }}
                                >
                                  Security Bond Registration
                                </p>
                              </Grid>
                              <Grid
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                }}
                              >
                                <Checkbox
                                  name="document_type"
                                  value="m.deposit"
                                  checked={
                                    guaranty?.document_type === "m.deposit"
                                  }
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "document_type",
                                      e.target.value,
                                    )
                                  }
                                  sx={{ color: "white" }}
                                />
                                <p
                                  style={{
                                    fontSize: "1rem",
                                    color: "#b1d0e0",
                                    fontWeight: 400,
                                  }}
                                >
                                  M.Deposit
                                </p>
                              </Grid>
                              <Grid
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                }}
                              >
                                <Checkbox
                                  name="document_type"
                                  value="memorandum_reg"
                                  checked={
                                    guaranty?.document_type === "memorandum_reg"
                                  }
                                  onChange={(e) =>
                                    handleSuretysetChange(
                                      index,
                                      "document_type",
                                      e.target.value,
                                    )
                                  }
                                  sx={{ color: "white" }}
                                />
                                <p
                                  style={{
                                    fontSize: "1rem",
                                    color: "#b1d0e0",
                                    fontWeight: 400,
                                  }}
                                >
                                  Memorandum Registration
                                </p>
                              </Grid>
                            </Grid>
                          </Grid>
                        ))}
                      </Grid>
                    </>
                  )}
                  {finalSelectedSurity === "final_settlement" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Chit Id"}
                          name={"chit_id"}
                          value={finalPaymentSurety?.chit_id}
                          onChange={handleFinalSurety}
                          size={"small"}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Lot No"}
                          name={"lot_no"}
                          value={finalPaymentSurety?.lot_no}
                          onChange={handleFinalSurety}
                          size={"small"}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Future Due"}
                          size={"small"}
                          name={"future_dues"}
                          value={finalPaymentSurety?.future_dues}
                          onChange={handleFinalSurety}
                          number
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          label={"Termination Date"}
                          name="termination_date"
                          value={finalPaymentSurety?.termination_date}
                          onChange={handleFinalSurety}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Remaining Duration"}
                          size={"small"}
                          name={"remaining_duration"}
                          value={finalPaymentSurety.remaining_duration}
                          onChange={handleFinalSurety}
                          number
                        />
                      </Grid>
                      <Grid
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1.5rem",
                        }}
                        item
                        xl={6}
                        lg={6}
                        md={6}
                        sm={12}
                        xs={12}
                      >
                        <p
                          style={{
                            fontSize: "14px",
                            color: text_color,
                            fontFamily: font1,
                            fontWeight: 600,
                          }}
                        >
                          Other Settlement
                        </p>
                        <CheckBoxComponent
                          checked={finalPaymentSurety?.other_settlement}
                          name={"other_settlement"}
                          onChange={() =>
                            setFinalPaymentSurety({
                              ...finalPaymentSurety,
                              other_settlement:
                                !finalPaymentSurety?.other_settlement,
                            })
                          }
                          checkLabel={""}
                          size={"medium"}
                          disabled={[true]}
                          index={0}
                        />
                      </Grid>
                      {finalPaymentSurety?.other_settlement === true && (
                        <Grid
                          container
                          paddingLeft={2}
                          spacing={2}
                          paddingTop={2}
                        >
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              isSearch
                              label={"Chit ID"}
                              name={"other_chit_id"}
                              value={finalPaymentSurety?.other_chit_id}
                              size={"small"}
                              data={getAllChits}
                              onChange={handleFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Lot No"}
                              data={applicantOptions}
                              name={"other_full_name"}
                              value={finalPaymentSurety?.other_full_name}
                              onChange={handleFinalSurety}
                              isSearch
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Settlement Amount"}
                              name={"other_settlement_amt"}
                              value={finalPaymentSurety?.other_settlement_amt}
                              size={"small"}
                              onChange={handleFinalSurety}
                            />
                          </Grid>
                        </Grid>
                      )}
                    </>
                  )}
                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <TextAreaComponent
                      isLabel
                      textAreaLabel={"Comments"}
                      name={"final_surety_comment"}
                      value={finalPaymentSurety?.final_surety_comment}
                      onChange={handleFinalSurety}
                      size={"small"}
                    />
                  </Grid>
                </Grid>
              ) : selected === "guarantor_details" && isFinalSuretyAvailable ? (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      isLabel
                      label={"Surety Type"}
                      data={local.surety_type}
                      name={"final_surety_type"}
                      value={Helpers.transformString(
                        finalSuretyDetails?.final_surety_type,
                      )}
                      onChange={handleFinalSurety}
                    />
                  </Grid>
                  {finalSuretyDetails?.final_surety_type === "undertaking" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"No. of Months"}
                          size={"small"}
                          name={"months"}
                          value={
                            JSON.parse(
                              finalSuretyDetails?.undertaking_values || "{}",
                            ).months || ""
                          }
                          onChange={handleChangeFinalSurety}
                          number
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Final Surety Comment"}
                          size={"small"}
                          name={"final_surety_comment"}
                          value={
                            JSON.parse(
                              finalSuretyDetails?.undertaking_values || "{}",
                            ).final_surety_comment || ""
                          }
                          onChange={handleChangeFinalSurety}
                        />
                      </Grid>
                    </>
                  )}
                  {finalSuretyDetails?.final_surety_type ===
                    "property_security" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Property Type"}
                          data={local.finalSecurityDrop}
                          name={"property_type"}
                          value={Helpers.transformString(
                            finalSuretyDetails?.property_security_value
                              ?.property_type,
                          )}
                          onChange={handleChangeFinalSurety}
                        />
                      </Grid>
                      <Grid
                        container
                        sx={{
                          paddingTop: "16px",
                          paddingLeft: "24px",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.5rem",
                          flexDirection: "column",
                        }}
                      >
                        <Grid
                          sx={{
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          <Checkbox
                            name="type"
                            value="registered_security_bond"
                            checked={
                              finalSuretyDetails?.property_security_value
                                ?.property_value?.type ===
                              "registered_security_bond"
                            }
                            onChange={handleChangeFinalSurety}
                            sx={{ color: "white" }}
                          />
                          <p
                            style={{
                              fontSize: "1rem",
                              color: "#b1d0e0",
                              fontWeight: 400,
                              fontFamily: "Garet",
                            }}
                          >
                            Registered Security Bond
                          </p>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            fontFamily: "Garet",
                          }}
                        >
                          <Checkbox
                            name="type"
                            value="mere_deposit"
                            checked={
                              finalSuretyDetails?.property_security_value
                                ?.property_value?.type === "mere_deposit"
                            }
                            onChange={handleChangeFinalSurety}
                            sx={{ color: "white" }}
                          />
                          <p
                            style={{
                              fontSize: "1rem",
                              color: "#b1d0e0",
                              fontWeight: 400,
                            }}
                          >
                            Mere Deposit
                          </p>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            fontFamily: "Garet",
                          }}
                        >
                          <Checkbox
                            name="type"
                            value="registered_memorandum"
                            checked={
                              finalSuretyDetails?.property_security_value
                                ?.property_value?.type ===
                              "registered_memorandum"
                            }
                            onChange={handleChangeFinalSurety}
                            sx={{ color: "white" }}
                          />
                          <p
                            style={{
                              fontSize: "1rem",
                              color: "#b1d0e0",
                              fontWeight: 400,
                            }}
                          >
                            Registered Memorandum
                          </p>
                        </Grid>
                      </Grid>
                      {(isRegistered || isMere) && (
                        <Grid
                          container
                          paddingLeft="1rem"
                          paddingTop="1rem"
                          spacing={2}
                        >
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Document Holder"
                              name="document_holder"
                              value={
                                finalSuretyDetails?.property_security_value
                                  ?.property_value?.property_data
                                  ?.document_holder
                              }
                              size="small"
                              onChange={handleChangeFinalSurety}
                              letter
                            />
                          </Grid>

                          {isRegistered && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Registration Number"
                                  name="registration_no"
                                  value={
                                    finalSuretyDetails?.property_security_value
                                      ?.property_value?.property_data
                                      ?.registration_no
                                  }
                                  size="small"
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label="Registration Date"
                                  name="registration_date"
                                  value={
                                    finalSuretyDetails?.property_security_value
                                      ?.property_value?.property_data
                                      ?.registration_date
                                  }
                                  size="small"
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                            </>
                          )}

                          {isMere && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Document Number"
                                  name="document_no"
                                  value={
                                    finalSuretyDetails?.property_security_value
                                      ?.property_value?.property_data
                                      ?.document_no
                                  }
                                  size="small"
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label="Document Date"
                                  name="document_date"
                                  value={
                                    finalSuretyDetails?.property_security_value
                                      ?.property_value?.property_data
                                      ?.document_date
                                  }
                                  size="small"
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                            </>
                          )}

                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Charges"
                              size="small"
                              name="no_of_charges"
                              value={
                                finalSuretyDetails?.property_security_value
                                  ?.no_of_charges
                              }
                              onChange={handleChangeFinalSurety}
                              number
                            />
                          </Grid>

                          <Grid container pl={2} pt={2} spacing={2}>
                            {finalSuretySetdata.map((guaranty, index) => (
                              <Grid
                                container
                                paddingTop={2}
                                spacing={2}
                                key={index}
                                sx={{
                                  border: "2px solid #31396c",
                                  padding: "10px",
                                  margin: "12px 0px 0px 16px",
                                }}
                              >
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    isSearch
                                    label="Pledged Chit ID"
                                    size="small"
                                    data={getAllChits}
                                    name="pledged_chit_id"
                                    value={guaranty?.pledged_chit_id}
                                    onChange={(e) =>
                                      handleSuretyupdateChange(
                                        index,
                                        "pledged_chit_id",
                                        e.target.value,
                                      )
                                    }
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label="Pledged Lot No"
                                    data={suretyApplicantOption[index] || []}
                                    name="pledged_name"
                                    value={guaranty?.pledged_name}
                                    onChange={(e) =>
                                      handleSuretyupdateChange(
                                        index,
                                        "pledged_name",
                                        e.target.value,
                                      )
                                    }
                                    isSearch
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Futured Due"
                                    size="small"
                                    name="pledged_future_due"
                                    value={
                                      finalSuretySetdata?.[index]
                                        ?.pledged_future_due || 0
                                    }
                                    onChange={(e) =>
                                      handleSuretyupdateChange(
                                        index,
                                        "pledged_future_due",
                                        e.target.value,
                                      )
                                    }
                                    number
                                    disabled
                                  />
                                </Grid>
                              </Grid>
                            ))}
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Final Surety Comment"}
                              size={"small"}
                              name={"final_surety_comment"}
                              value={
                                finalSuretyDetails?.property_security_value
                                  ?.final_surety_comment
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                        </Grid>
                      )}
                    </>
                  )}
                  {finalSuretyDetails?.final_surety_type ===
                    "personal_surety" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Personal / Business Type"}
                          data={local.personalSurety}
                          name={"personal_surety_type"}
                          value={Helpers.transformString(
                            finalSuretyDetails?.personal_surety_type,
                          )}
                          onChange={handleChangeFinalSurety}
                        />
                      </Grid>
                      <Grid container spacing={2} pl={2} pt={2}>
                        {["employee_surety", "business_surety"].includes(
                          finalSuretyDetails?.personal_surety_type,
                        ) ? (
                          <>
                            {finalSuretyDetails?.personal_surety_type ===
                              "employee_surety" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label="Employee Type"
                                  data={local.employeeType}
                                  name="employee_type"
                                  value={Helpers.transformString(
                                    JSON.parse(
                                      finalSuretyDetails?.personal_surety_value ||
                                        "{}",
                                    ).employee_type || "",
                                  )}
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                            )}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label="Number of Guarantee"
                                size="small"
                                name="no_of_guarantee"
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.personal_surety_value ||
                                      "{}",
                                  ).no_of_guarantee || ""
                                }
                                onChange={handleChangeFinalSurety}
                                number
                              />
                            </Grid>
                            <Grid container pl={2} pt={2} spacing={2}>
                              {finalSuretySetdata?.map((guaranty, index) => (
                                <Grid
                                  container
                                  paddingTop={2}
                                  spacing={2}
                                  key={index}
                                  sx={{
                                    border: "2px solid #31396c",
                                    padding: "10px",
                                    margin: " 12px 0px 0px 16px",
                                  }}
                                >
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Name"
                                      name={"name"}
                                      value={guaranty.name}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "name",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  {finalSuretyDetails?.personal_surety_type ===
                                    "employee_surety" && (
                                    <>
                                      <Grid
                                        item
                                        xl={6}
                                        lg={6}
                                        md={6}
                                        sm={12}
                                        xs={12}
                                      >
                                        <InputComponent
                                          isLabel
                                          label="Employer Name"
                                          name={"employer_name"}
                                          value={guaranty.employer_name}
                                          size={"small"}
                                          onChange={(e) =>
                                            handleSuretyupdateChange(
                                              index,
                                              "employer_name",
                                              e.target.value,
                                            )
                                          }
                                        />
                                      </Grid>
                                      <Grid
                                        item
                                        xl={6}
                                        lg={6}
                                        md={6}
                                        sm={12}
                                        xs={12}
                                      >
                                        <InputComponent
                                          isLabel
                                          label="Net Salary"
                                          value={guaranty.net_salary}
                                          size={"small"}
                                          onChange={(e) =>
                                            handleSuretyupdateChange(
                                              index,
                                              "net_salary",
                                              e.target.value,
                                            )
                                          }
                                          number
                                        />
                                      </Grid>
                                      <Grid
                                        item
                                        xl={6}
                                        lg={6}
                                        md={6}
                                        sm={12}
                                        xs={12}
                                      >
                                        <InputComponent
                                          isLabel
                                          label="Monthly Income"
                                          size="small"
                                          value={guaranty.monthly_income}
                                          onChange={(e) =>
                                            handleSuretyupdateChange(
                                              index,
                                              "monthly_income",
                                              e.target.value,
                                            )
                                          }
                                          number
                                        />
                                      </Grid>
                                    </>
                                  )}
                                  {finalSuretyDetails?.personal_surety_type ===
                                    "business_surety" && (
                                    <>
                                      <Grid
                                        item
                                        xl={6}
                                        lg={6}
                                        md={6}
                                        sm={12}
                                        xs={12}
                                      >
                                        <InputComponent
                                          isLabel
                                          label="Business Category"
                                          value={guaranty.business_category}
                                          size={"small"}
                                          onChange={(e) =>
                                            handleSuretyupdateChange(
                                              index,
                                              "business_category",
                                              e.target.value,
                                            )
                                          }
                                        />
                                      </Grid>
                                      <Grid
                                        item
                                        xl={6}
                                        lg={6}
                                        md={6}
                                        sm={12}
                                        xs={12}
                                      >
                                        <InputComponent
                                          isLabel
                                          label="Business Annual Salary"
                                          value={guaranty.annual_income}
                                          size={"small"}
                                          onChange={(e) =>
                                            handleSuretyupdateChange(
                                              index,
                                              "annual_income",
                                              e.target.value,
                                            )
                                          }
                                          number
                                        />
                                      </Grid>
                                    </>
                                  )}
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Phone Number"
                                      value={guaranty?.phone_no}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "phone_no",
                                          e.target.value,
                                        )
                                      }
                                      number
                                      maxLength={10}
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Aadhar Number"
                                      value={guaranty.aadhar_no}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "aadhar_no",
                                          e.target.value,
                                        )
                                      }
                                      adhar
                                      maxLength={12}
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Address"
                                      value={guaranty.address}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "address",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                </Grid>
                              ))}
                            </Grid>
                            {finalSuretyDetails?.personal_surety_type ===
                              "business_surety" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label="Business IT Paper"
                                  name={"is_income_tax_paper"}
                                  data={local.dropdown}
                                  value={Helpers.toCapitalize(
                                    isIncomeTax === true
                                      ? "yes"
                                      : isIncomeTax === false
                                        ? "no"
                                        : "",
                                  )}
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                            )}
                            {finalSuretyDetails?.personal_surety_type ===
                              "employee_surety" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label="Salary Slip"
                                  name={"is_salary_slip"}
                                  data={local.dropdown}
                                  value={Helpers.toCapitalize(
                                    isSalarySlip === true
                                      ? "yes"
                                      : isSalarySlip === false
                                        ? "no"
                                        : "",
                                  )}
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                            )}
                          </>
                        ) : null}
                        {(finalSuretyDetails?.personal_surety_type ===
                          "spouse_surety" ||
                          finalSuretyDetails?.personal_surety_type ===
                            "pensioner_surety") && (
                          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                            <TextAreaComponent
                              isLabel
                              textAreaLabel={"Address"}
                              name={"address"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.personal_surety_value ||
                                    "{}",
                                )?.address || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                        )}
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Final Surety Comment"}
                            size={"small"}
                            name={"final_surety_comment"}
                            value={
                              JSON.parse(
                                finalSuretyDetails?.personal_surety_value ||
                                  "{}",
                              ).final_surety_comment || ""
                            }
                            onChange={handleChangeFinalSurety}
                          />
                        </Grid>
                      </Grid>
                    </>
                  )}
                  {finalSuretyDetails?.final_surety_type ===
                    "chit_undertaking" && (
                    <>
                      <Grid
                        container
                        spacing={2}
                        p={2}
                        sx={{
                          border: "2px solid #31396c",
                          padding: "10px",
                          margin: " 12px 0px 0px 16px",
                        }}
                      >
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <h1
                            style={{
                              fontFamily: "Garet",
                              fontSize: "1rem",
                              fontWeight: 600,
                              color: "#adcbdd",
                            }}
                          >
                            Non Priced & Chit Credit :
                          </h1>
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Chit Id"}
                            name={"chit_id"}
                            value={
                              JSON.parse(
                                finalSuretyDetails?.chit_undertaking_value ||
                                  "{}",
                              )?.non_prized_chit?.chit_id || ""
                            }
                            size={"small"}
                            disabled
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Full Name"}
                            name={"full_name"}
                            value={
                              JSON.parse(
                                finalSuretyDetails?.chit_undertaking_value ||
                                  "{}",
                              )?.non_prized_chit?.full_name || ""
                            }
                            size={"small"}
                            disabled
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DateComponent
                            label={"Termination Date"}
                            name={"termination_date"}
                            value={
                              JSON.parse(
                                finalSuretyDetails?.chit_undertaking_value ||
                                  "{}",
                              ).non_prized_chit?.termination_date || ""
                            }
                            onChange={handleChangeFinalSurety}
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Amount"}
                            name={"final_amount"}
                            value={
                              JSON.parse(
                                finalSuretyDetails?.chit_undertaking_value ||
                                  "{}",
                              ).non_prized_chit?.chit_credit?.credit_values
                                ?.Amount || ""
                            }
                            onChange={handleChangeFinalSurety}
                            size={"small"}
                            number
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Dividened"}
                            name={"final_divident"}
                            value={
                              JSON.parse(
                                finalSuretyDetails?.chit_undertaking_value ||
                                  "{}",
                              ).non_prized_chit?.chit_credit?.credit_values
                                ?.Dividened || ""
                            }
                            onChange={handleChangeFinalSurety}
                            size={"small"}
                            number
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Total"}
                            size={"small"}
                            name={"final_total"}
                            value={
                              JSON.parse(
                                finalSuretyDetails?.chit_undertaking_value ||
                                  "{}",
                              ).non_prized_chit?.chit_credit?.credit_values
                                ?.Total || ""
                            }
                            onChange={handleChangeFinalSurety}
                            number
                          />
                        </Grid>
                      </Grid>
                      <Grid
                        container
                        spacing={2}
                        p={2}
                        sx={{
                          border: "2px solid #31396c",
                          padding: "10px",
                          margin: " 12px 0px 0px 16px",
                        }}
                      >
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <h1
                            style={{
                              fontFamily: "Garet",
                              fontSize: "1rem",
                              fontWeight: 600,
                              color: "#adcbdd",
                            }}
                          >
                            Priced :
                          </h1>
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Number of Charges"
                            size="small"
                            name={"no_of_charges"}
                            value={
                              JSON.parse(
                                finalSuretyDetails?.chit_undertaking_value ||
                                  "{}",
                              ).prized_chit?.no_of_charges || ""
                            }
                            onChange={handleChangeFinalSurety}
                            number
                          />
                        </Grid>
                        {finalSuretySetdata.map((guaranty, index) => (
                          <Grid
                            container
                            paddingTop={2}
                            spacing={2}
                            key={index}
                            sx={{
                              border: "2px solid #31396c",
                              padding: "10px",
                              margin: " 12px 0px 0px 16px",
                            }}
                          >
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Chit Id"}
                                data={getAllChits}
                                value={guaranty?.chit_id}
                                onChange={(e) => {
                                  handleSuretyupdateChange(
                                    index,
                                    "chit_id",
                                    e.target.value,
                                  );
                                }}
                                isSearch
                                onScroll={handleScroll}
                                loading={loading}
                                itemsToShow={itemsToShow}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Full Name"}
                                data={suretyApplicantOption[index] || []}
                                value={guaranty?.full_name}
                                onChange={(e) => {
                                  handleSuretyupdateChange(
                                    index,
                                    "full_name",
                                    e.target.value,
                                  );
                                }}
                                isSearch
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DateComponent
                                label={"Termination Date"}
                                value={guaranty?.termination_date}
                                onChange={(e) => {
                                  handleSuretyupdateChange(
                                    index,
                                    "termination_date",
                                    e.target.value,
                                  );
                                }}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Futur Dues"}
                                size={"small"}
                                value={
                                  finalSuretySetdata[index]?.future_dues || 0
                                }
                                onChange={(e) =>
                                  handleSuretyupdateChange(
                                    index,
                                    "future_dues",
                                    e.target.value,
                                  )
                                }
                                disabled
                                number
                              />
                            </Grid>
                          </Grid>
                        ))}
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Final Surety Comment"}
                            size={"small"}
                            name={"final_surety_comment"}
                            value={
                              JSON.parse(
                                finalSuretyDetails?.chit_undertaking_value ||
                                  "{}",
                              )?.final_surety_comment || ""
                            }
                            onChange={handleChangeFinalSurety}
                          />
                        </Grid>
                      </Grid>
                    </>
                  )}
                  {finalSuretyDetails?.final_surety_type ===
                    "full_settlement" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Diminution"
                          size="small"
                          name="no_of_diminution"
                          value={
                            JSON.parse(
                              finalSuretyDetails?.full_settlement_value || "{}",
                            )?.no_of_diminution || ""
                          }
                          onChange={handleChangeFinalSurety}
                          number
                        />
                      </Grid>
                      <Grid container pl={2} pt={2} spacing={2}>
                        {finalSuretySetdata?.map((guaranty, index) => (
                          <Grid
                            container
                            paddingTop={2}
                            spacing={2}
                            key={index}
                            sx={{
                              border: "2px solid #31396c",
                              padding: "10px",
                              margin: "12px 0px 0px 16px",
                            }}
                          >
                            {" "}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Chit Id"}
                                data={getAllChits}
                                name={"chit_id"}
                                value={guaranty.chit_id}
                                onChange={(e) =>
                                  handleSuretyupdateChange(
                                    index,
                                    "chit_id",
                                    e.target.value,
                                  )
                                }
                                isSearch
                                onScroll={handleScroll}
                                loading={loading}
                                itemsToShow={itemsToShow}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Full Name"}
                                data={suretyApplicantOption[index] || []}
                                name={"full_name"}
                                value={guaranty?.full_name}
                                onChange={(e) =>
                                  handleSuretyupdateChange(
                                    index,
                                    "full_name",
                                    e.target.value,
                                  )
                                }
                                isSearch
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DateComponent
                                label={"Termination Date"}
                                name={"termination_date"}
                                value={guaranty.termination_date}
                                onChange={(e) => {
                                  handleSuretyupdateChange(
                                    index,
                                    "termination_date",
                                    e.target.value,
                                  );
                                }}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label="Settlement Amount"
                                size="small"
                                name={"settlement_amt"}
                                value={guaranty.settlement_amt}
                                onChange={(e) => {
                                  handleSuretyupdateChange(
                                    index,
                                    "settlement_amt",
                                    e.target.value,
                                  );
                                }}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label="Future Due "
                                size="small"
                                name={"future_dues"}
                                value={guaranty.future_dues}
                                onChange={(e) => {
                                  handleSuretyupdateChange(
                                    index,
                                    "future_dues",
                                    e.target.value,
                                  );
                                }}
                                number
                              />
                            </Grid>
                          </Grid>
                        ))}
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Final Surety Comment"}
                            size={"small"}
                            name={"final_surety_comment"}
                            value={
                              JSON.parse(
                                finalSuretyDetails?.full_settlement_value ||
                                  "{}",
                              )?.final_surety_comment || ""
                            }
                            onChange={handleChangeFinalSurety}
                          />
                        </Grid>
                      </Grid>
                    </>
                  )}
                  {finalSuretyDetails?.final_surety_type ===
                    "final_settlement" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Chit Id"}
                          name={"chit_id"}
                          value={
                            JSON.parse(
                              finalSuretyDetails?.final_settlement_value ||
                                "{}",
                            )?.chit_id || ""
                          }
                          disabled
                          size={"small"}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Lot No"}
                          name={"lot_no"}
                          value={
                            JSON.parse(
                              finalSuretyDetails?.final_settlement_value ||
                                "{}",
                            )?.lot_no || ""
                          }
                          disabled
                          size={"small"}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Future Due"}
                          size={"small"}
                          name={"future_dues"}
                          value={
                            JSON.parse(
                              finalSuretyDetails?.final_settlement_value ||
                                "{}",
                            )?.future_dues || ""
                          }
                          onChange={handleChangeFinalSurety}
                          number
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          label={"Termination Date"}
                          name="termination_date"
                          value={
                            JSON.parse(
                              finalSuretyDetails?.final_settlement_value ||
                                "{}",
                            )?.termination_date || ""
                          }
                          onChange={handleChangeFinalSurety}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Remaining Duration"}
                          size={"small"}
                          name={"remaining_duration"}
                          value={
                            JSON.parse(
                              finalSuretyDetails?.final_settlement_value ||
                                "{}",
                            )?.remaining_duration || ""
                          }
                          onChange={handleChangeFinalSurety}
                          number
                        />
                      </Grid>
                      <Grid
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1.5rem",
                        }}
                        item
                        xl={6}
                        lg={6}
                        md={6}
                        sm={12}
                        xs={12}
                      >
                        <p
                          style={{
                            fontSize: "14px",
                            color: text_color,
                            fontFamily: font1,
                            fontWeight: 600,
                          }}
                        >
                          Other Settlement
                        </p>
                        <Checkbox
                          checked={
                            !!JSON.parse(
                              finalSuretyDetails?.final_settlement_value ||
                                "{}",
                            )?.other_settlement
                          }
                          name={"other_settlement"}
                          onChange={handleChangeFinalSurety}
                          sx={{
                            color: "white",
                            "&.Mui-checked": {
                              color: "white",
                            },
                            "&:hover": {
                              backgroundColor: "transparent",
                            },
                          }}
                          disableRipple
                        />
                      </Grid>
                      {JSON.parse(
                        finalSuretyDetails?.final_settlement_value || "{}",
                      )?.other_settlement === true && (
                        <Grid
                          container
                          paddingLeft={2}
                          spacing={2}
                          paddingTop={2}
                        >
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              isSearch
                              label={"Chit ID"}
                              name={"other_chit_id"}
                              data={getAllChits}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.final_settlement_value ||
                                    "{}",
                                )?.other_chit_id || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Lot No"}
                              data={applicantOptions}
                              name={"other_full_name"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.final_settlement_value ||
                                    "{}",
                                )?.other_full_name || ""
                              }
                              onChange={handleChangeFinalSurety}
                              isSearch
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Settlement Amount"}
                              name={"other_settlement_amt"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.final_settlement_value ||
                                    "{}",
                                )?.other_settlement_amt || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                        </Grid>
                      )}
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Final Surety Comment"}
                          size={"small"}
                          name={"final_surety_comment"}
                          value={
                            JSON.parse(
                              finalSuretyDetails?.final_settlement_value ||
                                "{}",
                            )?.final_surety_comment || ""
                          }
                          onChange={handleChangeFinalSurety}
                        />
                      </Grid>
                    </>
                  )}
                  {finalSuretyDetails?.final_surety_type === "others" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Others"}
                          data={local.otherstype}
                          name={"other_surety_type"}
                          value={Helpers.transformString(
                            finalSuretyDetails?.other_surety_type,
                          )}
                          onChange={handleChangeFinalSurety}
                        />
                      </Grid>
                      {finalSuretyDetails?.other_surety_type ===
                        "bank_guarantee" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Bank Name"}
                              name={"bank_name"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.bank_guarantee_value ||
                                    "{}",
                                )?.bank_name || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              name={"bank_guarantee_no"}
                              label={"Bank Guarantee Number"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.bank_guarantee_value ||
                                    "{}",
                                )?.bank_guarantee_no || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Bank Guarantee Amount"}
                              name={"bank_guarantee_amt"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.bank_guarantee_value ||
                                    "{}",
                                )?.bank_guarantee_amt || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              isLabel
                              label={"Issue Date"}
                              name={"issue_date"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.bank_guarantee_value ||
                                    "{}",
                                )?.issue_date || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              isLabel
                              label={"Valid Upto"}
                              name={"valid_date"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.bank_guarantee_value ||
                                    "{}",
                                )?.valid_date || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Final Surety Comment"}
                              size={"small"}
                              name={"final_surety_comment"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.bank_guarantee_value ||
                                    "{}",
                                )?.final_surety_comment || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                        </>
                      )}
                      {finalSuretyDetails?.other_surety_type ===
                        "gold_guarantee" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Total Weight"}
                              name={"total_weight"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.gold_guarantee_value ||
                                    "{}",
                                )?.total_weight || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Valuation Amount"}
                              name={"valuation_amt"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.gold_guarantee_value ||
                                    "{}",
                                )?.valuation_amt || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Locker Location"}
                              name={"locker_location"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.gold_guarantee_value ||
                                    "{}",
                                )?.locker_location || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Number Of Items"}
                              placeholder="Enter number of items"
                              name={"no_of_item"}
                              //
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.gold_guarantee_value ||
                                    "{}",
                                )?.no_of_item || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          {finalSuretySetdata.map((guaranty, index) => (
                            <Grid
                              container
                              paddingTop={2}
                              spacing={2}
                              key={index}
                              sx={{
                                border: "2px solid #31396c",
                                padding: "10px",
                                margin: " 12px 0px 0px 16px",
                              }}
                            >
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Item Name"
                                  value={guaranty.item_name}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretyupdateChange(
                                      index,
                                      "item_name",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Item Weight"
                                  value={guaranty.item_weight}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretyupdateChange(
                                      index,
                                      "item_weight",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                            </Grid>
                          ))}
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Final Surety Comment"}
                              size={"small"}
                              name={"final_surety_comment"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.gold_guarantee_value ||
                                    "{}",
                                )?.final_surety_comment || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                        </>
                      )}
                      {finalSuretyDetails?.other_surety_type ===
                        "sip_guarantee" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Bank Name"}
                              name={"bank_name"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.bank_name || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              isLabel
                              label={"Issued Date"}
                              name={"issued_date"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.issued_date || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              isLabel
                              label={"Valid Upto"}
                              name={"valid_date"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.valid_date || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Prize Amount"}
                              name={"prize_amount"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.prize_amount || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Guarantee Amount"}
                              name={"guarantee_amount"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.guarantee_amount || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Guarantee Number"}
                              name={"guarantee_no"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.guarantee_no || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Split Guarantee"}
                              placeholder="Enter number of guarantee"
                              name={"no_of_split_guarantee"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.no_of_split_guarantee || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          {finalSuretySetdata?.map((guaranty, index) => (
                            <Grid
                              container
                              paddingTop={2}
                              spacing={2}
                              key={index}
                              sx={{
                                border: "2px solid #31396c",
                                padding: "10px",
                                margin: " 12px 0px 0px 16px",
                              }}
                            >
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Guarantee Number"
                                  value={guaranty.split_guarantee_no}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretyupdateChange(
                                      index,
                                      "split_guarantee_no",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Amount"
                                  value={guaranty.split_amt}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretyupdateChange(
                                      index,
                                      "split_amt",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Maturity Amount"
                                  value={guaranty.maturity_amt}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretyupdateChange(
                                      index,
                                      "maturity_amt",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  label="Date Of Maturity"
                                  value={guaranty.maturity_date}
                                  onChange={(e) =>
                                    handleSuretyupdateChange(
                                      index,
                                      "maturity_date",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                            </Grid>
                          ))}
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Amount Paid to Subscriber"}
                              name={"amt_paid_to_sub"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.amt_paid_to_sub || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Separate Deposit Amount"}
                              name={"sep_deposit_amt"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.sep_deposit_amt || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Separate Deposit Number"}
                              name={"sep_deposit_no"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.sep_deposit_no || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Separate Maturity Amount"}
                              name={"sep_maturity_amt"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.sep_maturity_amt || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              label="Separate deposite Maturity Date"
                              name={"sep_deposit_maturity_date"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.sep_deposit_maturity_date || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Intrest Rate"}
                              name={"interest_rate"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.interest_rate || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Final Surety Comment"}
                              size={"small"}
                              name={"final_surety_comment"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.sip_guarantee_value ||
                                    "{}",
                                )?.final_surety_comment || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                        </>
                      )}
                      {finalSuretyDetails?.other_surety_type ===
                        "lic_policy" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Number Of Policies"}
                              name={"no_of_policy"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.lic_policy_value || "{}",
                                )?.no_of_policy || ""
                              }
                              onChange={handleChangeFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          {finalSuretySetdata.map((policy, index) => (
                            <Grid
                              container
                              paddingTop={2}
                              spacing={2}
                              key={index}
                              sx={{
                                border: "2px solid #31396c",
                                padding: "10px",
                                margin: " 12px 0px 0px 16px",
                              }}
                            >
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Policy Holder Name"
                                  value={policy.policy_holder_name}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretyupdateChange(
                                      index,
                                      "policy_holder_name",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Policy Number"
                                  value={policy.policy_no}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretyupdateChange(
                                      index,
                                      "policy_no",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Registration Number"
                                  value={policy.policy_registration_no}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretyupdateChange(
                                      index,
                                      "policy_registration_no",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  label="Registration Date"
                                  value={policy.registration_date}
                                  onChange={(e) =>
                                    handleSuretyupdateChange(
                                      index,
                                      "registration_date",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Surrounder Value"
                                  value={Number(policy.surrender_value)}
                                  size={"small"}
                                  onChange={(e) =>
                                    handleSuretyupdateChange(
                                      index,
                                      "surrender_value",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                            </Grid>
                          ))}
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Final Surety Comment"}
                              size={"small"}
                              name={"final_surety_comment"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.lic_policy_value || "{}",
                                )?.final_surety_comment || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                        </>
                      )}
                      {finalSuretyDetails?.other_surety_type ===
                        "own_signature" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Final Surety Comment"}
                            size={"small"}
                            name={"final_surety_comment"}
                            value={
                              JSON.parse(
                                finalSuretyDetails?.own_signature_value || "{}",
                              )?.final_surety_comment || ""
                            }
                            onChange={handleChangeFinalSurety}
                          />
                        </Grid>
                      )}
                    </>
                  )}
                </Grid>
              ) : null}
              {selected === "guarantor_details" && (
                <>
                  <Grid container spacing={2} px={3} py={2}>
                    <Grid item xl={6} lg={6} md={6} sm={6} xs={6} mt={2}>
                      {role === "General Manager-Payment" &&
                      finalSuretyDetails?.final_surety_approved !== true ? (
                        <SubmitButton
                          onClick={handleDltfinalsurety}
                          text={"Delete"}
                        />
                      ) : role === "Assistant Manager-Payment" ||
                        role === "Associates-Payment" ? (
                        <Box
                          sx={{ float: "left" }}
                          onClick={() => setShowForm(false)}
                        >
                          <SubmitButton text={"Cancel"} />
                        </Box>
                      ) : null}
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={6} xs={6} mt={2}>
                      {role === "General Manager-Payment" &&
                      finalSuretyDetails?.final_surety_approved !== true ? (
                        <div
                          style={{
                            display: "flex",
                            gap: "1rem",
                            alignItems: "center",
                            justifyContent: "flex-end",
                          }}
                        >
                          <Box
                            sx={{ float: "right" }}
                            // onClick={handleUpdateFinalSurety}
                            onClick={openMDModal}
                          >
                            <SubmitButton
                              text={"MD Approve"}
                              buttonStyle={{ background: success }}
                            />
                          </Box>
                          <Box
                            sx={{ float: "right" }}
                            onClick={handleFinalSuretyApprove}
                          >
                            <SubmitButton
                              text={"Final Approve"}
                              buttonStyle={{ background: success }}
                            />
                          </Box>
                        </div>
                      ) : [
                          "Assistant Manager-Payment",
                          "Associates-Payment",
                          "General Manager-Payment",
                        ].includes(role) && !isFinalSuretyAvailable ? (
                        <Box
                          sx={{ float: "right" }}
                          onClick={handleFinalSurtySave}
                        >
                          <SubmitButton
                            text={"Submit"}
                            buttonStyle={{ background: success }}
                          />
                        </Box>
                      ) : [
                          "Assistant Manager-Payment",
                          "Associates-Payment",
                        ].includes(role) && isFinalSuretyAvailable ? (
                        <Box
                          sx={{ float: "right" }}
                          onClick={handleUpdateFinalSurety}
                        >
                          <SubmitButton text={"Update"} />
                        </Box>
                      ) : null}
                    </Grid>
                  </Grid>
                </>
              )}
              {selected === "family_chit_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xs={12}>
                    <Box
                      sx={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        p: 1,
                        gap: 2,
                        fontFamily: "Garet",
                        fontSize: 14,
                        fontWeight: 600,
                        color: "rgb(177, 208, 224)",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Typography
                          sx={{ fontWeight: 600, fontSize: "1.25rem" }}
                        >
                          S/C Number : STR673254
                        </Typography>
                      </Box>
                      <Box sx={{ width: "100%" }}>
                        <Box
                          sx={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            background: "#575e87",
                            p: 2,
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: 1,
                            }}
                          >
                            <Box
                              component="img"
                              src={Helpers.getProfileImage(26, "male")}
                              alt="profile"
                              sx={{
                                width: 75,
                                height: 75,
                                borderRadius: "50%",
                              }}
                            />
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 0.5,
                                fontFamily: "Garet",
                              }}
                            >
                              <Typography>Jacky Jhon</Typography>
                              <Typography>MC10L/2020/0001</Typography>
                              <Typography component="span">
                                9998634387
                              </Typography>
                            </Box>
                          </Box>
                          <Typography component="p" sx={{ m: 0 }}>
                            26
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            background: "#575e87",
                            p: 2,
                            mt: 2,
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: 1,
                            }}
                          >
                            <Box
                              component="img"
                              src={Helpers.getProfileImage(52, "female")}
                              alt="profile"
                              sx={{
                                width: 75,
                                height: 75,
                                borderRadius: "50%",
                              }}
                            />
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 0.5,
                                fontFamily: "Garet",
                              }}
                            >
                              <Typography>Miya</Typography>
                              <Typography>MC10L/2020/0001</Typography>
                              <Typography component="span">
                                9998634387
                              </Typography>
                            </Box>
                          </Box>
                          <Typography component="p" sx={{ m: 0 }}>
                            52
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              )}
              {selected === "case_document_details" && (
                <div>
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      {inputFields.map((field, index) => (
                        <Grid
                          container
                          spacing={2}
                          alignItems="center"
                          key={field.id}
                          style={{ padding: "12px 0" }}
                        >
                          <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                            <InputComponent
                              name={`document_${field.id}`}
                              isLabel
                              label={`New Document ${index + 1}`}
                              sx={{ colors: "white" }}
                              size={"small"}
                              style={{ width: "100%" }}
                              value={field.value}
                              onChange={(e) =>
                                handleCaseInput(field.id, e.target.value)
                              }
                              error={!!field.error}
                              helperText={field.error}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <form>
                              <label
                                htmlFor={`myFile_${field.id}`}
                                style={{
                                  color: text_color,
                                  display: "block",
                                  fontSize: "14px",
                                }}
                              >
                                Upload {index + 1}
                              </label>
                              <Box
                                sx={{
                                  display: "block",
                                  textAlign: "center",
                                  fontSize: 12,
                                  fontFamily: "Garet",
                                  fontWeight: 600,
                                  mt: 1,
                                }}
                              >
                                <Box
                                  className={field.file ? "active" : ""}
                                  sx={{
                                    display: "block",
                                    borderRadius: "4px",
                                    color: "#ffffff",
                                    cursor: "pointer",
                                    height: "36px",
                                    lineHeight: "40px",
                                    textAlign: "left",
                                    background: "#31396c",
                                    overflow: "hidden",
                                    position: "relative",
                                    "&:hover": {
                                      borderColor: "#ffffff",
                                      transition: "all 0.2s ease-in-out",
                                    },
                                    "&:hover .file-select-button": {
                                      background: "#56789bff",
                                      color: "#ffffff",
                                      transition: "all 0.2s ease-in-out",
                                    },
                                    "&.active": {
                                      borderColor: "#3fa46a",
                                      transition: "all 0.2s ease-in-out",
                                    },
                                    "&.active .file-select-button": {
                                      background: "#3fa46a",
                                      color: "#ffffff",
                                      transition: "all 0.2s ease-in-out",
                                    },
                                  }}
                                >
                                  {/* Browse Button */}
                                  <Box
                                    className="file-select-button"
                                    sx={{
                                      background: "#000a49",
                                      padding: "0 10px",
                                      display: "inline-block",
                                      height: "40px",
                                      lineHeight: "40px",
                                      color: "#fff",
                                      letterSpacing: "1.2px",
                                    }}
                                  >
                                    Browse
                                  </Box>
                                  <Box
                                    sx={{
                                      lineHeight: "40px",
                                      display: "inline-flex",
                                      padding: "0 10px",
                                      color: "#000a49",
                                      background: "#31396c",
                                      whiteSpace: "nowrap",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      width: "100%",
                                      maxWidth: { xs: "180px", sm: "200px" }, // responsive
                                      fontSize: 12,
                                      fontWeight: 600,
                                      fontFamily: "Garet",
                                    }}
                                  >
                                    <Box
                                      component="span"
                                      sx={{
                                        display: "inline-block",
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        color: "#fff",
                                        maxWidth: { xs: "180px", sm: "200px" },
                                      }}
                                    >
                                      {field.file
                                        ? field.file.name || field.file
                                        : "No file chosen..."}
                                    </Box>
                                  </Box>
                                  <input
                                    type="file"
                                    name={`chooseFile_${field.id}`}
                                    id={`chooseFile_${field.id}`}
                                    onChange={(e) =>
                                      handleSuitFilesChange(field.id, e)
                                    }
                                    style={{
                                      zIndex: 100,
                                      cursor: "pointer",
                                      position: "absolute",
                                      height: "100%",
                                      width: "100%",
                                      top: 0,
                                      left: 0,
                                      opacity: 0,
                                    }}
                                  />
                                </Box>
                              </Box>
                            </form>
                          </Grid>
                          <Grid item xl={2} lg={2} md={2} sm={12} xs={12}>
                            <div style={{ marginTop: 30 }}>
                              <RiDeleteBin6Line
                                size={24}
                                color={
                                  inputFields.length === 1 ? "#999" : "#fff"
                                }
                                cursor={
                                  inputFields.length === 1
                                    ? "not-allowed"
                                    : "pointer"
                                }
                                onClick={() => handleRemoveInput(field.id)}
                                style={{
                                  pointerEvents:
                                    inputFields.length === 1 ? "none" : "auto",
                                }}
                              />
                              <TiDocumentAdd
                                size={26}
                                color="#fff"
                                cursor={"pointer"}
                                onClick={handleAddInput}
                                style={{ marginLeft: "10px" }}
                              />
                            </div>
                          </Grid>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>
                </div>
              )}
              {selected === "payment_due_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid
                    item
                    xl={12}
                    lg={12}
                    md={12}
                    sm={12}
                    xs={12}
                    sx={{ textAlign: "right" }}
                  >
                    <TouchButton text="Pay" onClick={openPayModal} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      isLabel
                      label={"Payment Due Date"}
                      value={moment(isWinner[0]?.auction_date)
                        .add(30, "days")
                        .format()}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Payment Type"}
                      value={"Chit Priced Payable"}
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Chit ID"}
                      value={isWinner[0]?.chit_id}
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Member Name"}
                      value={isWinner[0]?.full_name}
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Winner ID"}
                      value={isWinner[0]?.winner_id}
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Auction No"}
                      value={isWinner[0]?.auction_no}
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Prized Amount"}
                      value={Helpers.priceFormate(isWinner[0]?.prize_amount)}
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"GST(-)"}
                      value={Helpers.priceFormate(
                        (isWinner[0]?.company_commission * 18) / 100,
                      )}
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Total Amount to Pay"}
                      value={Helpers.priceFormate(
                        (isWinner[0]?.prize_amount ?? 0) -
                          ((isWinner[0]?.company_commission * 18) / 100 ?? 0),
                      )}
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Winner Status"}
                      value={Helpers.transformString(
                        isWinner[0]?.winner_status,
                      )}
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"CEO Comments"}
                      value={editApplication[0]?.cashier_comment}
                      size={"small"}
                    />
                  </Grid> */}
                </Grid>
              )}
              {selected === "payment_track" && (
                <Grid
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <TableComponent
                    heading={paymentTrackHeading}
                    rows={[editApplication[0]]}
                    loading={loadingRedux}
                  />
                </Grid>
              )}
              {selected === "collecting_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      size={"small"}
                      label={"Collection / Paid Date"}
                      value={moment(
                        editApplication?.installments[0]?.ins_paid_date,
                      ).format("DD-MM-YYYY")}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Chit ID"}
                      value={editApplication?.chit_id}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Lot No"}
                      value={editApplication?.lot_no}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Member Name"}
                      value={editApplication?.full_name}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"No Of Ins Paid"}
                      value={editApplication?.ins_no || insNo || "0"}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Amount Paid"}
                      value={editApplication?.total_ins_due || "0"}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      size={"small"}
                      label={"Receipt Number"}
                      value={editApplication?.receipt_no}
                      disabled
                    />
                  </Grid>
                  {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Status"}
                      value={editApplication?.ins_approval_status}
                      size={"small"}
                    />
                  </Grid> */}
                  {editApplication?.mode_of_payment === "Cheque" && (
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        isLabel
                        label={"Cheque Status"}
                        data={local.checkStatus}
                        name="status"
                        value={chequeStatus.status}
                        onChange={(e) =>
                          setChequeStatus({
                            ...chequeStatus,
                            status: e.target.value,
                          })
                        }
                        disabled
                      />
                    </Grid>
                  )}
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Collection Executive"}
                      value={editApplication?.cashier_executive}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <TextAreaComponent
                      textAreaLabel={"Cashier Comments"}
                      value={editApplication?.cashier_comment}
                      size={"small"}
                    />
                  </Grid>

                  {[...local.collection, ...local.individual].includes(
                    role,
                  ) && (
                    <Box
                      sx={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        paddingBlockStart: "24px",
                        paddingInlineStart: "16px",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: "0.5rem",
                        }}
                      >
                        <TouchButton
                          text={"Print Receipt"}
                          // onClick={() => onPrint(local.passbookData)}
                          onClick={() =>
                            onPrint(editApplication, {
                              type: "installment",
                              roc_no: rocNo,
                            })
                          }
                        />
                        {/* <TouchButton
                          text={"Preview"}
                          onClick={() => onPreview(editApplication)}
                        /> */}
                        {role === "Branch Manager-Collection" &&
                          editApplication?.installments[0]?.ins_approval ===
                            false && (
                            <SubmitButton
                              text={"Approve"}
                              onClick={handleCollectionApproval}
                            />
                          )}
                        {role === "General Manager-Individual" &&
                          editApplication?.installments[0]
                            ?.ins_first_approval === false && (
                            <SubmitButton
                              text={"First Approve"}
                              onClick={handlePaidFirstApproval}
                            />
                          )}
                        {role === "Senior Manager-Individual" &&
                          editApplication?.installments[0]
                            ?.ins_final_approval === false && (
                            <SubmitButton
                              text={"Final Approve"}
                              onClick={handlePaidFinalApproval}
                            />
                          )}
                      </Box>
                    </Box>
                  )}
                </Grid>
              )}
              {selected === "payment & receipt_records" && (
                <Grid
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <Box>
                    {/* <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0.5rem",
                      }}
                    >
                      <TouchButton
                        text={"Track"}
                        sx={{ float: "right" }}
                        onClick={openTransferModal}
                        touchStyle={{
                          background: success,
                          "& .css-6h10dy-MuiButtonBase-root-MuiButton-root:hover":
                            {
                              background: "#32a852",
                            },
                        }}
                      />
                    </div> */}
                    <TableComponent
                      heading={local.paidHeadings}
                      rows={local.paidDetails}
                      selectedPagination
                      loading={loadingRedux}
                    />
                  </Box>
                </Grid>
              )}
              {selected === "dues_latest_details" && (
                <Grid container spacing={2} p={3}>
                  {String(editApplication?.ins_no) !== "0" && (
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        isLabel
                        label={"Collection/Due Date"}
                        value={
                          selectBulk
                            ? editApplication[0]?.ins_due_date
                            : editApplication?.ins_due_date
                        }
                        disabled
                      />
                    </Grid>
                  )}
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Chit ID"}
                      value={
                        selectBulk
                          ? editApplication[0]?.chit_id
                          : editApplication?.chit_id
                      }
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Lot No"}
                      value={
                        selectBulk
                          ? editApplication[0]?.lot_no
                          : editApplication?.lot_no
                      }
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Full Name"}
                      value={
                        selectBulk
                          ? editApplication[0]?.full_name
                          : editApplication?.full_name
                      }
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Branch"}
                      value={
                        selectBulk
                          ? editApplication[0]?.branch
                          : editApplication?.branch
                      }
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"No Of Ins Dues"}
                      value={
                        selectBulk
                          ? editApplication
                              ?.map((item) => item?.ins_no)
                              .join(", ")
                          : String(editApplication?.ins_no)
                      }
                      size={"small"}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"No Of Ins Due Amount"}
                      value={
                        selectBulk
                          ? editApplication?.reduce(
                              (acc, item) => acc + Number(item?.ins_due || 0),
                              0,
                            )
                          : String(editApplication?.ins_due || 0)
                      }
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Winner Status"}
                      value={isWinner}
                      size={"small"}
                    />
                  </Grid>
                  {editApplication?.partial_payment?.length > 0 && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Partial Payment Status"}
                          value={"It's a partial payment"}
                          size={"small"}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Partial Payment Date"}
                          value={moment(
                            editApplication?.partial_payment?.[0]
                              ?.ins_paid_date,
                          ).format("DD-MM-YYYY")}
                          disabled
                          size={"small"}
                        />
                      </Grid>
                    </>
                  )}
                </Grid>
              )}
              {selected === "collection_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label="Collection / Paid Date"
                      name="ins_paid_date"
                      value={collectionDetails.ins_paid_date || ""}
                      onChange={handleCollectionChange}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="No Of Ins Due"
                      value={
                        selectBulk
                          ? Array.isArray(editApplication) &&
                            editApplication.length > 0
                            ? editApplication
                                .map((item) =>
                                  item.ins_no !== undefined &&
                                  item.ins_no !== null
                                    ? item.ins_no
                                    : "",
                                )
                                .join(", ")
                            : ""
                          : editApplication &&
                              editApplication.ins_no !== undefined &&
                              editApplication.ins_no !== null
                            ? String(editApplication.ins_no)
                            : ""
                      }
                      onChange={handleCollectionChange}
                      size="small"
                    />
                  </Grid>

                  {/* Amount Paid For */}
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="Amount Paid For"
                      name="amount_type"
                      value={Helpers.transformString(
                        Number(ins_number) === 0
                          ? "charges"
                          : "monthly_subscription",
                      )}
                      size="small"
                      onChange={handleCollectionChange}
                    />
                  </Grid>

                  {/* Charge Type */}
                  {collectionDetails.amount_type === "charges" && (
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        label="Charge Type"
                        isLabel
                        data={local.chargeTypes.slice(0, 3)}
                        name="charge_type"
                        value={collectState.dropdownValue || ""}
                        onChange={handleCollectionChange}
                      />
                    </Grid>
                  )}

                  {/* Mode of Payment */}
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      label="Mode Of Type"
                      isLabel
                      data={local.modeOfPayment}
                      name="mode_of_payment"
                      value={collectState.selectedMode || ""}
                      onChange={handleCollectionChange}
                    />
                  </Grid>

                  {/* Cheque / NEFT / Client Transfer */}
                  {(collectState.selectedMode === "Cheque" ||
                    collectState.selectedMode === "NEFT" ||
                    collectState.selectedMode === "Client Transfer") && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          label="Deposit Bank"
                          isLabel
                          data={bankingList}
                          name="payment_type.deposit_bank"
                          onChange={handleCollectionChange}
                          value={
                            collectionDetails.payment_type?.deposit_bank || ""
                          }
                        />
                      </Grid>
                      {collectState.selectedMode === "Cheque" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Source Bank"
                              name="payment_type.source_bank"
                              value={
                                collectionDetails.payment_type?.source_bank ||
                                ""
                              }
                              size="small"
                              onChange={handleCollectionChange}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              label="Cheque Status"
                              isLabel
                              data={local.checkStatus}
                              name="payment_type.cheque_status"
                              value={
                                collectionDetails.payment_type?.cheque_status ||
                                ""
                              }
                              onChange={handleCollectionChange}
                            />
                          </Grid>
                        </>
                      )}

                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Cheque/Trans No"
                          name="payment_type.cheque-trans_no"
                          value={
                            collectionDetails.payment_type?.[
                              "cheque-trans_no"
                            ] || ""
                          }
                          size="small"
                          onChange={handleCollectionChange}
                        />
                      </Grid>

                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          label="Cheque/Trans Date"
                          name="payment_type.cheque-trans_date"
                          value={
                            collectionDetails.payment_type?.[
                              "cheque-trans_date"
                            ] || ""
                          }
                          onChange={handleCollectionChange}
                        />
                      </Grid>
                    </>
                  )}

                  {/* Prize Money Adjustment */}
                  {collectState.selectedMode === "Prize Money Adjustment" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label="Chit ID"
                          name="chit_id"
                          value={collectionDetails.chit_id || ""}
                          data={getAllChits}
                          onChange={handleCollectionChange}
                          isSearch
                          onScroll={handleScroll}
                          loading={loading}
                          itemsToShow={itemsToShow}
                        />
                      </Grid>
                      {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Lot No"
                          name="lot_no"
                          value={collectionDetails.lot_no || ""}
                          size="small"
                          onChange={handleCollectionChange}
                        />
                      </Grid> */}
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Lot No"}
                          name="lot_no"
                          data={getLotList}
                          value={collectionDetails.lot_no}
                          onChange={handleCollectionChange}
                          error={ErrorMessage.lot_no}
                        />
                      </Grid>
                    </>
                  )}

                  {/* Excess Amount */}
                  {((selectBulk && editApplication?.[0]?.ins_no) ||
                    (!selectBulk && editApplication?.ins_no !== 0)) && (
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label="Excess Amount"
                        name="excess_amount"
                        value={collectionDetails.excess_amount}
                        size="small"
                        onChange={handleCollectionChange}
                      />
                    </Grid>
                  )}
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="Receipt Number"
                      name="receipt_no"
                      value={collectionDetails?.receipt_no}
                      size="small"
                      onChange={handleCollectionChange}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="Amount"
                      name="amount_paid"
                      value={collectionDetails?.amount_paid}
                      size="small"
                      onChange={handleCollectionChange}
                    />
                  </Grid>

                  {/* Cashier Name */}
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="Cashier Name"
                      name="cashier_executive"
                      value={cashierExecutive || ""}
                      size="small"
                      onChange={handleCollectionChange}
                      disabled
                    />
                  </Grid>

                  {/* Cashier Comments */}
                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <TextAreaComponent
                      textAreaLabel="Cashier Comments"
                      name="cashier_comment"
                      value={collectionDetails.cashier_comment || ""}
                      size="small"
                      onChange={handleCollectionChange}
                    />
                  </Grid>
                </Grid>
              )}

              {selected === "records" && (
                <Grid
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <Box sx={{ padding: "1rem" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0.5rem",
                      }}
                    >
                      <h1
                        style={{
                          fontSize: "16px",
                          fontWeight: 600,
                          color: "rgb(177, 208, 224)",
                          fontFamily: "Garet",
                        }}
                      >
                        Installment Due Track
                      </h1>
                      {/* <TouchButton
                        text={"Payment Processing Fees"}
                        sx={{ float: "right" }}
                        onClick={openTransferModal}
                        touchStyle={{
                          background: success,
                          "& .css-6h10dy-MuiButtonBase-root-MuiButton-root:hover":
                            {
                              background: "#32a852",
                            },
                        }}
                      /> */}
                    </div>
                    <TableComponent
                      heading={local.installmentDues}
                      rows={getInstallment}
                      loading={loadingRedux}
                    />
                  </Box>
                </Grid>
              )}
              {[...local.collection, ...local.individual].includes(role) && (
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    padding: "24px",
                  }}
                >
                  <Box>
                    {selected === "collection_details" && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                        }}
                      >
                        {editApplication?.partial_payment && (
                          <TouchButton
                            text={"Print Receipt"}
                            onClick={() =>
                              onPrint(editApplication, {
                                type: "partcial_installment",
                                roc_no: rocNo,
                              })
                            }
                          />
                        )}
                        <SubmitButton
                          text={"Collect"}
                          onClick={handleSaveCollection}
                        />
                      </div>
                    )}
                  </Box>
                </Box>
              )}
              {selected === "payment_paid_detail" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      isLabel
                      label={"Payment Due Date"}
                      value={moment(isWinner[0]?.auction_date)
                        .add(30, "days")
                        .format()}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Payment Transaction Date"}
                      value={moment(editApplication[0]?.trans_date)
                        .utc()
                        .format("DD-MM-YYYY")}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Chit ID"}
                      value={isWinner[0]?.chit_id}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Member Name"}
                      value={isWinner[0]?.full_name}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Lot No"}
                      value={editApplication[0]?.lot_no || isWinner[0]?.lot_no}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Auction No"}
                      value={isWinner[0]?.auction_no}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Prized Amount"}
                      value={Helpers.priceFormate(isWinner[0]?.prize_amount)}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"GST"}
                      value={Helpers.priceFormate(
                        isWinner[0]?.company_commission,
                      )}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Settlement Amount"}
                      value={
                        JSON.parse(editApplication[0]?.personal_surety_value)
                          ?.guarantee_values?.monthly_income || "0"
                      }
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Due Amount"}
                      value={Helpers.priceFormate(isWinner[0]?.ins_due)}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Amount Paid"}
                      value={Helpers.priceFormate(
                        editApplication[0]?.paying_amount,
                      )}
                      size={"small"}
                    />
                  </Grid>
                  {(role === "Senior Manager-Payment" ||
                    role === "Senior Manager-Banking") && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          isLabel
                          label={"Withdrawan Date"}
                          name={"withdrawan_date"}
                          value={
                            editApplication?.withdrawan_date ||
                            editApplication[0]?.withdrawan_date
                          }
                          onChange={handleApplicationEdit}
                        />
                        {errorValidation?.withdrawan_date && (
                          <span
                            style={{
                              color: "#f3de05",
                              margin: 0,
                              letterSpacing: 1.5,
                              fontSize: 12,
                              fontWeight: 600,
                              fontFamily: "Garet",
                              lineHeight: 1,
                            }}
                          >
                            Withdrawan Date is Required *
                          </span>
                        )}
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label="Payment Status"
                          data={local.paymentStatus}
                          name={"payment_status"}
                          value={
                            editApplication?.payment_status ||
                            editApplication[0]?.payment_status
                          }
                          onChange={handleApplicationEdit}
                        />
                      </Grid>
                    </>
                  )}
                  {editApplication[0]?.payment_status ===
                    "Final Level Approved" &&
                    [
                      "Senior Manager-Payment",
                      "Senior Manager-Banking",
                    ].includes(role) && (
                      <Grid
                        item
                        xs={12}
                        py={4}
                        container
                        justifyContent="flex-end"
                      >
                        <TouchButton
                          text="Update"
                          onClick={handleCompletePayment}
                        />
                      </Grid>
                    )}
                </Grid>
              )}
              {selected === "payment_paid_track" && (
                <Grid
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                    marginTop: "1rem",
                  }}
                >
                  <TableComponent
                    heading={paymentTrackHeading}
                    rows={[editApplication?.[0]] || []}
                    loading={loadingRedux}
                  />
                </Grid>
              )}
              {selected === "individual_latest_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      isLabel
                      label={"Charge Paid Date"}
                      value={editApplication?.charge_paid_date}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Chit ID"}
                      value={editApplication?.chit_id}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Lot No"}
                      value={editApplication?.lot_no}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Full Name"}
                      value={editApplication?.full_name}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Branch"}
                      value={editApplication?.branch}
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Winner Status"}
                      value={editApplication?.is_auction_winner}
                      size={"small"}
                    />
                  </Grid>
                </Grid>
              )}
              {selected === "individual_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      isLabel
                      label="Amount Paid For"
                      data={local.paymentMode}
                      name="amount_type"
                      value={collectionDetails.amount_type}
                      onChange={handleCollectionChange}
                    />
                  </Grid>
                  {collectState.selectedChargedValue && (
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        label="Charge Type"
                        isLabel
                        data={local.chargeTypes}
                        name="charge_type"
                        value={collectState.dropdownValue}
                        onChange={handleCollectionChange}
                      />
                    </Grid>
                  )}
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      label="Mode Of Type"
                      isLabel
                      data={local.modeOfPayment}
                      name="mode_of_payment"
                      value={collectState.selectedMode}
                      onChange={handleCollectionChange}
                    />
                  </Grid>
                  {(collectState.selectedMode === "Cheque" ||
                    collectState.selectedMode === "NEFT" ||
                    collectState.selectedMode === "Client Transfer") && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Source Bank"
                          name="payment_type.source_bank"
                          value={collectionDetails.payment_type.source_bank}
                          size="small"
                          onChange={handleCollectionChange}
                        />
                      </Grid>
                      {collectState.selectedMode === "Cheque" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              label="Deposit Bank"
                              isLabel
                              data={bankingList}
                              name={"payment_type.deposit_bank"}
                              onChange={handleCollectionChange}
                              value={
                                collectionDetails.payment_type.deposit_bank
                              }
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              label="Cheque Status"
                              isLabel
                              data={local.checkStatus}
                              name={"payment_type.cheque_status"}
                              onChange={handleCollectionChange}
                              value={
                                collectionDetails.payment_type.cheque_status
                              }
                            />
                          </Grid>
                        </>
                      )}
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Cheque/Trans No"
                          name="payment_type.cheque-trans_no"
                          value={
                            collectionDetails.payment_type["cheque-trans_no"]
                          }
                          size="small"
                          onChange={handleCollectionChange}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          label="Cheque/Trans Date"
                          name="payment_type.cheque-trans_date"
                          value={
                            collectionDetails.payment_type["cheque-trans_date"]
                          }
                          onChange={handleCollectionChange}
                        />
                      </Grid>
                    </>
                  )}
                  {collectState.selectedMode === "Prize Money Adjustment" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label="Chit ID"
                          name="chit_id"
                          value={collectionDetails.chit_id}
                          data={getAllChits}
                          onChange={handleCollectionChange}
                          isSearch
                          onScroll={handleScroll}
                          loading={loading}
                          itemsToShow={itemsToShow}
                        />
                      </Grid>
                      {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Lot No"
                          name="lot_no"
                          value={collectionDetails.lot_no}
                          size="small"
                          onChange={handleCollectionChange}
                        />
                      </Grid> */}
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Lot No"}
                          name="lot_no"
                          data={getLotList}
                          value={collectionDetails.lot_no}
                          onChange={handleCollectionChange}
                          error={ErrorMessage.lot_no}
                        />
                      </Grid>
                    </>
                  )}

                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="Amount"
                      name="amount_paid"
                      value={collectionDetails?.amount_paid}
                      size="small"
                      onChange={handleCollectionChange}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="Cashier Name"
                      name="cashier_executive"
                      value={cashierExecutive}
                      size="small"
                      onChange={handleCollectionChange}
                      disabled
                    />
                  </Grid>
                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <TextAreaComponent
                      textAreaLabel="Cashier Comments"
                      name="cashier_comment"
                      value={collectionDetails.cashier_comment}
                      size="small"
                      onChange={handleCollectionChange}
                    />
                  </Grid>
                </Grid>
              )}
              {!modelApplication && (
                <>
                  {selected === "personal_details" && (
                    <Grid container spacing={2} p={3}>
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Branch"}
                            isSearch
                            name="branch"
                            data={branchLists}
                            value={newApplicationForm.branch}
                            onChange={handleInputChange}
                            error={ErrorMessage.branch}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Branch"}
                            isSearch
                            name="branch"
                            data={branchLists}
                            value={newHrData?.branch}
                            onChange={handleInputChange}
                            error={ErrorMessage.branch}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" &&
                        pathname !== "/hr/employeelist" && (
                          <>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Chit ID"}
                                data={getAllChits}
                                // data={chitList}
                                name={"chit_id"}
                                value={newApplicationForm.chit_id}
                                onChange={handleInputChange}
                                error={ErrorMessage.chit_id}
                                isSearch
                                onScroll={handleScroll}
                                loading={loading}
                                itemsToShow={itemsToShow}
                              />
                              {/* {newApplicationForm?.is_employee_chit && (
                              <p
                                style={{
                                  fontSize: "14px",
                                  fontFamily: "garet",
                                  fontWeight: "bold",
                                  paddingTop: "0.5rem",
                                  color: "#f35c88",
                                }}
                              >
                                * It is an employee chit
                              </p>
                            )} */}
                            </Grid>
                          </>
                        )}
                      {pathname === "/development/application" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Substitute"}
                            data={local.dropdown}
                            name={"substitute_application"}
                            value={
                              [false, "no"].includes(
                                newApplicationForm.substitute_application,
                              )
                                ? "No"
                                : "Yes"
                            }
                            onChange={handleInputChange}
                          />
                        </Grid>
                      )}
                      {newApplicationForm.substitute_application === "yes" &&
                        // lot &&
                        pathname !== "/hr" && (
                          <>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Lot No"}
                                name="lot_no"
                                data={getLotList}
                                value={newApplicationForm.lot_no}
                                onChange={handleInputChange}
                                error={ErrorMessage.lot_no}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                label={"Removal Member"}
                                isLabel
                                size={"small"}
                                name={"removal_by"}
                                value={newApplicationForm.removal_by}
                              />
                            </Grid>
                          </>
                        )}
                      {pathname !== "/hr" &&
                        pathname !== "/hr/employeelist" && (
                          <>
                            {["no", false].includes(
                              newApplicationForm.substitute_application,
                            ) && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Lot No"}
                                  size={"small"}
                                  name={"lot_no"}
                                  value={newApplicationForm.lot_no}
                                  onChange={handleInputChange}
                                  errorMessage={ErrorMessage.lot_no}
                                  number
                                />
                              </Grid>
                            )}
                          </>
                        )}
                      {lot && pathname !== "/hr" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Lot No"}
                              name="lot_no"
                              data={getLotList}
                              value={newApplicationForm.lot_no}
                              onChange={handleInputChange}
                              error={ErrorMessage.lot_no}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Transfered By"}
                              isLabel
                              size={"small"}
                              name={"transfer_by"}
                              value={transferdBy}
                            />
                          </Grid>
                        </>
                      )}
                      {pathname !== "/hr" &&
                        pathname !== "/hr/employeelist" && (
                          <Grid
                            item
                            xl={6}
                            lg={6}
                            md={6}
                            sm={12}
                            xs={12}
                            mt={4}
                            // ml={0.5}
                          >
                            <div
                              style={{
                                marginTop: 8,
                                display: "flex",
                                alignItems: "center",
                                // marginLeft: 50,
                                marginTop: -8,
                              }}
                            >
                              <Checkbox
                                name="is_igst"
                                checked={showIGST}
                                sx={{
                                  color: "#fff",
                                  "&.Mui-checked": {
                                    color: "#fff",
                                  },
                                }}
                              />

                              <p
                                style={{
                                  fontSize: "15px",
                                  color: "#b1d0e0",
                                  fontWeight: "600",
                                  fontFamily: "garet",
                                }}
                              >
                                IGST
                              </p>
                            </div>
                          </Grid>
                        )}

                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Salutation"}
                            name="salutation"
                            data={local.salutation}
                            value={Helpers.toCapitalize(
                              newApplicationForm.salutation,
                            )}
                            onChange={handleInputChange}
                            error={ErrorMessage.salutation}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" &&
                        pathname !== "/hr/employeelist" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Application Fees"}
                              name="certain_app_fee"
                              data={local.dropdown}
                              value={Helpers.toCapitalize(
                                newApplicationForm.certain_app_fee,
                              )}
                              onChange={handleInputChange}
                              error={ErrorMessage.certain_app_fee}
                            />
                          </Grid>
                        )}
                      {pathname !== "/hr" &&
                        pathname !== "/hr/employeelist" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"GST"}
                              name="is_gst"
                              data={local.dropdown}
                              value={
                                [false, "no"].includes(
                                  newApplicationForm.is_gst,
                                )
                                  ? "No"
                                  : "Yes"
                              }
                              onChange={handleInputChange}
                              error={ErrorMessage.is_gst}
                            />
                          </Grid>
                        )}
                      {newApplicationForm?.is_gst === "yes" &&
                        pathname !== "/hr" &&
                        pathname !== "/hr/employeelist" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"GST No"}
                              isLabel
                              size={"small"}
                              name={"gst_no"}
                              value={newApplicationForm.gst_no}
                              onChange={handleInputChange}
                              helperText={ErrorMessage.gst_no}
                            />
                          </Grid>
                        )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Salutation"}
                            name="salutation"
                            data={local.salutation.slice(0, 3)}
                            value={Helpers.toCapitalize(newHrData.salutation)}
                            onChange={handleInputChange}
                            error={ErrorMessage.salutation}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={alterName}
                            isLabel
                            size={"small"}
                            name={"full_name"}
                            value={newApplicationForm.full_name}
                            onChange={handleInputChange}
                            capital
                            helperText={
                              ErrorMessage.full_name &&
                              `${alterName} is Required*`
                            }
                            letter
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Gender"}
                            data={local.gender}
                            name={"gender"}
                            value={Helpers.toCapitalize(
                              newApplicationForm.gender,
                            )}
                            onChange={handleInputChange}
                            capital={true}
                            error={ErrorMessage.gender}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" &&
                        newApplicationForm.salutation !== "m/s" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Marital status"}
                              isSearch
                              data={local.marital_status}
                              name={"marital_status"}
                              value={Helpers.toCapitalize(
                                newApplicationForm.marital_status,
                              )}
                              onChange={handleInputChange}
                              error={ErrorMessage.marital_status}
                            />
                          </Grid>
                        )}
                      {pathname !== "/hr" &&
                        newApplicationForm.salutation !== "m/s" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Father's Name"}
                              isLabel
                              size={"small"}
                              name={"father_name"}
                              value={newApplicationForm.father_name}
                              onChange={handleInputChange}
                              capital
                              helperText={ErrorMessage.father_name}
                              letter
                            />
                          </Grid>
                        )}
                      {pathname !== "/hr" &&
                        newApplicationForm.salutation !== "m/s" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Spouse Name"}
                              isLabel
                              size={"small"}
                              onChange={handleInputChange}
                              value={Helpers.toCapitalize(
                                newApplicationForm.spouse_name,
                              )}
                              name={"spouse_name"}
                              capital
                              letter
                              disabled={isDisabled}
                              errorMessage={ErrorMessage.spouse_name}
                            />
                          </Grid>
                        )}
                      {pathname !== "/hr" &&
                        newApplicationForm.salutation !== "m/s" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              label={"Date of birth"}
                              name={"dob"}
                              value={newApplicationForm.dob}
                              // value={selectedDate}
                              onChange={handleInputChange}
                              error={Boolean(ErrorMessage.dob)}
                            />
                            {ErrorMessage.dob && (
                              <span
                                style={{
                                  color: "#f3de05",
                                  margin: 0,
                                  letterSpacing: 1.5,
                                  fontSize: 10,
                                  fontWeight: 600,
                                  fontFamily: "Garet",
                                  lineHeight: 1,
                                }}
                              >
                                {ErrorMessage.dob}
                              </span>
                            )}
                          </Grid>
                        )}
                      {pathname !== "/hr" &&
                        newApplicationForm.salutation !== "m/s" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Aadhar Card"}
                              isLabel
                              size={"small"}
                              name={"aadhar_no"}
                              value={newApplicationForm.aadhar_no}
                              onChange={handleInputChange}
                              adhar
                              helperText={ErrorMessage.aadhar_no}
                              errorText={"invalid aadhar_no"}
                              maxLength={12}
                            />
                          </Grid>
                        )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Full Name"}
                            isLabel
                            size={"small"}
                            name={"full_name"}
                            value={newHrData?.full_name}
                            onChange={handleInputChange}
                            capital
                            helperText={ErrorMessage.full_name}
                            letter
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          {/* new or existing */}
                          <DropDown
                            isLabel
                            label={"Gender"}
                            data={local.gender}
                            name={"gender"}
                            value={Helpers.toCapitalize(newHrData?.gender)}
                            onChange={handleInputChange}
                            capital={true}
                            error={ErrorMessage.gender}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DateComponent
                            label={"Date of birth"}
                            name={"dob"}
                            value={newHrData?.dob}
                            onChange={handleInputChange}
                            error={Boolean(ErrorMessage.dob)}
                          />
                          {ErrorMessage.dob && (
                            <span
                              style={{
                                color: "#f3de05",
                                margin: 0,
                                letterSpacing: 1.5,
                                fontSize: 10,
                                fontWeight: 600,
                                fontFamily: "Garet",
                                lineHeight: 1,
                              }}
                            >
                              {ErrorMessage.dob}
                            </span>
                          )}
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          {/* new or existing */}
                          <DropDown
                            isLabel
                            label={"Marital Status"}
                            data={local.marital_status}
                            name={"marital_status"}
                            value={Helpers.toCapitalize(
                              newHrData?.marital_status,
                            )}
                            onChange={handleInputChange}
                            error={ErrorMessage.marital_status}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Father's Name"}
                            isLabel
                            size={"small"}
                            name={"father_name"}
                            value={newHrData?.father_name}
                            onChange={handleInputChange}
                            capital
                            helperText={ErrorMessage.father_name}
                            letter
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Spouse Name"}
                            isLabel
                            size={"small"}
                            name={"spouse_name"}
                            value={Helpers.toCapitalize(newHrData?.spouse_name)}
                            onChange={handleInputChange}
                            capital
                            letter
                            disabled={isDisabled}
                            errorMessage={ErrorMessage.spouse_name}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Customer Type"}
                            name="customer_type"
                            data={customerType}
                            value={Helpers.transformString(
                              newApplicationForm.customer_type,
                            )}
                            onChange={handleInputChange}
                            error={ErrorMessage.customer_type}
                          />
                        </Grid>
                      )}
                      {pathname === "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Aadhar Card"}
                            isLabel
                            size={"small"}
                            name={"aadhar_no"}
                            value={newHrData?.aadhar_no}
                            onChange={handleInputChange}
                            adhar
                            helperText={ErrorMessage.aadhar_no}
                            errorText={"Aadhar Card Error"}
                            maxLength={12}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Email"}
                            isLabel
                            size={"small"}
                            name={"email"}
                            value={newHrData?.email}
                            onChange={handleInputChange}
                            email
                            required
                            helperText={ErrorMessage.email}
                            errorText="Invalid email address"
                          />
                        </Grid>
                      )}

                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Occupation"}
                            isLabel
                            size={"small"}
                            value={newApplicationForm.occupation}
                            name={"occupation"}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.occupation}
                            capital
                            letter
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Smart Card Number"}
                            isLabel
                            size={"small"}
                            value={newApplicationForm?.smart_card_no}
                            name={"smart_card_no"}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.smart_card_no}
                            number
                            maxLength={12}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            label={"Source Of Income"}
                            isLabel
                            data={local.source_income}
                            size={"small"}
                            value={Helpers.transformString(
                              newApplicationForm.source_income,
                            )}
                            name={"source_income"}
                            onChange={handleInputChange}
                            error={ErrorMessage.source_income}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Monthly Income"}
                            isLabel
                            size={"small"}
                            value={newApplicationForm.monthly_income}
                            name={"monthly_income"}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.monthly_income}
                            number
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Other Income"}
                            isLabel
                            size={"small"}
                            value={newApplicationForm.other_income}
                            name={"other_income"}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.other_income}
                          />
                        </Grid>
                      )}

                      {pathname !== "/hr" && (
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <TextAreaComponent
                            textAreaLabel={"Canvasser Comment"}
                            isLabel
                            size={"small"}
                            value={newApplicationForm.canvasser_comment}
                            name={"canvasser_comment"}
                            onChange={handleInputChange}
                            error={ErrorMessage.canvasser_comment}
                          />
                        </Grid>
                      )}
                    </Grid>
                  )}
                  {selected === "other_details" && (
                    <Grid container spacing={2} p={3}>
                      {pathname !== "/hr" && (
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <TextAreaComponent
                            isLabel
                            textAreaLabel={"Address"}
                            size={"small"}
                            name={"address"}
                            value={newApplicationForm.address}
                            onChange={handleInputChange}
                            error={ErrorMessage.address}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"City"}
                            size={"small"}
                            name={"city"}
                            value={newApplicationForm.city}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.city}
                            letter
                            capital
                          />
                        </Grid>
                      )}

                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Pincode"}
                            size={"small"}
                            name={"pincode"}
                            value={newApplicationForm.pincode}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.pincode}
                            number
                            maxLength={6}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            label={"State"}
                            isLabel
                            data={local.allState}
                            size={"small"}
                            isSearch
                            value={newApplicationForm.state}
                            name={"state"}
                            onChange={handleInputChange}
                            error={ErrorMessage.state}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Country"}
                            size={"small"}
                            name={"country"}
                            value={newApplicationForm.country}
                            onChange={handleInputChange}
                            disabled
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Mobile No"}
                            size={"small"}
                            name={"mobile_no"}
                            value={newApplicationForm.mobile_no}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.mobile_no}
                            number
                            maxLength={10}
                            prefix={"+91"}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Alternative Mobile No"}
                            size={"small"}
                            name={"alt_mobile_no"}
                            value={newApplicationForm.alt_mobile_no}
                            onChange={handleInputChange}
                            number
                            maxLength={10}
                            prefix={"+91"}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Email"}
                            size={"small"}
                            name={"email"}
                            value={newApplicationForm.email}
                            onChange={handleInputChange}
                            email
                            required
                            errorText="Invalid email address"
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Nominee Name"}
                            size={"small"}
                            name={"nominee_name"}
                            value={newApplicationForm.nominee_name}
                            onChange={handleInputChange}
                            letter
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            isSearch
                            label={"Nominee Relationship"}
                            size={"small"}
                            data={local.nominee_relationship}
                            name={"nominee_relation"}
                            value={Helpers.transformString(
                              newApplicationForm.nominee_relation,
                            )}
                            onChange={handleInputChange}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Nominee Contact"}
                            size={"small"}
                            name={"nominee_contact"}
                            value={newApplicationForm.nominee_contact}
                            onChange={handleInputChange}
                            number
                            maxLength={10}
                            prefix={"+91"}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <TextAreaComponent
                            isLabel
                            textAreaLabel={"Nominee Address"}
                            size={"small"}
                            name={"nominee_address"}
                            value={newApplicationForm.nominee_address}
                            onChange={handleInputChange}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Introducer Type"}
                            data={local.introducer_type}
                            name={"introducer_type"}
                            value={Helpers.toCapitalize(
                              newApplicationForm.introducer_type,
                            )}
                            onChange={handleInputChange}
                            error={ErrorMessage.introducer_type}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <>
                          {selectedState === "employee" ? (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label="Employee Name"
                                  data={getIntroducer}
                                  isSearch
                                  name="employee_name"
                                  value={newApplicationForm.employee_name}
                                  onChange={handleInputChange}
                                  error={ErrorMessage.employee_name}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Refferal Code"
                                  size="small"
                                  name="ref_code"
                                  value={newApplicationForm?.ref_code}
                                  onChange={handleInputChange}
                                  disabled
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Employee Share"
                                  size="small"
                                  name="employee_share"
                                  value={newApplicationForm.employee_share}
                                  onChange={handleInputChange}
                                  helperText={ErrorMessage.employee_share}
                                  disabled
                                />
                              </Grid>
                            </>
                          ) : selectedState === "agent" ? (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Agent Name"
                                  size="small"
                                  name="agent_name"
                                  value={newApplicationForm.agent_name}
                                  onChange={handleInputChange}
                                  helperText={ErrorMessage.agent_name}
                                  letter
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Agent Commission"
                                  size="small"
                                  name="agent_commission"
                                  value={newApplicationForm.agent_commission}
                                  onChange={handleInputChange}
                                  helperText={ErrorMessage.agent_commission}
                                  number
                                />
                              </Grid>
                            </>
                          ) : (
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label="Introducer Name"
                                size="small"
                              />
                            </Grid>
                          )}
                        </>
                      )}
                    </Grid>
                  )}
                  {selected === "address_details" && (
                    <Grid container spacing={2} p={3}>
                      {pathname == "/hr" && (
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <TextAreaComponent
                            textAreaLabel={"Address"}
                            name={"address"}
                            value={newHrData?.address || ""}
                            onChange={handleInputChange}
                            error={ErrorMessage.address}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"City"}
                            size={"small"}
                            name={"city"}
                            value={newHrData?.city}
                            onChange={handleInputChange}
                            capital
                            letter
                            helperText={ErrorMessage.city}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            label={"State"}
                            isLabel
                            data={local.allState}
                            size={"small"}
                            isSearch
                            value={newHrData?.state}
                            name={"state"}
                            onChange={handleInputChange}
                            error={ErrorMessage.state}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Country"}
                            size={"small"}
                            name={"country"}
                            value={newHrData?.country}
                            onChange={handleInputChange}
                            capital
                            letter
                            disabled
                            // helperText={ErrorMessage.country}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Pincode"}
                            size={"small"}
                            name={"pincode"}
                            value={newHrData?.pincode}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.pincode}
                            number
                            maxLength={6}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Mobile No"}
                            size={"small"}
                            name={"mobile_no"}
                            value={newHrData?.mobile_no}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.mobile_no}
                            number
                            maxLength={10}
                            prefix={"+91"}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Alter Mobile Number"}
                            size={"small"}
                            name={"alter_mobile_no"}
                            value={newHrData?.alter_mobile_no}
                            onChange={handleInputChange}
                            number
                            maxLength={10}
                          />
                        </Grid>
                      )}
                    </Grid>
                  )}
                  {selected === "roles&rights" && (
                    <Grid container spacing={2} p={3}>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          isSearch
                          label={"Role"}
                          data={employeeRole}
                          name={"emp_role"}
                          value={newHrData?.emp_role}
                          onChange={handleInputChange}
                          error={ErrorMessage.emp_role}
                        />
                        {/* current , tempotry,bussiness */}
                      </Grid>
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DateComponent
                            label={"Date of Joining"}
                            name={"date_of_joining"}
                            value={newHrData?.date_of_joining}
                            onChange={handleInputChange}
                            error={Boolean(ErrorMessage.date_of_joining)}
                          />
                          {ErrorMessage.date_of_joining && (
                            <span
                              style={{
                                color: "#f3de05",
                                fontSize: "10px",
                                lineHeight: 1,
                                letterSpacing: 1.5,
                                fontWeight: 600,
                              }}
                            >
                              {ErrorMessage.date_of_joining}
                            </span>
                          )}
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            isSearch
                            label={"Department"}
                            data={departmentType}
                            name={"department"}
                            value={newHrData?.department}
                            onChange={handleInputChange}
                            error={ErrorMessage.department}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            isSearch
                            label={"Designation"}
                            data={designationType}
                            name={"designation"}
                            value={newHrData?.designation}
                            onChange={handleInputChange}
                            error={ErrorMessage.designation}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            isSearch
                            label={"Reporting Manager"}
                            data={getIntroducer}
                            name={"reporting_manager"}
                            value={newHrData?.reporting_manager}
                            onChange={handleInputChange}
                            error={ErrorMessage.reporting_manager}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Employee Rights"}
                            data={local.employeeRights}
                            name={"emp_rights"}
                            value={Helpers.transformString(
                              newHrData?.emp_rights,
                            )}
                            onChange={handleInputChange}
                            error={ErrorMessage.emp_rights}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Pan Number"}
                            size={"small"}
                            name={"pan_number"}
                            value={newHrData?.pan_number}
                            onChange={handleInputChange}
                            pan
                            maxLength={10}
                            helperText={ErrorMessage.pan_number}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Password"}
                            size={"small"}
                            name={"password"}
                            password
                            maxLength={8}
                            value={newHrData?.password}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.password}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"PF Number"}
                            size={"small"}
                            name={"epf_number"}
                            value={newHrData?.epf_number}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.epf_number}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Referal Amount"}
                            size={"small"}
                            name={"ref_amt"}
                            value={String(0)}
                            // disabled
                          />
                        </Grid>
                      )}

                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12} ml={2}>
                          <h2
                            style={{
                              color: text_color,
                              fontFamily: "Garet",
                              fontSize: "14px",
                              marginLeft: "-13px",
                            }}
                          >
                            Over Time
                          </h2>
                          <div style={{ display: "flex", gap: 5, padding: 5 }}>
                            <CheckBoxComponent
                              name="ot_applicable"
                              checkLabel="Yes"
                              checked={newHrData.ot_applicable === "yes"}
                              onChange={handleInputChange}
                              disabled={[true]}
                              index={0}
                            />
                            <CheckBoxComponent
                              name="ot_applicable"
                              checkLabel="No"
                              checked={newHrData.ot_applicable === "no"}
                              onChange={handleInputChange}
                              disabled={[true]}
                              index={0}
                            />
                          </div>
                          {ErrorMessage.ot_applicable && (
                            <span
                              style={{
                                color: "#f3de05",
                                fontSize: "10px",
                                lineHeight: 1,
                                letterSpacing: 1.5,
                                fontWeight: 600,
                              }}
                            >
                              {ErrorMessage.ot_applicable}
                            </span>
                          )}
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Rights"}
                            size={"small"}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Reporting To"}
                            size={"small"}
                          />
                        </Grid>
                      )}
                    </Grid>
                  )}
                  {selected === "document_details" && (
                    <Grid container spacing={2} mt={3}>
                      <Grid item xl={11} lg={11} md={11} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label="Select Documents"
                          data={formLabel}
                          name="documents"
                          value={selectedDocuments}
                          onChange={handleDocumentChange}
                          multiple
                          showCheckbox
                        />
                        {/* {error && (
                            <Typography
                              color="error"
                              variant="body2"
                              sx={{ fontWeight: 600, fontFamily: "garet" }}
                            >
                              Please select at least 4 documents.
                            </Typography>
                          )} */}
                      </Grid>
                      <Grid
                        container
                        spacing={2}
                        p={1}
                        mt={3}
                        paddingLeft={"16px"}
                        gap={2}
                      >
                        {formLabel?.map((label) => {
                          const key = label.key;
                          if (selectedDocuments.includes(label.name)) {
                            return (
                              <Grid
                                sx={{
                                  display: "flex",
                                  alignItems: "flex-end",
                                  gap: "16px",
                                  justifyContent: "space-between",
                                  marginLeft: "1.5rem",
                                }}
                                xl={12}
                                lg={12}
                                md={12}
                                sm={12}
                                xs={12}
                              >
                                <Grid
                                  item
                                  xl={9}
                                  lg={9}
                                  md={10}
                                  sm={10}
                                  xs={10}
                                  key={key}
                                >
                                  <FileUpload
                                    labels={[label.name]}
                                    data={formData}
                                    onFileChange={handleFileChange}
                                    formType={
                                      isHRPath
                                        ? "newHrData"
                                        : "newApplicationForm"
                                    }
                                  />
                                </Grid>
                                {Array.isArray(formData?.[label.key]) &&
                                  formData?.[label.key]?.length > 0 && (
                                    <Grid
                                      item
                                      xl={2}
                                      lg={2}
                                      md={2}
                                      sm={2}
                                      xs={2}
                                      key={key}
                                    >
                                      <TouchButton
                                        text="View"
                                        onClick={() =>
                                          handlePreview(formData[label.key])
                                        }
                                      />
                                    </Grid>
                                  )}
                              </Grid>
                            );
                          }
                          return null;
                        })}
                      </Grid>
                    </Grid>
                  )}
                  {pathname !== "/collection/dues" &&
                    pathname !== "/collection/paid" &&
                    selected !== "final_payment_surety" &&
                    selected !== "family_chit_details" && (
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        <Grid container spacing={2}>
                          <Grid
                            item
                            xl={selected === "personal_details" ? 12 : 6}
                            lg={selected === "personal_details" ? 12 : 6}
                            md={selected === "personal_details" ? 12 : 6}
                            sm={12}
                            xs={12}
                            mt={8}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent:
                                  selected === "personal_details"
                                    ? "flex-end"
                                    : "space-between",
                                float:
                                  selected === "personal_details"
                                    ? "right"
                                    : "none",
                              }}
                            ></Box>
                          </Grid>
                        </Grid>
                      </Grid>
                    )}
                </>
              )}
              {modelApplication && (
                <>
                  {selected === "personal_details" && (
                    <Grid container spacing={2} p={3}>
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          {isTransfer?.[0] ? (
                            <DropDown
                              isLabel
                              label={"Branch"}
                              isSearch
                              name="branch"
                              data={isTransfer?.[1]}
                              value={editApplication?.branch}
                              onChange={handleApplicationEdit}
                              size={"small"}
                              error={ErrorMessage.branch}
                            />
                          ) : (
                            <InputComponent
                              isLabel
                              label={"Branch"}
                              size={"small"}
                              name="branch"
                              value={editApplication?.branch}
                              disabled
                            />
                          )}
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Branch"}
                            isSearch
                            name="branch"
                            data={branchLists}
                            value={editApplication?.branch}
                            onChange={handleApplicationEdit}
                            size={"small"}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          {isTransfer?.[0] ? (
                            <DropDown
                              isLabel
                              label={"Chit Id"}
                              name={"chit_id"}
                              value={editApplication?.chit_id}
                              size={"small"}
                              data={filteredTransferChits}
                              onChange={handleApplicationEdit}
                              isSearch
                              onScroll={handleScroll}
                              loading={loading}
                              itemsToShow={itemsToShow}
                              error={ErrorMessage.chit_id}
                            />
                          ) : (
                            <InputComponent
                              isLabel
                              label={"Chit Id"}
                              name={"chit_id"}
                              value={editApplication?.chit_id}
                              size={"small"}
                              disabled
                            />
                          )}

                          {/* {editApplication?.is_employee_chit && (
                            <p
                              style={{
                                fontSize: "14px",
                                fontFamily: "garet",
                                fontWeight: "bold",
                                paddingTop: "0.5rem",
                                color: "#f35c88",
                              }}
                            >
                              * It is an employee chit
                            </p>
                          )} */}
                        </Grid>
                      )}
                      {(isTransfer?.[0] ||
                        editApplication?.replacement_for_transfer) && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Replacement For Transfer"}
                              isLabel
                              size={"small"}
                              name={"replacement_for_transfer"}
                              value={"Yes"}
                              disabled
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Lot No"}
                              name="lot_no"
                              size={"small"}
                              data={listOfLotNos}
                              value={editApplication?.lot_no}
                              onChange={handleApplicationEdit}
                              error={ErrorMessage.lot_no}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Transfered By"}
                              isLabel
                              size={"small"}
                              name={"transfer_by"}
                              value={editApplication?.transfer_by}
                              disabled
                            />
                          </Grid>
                        </>
                      )}
                      {pathname === "/development/application" &&
                        !isTransfer?.[0] && (
                          <>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Substitute"}
                                size={"small"}
                                name={"substitute_application"}
                                value={
                                  editApplication?.substitute_application ===
                                  false
                                    ? "No"
                                    : "Yes"
                                }
                                disabled
                              />
                            </Grid>
                            {["yes", true].includes(
                              editApplication?.substitute_application,
                            ) && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  label={"Removal Member"}
                                  isLabel
                                  size={"small"}
                                  name={"removal_by"}
                                  value={editApplication.removal_by}
                                  disabled
                                />
                              </Grid>
                            )}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                label={"Lot No"}
                                isLabel
                                size={"small"}
                                name={"lot_no"}
                                value={editApplication?.lot_no}
                                disabled
                              />
                            </Grid>
                          </>
                        )}
                      {pathname !== "/hr" &&
                        pathname !== "/hr/employeelist" && (
                          <Grid
                            item
                            xl={6}
                            lg={6}
                            md={6}
                            sm={12}
                            xs={12}
                            mt={4}
                            // ml={0.5}
                          >
                            <div
                              style={{
                                marginTop: 8,
                                display: "flex",
                                alignItems: "center",
                                marginTop: -8,
                              }}
                            >
                              <Checkbox
                                name="is_igst"
                                checked={
                                  isTransfer?.[0]
                                    ? showIGST
                                    : editApplication?.is_igst
                                }
                                sx={{
                                  color: "#fff",
                                  "&.Mui-checked": {
                                    color: "#fff",
                                  },
                                }}
                              />

                              <p
                                style={{
                                  fontSize: "15px",
                                  color: "#b1d0e0",
                                  fontWeight: "600",
                                  fontFamily: "garet",
                                }}
                              >
                                IGST
                              </p>
                            </div>
                          </Grid>
                        )}

                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Salutation"}
                          name="salutation"
                          data={local.salutation}
                          value={Helpers.toCapitalize(
                            editApplication?.salutation,
                          )}
                          onChange={handleApplicationEdit}
                          error={ErrorMessage.salutation}
                        />
                      </Grid>
                      {pathname !== "/hr" &&
                        pathname !== "/hr/employeelist" && (
                          <>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Application Fees"}
                                name="certain_app_fee"
                                data={local.dropdown}
                                value={Helpers.toCapitalize(
                                  editApplication?.certain_app_fee,
                                )}
                                onChange={handleApplicationEdit}
                                error={ErrorMessage.certain_app_fee}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"GST"}
                                name="is_gst"
                                data={local.dropdown}
                                value={
                                  [true, "yes"].includes(
                                    editApplication?.is_gst,
                                  )
                                    ? "Yes"
                                    : "No"
                                }
                                onChange={handleApplicationEdit}
                                error={ErrorMessage.is_gst}
                              />
                            </Grid>
                          </>
                        )}
                      {["yes", true].includes(editApplication?.is_gst) &&
                        pathname !== "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"GST No"}
                              isLabel
                              size={"small"}
                              name={"gst_no"}
                              value={editApplication.gst_no}
                              onChange={handleApplicationEdit}
                              errorMessage={ErrorMessage.gst_no}
                            />
                          </Grid>
                        )}
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          label={alterName}
                          isLabel
                          size={"small"}
                          name={"full_name"}
                          onChange={handleApplicationEdit}
                          value={editApplication?.full_name}
                          letter
                          capital
                          errorMessage={
                            ErrorMessage.full_name &&
                            `${alterName} is Required*`
                          }
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Gender"}
                          data={local.gender}
                          name={"gender"}
                          value={Helpers.toCapitalize(editApplication?.gender)}
                          onChange={handleApplicationEdit}
                          error={ErrorMessage.gender}
                        />
                      </Grid>
                      {editApplication?.salutation !== "m/s" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              label={"Marital status"}
                              isLabel
                              size={"small"}
                              name={"marital_status"}
                              data={local.marital_status}
                              value={Helpers.toCapitalize(
                                editApplication?.marital_status,
                              )}
                              onChange={handleApplicationEdit}
                              error={ErrorMessage.marital_status}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Father Name"}
                              isLabel
                              size={"small"}
                              name={"father_name"}
                              value={editApplication?.father_name}
                              onChange={handleApplicationEdit}
                              letter
                              errorMessage={ErrorMessage.father_name}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Spouse Name"}
                              isLabel
                              size={"small"}
                              value={editApplication?.spouse_name}
                              onChange={handleApplicationEdit}
                              name={"spouse_name"}
                              capital
                              letter
                              disabled={isDisabled}
                              errorMessage={ErrorMessage.spouse_name}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              isLabel
                              label={"Date of birth"}
                              name={"dob"}
                              size={"small"}
                              value={editApplication?.dob}
                              onChange={handleApplicationEdit}
                              error={Boolean(ErrorMessage.dob)}
                            />
                            {ErrorMessage.dob && (
                              <span
                                style={{
                                  color: "#f3de05",
                                  margin: 0,
                                  letterSpacing: 1.5,
                                  fontSize: 10,
                                  fontWeight: 600,
                                  fontFamily: "Garet",
                                  lineHeight: 1,
                                }}
                              >
                                {ErrorMessage.dob}
                              </span>
                            )}
                          </Grid>
                        </>
                      )}
                      {pathname !== "/hr/employeelist" &&
                        editApplication?.salutation !== "m/s" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Aadhar Card"}
                              isLabel
                              size={"small"}
                              name={"aadhar_no"}
                              value={Helpers.formatAadhar(
                                editApplication?.aadhar_no || "",
                              )}
                              onChange={handleApplicationEdit}
                              adhar
                              errorText={"Aadhar Card is not valid. Please"}
                              maxLength={12}
                              errorMessage={ErrorMessage.aadhar_no}
                            />
                          </Grid>
                        )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Aadhar Card"}
                            isLabel
                            size={"small"}
                            name={"aadhar_no"}
                            value={Helpers.formatAadhar(
                              editApplication?.aadhar_no,
                            )}
                            onChange={handleApplicationEdit}
                            adhar
                            errorText={"Aadhar Card Error"}
                            maxLength={12}
                            errorMessage={ErrorMessage.aadhar_no}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Customer Type"}
                            name="customer_type"
                            data={customerType}
                            value={Helpers.transformString(
                              editApplication.customer_type,
                            )}
                            onChange={handleApplicationEdit}
                            error={ErrorMessage.customer_type}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Occupation"}
                            isLabel
                            size={"small"}
                            value={editApplication?.occupation}
                            name={"occupation"}
                            onChange={handleApplicationEdit}
                            capital
                            letter
                            errorMessage={ErrorMessage.occupation}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Smart Card Number"}
                            isLabel
                            size={"small"}
                            value={editApplication?.smart_card_no}
                            name={"smart_card_no"}
                            onChange={handleApplicationEdit}
                            number
                            maxLength={12}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" &&
                        editApplication?.replacement_for_transfer === true && (
                          <>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                label={"Transfer Fees Amount"}
                                isLabel
                                size={"small"}
                                value={editApplication?.transfer_fee_amt}
                                name={"transfer_fee_amt"}
                                disabled
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                label={"Transfer Fee GST"}
                                isLabel
                                size={"small"}
                                value={editApplication?.transfer_gst_amt}
                                name={"transfer_gst_amt"}
                                disabled
                              />
                            </Grid>
                            {editApplication?.is_igst ? (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  label={"IGST Amount"}
                                  isLabel
                                  size={"small"}
                                  value={String(editApplication?.igst_amt)}
                                  name={"igst_amt"}
                                  disabled
                                />
                              </Grid>
                            ) : (
                              <>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Transfer Fee SGST"}
                                    isLabel
                                    size={"small"}
                                    value={editApplication?.transfer_sgst_amt}
                                    name={"transfer_sgst_amt"}
                                    disabled
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Transfer Fee CGST"}
                                    isLabel
                                    size={"small"}
                                    value={editApplication?.transfer_cgst_amt}
                                    name={"transfer_cgst_amt"}
                                    disabled
                                  />
                                </Grid>
                              </>
                            )}
                          </>
                        )}
                      {pathname !== "/hr/employeelist" &&
                        editApplication?.customer_type === "old" &&
                        !isTransfer?.[0] && (
                          <>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                label={"Group Fees Amount"}
                                isLabel
                                size={"small"}
                                value={editApplication?.group_fee_amt}
                                name={"group_fee_amt"}
                                disabled
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                label={"Group Fee GST"}
                                isLabel
                                size={"small"}
                                value={editApplication?.group_gst_amt}
                                name={"group_gst_amt"}
                                disabled
                              />
                            </Grid>
                            {editApplication?.is_igst ? (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  label={"IGST Amount"}
                                  isLabel
                                  size={"small"}
                                  value={String(editApplication?.igst_amt)}
                                  name={"igst_amt"}
                                  disabled
                                />
                              </Grid>
                            ) : (
                              <>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Group Fee SGST"}
                                    isLabel
                                    size={"small"}
                                    value={editApplication?.group_sgst_amt}
                                    name={"group_sgst_amt"}
                                    disabled
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Group Fee CGST"}
                                    isLabel
                                    size={"small"}
                                    value={editApplication?.group_cgst_amt}
                                    name={"group_cgst_amt"}
                                    disabled
                                  />
                                </Grid>
                              </>
                            )}
                          </>
                        )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            label={"Source Of Income"}
                            isLabel
                            data={local.source_income}
                            size={"small"}
                            value={Helpers.transformString(
                              editApplication?.source_income,
                            )}
                            name={"source_income"}
                            onChange={handleApplicationEdit}
                            error={ErrorMessage.source_income}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Monthly Income"}
                            isLabel
                            size={"small"}
                            value={Helpers.priceFormate(
                              editApplication?.monthly_income,
                            )}
                            name={"monthly_income"}
                            number
                            onChange={handleApplicationEdit}
                            errorMessage={ErrorMessage.monthly_income}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Other Income"}
                            isLabel
                            size={"small"}
                            value={editApplication?.other_income}
                            name={"other_income"}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Email"}
                            size={"small"}
                            name={"email"}
                            value={editApplication?.email}
                            onChange={handleApplicationEdit}
                            email
                            required
                            errorText="Invalid email address"
                            errorMessage={ErrorMessage.email}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Age"}
                            size={"small"}
                            name={"age"}
                            value={editApplication?.age}
                            onChange={handleApplicationEdit}
                            required
                            errorText="Invalid age"
                            disabled
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <TextAreaComponent
                            textAreaLabel={"Canvasser Comment"}
                            isLabel
                            size={"small"}
                            value={editApplication?.canvasser_comment}
                            name={"canvasser_comment"}
                            onChange={handleApplicationEdit}
                            error={ErrorMessage.canvasser_comment}
                          />
                        </Grid>
                      )}
                    </Grid>
                  )}
                  {selected === "address_details" && (
                    <Grid container spacing={2} p={3}>
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <TextAreaComponent
                            textAreaLabel={"Address"}
                            name={"address"}
                            value={editApplication.address || ""}
                            onChange={handleApplicationEdit}
                            error={ErrorMessage.address}
                            style={{ height: 100 }}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"City"}
                            size={"small"}
                            name={"city"}
                            value={editApplication?.city}
                            onChange={handleApplicationEdit}
                            capital
                            letter
                            helperText={ErrorMessage.city}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            label={"State"}
                            isLabel
                            isSearch
                            data={local.allState}
                            value={editApplication.state}
                            name={"state"}
                            onChange={handleApplicationEdit}
                            error={ErrorMessage.state}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Country"}
                            size={"small"}
                            name={"country"}
                            value={"India"}
                            onChange={handleApplicationEdit}
                            capital
                            letter
                            disabled
                            // errorMessage={ErrorMessage.country}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Pincode"}
                            size={"small"}
                            name={"pincode"}
                            value={editApplication.pincode || ""}
                            onChange={handleApplicationEdit}
                            number
                            maxLength={6}
                            errorMessage={ErrorMessage.pincode}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Mobile No"}
                            size={"small"}
                            name={"mobile_no"}
                            value={editApplication.mobile_no || ""}
                            onChange={handleApplicationEdit}
                            number
                            maxLength={10}
                            prefix={"+91"}
                            errorMessage={ErrorMessage.mobile_no}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Alternative Mobile No"}
                            size={"small"}
                            name={"alter_mobile_no"}
                            value={editApplication?.alter_mobile_no}
                            onChange={handleApplicationEdit}
                            number
                            maxLength={10}
                            prefix={"+91"}
                          />
                        </Grid>
                      )}
                    </Grid>
                  )}
                  {selected === "other_details" && (
                    <Grid container spacing={2} p={3}>
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        <TextAreaComponent
                          isLabel
                          textAreaLabel={"Address"}
                          size={"small"}
                          name={"address"}
                          value={editApplication?.address}
                          onChange={handleApplicationEdit}
                          error={ErrorMessage.address}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"City"}
                          size={"small"}
                          name={"city"}
                          value={editApplication?.city}
                          onChange={handleApplicationEdit}
                          capital
                          letter
                          errorMessage={ErrorMessage.city}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Pincode"}
                          size={"small"}
                          name={"pincode"}
                          value={editApplication?.pincode}
                          onChange={handleApplicationEdit}
                          number
                          maxLength={6}
                          errorMessage={ErrorMessage.pincode}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          label={"State"}
                          isLabel
                          isSearch
                          data={local.allState}
                          value={editApplication.state}
                          name={"state"}
                          onChange={handleApplicationEdit}
                          error={ErrorMessage.state}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Country"}
                          size={"small"}
                          name={"country"}
                          value={"India"}
                          onChange={handleApplicationEdit}
                          capital
                          letter
                          disabled
                          // errorMessage={ErrorMessage.country}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Mobile No"}
                          size={"small"}
                          name={"mobile_no"}
                          value={editApplication?.mobile_no}
                          onChange={handleApplicationEdit}
                          number
                          maxLength={10}
                          prefix={"+91"}
                          errorMessage={ErrorMessage.mobile_no}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Alternative Mobile No"}
                          size={"small"}
                          name={"alt_mobile_no"}
                          value={editApplication?.alt_mobile_no}
                          onChange={handleApplicationEdit}
                          number
                          maxLength={10}
                          prefix={"+91"}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Email"}
                          size={"small"}
                          name={"email"}
                          value={editApplication?.email}
                          onChange={handleApplicationEdit}
                          email
                          required
                          errorText="Invalid email address"
                        />
                      </Grid>
                      {!isTransfer?.[0] && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"First Approval"}
                              name={"app_first_approval"}
                              size={"small"}
                              value={
                                editApplication?.app_first_approval
                                  ? "Yes"
                                  : "No"
                              }
                              disabled
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Final Approval"}
                              size={"small"}
                              data={local.dropdown}
                              name={"app_final_approval"}
                              value={Helpers.toCapitalize(
                                editApplication?.app_final_approval
                                  ? "yes"
                                  : "no",
                              )}
                              disabled
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"FirstIns Paid"}
                              size={"small"}
                              name={"is_first_ins_paid"}
                              value={
                                editApplication?.is_first_ins_paid
                                  ? "Yes"
                                  : "No"
                              }
                              disabled
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Created By"}
                              isLabel
                              size={"small"}
                              value={editApplication?.created_by}
                              name={"created_by"}
                              disabled
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Updated By"}
                              isLabel
                              size={"small"}
                              value={
                                editApplication?.updated_by ||
                                editApplication?.created_by
                              }
                              name={"updated_by"}
                              disabled
                            />
                          </Grid>
                        </>
                      )}
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Nominee Name"}
                          size={"small"}
                          name={"nominee_name"}
                          value={editApplication?.nominee_name}
                          onChange={handleApplicationEdit}
                          letter
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Nominee Relationship"}
                          size={"small"}
                          name={"nominee_relation"}
                          data={local.nominee_relationship}
                          value={Helpers.transformString(
                            editApplication?.nominee_relation,
                          )}
                          onChange={handleApplicationEdit}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Nominee Contact"}
                          size={"small"}
                          name={"nominee_contact"}
                          value={editApplication?.nominee_contact}
                          onChange={handleApplicationEdit}
                          number
                          maxLength={10}
                          prefix={"+91"}
                        />
                      </Grid>
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        <TextAreaComponent
                          isLabel
                          textAreaLabel={"Nominee Address"}
                          size={"small"}
                          name={"nominee_address"}
                          value={editApplication?.nominee_address}
                          onChange={handleApplicationEdit}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        {isTransfer?.[0] ? (
                          <DropDown
                            isLabel
                            label={"Introducer Type"}
                            name={"introducer_type"}
                            size={"small"}
                            data={local.introducer_type}
                            value={Helpers.toCapitalize(
                              editApplication?.introducer_type,
                            )}
                            onChange={handleApplicationEdit}
                            error={ErrorMessage.introducer_type}
                          />
                        ) : (
                          <InputComponent
                            isLabel
                            label={"Introducer Type"}
                            name={"introducer_type"}
                            size={"small"}
                            value={Helpers.toCapitalize(
                              editApplication?.introducer_type,
                            )}
                            disabled
                          />
                        )}
                      </Grid>
                      {editApplication?.introducer_type === "employee" ? (
                        <>
                          {" "}
                          {isTransfer?.[0] ? (
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                isSearch
                                label="Employee Names"
                                name="employee_name"
                                data={getIntroducer}
                                size="small"
                                value={editApplication?.employee_name || ""}
                                onChange={handleApplicationEdit}
                                error={ErrorMessage.employee_name}
                              />
                            </Grid>
                          ) : (
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label="Employee Names"
                                name="employee_name"
                                size="small"
                                value={editApplication?.employee_name || ""}
                                disabled
                              />
                            </Grid>
                          )}
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Refferal Code"}
                              size={"small"}
                              name={"ref_code"}
                              value={editApplication?.ref_code}
                              disabled
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Employee Share"}
                              size={"small"}
                              name={"employee_share"}
                              value={editApplication.employee_share}
                              disabled
                            />
                          </Grid>
                        </>
                      ) : editApplication?.introducer_type === "agent" ? (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Agent Name"
                              size="small"
                              name="agent_name"
                              value={editApplication?.agent_name || ""}
                              onChange={handleApplicationEdit}
                              disabled
                              helperText={ErrorMessage.agent_name}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Agent Commission"
                              size="small"
                              name="agent_commission"
                              value={editApplication?.agent_commission}
                              onChange={handleApplicationEdit}
                              disabled
                              helperText={ErrorMessage.agent_commission}
                            />
                          </Grid>
                        </>
                      ) : (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Introducer Name"
                            size="small"
                            value=""
                            disabled
                          />
                        </Grid>
                      )}
                    </Grid>
                  )}
                  {selected === "roles&rights" && (
                    <Grid container spacing={2} p={3}>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          isSearch
                          label={"Role"}
                          data={employeeRole}
                          name={"emp_role"}
                          value={editApplication.emp_role}
                          onChange={handleApplicationEdit}
                        />
                        {/* current , tempotry,bussiness */}
                      </Grid>
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DateComponent
                            label={"Date of Joining"}
                            name={"date_of_joining"}
                            value={editApplication.date_of_joining}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            isSearch
                            label={"Department"}
                            data={departmentType}
                            name={"department"}
                            value={editApplication.department}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            isSearch
                            label={"Designation"}
                            data={designationType}
                            name={"designation"}
                            value={editApplication.designation}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            isSearch
                            label={"Reporting Manager"}
                            data={getIntroducer}
                            name={"reporting_manager"}
                            value={editApplication.reporting_manager}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Employee Rights"}
                            data={local.employeeRights}
                            name={"emp_rights"}
                            value={Helpers.transformString(
                              editApplication.emp_rights,
                            )}
                            onChange={handleApplicationEdit}
                            error={ErrorMessage.emp_rights}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Password"}
                            size={"small"}
                            name={"password"}
                            maxLength={8}
                            number
                            value={editApplication?.password}
                            onChange={handleApplicationEdit}
                            errorMessage={ErrorMessage.password}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Pan Number"}
                            size={"small"}
                            name={"pan_number"}
                            value={editApplication.pan_number}
                            onChange={handleApplicationEdit}
                            pan
                            maxLength={10}
                            errorMessage={ErrorMessage.pan_number}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"PF Number"}
                            size={"small"}
                            name={"epf_number"}
                            value={editApplication?.epf_number}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Referal Amount"}
                            size={"small"}
                            value={String(editApplication?.ref_amt)}
                            disabled
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <h2
                            style={{
                              color: text_color,
                              fontFamily: "Garet",
                              fontSize: "14px",
                            }}
                          >
                            Over Time
                          </h2>
                          <div style={{ display: "flex", gap: 5 }}>
                            <CheckBoxComponent
                              name="ot_applicable"
                              checkLabel="Yes"
                              checked={editApplication.ot_applicable === "yes"}
                              onChange={handleApplicationEdit}
                              disabled={[true]}
                              index={0}
                            />
                            <CheckBoxComponent
                              name="ot_applicable"
                              checkLabel="No"
                              checked={editApplication.ot_applicable === "no"}
                              onChange={handleApplicationEdit}
                              disabled={[true]}
                              index={0}
                            />
                          </div>
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Rights"}
                            size={"small"}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Reporting To"}
                            size={"small"}
                          />
                        </Grid>
                      )}
                    </Grid>
                  )}

                  {selected === "proposed_surety" && (
                    <Grid container spacing={2} p={3}>
                      <Grid container spacing={2} p={3}>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Surety Type"}
                            data={local.surety_type}
                            name={"surety_type"}
                            value={Helpers.transformString(
                              editApplication?.surety_type,
                            )}
                            error={errorValidation.surety_type}
                            errorTextColor={"#f3de05"}
                            validationMessage={"Surety Type is Required *"}
                            onChange={handleSuretyChange}
                          />
                        </Grid>
                        {(selectedSurity === "property_security" ||
                          editApplication?.surety_type ===
                            "property_security") && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Property Type"}
                              data={local.PropertySecurityDrop}
                              name={"property_type"}
                              value={Helpers.transformString(
                                editApplication?.property_type,
                              )}
                              error={errorValidation.property_type}
                              errorTextColor={"#f3de05"}
                              validationMessage={"Property Type is Required *"}
                              onChange={handleSuretyChange}
                            />
                          </Grid>
                        )}
                        {(PropertySecurity.includes(selectedPersonalProperty) ||
                          PropertySecurity.includes(
                            editApplication?.property_type,
                          )) &&
                          (editApplication?.surety_type ===
                            "property_security" ||
                            selectedSurity === "property_security") && (
                            <Grid
                              container
                              sx={{
                                paddingTop: "16px",
                                paddingLeft: "24px",
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "1rem",
                                flexDirection: "row",
                              }}
                            >
                              <Grid
                                sx={{ display: "flex", alignItems: "center" }}
                              >
                                <Checkbox
                                  name="property_value"
                                  value="registered_security_bond"
                                  checked={
                                    editApplication?.property_value ===
                                      "registered_security_bond" ||
                                    selectedProperties ===
                                      "registered_security_bond"
                                  }
                                  onChange={handleSuretyChange}
                                  sx={{ color: "white" }}
                                />
                                <p
                                  style={{
                                    fontSize: "1rem",
                                    color: "#b1d0e0",
                                    fontWeight: 400,
                                  }}
                                >
                                  Registered Security Bond
                                </p>
                              </Grid>
                              <Grid
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                }}
                              >
                                <Checkbox
                                  name="property_value"
                                  value="mere_deposit"
                                  checked={
                                    editApplication?.property_value ===
                                      "mere_deposit" ||
                                    selectedProperties === "mere_deposit"
                                  }
                                  onChange={handleSuretyChange}
                                  sx={{ color: "white" }}
                                />
                                <p
                                  style={{
                                    fontSize: "1rem",
                                    color: "#b1d0e0",
                                    fontWeight: 400,
                                  }}
                                >
                                  Mere Deposit
                                </p>
                              </Grid>
                              <Grid
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                }}
                              >
                                <Checkbox
                                  name="property_value"
                                  value="registered_memorandum"
                                  checked={
                                    editApplication?.property_value ===
                                      "registered_memorandum" ||
                                    selectedProperties ===
                                      "registered_memorandum"
                                  }
                                  onChange={handleSuretyChange}
                                  sx={{ color: "white" }}
                                />
                                <p
                                  style={{
                                    fontSize: "1rem",
                                    color: "#b1d0e0",
                                    fontWeight: 400,
                                  }}
                                >
                                  Registered Memorandum
                                </p>
                              </Grid>
                              <Grid
                                item
                                xs={12}
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                }}
                              >
                                {errorValidation.property_value && (
                                  <span
                                    style={{
                                      color: "#f3de05",
                                      margin: 0,
                                      letterSpacing: 1.5,
                                      fontSize: 12,
                                      fontWeight: 600,
                                      fontFamily: "Garet",
                                      lineHeight: 1,
                                    }}
                                  >
                                    Property Value is Required *
                                  </span>
                                )}
                              </Grid>
                            </Grid>
                          )}
                        {(selectedSurity === "undertaking" ||
                          editApplication?.surety_type === "undertaking") && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"No of Months"}
                              size={"small"}
                              name={"undertaking_months"}
                              value={editApplication?.undertaking_months}
                              errorMessage={
                                errorValidation.undertaking_months
                                  ? "Undertaking Months is Required *"
                                  : ""
                              }
                              errorTextColor={"#f3de05"}
                              onChange={handleSuretyChange}
                              number
                            />
                          </Grid>
                        )}
                        {(selectedSurity === "others" ||
                          editApplication?.surety_type === "others") && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Others"}
                              data={local.otherstype}
                              name={"other_surety_type"}
                              value={Helpers.transformString(
                                editApplication?.other_surety_type,
                              )}
                              error={errorValidation.other_surety_type}
                              validationMessage={
                                "Other Surety Type is Required *"
                              }
                              errorTextColor={"#f3de05"}
                              onChange={handleSuretyChange}
                            />
                          </Grid>
                        )}
                        {(selectedSurity === "personal_surety" ||
                          editApplication?.surety_type ===
                            "personal_surety") && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Personal / Business Types"}
                              data={local.personalSurety}
                              name={"personal_surety_type"}
                              value={Helpers.transformString(
                                editApplication?.personal_surety_type,
                              )}
                              error={errorValidation.personal_surety_type}
                              validationMessage={
                                "Personal Surety Type is Required *"
                              }
                              errorTextColor={"#f3de05"}
                              onChange={handleSuretyChange}
                            />
                          </Grid>
                        )}
                        {(selectedSurity === "personal_surety" ||
                          editApplication?.surety_type ===
                            "personal_surety") && (
                          <Grid container spacing={2} pl={2} py={2}>
                            {["employee_surety"].includes(
                              selectedPersonalSurety,
                            ) ||
                            ["employee_surety"].includes(
                              editApplication?.personal_surety_type,
                            ) ? (
                              <>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label="Employee Type"
                                    data={local.employeeType}
                                    name="employee_type"
                                    value={Helpers.transformString(
                                      editApplication?.employee_type,
                                    )}
                                    error={errorValidation.employee_type}
                                    validationMessage={
                                      "Employee Type is Required *"
                                    }
                                    errorTextColor={"#f3de05"}
                                    onChange={handleSuretyChange}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Annual Salary"
                                    size="small"
                                    name="annual_salary"
                                    value={editApplication?.annual_salary}
                                    errorMessage={
                                      errorValidation.annual_salary
                                        ? "Annual Salary is Required *"
                                        : ""
                                    }
                                    errorTextColor={"#f3de05"}
                                    onChange={handleSuretyChange}
                                    number
                                  />
                                </Grid>
                              </>
                            ) : null}

                            {["business_surety"].includes(
                              selectedPersonalSurety,
                            ) ||
                            ["business_surety"].includes(
                              editApplication?.personal_surety_type,
                            ) ? (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Annual Income"
                                  size="small"
                                  name="annual_salary"
                                  value={editApplication?.annual_salary}
                                  errorMessage={
                                    errorValidation.annual_salary
                                      ? "Annual Income is Required *"
                                      : ""
                                  }
                                  errorTextColor={"#f3de05"}
                                  onChange={handleSuretyChange}
                                  number
                                />
                              </Grid>
                            ) : null}

                            {["employee_surety", "business_surety"].includes(
                              selectedPersonalSurety,
                            ) ||
                            ["employee_surety", "business_surety"].includes(
                              editApplication?.personal_surety_type,
                            ) ? (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="No of Guarantee"
                                  size="small"
                                  name="no_of_guarantee"
                                  value={editApplication?.no_of_guarantee}
                                  helperText={errorValidation.no_of_guarantee}
                                  errorMessage={
                                    errorValidation.no_of_guarantee
                                      ? "No Of Guarantee is Required *"
                                      : ""
                                  }
                                  errorTextColor={"#f3de05"}
                                  onChange={handleSuretyChange}
                                  number
                                />
                              </Grid>
                            ) : null}
                            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                              <TextAreaComponent
                                isLabel
                                textAreaLabel="Address"
                                size="small"
                                name="surety_address"
                                value={editApplication?.surety_address}
                                error={errorValidation.surety_address}
                                errorTextColor={"#f3de05"}
                                onChange={handleSuretyChange}
                              />
                            </Grid>
                          </Grid>
                        )}
                        {([
                          "chit_undertaking",
                          "full_settlement",
                          "continuous_property",
                          "final_settlement",
                        ].includes(selectedSurity) ||
                          [
                            "chit_undertaking",
                            "full_settlement",
                            "continuous_property",
                            "final_settlement",
                          ].includes(editApplication?.surety_type)) && (
                          <Grid
                            container
                            spacing={2}
                            sx={{
                              paddingTop: "16px",
                              paddingLeft: "16px",
                            }}
                          >
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              {/* <DropDown
                                isLabel
                                label={"Chit Id"}
                                data={getAllChits}
                                name={"surety_chit_id"}
                                value={editApplication?.surety_chit_id}
                                error={errorValidation.surety_chit_id}
                                validationMessage={"Chit ID is Required *"}
                                errorTextColor={"#f3de05"}
                                onChange={handleSuretyChange}
                                isSearch
                                onScroll={handleScroll}
                                loading={loading}
                                itemsToShow={itemsToShow}
                              /> */}
                              <InputComponent
                                isLabel
                                label={"Chit Id"}
                                size={"small"}
                                name={"surety_chit_id"}
                                value={editApplication?.surety_chit_id}
                                onChange={handleSuretyChange}
                                errorMessage={errorValidation.surety_chit_id}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              {/* <DropDown
                                isLabel
                                label={"Lot No"}
                                data={applicantOptions}
                                name={"surety_lot_no"}
                                value={editApplication?.surety_lot_no}
                                error={errorValidation.surety_lot_no}
                                validationMessage={"Lot No is Required *"}
                                errorTextColor={"#f3de05"}
                                onChange={handleSuretyChange}
                                isSearch
                              /> */}
                              <InputComponent
                                isLabel
                                label={"Lot No"}
                                size={"small"}
                                name={"surety_lot_no"}
                                value={editApplication?.surety_lot_no}
                                onChange={handleSuretyChange}
                                errorMessage={errorValidation.surety_lot_no}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Future Due"}
                                size={"small"}
                                name={"surety_future_due"}
                                value={editApplication?.surety_future_due}
                                errorMessage={
                                  errorValidation.surety_future_due
                                    ? "Future Due is Required *"
                                    : ""
                                }
                                errorTextColor={"#f3de05"}
                                onChange={handleSuretyChange}
                                number
                              />
                            </Grid>
                          </Grid>
                        )}
                        {(selectedSurity === "others" ||
                          editApplication?.surety_type === "others") && (
                          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                            <FileUpload
                              labels={["Surety Attachment"]}
                              onFileChange={handleFileChange}
                              data={editApplication}
                              formType={"editDetails"}
                              // errorText={errorValidation.surety_attachment}
                              // errorTextColor={"#f3de05"}
                            />
                          </Grid>
                        )}
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <TextAreaComponent
                            isLabel
                            textAreaLabel={"Surety Comments"}
                            name={"surety_comment"}
                            value={editApplication?.surety_comment}
                            onChange={handleSuretyChange}
                            error={errorValidation.surety_comment}
                            errorTextColor={"#f3de05"}
                            size={"small"}
                          />
                        </Grid>
                      </Grid>
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        {selectedData?.app_final_approval !== true && (
                          <Grid container spacing={2}>
                            <Grid
                              item
                              xl={6}
                              lg={6}
                              md={6}
                              sm={6}
                              xs={6}
                              mt={8}
                            >
                              {role === "Senior Manager-Development" &&
                              selectedData?.surety_type !== null &&
                              selectedData?.app_final_approval == false ? (
                                <Box
                                  sx={{ float: "left" }}
                                  onClick={() => setTriggerRejectedtAlert(true)}
                                >
                                  <SubmitButton
                                    text={"Reject"}
                                    buttonStyle={{
                                      background: delete_bg_color,
                                    }}
                                  />
                                </Box>
                              ) : role === "General Manager-Development" &&
                                selectedData?.surety_type !== null &&
                                selectedData?.app_first_approval == false ? (
                                <Box
                                  sx={{ float: "left" }}
                                  onClick={() =>
                                    setTriggerReconsiderAlert(true)
                                  }
                                >
                                  <SubmitButton text={"Reconsider"} />
                                </Box>
                              ) : null}
                            </Grid>
                            <Grid
                              item
                              xl={6}
                              lg={6}
                              md={6}
                              sm={6}
                              xs={6}
                              mt={8}
                            >
                              {role === "Senior Manager-Development" &&
                              selectedData?.surety_type !== null &&
                              selectedData?.app_final_approval == false ? (
                                <Box
                                  sx={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "1rem",
                                    justifyContent: "flex-end",
                                  }}
                                >
                                  {!selectedData?.consent_status && (
                                    <Box onClick={openCEOModal}>
                                      <SubmitButton
                                        text="Send To MD"
                                        buttonStyle={{ background: bg_color }}
                                      />
                                    </Box>
                                  )}
                                  {selectedData?.consent_status ===
                                    "Consent Created" && (
                                    <SubmitButton
                                      text="Waiting For MD Approval"
                                      buttonStyle={{
                                        background: btn_color,
                                        width: "180px",
                                      }}
                                    />
                                  )}
                                  {selectedData?.consent_status ===
                                    "Consent Approved" && (
                                    <SubmitButton
                                      text="MD Approve Succeeded"
                                      buttonStyle={{
                                        background: success,
                                        width: "180px",
                                      }}
                                    />
                                  )}
                                  {selectedData?.consent_status ===
                                    "Consent Rejected" && (
                                    <SubmitButton
                                      text="Rejected by MD"
                                      buttonStyle={{
                                        background: delete_bg_color,
                                        width: "120px",
                                      }}
                                    />
                                  )}
                                  {selectedData?.consent_status !==
                                    "Consent Rejected" && (
                                    <Box onClick={handleFinalApproval}>
                                      <SubmitButton
                                        text="Final Approve"
                                        buttonStyle={{ background: success }}
                                      />
                                    </Box>
                                  )}
                                </Box>
                              ) : role === "General Manager-Development" &&
                                selectedData?.surety_type !== null &&
                                selectedData?.app_first_approval == false ? (
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "flex-end",
                                    gap: "1rem",
                                  }}
                                >
                                  <Box
                                    sx={{ float: "right" }}
                                    onClick={handleSaveSurety}
                                  >
                                    <SubmitButton text={"Update"} />
                                  </Box>
                                  <Box
                                    sx={{ float: "right" }}
                                    onClick={handleFirstApproval}
                                  >
                                    <SubmitButton
                                      text={"First Approve"}
                                      buttonStyle={{ background: success }}
                                    />
                                  </Box>
                                </div>
                              ) : role === "General Manager-Development" &&
                                selectedData?.surety_type == null ? (
                                <Box
                                  sx={{ float: "right" }}
                                  onClick={handleSaveSurety}
                                >
                                  <SubmitButton text={"Submit"} />
                                </Box>
                              ) : null}
                            </Grid>
                          </Grid>
                        )}
                      </Grid>
                    </Grid>
                  )}
                  {selected === "final_payment_surety" &&
                  !isFinalSuretyAvailable ? (
                    <Grid container spacing={2} p={3}>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Surety Type"}
                          data={local.surety_type}
                          name={"final_surety_type"}
                          value={Helpers.transformString(
                            finalPaymentSurety.final_surety_type,
                          )}
                          onChange={handleFinalSurety}
                        />
                      </Grid>
                      {finalSelectedSurity === "undertaking" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"No. of Months"}
                            size={"small"}
                            name={"months"}
                            value={finalPaymentSurety.months}
                            onChange={handleFinalSurety}
                            number
                          />
                        </Grid>
                      )}
                      {finalSelectedSurity === "property_security" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Property Type"}
                              data={local.finalSecurityDrop}
                              name={"property_type"}
                              value={Helpers.transformString(
                                finalPaymentSurety?.property_type,
                              )}
                              onChange={handleFinalSurety}
                            />
                          </Grid>
                          {local.finalSecurity.includes(
                            finalPaymentSurety?.property_type,
                          ) && (
                            <Grid
                              container
                              sx={{
                                paddingTop: "16px",
                                paddingLeft: "24px",
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.5rem",
                                flexDirection: "column",
                              }}
                            >
                              <Grid
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                }}
                              >
                                <Checkbox
                                  name="type"
                                  value="registered_security_bond"
                                  checked={
                                    finalPaymentSurety?.type ===
                                      "registered_security_bond" ||
                                    selectedfinalProperties ===
                                      "registered_security_bond"
                                  }
                                  onChange={handleFinalSurety}
                                  sx={{ color: "white" }}
                                />
                                <p
                                  style={{
                                    fontSize: "1rem",
                                    color: "#b1d0e0",
                                    fontWeight: 400,
                                    fontFamily: "Garet",
                                  }}
                                >
                                  Registered Security Bond
                                </p>
                              </Grid>
                              <Grid
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                  fontFamily: "Garet",
                                }}
                              >
                                <Checkbox
                                  name="type"
                                  value="mere_deposit"
                                  checked={
                                    finalPaymentSurety?.property_value ===
                                      "mere_deposit" ||
                                    selectedfinalProperties === "mere_deposit"
                                  }
                                  onChange={handleFinalSurety}
                                  sx={{ color: "white" }}
                                />
                                <p
                                  style={{
                                    fontSize: "1rem",
                                    color: "#b1d0e0",
                                    fontWeight: 400,
                                  }}
                                >
                                  Mere Deposit
                                </p>
                              </Grid>
                              <Grid
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                  fontFamily: "Garet",
                                }}
                              >
                                <Checkbox
                                  name="type"
                                  value="registered_memorandum"
                                  checked={
                                    finalPaymentSurety?.property_value ===
                                      "registered_memorandum" ||
                                    selectedfinalProperties ===
                                      "registered_memorandum"
                                  }
                                  onChange={handleFinalSurety}
                                  sx={{ color: "white" }}
                                />
                                <p
                                  style={{
                                    fontSize: "1rem",
                                    color: "#b1d0e0",
                                    fontWeight: 400,
                                  }}
                                >
                                  Registered Memorandum
                                </p>
                              </Grid>
                            </Grid>
                          )}
                          {(isRegistered || isMere) && (
                            <Grid
                              container
                              paddingLeft={"1rem"}
                              paddingTop={"1rem"}
                              spacing={2}
                            >
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Document Holder"}
                                  name={"document_holder"}
                                  value={finalPaymentSurety?.document_holder}
                                  size={"small"}
                                  onChange={handleFinalSurety}
                                  letter
                                />
                              </Grid>
                              {isRegistered && (
                                <>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label={"Registration Number"}
                                      name={"registration_no"}
                                      value={finalPaymentSurety.registration_no}
                                      size={"small"}
                                      onChange={handleFinalSurety}
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DateComponent
                                      isLabel
                                      label={"Registration Date"}
                                      name={"registration_date"}
                                      value={
                                        finalPaymentSurety.registration_date
                                      }
                                      size={"small"}
                                      onChange={handleFinalSurety}
                                    />
                                  </Grid>
                                </>
                              )}
                              {isMere && (
                                <>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label={"Document Number"}
                                      name={"document_no"}
                                      value={finalPaymentSurety?.document_no}
                                      size={"small"}
                                      onChange={handleFinalSurety}
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DateComponent
                                      isLabel
                                      label={"Document Date"}
                                      name={"document_date"}
                                      value={finalPaymentSurety?.document_date}
                                      size={"small"}
                                      onChange={handleFinalSurety}
                                    />
                                  </Grid>
                                </>
                              )}
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Charges"
                                  size="small"
                                  name="no_of_charges"
                                  value={finalPaymentSurety?.no_of_charges}
                                  onChange={handleFinalSurety}
                                  number
                                />
                              </Grid>
                              <Grid container pl={2} pt={2} spacing={2}>
                                {SuretysetData.map((guaranty, index) => (
                                  <Grid
                                    container
                                    paddingTop={2}
                                    spacing={2}
                                    key={index}
                                    sx={{
                                      border: "2px solid #31396c",
                                      padding: "10px",
                                      margin: " 12px 0px 0px 16px",
                                    }}
                                  >
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <DropDown
                                        isLabel
                                        isSearch
                                        label={"Pledged Chit ID"}
                                        size={"small"}
                                        data={getAllChits}
                                        name={"pledged_chit_id"}
                                        value={guaranty?.pledged_chit_id}
                                        onChange={(e) => {
                                          handleSuretysetChange(
                                            index,
                                            "pledged_chit_id",
                                            e.target.value,
                                          );
                                        }}
                                      />
                                    </Grid>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <DropDown
                                        isLabel
                                        label={"Pledged Lot No"}
                                        data={
                                          suretyApplicantOption[index] || []
                                        }
                                        name={"pledged_name"}
                                        value={guaranty?.pledged_name}
                                        onChange={(e) =>
                                          handleSuretysetChange(
                                            index,
                                            "pledged_name",
                                            e.target.value,
                                          )
                                        }
                                        isSearch
                                      />
                                    </Grid>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label={"Futured Due"}
                                        size={"small"}
                                        name={"pledged_future_due"}
                                        value={
                                          SuretysetData[index]
                                            ?.pledged_future_due || 0
                                        }
                                        onChange={(e) =>
                                          handleSuretysetChange(
                                            index,
                                            "pledged_future_due",
                                            e.target.value,
                                          )
                                        }
                                        number
                                        disabled
                                      />
                                    </Grid>
                                  </Grid>
                                ))}
                              </Grid>
                            </Grid>
                          )}
                        </>
                      )}
                      {finalSelectedSurity === "personal_surety" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Personal / Business Type"}
                              data={local.personalSurety}
                              name={"personal_surety_type"}
                              value={Helpers.transformString(
                                finalPaymentSurety?.personal_surety_type,
                              )}
                              onChange={handleFinalSurety}
                            />
                          </Grid>
                          {["employee_surety", "business_surety"].includes(
                            finalPersonalSurety,
                          ) ? (
                            <>
                              {finalPersonalSurety === "employee_surety" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label="Employee Type"
                                    data={local.employeeType}
                                    name="employee_type"
                                    value={Helpers.transformString(
                                      finalPaymentSurety?.employee_type,
                                    )}
                                    onChange={handleFinalSurety}
                                  />
                                </Grid>
                              )}
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Number of Guarantee"
                                  size="small"
                                  name="no_of_guarantee"
                                  value={finalPaymentSurety?.no_of_guarantee}
                                  onChange={handleFinalSurety}
                                  number
                                />
                              </Grid>
                              <Grid container pl={2} pt={2} spacing={2}>
                                {SuretysetData.map((guaranty, index) => (
                                  <Grid
                                    container
                                    paddingTop={2}
                                    spacing={2}
                                    key={index}
                                    sx={{
                                      border: "2px solid #31396c",
                                      padding: "10px",
                                      margin: " 12px 0px 0px 16px",
                                    }}
                                  >
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label="Name"
                                        name={"name"}
                                        value={guaranty.name}
                                        size={"small"}
                                        onChange={(e) =>
                                          handleSuretysetChange(
                                            index,
                                            "name",
                                            e.target.value,
                                          )
                                        }
                                      />
                                    </Grid>
                                    {finalPersonalSurety ===
                                      "employee_surety" && (
                                      <>
                                        <Grid
                                          item
                                          xl={6}
                                          lg={6}
                                          md={6}
                                          sm={12}
                                          xs={12}
                                        >
                                          <InputComponent
                                            isLabel
                                            label="Employer Name"
                                            name={"employer_name"}
                                            value={guaranty.employer_name}
                                            size={"small"}
                                            onChange={(e) =>
                                              handleSuretysetChange(
                                                index,
                                                "employer_name",
                                                e.target.value,
                                              )
                                            }
                                          />
                                        </Grid>
                                        <Grid
                                          item
                                          xl={6}
                                          lg={6}
                                          md={6}
                                          sm={12}
                                          xs={12}
                                        >
                                          <InputComponent
                                            isLabel
                                            label="Net Salary"
                                            value={guaranty.net_salary}
                                            size={"small"}
                                            onChange={(e) =>
                                              handleSuretysetChange(
                                                index,
                                                "net_salary",
                                                e.target.value,
                                              )
                                            }
                                            number
                                          />
                                        </Grid>
                                        <Grid
                                          item
                                          xl={6}
                                          lg={6}
                                          md={6}
                                          sm={12}
                                          xs={12}
                                        >
                                          <InputComponent
                                            isLabel
                                            label="Monthly Income"
                                            size="small"
                                            value={guaranty.monthly_income}
                                            onChange={(e) =>
                                              handleSuretysetChange(
                                                index,
                                                "monthly_income",
                                                e.target.value,
                                              )
                                            }
                                            number
                                          />
                                        </Grid>
                                      </>
                                    )}
                                    {finalPersonalSurety ===
                                      "business_surety" && (
                                      <>
                                        <Grid
                                          item
                                          xl={6}
                                          lg={6}
                                          md={6}
                                          sm={12}
                                          xs={12}
                                        >
                                          <InputComponent
                                            isLabel
                                            label="Business Category"
                                            value={guaranty.business_category}
                                            size={"small"}
                                            onChange={(e) =>
                                              handleSuretysetChange(
                                                index,
                                                "business_category",
                                                e.target.value,
                                              )
                                            }
                                          />
                                        </Grid>
                                        <Grid
                                          item
                                          xl={6}
                                          lg={6}
                                          md={6}
                                          sm={12}
                                          xs={12}
                                        >
                                          <InputComponent
                                            isLabel
                                            label="Business Annual Salary"
                                            value={guaranty.annual_income}
                                            size={"small"}
                                            onChange={(e) =>
                                              handleSuretysetChange(
                                                index,
                                                "annual_income",
                                                e.target.value,
                                              )
                                            }
                                            number
                                          />
                                        </Grid>
                                      </>
                                    )}
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label="Phone Number"
                                        value={guaranty?.phone_no}
                                        size={"small"}
                                        onChange={(e) =>
                                          handleSuretysetChange(
                                            index,
                                            "phone_no",
                                            e.target.value,
                                          )
                                        }
                                        number
                                        maxLength={10}
                                      />
                                    </Grid>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label="Aadhar Number"
                                        value={guaranty.aadhar_no}
                                        size={"small"}
                                        onChange={(e) =>
                                          handleSuretysetChange(
                                            index,
                                            "aadhar_no",
                                            e.target.value,
                                          )
                                        }
                                        adhar
                                        maxLength={12}
                                      />
                                    </Grid>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label="Address"
                                        value={guaranty.address}
                                        size={"small"}
                                        onChange={(e) =>
                                          handleSuretysetChange(
                                            index,
                                            "address",
                                            e.target.value,
                                          )
                                        }
                                      />
                                    </Grid>
                                  </Grid>
                                ))}
                              </Grid>
                              {finalPersonalSurety === "business_surety" ? (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label="Business IT Paper"
                                    name={"is_income_tax_paper"}
                                    value={Helpers.toCapitalize(
                                      finalPaymentSurety?.is_income_tax_paper,
                                    )}
                                    data={local.dropdown}
                                    onChange={handleFinalSurety}
                                  />
                                </Grid>
                              ) : finalPersonalSurety === "employee_surety" ? (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label="Salary Slip"
                                    name={"is_salary_slip"}
                                    value={Helpers.toCapitalize(
                                      finalPaymentSurety.is_salary_slip,
                                    )}
                                    data={local.dropdown}
                                    onChange={handleFinalSurety}
                                  />
                                </Grid>
                              ) : null}
                            </>
                          ) : ["spouse_surety", "pensioner_surety"].includes(
                              finalPaymentSurety?.personal_surety_type,
                            ) ? (
                            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                              <TextAreaComponent
                                isLabel
                                textAreaLabel="Address"
                                name="address"
                                value={finalPaymentSurety?.address || ""}
                                onChange={handleFinalSurety}
                                size="small"
                              />
                            </Grid>
                          ) : null}
                        </>
                      )}
                      {finalSelectedSurity === "others" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Others"}
                              data={local.otherstype}
                              name={"other_surety_type"}
                              value={Helpers.transformString(
                                finalPaymentSurety?.other_surety_type,
                              )}
                              onChange={handleFinalSurety}
                            />
                          </Grid>
                          {finalPaymentSurety?.other_surety_type ===
                            "bank_guarantee" && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Bank Name"}
                                  name={"bank_name"}
                                  value={finalPaymentSurety?.bank_name}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  name={"bank_guarantee_no"}
                                  label={"Bank Guarantee Number"}
                                  value={finalPaymentSurety?.bank_guarantee_no}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Bank Guarantee Amount"}
                                  name={"bank_guarantee_amt"}
                                  value={finalPaymentSurety?.bank_guarantee_amt}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label={"Issue Date"}
                                  name={"issue_date"}
                                  value={finalPaymentSurety?.issue_date}
                                  onChange={handleFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label={"Valid Upto"}
                                  name={"valid_date"}
                                  value={finalPaymentSurety?.valid_date}
                                  onChange={handleFinalSurety}
                                />
                              </Grid>
                            </>
                          )}
                          {finalPaymentSurety?.other_surety_type ===
                            "gold_guarantee" && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Total Weight"}
                                  name={"total_weight"}
                                  value={finalPaymentSurety?.total_weight}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Valuation Amount"}
                                  name={"valuation_amt"}
                                  value={finalPaymentSurety?.valuation_amt}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Locker Location"}
                                  name={"locker_location"}
                                  value={finalPaymentSurety?.locker_location}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Number Of Items"}
                                  placeholder="Enter number of items"
                                  name={"no_of_item"}
                                  value={numberOfSurety}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              {SuretysetData.map((guaranty, index) => (
                                <Grid
                                  container
                                  paddingTop={2}
                                  spacing={2}
                                  key={index}
                                  sx={{
                                    border: "2px solid #31396c",
                                    padding: "10px",
                                    margin: " 12px 0px 0px 16px",
                                  }}
                                >
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Item Name"
                                      value={guaranty.item_name}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "item_name",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Item Weight"
                                      value={guaranty.item_weight}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "item_weight",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                </Grid>
                              ))}
                            </>
                          )}
                          {finalPaymentSurety?.other_surety_type ===
                            "sip_guarantee" && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Bank Name"}
                                  name={"bank_name"}
                                  value={finalPaymentSurety?.bank_name}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label={"Issued Date"}
                                  name={"issue_date"}
                                  value={finalPaymentSurety?.issue_date}
                                  onChange={handleFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label={"Valid Upto"}
                                  name={"valid_date"}
                                  value={finalPaymentSurety?.valid_date}
                                  onChange={handleFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Prize Amount"}
                                  name={"prize_amount"}
                                  value={finalPaymentSurety?.prize_amount}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Guarantee Amount"}
                                  name={"guarantee_amount"}
                                  value={finalPaymentSurety?.guarantee_amount}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Guarantee Number"}
                                  name={"guarantee_no"}
                                  value={finalPaymentSurety?.guarantee_no}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Split Guarantee"}
                                  placeholder="Enter number of guarantee"
                                  name={"no_of_split_guarantee"}
                                  value={numberOfSurety}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              {SuretysetData.map((guaranty, index) => (
                                <Grid
                                  container
                                  paddingTop={2}
                                  spacing={2}
                                  key={index}
                                  sx={{
                                    border: "2px solid #31396c",
                                    padding: "10px",
                                    margin: " 12px 0px 0px 16px",
                                  }}
                                >
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Guarantee Number"
                                      value={guaranty.split_guarantee_no}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "split_guarantee_no",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Amount"
                                      value={guaranty.split_amt}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "split_amt",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Maturity Amount"
                                      value={guaranty.maturity_amt}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "maturity_amt",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DateComponent
                                      label="Date Of Maturity"
                                      value={guaranty.maturity_date}
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "maturity_date",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                </Grid>
                              ))}
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Amount Paid to Subscriber"}
                                  name={"amt_paid_to_sub"}
                                  value={finalPaymentSurety?.amt_paid_to_sub}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Separate Deposit Amount"}
                                  name={"sep_deposit_amt"}
                                  value={finalPaymentSurety?.sep_deposit_amt}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Separate Deposit Number"}
                                  name={"sep_deposit_no"}
                                  value={finalPaymentSurety?.sep_deposit_no}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Separate Maturity Amount"}
                                  name={"sep_maturity_amt"}
                                  value={finalPaymentSurety?.sep_maturity_amt}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  label="Separate deposite Maturity Date"
                                  name={"sep_deposit_maturity_date"}
                                  value={
                                    finalPaymentSurety?.sep_deposit_maturity_date
                                  }
                                  onChange={handleFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Intrest Rate"}
                                  name={"interest_rate"}
                                  value={finalPaymentSurety?.interest_rate}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                            </>
                          )}
                          {finalPaymentSurety?.other_surety_type ===
                            "lic_policy" && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Number Of Policies"}
                                  name={"no_of_policy"}
                                  value={numberOfSurety}
                                  onChange={handleFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              {SuretysetData.map((policy, index) => (
                                <Grid
                                  container
                                  paddingTop={2}
                                  spacing={2}
                                  key={index}
                                  sx={{
                                    border: "2px solid #31396c",
                                    padding: "10px",
                                    margin: " 12px 0px 0px 16px",
                                  }}
                                >
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Policy Holder Name"
                                      value={policy.policy_holder_name}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "policy_holder_name",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Policy Number"
                                      value={policy.policy_no}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "policy_no",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Registration Number"
                                      value={policy.policy_registration_no}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "policy_registration_no",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DateComponent
                                      label="Registration Date"
                                      value={policy.registration_date}
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "registration_date",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Surrounder Value"
                                      value={Number(policy.surrender_value)}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "surrender_value",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                </Grid>
                              ))}
                            </>
                          )}
                        </>
                      )}
                      {finalSelectedSurity === "chit_undertaking" && (
                        <>
                          <Grid
                            container
                            spacing={2}
                            p={2}
                            sx={{
                              border: "2px solid #31396c",
                              padding: "10px",
                              margin: " 12px 0px 0px 16px",
                            }}
                          >
                            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                              <h1
                                style={{
                                  fontFamily: "Garet",
                                  fontSize: "1rem",
                                  fontWeight: 600,
                                  color: "#adcbdd",
                                }}
                              >
                                Non Priced & Chit Credit :
                              </h1>
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Chit Id"}
                                name={"chit_id"}
                                value={finalPaymentSurety?.chit_id}
                                onChange={handleFinalSurety}
                                size={"small"}
                                disabled
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Full Name"}
                                name={"full_name"}
                                value={finalPaymentSurety?.full_name}
                                onChange={handleFinalSurety}
                                size={"small"}
                                disabled
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DateComponent
                                label={"Termination Date"}
                                name={"termination_date"}
                                value={finalPaymentSurety?.termination_date}
                                onChange={handleFinalSurety}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Amount"}
                                name={"final_amount"}
                                value={finalPaymentSurety.final_amount}
                                size={"small"}
                                onChange={handleFinalSurety}
                                number
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Divident"}
                                name={"final_divident"}
                                value={finalPaymentSurety.final_divident}
                                size={"small"}
                                onChange={handleFinalSurety}
                                number
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Total"}
                                size={"small"}
                                name={"final_total"}
                                value={finalPaymentSurety.final_total}
                                onChange={handleFinalSurety}
                                number
                              />
                            </Grid>
                          </Grid>
                          <Grid
                            container
                            spacing={2}
                            p={2}
                            sx={{
                              border: "2px solid #31396c",
                              padding: "10px",
                              margin: " 12px 0px 0px 16px",
                            }}
                          >
                            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                              <h1
                                style={{
                                  fontFamily: "Garet",
                                  fontSize: "1rem",
                                  fontWeight: 600,
                                  color: "#adcbdd",
                                }}
                              >
                                Priced :
                              </h1>
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label="Number of Charges"
                                size="small"
                                name={"no_of_charges"}
                                value={finalPaymentSurety?.no_of_charges}
                                onChange={handleFinalSurety}
                                number
                              />
                            </Grid>
                            {SuretysetData.map((guaranty, index) => (
                              <Grid
                                container
                                paddingTop={2}
                                spacing={2}
                                key={index}
                                sx={{
                                  border: "2px solid #31396c",
                                  padding: "10px",
                                  margin: " 12px 0px 0px 16px",
                                }}
                              >
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Chit Id"}
                                    data={getAllChits}
                                    value={guaranty?.chit_id}
                                    onChange={(e) => {
                                      handleSuretysetChange(
                                        index,
                                        "chit_id",
                                        e.target.value,
                                      );
                                    }}
                                    isSearch
                                    onScroll={handleScroll}
                                    loading={loading}
                                    itemsToShow={itemsToShow}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Full Name"}
                                    data={suretyApplicantOption[index] || []}
                                    value={guaranty?.full_name}
                                    onChange={(e) => {
                                      handleSuretysetChange(
                                        index,
                                        "full_name",
                                        e.target.value,
                                      );
                                    }}
                                    isSearch
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DateComponent
                                    label={"Termination Date"}
                                    value={guaranty?.termination_date}
                                    onChange={(e) => {
                                      handleSuretysetChange(
                                        index,
                                        "termination_date",
                                        e.target.value,
                                      );
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Futur Dues"}
                                    size={"small"}
                                    value={
                                      SuretysetData[index]?.future_dues || 0
                                    }
                                    onChange={(e) =>
                                      handleSuretysetChange(
                                        index,
                                        "future_dues",
                                        e.target.value,
                                      )
                                    }
                                    disabled
                                    number
                                  />
                                </Grid>
                              </Grid>
                            ))}
                          </Grid>
                        </>
                      )}
                      {finalSelectedSurity === "full_settlement" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Diminution"
                              size="small"
                              name="no_of_diminution"
                              value={finalPaymentSurety.no_of_diminution}
                              onChange={handleFinalSurety}
                              number
                            />
                          </Grid>
                          <Grid container pl={2} pt={2} spacing={2}>
                            {SuretysetData.map((guaranty, index) => (
                              <Grid
                                container
                                paddingTop={2}
                                spacing={2}
                                key={index}
                                sx={{
                                  border: "2px solid #31396c",
                                  padding: "10px",
                                  margin: "12px 0px 0px 16px",
                                }}
                              >
                                {" "}
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Chit Id"}
                                    data={getAllChits}
                                    name={"chit_id"}
                                    value={guaranty.chit_id}
                                    onChange={(e) =>
                                      handleSuretysetChange(
                                        index,
                                        "chit_id",
                                        e.target.value,
                                      )
                                    }
                                    isSearch
                                    onScroll={handleScroll}
                                    loading={loading}
                                    itemsToShow={itemsToShow}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Lot No"}
                                    data={suretyApplicantOption[index] || []}
                                    name={"full_name"}
                                    value={guaranty?.full_name}
                                    onChange={(e) =>
                                      handleSuretysetChange(
                                        index,
                                        "full_name",
                                        e.target.value,
                                      )
                                    }
                                    isSearch
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DateComponent
                                    label={"Termination Date"}
                                    name={"termination_date"}
                                    value={guaranty.termination_date}
                                    onChange={(e) => {
                                      handleSuretysetChange(
                                        index,
                                        "termination_date",
                                        e.target.value,
                                      );
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Settlement Amount"
                                    size="small"
                                    name={"settlement_amt"}
                                    value={guaranty.settlement_amt}
                                    onChange={(e) => {
                                      handleSuretysetChange(
                                        index,
                                        "settlement_amt",
                                        e.target.value,
                                      );
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Future Due "
                                    size="small"
                                    name={"future_dues"}
                                    value={guaranty.future_dues}
                                    onChange={(e) => {
                                      handleSuretysetChange(
                                        index,
                                        "future_dues",
                                        e.target.value,
                                      );
                                    }}
                                    number
                                  />
                                </Grid>
                              </Grid>
                            ))}
                          </Grid>
                        </>
                      )}
                      {finalSelectedSurity === "continuous_property" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Charges"
                              size="small"
                              name="no_of_charges"
                              value={finalPaymentSurety?.no_of_charges}
                              onChange={handleFinalSurety}
                              number
                            />
                          </Grid>
                          <Grid container pl={2} pt={2} spacing={2}>
                            {SuretysetData.map((guaranty, index) => (
                              <Grid
                                container
                                paddingTop={2}
                                spacing={2}
                                key={index}
                                sx={{
                                  border: "2px solid #31396c",
                                  padding: "10px",
                                  margin: " 12px 0px 0px 16px",
                                }}
                              >
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    isSearch
                                    label={"Chit ID"}
                                    size={"small"}
                                    data={getAllChits}
                                    name={"chit_id"}
                                    value={guaranty?.chit_id}
                                    onChange={(e) => {
                                      handleSuretysetChange(
                                        index,
                                        "chit_id",
                                        e.target.value,
                                      );
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Lot No"}
                                    data={suretyApplicantOption[index] || []}
                                    name={"full_name"}
                                    value={guaranty?.full_name}
                                    onChange={(e) =>
                                      handleSuretysetChange(
                                        index,
                                        "full_name",
                                        e.target.value,
                                      )
                                    }
                                    isSearch
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DateComponent
                                    label={"Termination Date"}
                                    name={"termination_date"}
                                    value={guaranty.termination_date}
                                    onChange={(e) => {
                                      handleSuretysetChange(
                                        index,
                                        "termination_date",
                                        e.target.value,
                                      );
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Futured Due"}
                                    size={"small"}
                                    name={"future_dues"}
                                    value={
                                      SuretysetData[index]?.future_dues || 0
                                    }
                                    onChange={(e) =>
                                      handleSuretysetChange(
                                        index,
                                        "future_dues",
                                        e.target.value,
                                      )
                                    }
                                    number
                                    disabled
                                  />
                                </Grid>
                                <Grid
                                  container
                                  sx={{
                                    paddingTop: "16px",
                                    pl: "0.5rem",
                                    display: "flex",
                                    gap: "1rem",
                                  }}
                                >
                                  <Grid
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <Checkbox
                                      name="document_type"
                                      value="security_bond_reg"
                                      checked={
                                        guaranty?.document_type ===
                                        "security_bond_reg"
                                      }
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "document_type",
                                          e.target.value,
                                        )
                                      }
                                      sx={{ color: "white" }}
                                    />
                                    <p
                                      style={{
                                        fontSize: "1rem",
                                        color: "#b1d0e0",
                                        fontWeight: 400,
                                      }}
                                    >
                                      Security Bond Registration
                                    </p>
                                  </Grid>
                                  <Grid
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "4px",
                                    }}
                                  >
                                    <Checkbox
                                      name="document_type"
                                      value="m.deposit"
                                      checked={
                                        guaranty?.document_type === "m.deposit"
                                      }
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "document_type",
                                          e.target.value,
                                        )
                                      }
                                      sx={{ color: "white" }}
                                    />
                                    <p
                                      style={{
                                        fontSize: "1rem",
                                        color: "#b1d0e0",
                                        fontWeight: 400,
                                      }}
                                    >
                                      M.Deposit
                                    </p>
                                  </Grid>
                                  <Grid
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "4px",
                                    }}
                                  >
                                    <Checkbox
                                      name="document_type"
                                      value="memorandum_reg"
                                      checked={
                                        guaranty?.document_type ===
                                        "memorandum_reg"
                                      }
                                      onChange={(e) =>
                                        handleSuretysetChange(
                                          index,
                                          "document_type",
                                          e.target.value,
                                        )
                                      }
                                      sx={{ color: "white" }}
                                    />
                                    <p
                                      style={{
                                        fontSize: "1rem",
                                        color: "#b1d0e0",
                                        fontWeight: 400,
                                      }}
                                    >
                                      Memorandum Registration
                                    </p>
                                  </Grid>
                                </Grid>
                              </Grid>
                            ))}
                          </Grid>
                        </>
                      )}
                      {finalSelectedSurity === "final_settlement" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Chit Id"}
                              name={"chit_id"}
                              value={finalPaymentSurety?.chit_id}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Lot No"}
                              name={"lot_no"}
                              value={finalPaymentSurety?.lot_no}
                              onChange={handleFinalSurety}
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Future Due"}
                              size={"small"}
                              name={"future_dues"}
                              value={finalPaymentSurety?.future_dues}
                              onChange={handleFinalSurety}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              label={"Termination Date"}
                              name="termination_date"
                              value={finalPaymentSurety?.termination_date}
                              onChange={handleFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Remaining Duration"}
                              size={"small"}
                              name={"remaining_duration"}
                              value={finalPaymentSurety.remaining_duration}
                              onChange={handleFinalSurety}
                              number
                            />
                          </Grid>
                          <Grid
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: "1.5rem",
                            }}
                            item
                            xl={6}
                            lg={6}
                            md={6}
                            sm={12}
                            xs={12}
                          >
                            <p
                              style={{
                                fontSize: "14px",
                                color: text_color,
                                fontFamily: font1,
                                fontWeight: 600,
                              }}
                            >
                              Other Settlement
                            </p>
                            <CheckBoxComponent
                              checked={finalPaymentSurety?.other_settlement}
                              name={"other_settlement"}
                              onChange={() =>
                                setFinalPaymentSurety({
                                  ...finalPaymentSurety,
                                  other_settlement:
                                    !finalPaymentSurety?.other_settlement,
                                })
                              }
                              checkLabel={""}
                              size={"medium"}
                              disabled={[true]}
                              index={0}
                            />
                          </Grid>
                          {finalPaymentSurety?.other_settlement === true && (
                            <Grid
                              container
                              paddingLeft={2}
                              spacing={2}
                              paddingTop={2}
                            >
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  isSearch
                                  label={"Chit ID"}
                                  name={"other_chit_id"}
                                  value={finalPaymentSurety?.other_chit_id}
                                  size={"small"}
                                  data={getAllChits}
                                  onChange={handleFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label={"Lot No"}
                                  data={applicantOptions}
                                  name={"other_full_name"}
                                  value={finalPaymentSurety?.other_full_name}
                                  onChange={handleFinalSurety}
                                  isSearch
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Settlement Amount"}
                                  name={"other_settlement_amt"}
                                  value={
                                    finalPaymentSurety?.other_settlement_amt
                                  }
                                  size={"small"}
                                  onChange={handleFinalSurety}
                                />
                              </Grid>
                            </Grid>
                          )}
                        </>
                      )}
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        <TextAreaComponent
                          isLabel
                          textAreaLabel={"Comments"}
                          name={"final_surety_comment"}
                          value={finalPaymentSurety?.final_surety_comment}
                          onChange={handleFinalSurety}
                          size={"small"}
                        />
                      </Grid>
                    </Grid>
                  ) : selected === "final_payment_surety" &&
                    isFinalSuretyAvailable ? (
                    <Grid container spacing={2} p={3}>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Surety Type"}
                          data={local.surety_type}
                          name={"final_surety_type"}
                          value={Helpers.transformString(
                            finalSuretyDetails?.final_surety_type,
                          )}
                          onChange={handleFinalSurety}
                        />
                      </Grid>
                      {finalSuretyDetails?.final_surety_type ===
                        "undertaking" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"No. of Months"}
                              size={"small"}
                              name={"months"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.undertaking_values ||
                                    "{}",
                                ).months || ""
                              }
                              onChange={handleChangeFinalSurety}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Final Surety Comment"}
                              size={"small"}
                              name={"final_surety_comment"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.undertaking_values ||
                                    "{}",
                                ).final_surety_comment || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                        </>
                      )}
                      {finalSuretyDetails?.final_surety_type ===
                        "property_security" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Property Type"}
                              data={local.finalSecurityDrop}
                              name={"property_type"}
                              value={Helpers.transformString(
                                finalSuretyDetails?.property_security_value
                                  ?.property_type,
                              )}
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                          <Grid
                            container
                            sx={{
                              paddingTop: "16px",
                              paddingLeft: "24px",
                              display: "flex",
                              alignItems: "flex-start",
                              gap: "0.5rem",
                              flexDirection: "column",
                            }}
                          >
                            <Grid
                              sx={{
                                display: "flex",
                                alignItems: "center",
                              }}
                            >
                              <Checkbox
                                name="type"
                                value="registered_security_bond"
                                checked={
                                  finalSuretyDetails?.property_security_value
                                    ?.property_value?.type ===
                                  "registered_security_bond"
                                }
                                onChange={handleChangeFinalSurety}
                                sx={{ color: "white" }}
                              />
                              <p
                                style={{
                                  fontSize: "1rem",
                                  color: "#b1d0e0",
                                  fontWeight: 400,
                                  fontFamily: "Garet",
                                }}
                              >
                                Registered Security Bond
                              </p>
                            </Grid>
                            <Grid
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                                fontFamily: "Garet",
                              }}
                            >
                              <Checkbox
                                name="type"
                                value="mere_deposit"
                                checked={
                                  finalSuretyDetails?.property_security_value
                                    ?.property_value?.type === "mere_deposit"
                                }
                                onChange={handleChangeFinalSurety}
                                sx={{ color: "white" }}
                              />
                              <p
                                style={{
                                  fontSize: "1rem",
                                  color: "#b1d0e0",
                                  fontWeight: 400,
                                }}
                              >
                                Mere Deposit
                              </p>
                            </Grid>
                            <Grid
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                                fontFamily: "Garet",
                              }}
                            >
                              <Checkbox
                                name="type"
                                value="registered_memorandum"
                                checked={
                                  finalSuretyDetails?.property_security_value
                                    ?.property_value?.type ===
                                  "registered_memorandum"
                                }
                                onChange={handleChangeFinalSurety}
                                sx={{ color: "white" }}
                              />
                              <p
                                style={{
                                  fontSize: "1rem",
                                  color: "#b1d0e0",
                                  fontWeight: 400,
                                }}
                              >
                                Registered Memorandum
                              </p>
                            </Grid>
                          </Grid>
                          {(isRegistered || isMere) && (
                            <Grid
                              container
                              paddingLeft="1rem"
                              paddingTop="1rem"
                              spacing={2}
                            >
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Document Holder"
                                  name="document_holder"
                                  value={
                                    finalSuretyDetails?.property_security_value
                                      ?.property_value?.property_data
                                      ?.document_holder
                                  }
                                  size="small"
                                  onChange={handleChangeFinalSurety}
                                  letter
                                />
                              </Grid>

                              {isRegistered && (
                                <>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Registration Number"
                                      name="registration_no"
                                      value={
                                        finalSuretyDetails
                                          ?.property_security_value
                                          ?.property_value?.property_data
                                          ?.registration_no
                                      }
                                      size="small"
                                      onChange={handleChangeFinalSurety}
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DateComponent
                                      isLabel
                                      label="Registration Date"
                                      name="registration_date"
                                      value={
                                        finalSuretyDetails
                                          ?.property_security_value
                                          ?.property_value?.property_data
                                          ?.registration_date
                                      }
                                      size="small"
                                      onChange={handleChangeFinalSurety}
                                    />
                                  </Grid>
                                </>
                              )}

                              {isMere && (
                                <>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Document Number"
                                      name="document_no"
                                      value={
                                        finalSuretyDetails
                                          ?.property_security_value
                                          ?.property_value?.property_data
                                          ?.document_no
                                      }
                                      size="small"
                                      onChange={handleChangeFinalSurety}
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DateComponent
                                      isLabel
                                      label="Document Date"
                                      name="document_date"
                                      value={
                                        finalSuretyDetails
                                          ?.property_security_value
                                          ?.property_value?.property_data
                                          ?.document_date
                                      }
                                      size="small"
                                      onChange={handleChangeFinalSurety}
                                    />
                                  </Grid>
                                </>
                              )}

                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Charges"
                                  size="small"
                                  name="no_of_charges"
                                  value={
                                    finalSuretyDetails?.property_security_value
                                      ?.no_of_charges
                                  }
                                  onChange={handleChangeFinalSurety}
                                  number
                                />
                              </Grid>
                              <Grid container pl={2} pt={2} spacing={2}>
                                {finalSuretySetdata.map((guaranty, index) => (
                                  <Grid
                                    container
                                    paddingTop={2}
                                    spacing={2}
                                    key={index}
                                    sx={{
                                      border: "2px solid #31396c",
                                      padding: "10px",
                                      margin: "12px 0px 0px 16px",
                                    }}
                                  >
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <DropDown
                                        isLabel
                                        isSearch
                                        label="Pledged Chit ID"
                                        size="small"
                                        data={getAllChits}
                                        name="pledged_chit_id"
                                        value={guaranty?.pledged_chit_id}
                                        onChange={(e) =>
                                          handleSuretyupdateChange(
                                            index,
                                            "pledged_chit_id",
                                            e.target.value,
                                          )
                                        }
                                      />
                                    </Grid>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <DropDown
                                        isLabel
                                        label="Pledged Lot No"
                                        data={
                                          suretyApplicantOption[index] || []
                                        }
                                        name="pledged_name"
                                        value={guaranty?.pledged_name}
                                        onChange={(e) =>
                                          handleSuretyupdateChange(
                                            index,
                                            "pledged_name",
                                            e.target.value,
                                          )
                                        }
                                        isSearch
                                      />
                                    </Grid>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label="Futured Due"
                                        size="small"
                                        name="pledged_future_due"
                                        value={
                                          finalSuretySetdata?.[index]
                                            ?.pledged_future_due || 0
                                        }
                                        onChange={(e) =>
                                          handleSuretyupdateChange(
                                            index,
                                            "pledged_future_due",
                                            e.target.value,
                                          )
                                        }
                                        number
                                      />
                                    </Grid>
                                  </Grid>
                                ))}
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Final Surety Comment"}
                                  size={"small"}
                                  name={"final_surety_comment"}
                                  value={
                                    finalSuretyDetails?.property_security_value
                                      ?.final_surety_comment
                                  }
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                            </Grid>
                          )}
                        </>
                      )}
                      {finalSuretyDetails?.final_surety_type ===
                        "personal_surety" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Personal / Business Type"}
                              data={local.personalSurety}
                              name={"personal_surety_type"}
                              value={Helpers.transformString(
                                finalSuretyDetails?.personal_surety_type,
                              )}
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                          <Grid container spacing={2} pl={2} pt={2}>
                            {["employee_surety", "business_surety"].includes(
                              finalSuretyDetails?.personal_surety_type,
                            ) ? (
                              <>
                                {finalSuretyDetails?.personal_surety_type ===
                                  "employee_surety" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DropDown
                                      isLabel
                                      label="Employee Type"
                                      data={local.employeeType}
                                      name="employee_type"
                                      value={Helpers.transformString(
                                        JSON.parse(
                                          finalSuretyDetails?.personal_surety_value ||
                                            "{}",
                                        ).employee_type || "",
                                      )}
                                      onChange={handleChangeFinalSurety}
                                    />
                                  </Grid>
                                )}
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Number of Guarantee"
                                    size="small"
                                    name="no_of_guarantee"
                                    value={
                                      JSON.parse(
                                        finalSuretyDetails?.personal_surety_value ||
                                          "{}",
                                      ).no_of_guarantee || ""
                                    }
                                    onChange={handleChangeFinalSurety}
                                    number
                                  />
                                </Grid>
                                <Grid container pl={2} pt={2} spacing={2}>
                                  {finalSuretySetdata?.map(
                                    (guaranty, index) => (
                                      <Grid
                                        container
                                        paddingTop={2}
                                        spacing={2}
                                        key={index}
                                        sx={{
                                          border: "2px solid #31396c",
                                          padding: "10px",
                                          margin: " 12px 0px 0px 16px",
                                        }}
                                      >
                                        <Grid
                                          item
                                          xl={6}
                                          lg={6}
                                          md={6}
                                          sm={12}
                                          xs={12}
                                        >
                                          <InputComponent
                                            isLabel
                                            label="Name"
                                            name={"name"}
                                            value={guaranty.name}
                                            size={"small"}
                                            onChange={(e) =>
                                              handleSuretyupdateChange(
                                                index,
                                                "name",
                                                e.target.value,
                                              )
                                            }
                                          />
                                        </Grid>
                                        {finalSuretyDetails?.personal_surety_type ===
                                          "employee_surety" && (
                                          <>
                                            <Grid
                                              item
                                              xl={6}
                                              lg={6}
                                              md={6}
                                              sm={12}
                                              xs={12}
                                            >
                                              <InputComponent
                                                isLabel
                                                label="Employer Name"
                                                name={"employer_name"}
                                                value={guaranty.employer_name}
                                                size={"small"}
                                                onChange={(e) =>
                                                  handleSuretyupdateChange(
                                                    index,
                                                    "employer_name",
                                                    e.target.value,
                                                  )
                                                }
                                              />
                                            </Grid>
                                            <Grid
                                              item
                                              xl={6}
                                              lg={6}
                                              md={6}
                                              sm={12}
                                              xs={12}
                                            >
                                              <InputComponent
                                                isLabel
                                                label="Net Salary"
                                                value={guaranty.net_salary}
                                                size={"small"}
                                                onChange={(e) =>
                                                  handleSuretyupdateChange(
                                                    index,
                                                    "net_salary",
                                                    e.target.value,
                                                  )
                                                }
                                                number
                                              />
                                            </Grid>
                                            <Grid
                                              item
                                              xl={6}
                                              lg={6}
                                              md={6}
                                              sm={12}
                                              xs={12}
                                            >
                                              <InputComponent
                                                isLabel
                                                label="Monthly Income"
                                                size="small"
                                                value={guaranty.monthly_income}
                                                onChange={(e) =>
                                                  handleSuretyupdateChange(
                                                    index,
                                                    "monthly_income",
                                                    e.target.value,
                                                  )
                                                }
                                                number
                                              />
                                            </Grid>
                                          </>
                                        )}
                                        {finalSuretyDetails?.personal_surety_type ===
                                          "business_surety" && (
                                          <>
                                            <Grid
                                              item
                                              xl={6}
                                              lg={6}
                                              md={6}
                                              sm={12}
                                              xs={12}
                                            >
                                              <InputComponent
                                                isLabel
                                                label="Business Category"
                                                value={
                                                  guaranty.business_category
                                                }
                                                size={"small"}
                                                onChange={(e) =>
                                                  handleSuretyupdateChange(
                                                    index,
                                                    "business_category",
                                                    e.target.value,
                                                  )
                                                }
                                              />
                                            </Grid>
                                            <Grid
                                              item
                                              xl={6}
                                              lg={6}
                                              md={6}
                                              sm={12}
                                              xs={12}
                                            >
                                              <InputComponent
                                                isLabel
                                                label="Business Annual Salary"
                                                value={guaranty.annual_income}
                                                size={"small"}
                                                onChange={(e) =>
                                                  handleSuretyupdateChange(
                                                    index,
                                                    "annual_income",
                                                    e.target.value,
                                                  )
                                                }
                                                number
                                              />
                                            </Grid>
                                          </>
                                        )}
                                        <Grid
                                          item
                                          xl={6}
                                          lg={6}
                                          md={6}
                                          sm={12}
                                          xs={12}
                                        >
                                          <InputComponent
                                            isLabel
                                            label="Phone Number"
                                            value={guaranty?.phone_no}
                                            size={"small"}
                                            onChange={(e) =>
                                              handleSuretyupdateChange(
                                                index,
                                                "phone_no",
                                                e.target.value,
                                              )
                                            }
                                            number
                                            maxLength={10}
                                          />
                                        </Grid>
                                        <Grid
                                          item
                                          xl={6}
                                          lg={6}
                                          md={6}
                                          sm={12}
                                          xs={12}
                                        >
                                          <InputComponent
                                            isLabel
                                            label="Aadhar Number"
                                            value={guaranty.aadhar_no}
                                            size={"small"}
                                            onChange={(e) =>
                                              handleSuretyupdateChange(
                                                index,
                                                "aadhar_no",
                                                e.target.value,
                                              )
                                            }
                                            maxLength={12}
                                            adhar
                                          />
                                        </Grid>
                                        <Grid
                                          item
                                          xl={6}
                                          lg={6}
                                          md={6}
                                          sm={12}
                                          xs={12}
                                        >
                                          <InputComponent
                                            isLabel
                                            label="Address"
                                            value={guaranty.address}
                                            size={"small"}
                                            onChange={(e) =>
                                              handleSuretyupdateChange(
                                                index,
                                                "address",
                                                e.target.value,
                                              )
                                            }
                                          />
                                        </Grid>
                                      </Grid>
                                    ),
                                  )}
                                </Grid>
                                {finalSuretyDetails?.personal_surety_type ===
                                  "business_surety" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DropDown
                                      isLabel
                                      label="Business IT Paper"
                                      name={"is_income_tax_paper"}
                                      value={Helpers.toCapitalize(
                                        isIncomeTax === true
                                          ? "yes"
                                          : isIncomeTax === false
                                            ? "no"
                                            : "",
                                      )}
                                      onChange={handleChangeFinalSurety}
                                      data={local.dropdown}
                                    />
                                  </Grid>
                                )}
                                {finalSuretyDetails?.personal_surety_type ===
                                  "employee_surety" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DropDown
                                      isLabel
                                      label="Salary Slip"
                                      name={"is_salary_slip"}
                                      value={Helpers.toCapitalize(
                                        isSalarySlip === true
                                          ? "yes"
                                          : isSalarySlip === false
                                            ? "no"
                                            : "",
                                      )}
                                      onChange={handleChangeFinalSurety}
                                      data={local.dropdown}
                                    />
                                  </Grid>
                                )}
                              </>
                            ) : null}
                            {(finalSuretyDetails?.personal_surety_type ===
                              "spouse_surety" ||
                              finalSuretyDetails?.personal_surety_type ===
                                "pensioner_surety") && (
                              <Grid
                                item
                                xl={12}
                                lg={12}
                                md={12}
                                sm={12}
                                xs={12}
                              >
                                <TextAreaComponent
                                  isLabel
                                  textAreaLabel={"Address"}
                                  name={"address"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.personal_surety_value ||
                                        "{}",
                                    )?.address || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                            )}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Final Surety Comment"}
                                size={"small"}
                                name={"final_surety_comment"}
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.personal_surety_value ||
                                      "{}",
                                  ).final_surety_comment || ""
                                }
                                onChange={handleChangeFinalSurety}
                              />
                            </Grid>
                          </Grid>
                        </>
                      )}
                      {finalSuretyDetails?.final_surety_type ===
                        "chit_undertaking" && (
                        <>
                          <Grid
                            container
                            spacing={2}
                            p={2}
                            sx={{
                              border: "2px solid #31396c",
                              padding: "10px",
                              margin: " 12px 0px 0px 16px",
                            }}
                          >
                            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                              <h1
                                style={{
                                  fontFamily: "Garet",
                                  fontSize: "1rem",
                                  fontWeight: 600,
                                  color: "#adcbdd",
                                }}
                              >
                                Non Priced & Chit Credit :
                              </h1>
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Chit Id"}
                                name={"chit_id"}
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.chit_undertaking_value ||
                                      "{}",
                                  )?.non_prized_chit?.chit_id || ""
                                }
                                size={"small"}
                                disabled
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Full Name"}
                                name={"full_name"}
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.chit_undertaking_value ||
                                      "{}",
                                  )?.non_prized_chit?.full_name || ""
                                }
                                size={"small"}
                                disabled
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DateComponent
                                label={"Termination Date"}
                                name={"termination_date"}
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.chit_undertaking_value ||
                                      "{}",
                                  ).non_prized_chit?.termination_date || ""
                                }
                                onChange={handleChangeFinalSurety}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Amount"}
                                name={"final_amount"}
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.chit_undertaking_value ||
                                      "{}",
                                  ).non_prized_chit?.chit_credit?.credit_values
                                    ?.Amount || ""
                                }
                                onChange={handleChangeFinalSurety}
                                size={"small"}
                                number
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Dividened"}
                                name={"final_divident"}
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.chit_undertaking_value ||
                                      "{}",
                                  ).non_prized_chit?.chit_credit?.credit_values
                                    ?.Dividened || ""
                                }
                                onChange={handleChangeFinalSurety}
                                size={"small"}
                                number
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Total"}
                                size={"small"}
                                name={"final_total"}
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.chit_undertaking_value ||
                                      "{}",
                                  ).non_prized_chit?.chit_credit?.credit_values
                                    ?.Total || ""
                                }
                                onChange={handleChangeFinalSurety}
                                number
                              />
                            </Grid>
                          </Grid>
                          <Grid
                            container
                            spacing={2}
                            p={2}
                            sx={{
                              border: "2px solid #31396c",
                              padding: "10px",
                              margin: " 12px 0px 0px 16px",
                            }}
                          >
                            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                              <h1
                                style={{
                                  fontFamily: "Garet",
                                  fontSize: "1rem",
                                  fontWeight: 600,
                                  color: "#adcbdd",
                                }}
                              >
                                Priced :
                              </h1>
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label="Number of Charges"
                                size="small"
                                name={"no_of_charges"}
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.chit_undertaking_value ||
                                      "{}",
                                  ).prized_chit?.no_of_charges || ""
                                }
                                onChange={handleChangeFinalSurety}
                                number
                              />
                            </Grid>
                            {finalSuretySetdata.map((guaranty, index) => (
                              <Grid
                                container
                                paddingTop={2}
                                spacing={2}
                                key={index}
                                sx={{
                                  border: "2px solid #31396c",
                                  padding: "10px",
                                  margin: " 12px 0px 0px 16px",
                                }}
                              >
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    isSearch
                                    label={"Chit Id"}
                                    data={getAllChits}
                                    value={guaranty?.chit_id}
                                    onChange={(e) => {
                                      handleSuretyupdateChange(
                                        index,
                                        "chit_id",
                                        e.target.value,
                                      );
                                    }}
                                    onScroll={handleScroll}
                                    loading={loading}
                                    itemsToShow={itemsToShow}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Full Name"}
                                    data={suretyApplicantOption[index] || []}
                                    value={guaranty?.full_name}
                                    onChange={(e) => {
                                      handleSuretyupdateChange(
                                        index,
                                        "full_name",
                                        e.target.value,
                                      );
                                    }}
                                    isSearch
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DateComponent
                                    label={"Termination Date"}
                                    value={guaranty?.termination_date}
                                    onChange={(e) => {
                                      handleSuretyupdateChange(
                                        index,
                                        "termination_date",
                                        e.target.value,
                                      );
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Futur Dues"}
                                    size={"small"}
                                    value={
                                      finalSuretySetdata[index]?.future_dues ||
                                      0
                                    }
                                    onChange={(e) =>
                                      handleSuretyupdateChange(
                                        index,
                                        "future_dues",
                                        e.target.value,
                                      )
                                    }
                                    number
                                    disabled
                                  />
                                </Grid>
                              </Grid>
                            ))}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Final Surety Comment"}
                                size={"small"}
                                name={"final_surety_comment"}
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.chit_undertaking_value ||
                                      "{}",
                                  )?.final_surety_comment || ""
                                }
                                onChange={handleChangeFinalSurety}
                              />
                            </Grid>
                          </Grid>
                        </>
                      )}
                      {finalSuretyDetails?.final_surety_type ===
                        "full_settlement" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Diminution"
                              size="small"
                              name="no_of_diminution"
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.full_settlement_value ||
                                    "{}",
                                )?.no_of_diminution || ""
                              }
                              onChange={handleChangeFinalSurety}
                              number
                            />
                          </Grid>
                          <Grid container pl={2} pt={2} spacing={2}>
                            {finalSuretySetdata?.map((guaranty, index) => (
                              <Grid
                                container
                                paddingTop={2}
                                spacing={2}
                                key={index}
                                sx={{
                                  border: "2px solid #31396c",
                                  padding: "10px",
                                  margin: "12px 0px 0px 16px",
                                }}
                              >
                                {" "}
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    isSearch
                                    label={"Chit Id"}
                                    data={getAllChits}
                                    name={"chit_id"}
                                    value={guaranty.chit_id}
                                    onChange={(e) =>
                                      handleSuretyupdateChange(
                                        index,
                                        "chit_id",
                                        e.target.value,
                                      )
                                    }
                                    onScroll={handleScroll}
                                    loading={loading}
                                    itemsToShow={itemsToShow}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Lot No"}
                                    data={suretyApplicantOption[index] || []}
                                    name={"full_name"}
                                    value={guaranty?.full_name}
                                    onChange={(e) =>
                                      handleSuretyupdateChange(
                                        index,
                                        "full_name",
                                        e.target.value,
                                      )
                                    }
                                    isSearch
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DateComponent
                                    label={"Termination Date"}
                                    name={"termination_date"}
                                    value={guaranty.termination_date}
                                    onChange={(e) => {
                                      handleSuretyupdateChange(
                                        index,
                                        "termination_date",
                                        e.target.value,
                                      );
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Settlement Amount"
                                    size="small"
                                    name={"settlement_amt"}
                                    value={guaranty.settlement_amt}
                                    onChange={(e) => {
                                      handleSuretyupdateChange(
                                        index,
                                        "settlement_amt",
                                        e.target.value,
                                      );
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Future Due "
                                    size="small"
                                    name={"future_dues"}
                                    value={guaranty.future_dues}
                                    onChange={(e) => {
                                      handleSuretyupdateChange(
                                        index,
                                        "future_dues",
                                        e.target.value,
                                      );
                                    }}
                                    number
                                  />
                                </Grid>
                              </Grid>
                            ))}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Final Surety Comment"}
                                size={"small"}
                                name={"final_surety_comment"}
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.full_settlement_value ||
                                      "{}",
                                  )?.final_surety_comment || ""
                                }
                                onChange={handleChangeFinalSurety}
                              />
                            </Grid>
                          </Grid>
                        </>
                      )}
                      {finalSuretyDetails?.final_surety_type ===
                        "final_settlement" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Chit Id"}
                              name={"chit_id"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.final_settlement_value ||
                                    "{}",
                                )?.chit_id || ""
                              }
                              disabled
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Lot No"}
                              name={"lot_no"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.final_settlement_value ||
                                    "{}",
                                )?.lot_no || ""
                              }
                              disabled
                              size={"small"}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Future Due"}
                              size={"small"}
                              name={"future_dues"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.final_settlement_value ||
                                    "{}",
                                )?.future_dues || ""
                              }
                              onChange={handleChangeFinalSurety}
                              number
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              label={"Termination Date"}
                              name="termination_date"
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.final_settlement_value ||
                                    "{}",
                                )?.termination_date || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Remaining Duration"}
                              size={"small"}
                              name={"remaining_duration"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.final_settlement_value ||
                                    "{}",
                                )?.remaining_duration || ""
                              }
                              onChange={handleChangeFinalSurety}
                              number
                            />
                          </Grid>
                          <Grid
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: "1.5rem",
                            }}
                            item
                            xl={6}
                            lg={6}
                            md={6}
                            sm={12}
                            xs={12}
                          >
                            <p
                              style={{
                                fontSize: "14px",
                                color: text_color,
                                fontFamily: font1,
                                fontWeight: 600,
                              }}
                            >
                              Other Settlement
                            </p>
                            <Checkbox
                              checked={
                                !!JSON.parse(
                                  finalSuretyDetails?.final_settlement_value ||
                                    "{}",
                                )?.other_settlement
                              }
                              name={"other_settlement"}
                              onChange={handleChangeFinalSurety}
                              sx={{
                                color: "white",
                                "&.Mui-checked": {
                                  color: "white",
                                },
                                "&:hover": {
                                  backgroundColor: "transparent",
                                },
                              }}
                              disableRipple
                            />
                          </Grid>
                          {JSON.parse(
                            finalSuretyDetails?.final_settlement_value || "{}",
                          )?.other_settlement === true && (
                            <Grid
                              container
                              paddingLeft={2}
                              spacing={2}
                              paddingTop={2}
                            >
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  isSearch
                                  label={"Chit ID"}
                                  name={"other_chit_id"}
                                  data={getAllChits}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.final_settlement_value ||
                                        "{}",
                                    )?.other_chit_id || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label={"Lot No"}
                                  data={applicantOptions}
                                  name={"other_full_name"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.final_settlement_value ||
                                        "{}",
                                    )?.other_full_name || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  isSearch
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Settlement Amount"}
                                  name={"other_settlement_amt"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.final_settlement_value ||
                                        "{}",
                                    )?.other_settlement_amt || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                            </Grid>
                          )}
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Final Surety Comment"}
                              size={"small"}
                              name={"final_surety_comment"}
                              value={
                                JSON.parse(
                                  finalSuretyDetails?.final_settlement_value ||
                                    "{}",
                                )?.final_surety_comment || ""
                              }
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                        </>
                      )}
                      {finalSuretyDetails?.final_surety_type === "others" && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Others"}
                              data={local.otherstype}
                              name={"other_surety_type"}
                              value={Helpers.transformString(
                                finalSuretyDetails?.other_surety_type,
                              )}
                              onChange={handleChangeFinalSurety}
                            />
                          </Grid>
                          {finalSuretyDetails?.other_surety_type ===
                            "bank_guarantee" && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Bank Name"}
                                  name={"bank_name"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.bank_guarantee_value ||
                                        "{}",
                                    )?.bank_name || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  name={"bank_guarantee_no"}
                                  label={"Bank Guarantee Number"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.bank_guarantee_value ||
                                        "{}",
                                    )?.bank_guarantee_no || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Bank Guarantee Amount"}
                                  name={"bank_guarantee_amt"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.bank_guarantee_value ||
                                        "{}",
                                    )?.bank_guarantee_amt || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label={"Issue Date"}
                                  name={"issue_date"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.bank_guarantee_value ||
                                        "{}",
                                    )?.issue_date || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label={"Valid Upto"}
                                  name={"valid_date"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.bank_guarantee_value ||
                                        "{}",
                                    )?.valid_date || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Final Surety Comment"}
                                  size={"small"}
                                  name={"final_surety_comment"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.bank_guarantee_value ||
                                        "{}",
                                    )?.final_surety_comment || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                            </>
                          )}
                          {finalSuretyDetails?.other_surety_type ===
                            "gold_guarantee" && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Total Weight"}
                                  name={"total_weight"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.gold_guarantee_value ||
                                        "{}",
                                    )?.total_weight || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Valuation Amount"}
                                  name={"valuation_amt"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.gold_guarantee_value ||
                                        "{}",
                                    )?.valuation_amt || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Locker Location"}
                                  name={"locker_location"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.gold_guarantee_value ||
                                        "{}",
                                    )?.locker_location || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Number Of Items"}
                                  placeholder="Enter number of items"
                                  name={"no_of_item"}
                                  //
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.gold_guarantee_value ||
                                        "{}",
                                    )?.no_of_item || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              {finalSuretySetdata.map((guaranty, index) => (
                                <Grid
                                  container
                                  paddingTop={2}
                                  spacing={2}
                                  key={index}
                                  sx={{
                                    border: "2px solid #31396c",
                                    padding: "10px",
                                    margin: " 12px 0px 0px 16px",
                                  }}
                                >
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Item Name"
                                      value={guaranty.item_name}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "item_name",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Item Weight"
                                      value={guaranty.item_weight}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "item_weight",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                </Grid>
                              ))}
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Final Surety Comment"}
                                  size={"small"}
                                  name={"final_surety_comment"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.gold_guarantee_value ||
                                        "{}",
                                    )?.final_surety_comment || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                            </>
                          )}
                          {finalSuretyDetails?.other_surety_type ===
                            "sip_guarantee" && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Bank Name"}
                                  name={"bank_name"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.bank_name || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label={"Issued Date"}
                                  name={"issued_date"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.issued_date || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  isLabel
                                  label={"Valid Upto"}
                                  name={"valid_date"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.valid_date || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Prize Amount"}
                                  name={"prize_amount"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.prize_amount || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Guarantee Amount"}
                                  name={"guarantee_amount"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.guarantee_amount || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Guarantee Number"}
                                  name={"guarantee_no"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.guarantee_no || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Split Guarantee"}
                                  placeholder="Enter number of guarantee"
                                  name={"no_of_split_guarantee"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.no_of_split_guarantee || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              {finalSuretySetdata?.map((guaranty, index) => (
                                <Grid
                                  container
                                  paddingTop={2}
                                  spacing={2}
                                  key={index}
                                  sx={{
                                    border: "2px solid #31396c",
                                    padding: "10px",
                                    margin: " 12px 0px 0px 16px",
                                  }}
                                >
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Guarantee Number"
                                      value={guaranty.split_guarantee_no}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "split_guarantee_no",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Amount"
                                      value={guaranty.split_amt}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "split_amt",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Maturity Amount"
                                      value={guaranty.maturity_amt}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "maturity_amt",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DateComponent
                                      label="Date Of Maturity"
                                      value={guaranty.maturity_date}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "maturity_date",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                </Grid>
                              ))}
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Amount Paid to Subscriber"}
                                  name={"amt_paid_to_sub"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.amt_paid_to_sub || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Separate Deposit Amount"}
                                  name={"sep_deposit_amt"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.sep_deposit_amt || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Separate Deposit Number"}
                                  name={"sep_deposit_no"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.sep_deposit_no || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Separate Maturity Amount"}
                                  name={"sep_maturity_amt"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.sep_maturity_amt || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  label="Separate deposite Maturity Date"
                                  name={"sep_deposit_maturity_date"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.sep_deposit_maturity_date || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Intrest Rate"}
                                  name={"interest_rate"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.interest_rate || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                  number
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Final Surety Comment"}
                                  size={"small"}
                                  name={"final_surety_comment"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.sip_guarantee_value ||
                                        "{}",
                                    )?.final_surety_comment || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                            </>
                          )}
                          {finalSuretyDetails?.other_surety_type ===
                            "lic_policy" && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Number Of Policies"}
                                  name={"no_of_policy"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.lic_policy_value ||
                                        "{}",
                                    )?.no_of_policy || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                  size={"small"}
                                />
                              </Grid>
                              {finalSuretySetdata.map((policy, index) => (
                                <Grid
                                  container
                                  paddingTop={2}
                                  spacing={2}
                                  key={index}
                                  sx={{
                                    border: "2px solid #31396c",
                                    padding: "10px",
                                    margin: " 12px 0px 0px 16px",
                                  }}
                                >
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Policy Holder Name"
                                      value={policy.policy_holder_name}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "policy_holder_name",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Policy Number"
                                      value={policy.policy_no}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "policy_no",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Registration Number"
                                      value={policy.policy_registration_no}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "policy_registration_no",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DateComponent
                                      label="Registration Date"
                                      value={policy.registration_date}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "registration_date",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      isLabel
                                      label="Surrounder Value"
                                      value={Number(policy.surrender_value)}
                                      size={"small"}
                                      onChange={(e) =>
                                        handleSuretyupdateChange(
                                          index,
                                          "surrender_value",
                                          e.target.value,
                                        )
                                      }
                                    />
                                  </Grid>
                                </Grid>
                              ))}
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Final Surety Comment"}
                                  size={"small"}
                                  name={"final_surety_comment"}
                                  value={
                                    JSON.parse(
                                      finalSuretyDetails?.lic_policy_value ||
                                        "{}",
                                    )?.final_surety_comment || ""
                                  }
                                  onChange={handleChangeFinalSurety}
                                />
                              </Grid>
                            </>
                          )}
                          {finalSuretyDetails?.other_surety_type ===
                            "own_signature" && (
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Final Surety Comment"}
                                size={"small"}
                                name={"final_surety_comment"}
                                value={
                                  JSON.parse(
                                    finalSuretyDetails?.own_signature_value ||
                                      "{}",
                                  )?.final_surety_comment || ""
                                }
                                onChange={handleChangeFinalSurety}
                              />
                            </Grid>
                          )}
                        </>
                      )}
                    </Grid>
                  ) : null}
                  {selected === "final_payment_surety" && (
                    <>
                      <Grid container spacing={2} px={3} py={2}>
                        <Grid item xl={6} lg={6} md={6} sm={6} xs={6} mt={2}>
                          {role === "General Manager-Payment" &&
                          finalSuretyDetails?.final_surety_approved !== true ? (
                            <SubmitButton
                              onClick={handleDltfinalsurety}
                              text={"Delete"}
                            />
                          ) : role === "Assistant Manager-Payment" ||
                            role === "Associates-Payment" ? (
                            <Box
                              sx={{ float: "left" }}
                              onClick={() => setShowForm(false)}
                            >
                              <SubmitButton text={"Cancel"} />
                            </Box>
                          ) : null}
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={6} xs={6} mt={2}>
                          {role === "General Manager-Payment" &&
                          finalSuretyDetails?.final_surety_approved !== true &&
                          isFinalSuretyAvailable ? (
                            <div
                              style={{
                                display: "flex",
                                gap: "1rem",
                                alignItems: "center",
                                justifyContent: "flex-end",
                              }}
                            >
                              {!finalSuretyDetails?.payment_consent_status && (
                                <Box onClick={openMDModal}>
                                  <SubmitButton
                                    text="Send To MD"
                                    buttonStyle={{ background: bg_color }}
                                  />
                                </Box>
                              )}

                              {finalSuretyDetails?.payment_consent_status ===
                                "Payment Consent Created" && (
                                <SubmitButton
                                  text="Waiting For MD Approval"
                                  buttonStyle={{
                                    background: btn_color,
                                    width: "180px",
                                  }}
                                />
                              )}
                              {finalSuretyDetails?.payment_consent_status ===
                                "Payment Consent Approved" && (
                                <SubmitButton
                                  text="MD Approve Succeeded"
                                  buttonStyle={{
                                    background: success,
                                    width: "180px",
                                  }}
                                />
                              )}
                              {finalSuretyDetails?.payment_consent_status ===
                                "Payment Consent Rejected" && (
                                <SubmitButton
                                  text="Rejected by MD"
                                  buttonStyle={{
                                    background: delete_bg_color,
                                    width: "120px",
                                  }}
                                />
                              )}
                              {finalSuretyDetails?.payment_consent_status !==
                                "Payment Consent Rejected" && (
                                <Box
                                  sx={{ float: "right" }}
                                  onClick={handleFinalSuretyApprove}
                                >
                                  <SubmitButton
                                    text={"Final Approve"}
                                    buttonStyle={{ background: success }}
                                  />
                                </Box>
                              )}
                            </div>
                          ) : local.payment.includes(role) &&
                            !isFinalSuretyAvailable ? (
                            <Box
                              sx={{ float: "right" }}
                              onClick={handleFinalSurtySave}
                            >
                              <SubmitButton
                                text={"Submit"}
                                buttonStyle={{ background: success }}
                              />
                            </Box>
                          ) : [
                              "Assistant Manager-Payment",
                              "Associates-Payment",
                            ].includes(role) && isFinalSuretyAvailable ? (
                            <Box
                              sx={{ float: "right" }}
                              onClick={handleUpdateFinalSurety}
                            >
                              <SubmitButton text={"Update"} />
                            </Box>
                          ) : null}
                        </Grid>
                        {isFinalSuretyAvailable && (
                          <Grid
                            container
                            spacing={2}
                            p={2}
                            sx={{
                              border: "2px solid #31396c",
                              padding: "10px",
                              margin: " 12px 0px 0px 16px",
                            }}
                          >
                            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                              <h1
                                style={{
                                  fontFamily: "Garet",
                                  fontSize: "1rem",
                                  fontWeight: 600,
                                  color: "#adcbdd",
                                }}
                              >
                                Upload Documents :
                              </h1>
                            </Grid>
                            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                              <FileUpload
                                labels={["Document Upload"]}
                                onFileChange={handleFileChange}
                                data={finalsuretyDoc?.document_upload}
                                formType={"final_surety_doc"}
                              />
                            </Grid>
                            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                              <TextAreaComponent
                                isLabel
                                textAreaLabel={"Previous Document Url's"}
                                name={"document_name"}
                                value={documentList}
                                size={"small"}
                                style={{
                                  minHeight: "100px",
                                  height: "auto",
                                }}
                              />
                            </Grid>
                            {[
                              "Assistant Manager-Payment",
                              "Associates-Payment",
                              "General Manager-Payment",
                            ].includes(role) && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <SubmitButton
                                  onClick={handleUploadMultipleDoc}
                                  text={"Submit"}
                                />
                              </Grid>
                            )}
                          </Grid>
                        )}
                      </Grid>
                    </>
                  )}
                  {selected === "md_details" && (
                    <Grid container spacing={2} p={3}>
                      {loadingRedux && <Loader />}
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        <TableComponent
                          heading={dataHeading}
                          rows={[getConsentForm]}
                          loading={loadingRedux}
                          openModal
                          selectedData={(e) => {
                            setSelectedSeries(e);
                            setModalConfig({ open: true, type: "ceo1" });
                          }}
                        />
                      </Grid>
                    </Grid>
                  )}
                  {selected === "document_details" && (
                    <Grid container spacing={2} mt={3}>
                      <Grid item xl={11} lg={11} md={11} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label="Select Documents"
                          data={formLabel}
                          name="documents"
                          value={editSelectedDocuments}
                          onChange={handleDocumentChange}
                          multiple
                          showCheckbox
                        />
                        {/* {error && (
                            <Typography
                              color="error"
                              variant="body2"
                              sx={{ fontWeight: 600, fontFamily: "garet" }}
                            >
                              Please select at least 4 documents.
                            </Typography>
                          )} */}
                      </Grid>
                      <Grid
                        container
                        spacing={2}
                        p={1}
                        mt={3}
                        paddingLeft={"16px"}
                        gap={2}
                      >
                        {formLabel?.map((label) => {
                          const key = label.key;
                          if (editSelectedDocuments.includes(label.name)) {
                            return (
                              <Grid
                                sx={{
                                  display: "flex",
                                  alignItems: "flex-end",
                                  gap: "16px",
                                  justifyContent: "space-between",
                                  marginLeft: "1.5rem",
                                }}
                                xl={12}
                                lg={12}
                                md={12}
                                sm={12}
                                xs={12}
                              >
                                <Grid
                                  item
                                  xl={9}
                                  lg={9}
                                  md={10}
                                  sm={10}
                                  xs={10}
                                  key={key}
                                >
                                  <FileUpload
                                    labels={[label.name]}
                                    data={editApplication}
                                    onFileChange={handleFileChange}
                                    formType={"editDetails"}
                                  />
                                </Grid>
                                {Array.isArray(editApplication?.[label.key]) &&
                                  editApplication?.[label.key]?.length > 0 && (
                                    <Grid
                                      item
                                      xl={2}
                                      lg={2}
                                      md={2}
                                      sm={2}
                                      xs={2}
                                      key={key}
                                    >
                                      <TouchButton
                                        text="View"
                                        onClick={() =>
                                          handlePreview(
                                            editApplication[label.key],
                                          )
                                        }
                                      />
                                    </Grid>
                                  )}
                              </Grid>
                            );
                          }
                          return null;
                        })}
                      </Grid>
                    </Grid>
                  )}
                  {selected === "relieving_details" &&
                    pathname == "/hr/employeelist" && (
                      <div>
                        <Grid
                          container
                          spacing={2}
                          p={1}
                          mt={3}
                          sx={{
                            width: "96%",
                          }}
                        >
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              isLabel
                              label={"Relieving Date"}
                              name={"relieving_date"}
                              size={"small"}
                              value={editApplication?.relieving_date}
                              onChange={handleApplicationEdit}
                              error={Boolean(ErrorMessage.relieving_date)}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Employee Status"}
                              data={empStatus}
                              name={"emp_status"}
                              value={editApplication?.emp_status}
                              onChange={handleApplicationEdit}
                            />
                          </Grid>
                          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                            <TextAreaComponent
                              textAreaLabel={"Relieving Reason"}
                              value={editApplication.relieving_reason}
                              onChange={handleApplicationEdit}
                              name={"relieving_reason"}
                            />
                          </Grid>
                        </Grid>
                      </div>
                    )}
                </>
              )}
              {isOpen && (
                <div
                  style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "rgba(0,0,0,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 1000,
                  }}
                  onClick={closePreviewModel}
                >
                  <div
                    style={{
                      background: "#fff",
                      padding: "10px",
                      borderRadius: "8px",
                      position: "relative",
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FilePreview fileUrl={selectedImage?.[0]} />
                  </div>
                </div>
              )}
              {showPreview && (
                <ModalComponent
                  selectedProp="preview_ledger_docs"
                  title={"Chit Fund Statement"}
                  open={showPreview}
                  onClose={() => setShowPreview(false)}
                  width={"80vw"}
                  height={"80vh"}
                  setShowPreview={setShowPreview}
                  previewPages={previewPages}
                />
              )}
              {modalConfig.open && (
                <ModalComponent
                  selectedProp={
                    modalConfig.type === "pay"
                      ? "PaymentEntryCreation"
                      : ["md", "ceo"].includes(modalConfig.type)
                        ? "ceo_consent_form"
                        : null
                  }
                  title={
                    modalConfig.type === "pay"
                      ? "Payment Entry"
                      : modalConfig.type === "md"
                        ? "Approval Form"
                        : "MD Approval Form"
                  }
                  open={modalConfig.open}
                  key={modalConfig.open ? "open" : "closed"}
                  onClose={handleCloseForm}
                  setShowForm={setShowForm}
                  bankingList={bankingList}
                  width="650px"
                  onSubmit={
                    modalConfig.type === "ceo1"
                      ? handleFormSubmit
                      : modalConfig.type === "pay"
                        ? handlePaySubmit
                        : undefined
                  }
                  selectedData={
                    modalConfig.type === "ceo1"
                      ? selectedSeries
                      : modalConfig.type === "pay"
                        ? editApplication[0]
                        : modalConfig.type === "md"
                          ? [editApplication, showWinnerDetails]
                          : editApplication
                  }
                  label={modalConfig.type === "md" ? "Payment" : "Application"}
                />
              )}
              {isOpened && (
                <div
                  style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "rgba(0,0,0,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 1000,
                  }}
                  onClick={closeModaled}
                >
                  <div
                    style={{
                      background: "#fff",
                      padding: "10px",
                      borderRadius: "2px",
                      position: "relative",
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FilePreview
                      fileUrl={
                        openDocs === "pso_docs"
                          ? editApplication?.rocDetails[0]?.pso_doc?.[0]
                          : editApplication?.rocDetails[0]
                              ?.registration_doc?.[0]
                      }
                    />
                  </div>
                </div>
              )}
              {triggerReconsidertAlert && (
                <SweetAlert
                  title="Kindly Enter the Incorrect Values with Label for Reconsider"
                  icon="error"
                  showConfirmButton={true}
                  confirmButtonText="Confirm"
                  showCancelButton={true}
                  cancelButtonText="Cancel"
                  onConfirm={handleReconsider}
                  onCancel={() => setTriggerReconsiderAlert(false)}
                  trigger={true}
                  input="textarea"
                  inputPlaceholder="Enter Reconsider Reason"
                  inputState={reconsiderInputValue}
                  setInputState={setReconsiderInputValue}
                />
              )}
              {triggerRejectedtAlert && (
                <SweetAlert
                  title="Kindly Enter the Incorrect Values with Label for Reject"
                  icon="error"
                  showConfirmButton={true}
                  confirmButtonText="Confirm"
                  showCancelButton={true}
                  cancelButtonText="Cancel"
                  onConfirm={handleRejected}
                  onCancel={() => setTriggerRejectedtAlert(false)}
                  trigger={true}
                  input="textarea"
                  inputPlaceholder="Enter Reject Reason"
                  inputState={rejectedInputValue}
                  setInputState={setRejectedInputValue}
                />
              )}
              {triggerRequestAlert && (
                <SweetAlert
                  title="Error"
                  text="Your Request send Successfully!"
                  icon="success"
                  showConfirmButton={true}
                  confirmButtonText="OK"
                  customClass={customClass}
                  trigger={true}
                  onConfirm={() => setTriggerRequestAlert(false)}
                />
              )}
              {triggerSuretyAlert && (
                <SweetAlert
                  title="Surety Alert"
                  text="Surety is not eligible for you!"
                  icon="info"
                  showConfirmButton={true}
                  confirmButtonText="OK"
                  customClass={customClass}
                  trigger={true}
                  onConfirm={() => setTriggerSuretyAlert(false)}
                />
              )}
              {triggerErrorAlert && (
                <SweetAlert
                  title="Error"
                  text="This Aadhar number is not in the database!"
                  icon="error"
                  showConfirmButton={true}
                  confirmButtonText="OK"
                  customClass={customClass}
                  trigger={true}
                  onConfirm={() => setTriggerErrorAlert(false)}
                />
              )}
            </Grid>
          </Grid>
          <Grid item xl={7} lg={7} md={7} sm={4} xs={4}>
            {!isAddTaxDetailsOpen &&
              selected !== "auction_basic_details" &&
              selected !== "winner_details" &&
              selected !== "participants_details" &&
              selected !== "special_member_permissions" &&
              selected !== "auction_rejected_tender" && (
                <NavigationButton
                  currentIndex={currentIndex}
                  totalIndex={data?.length}
                  setSelected={setSelected}
                  data={data}
                  validateFields={validateFields}
                  selectedData={selectedData}
                  gridRef={gridRef}
                  isTransfer={isTransfer?.[0]}
                />
              )}
          </Grid>
          <Grid item xl={4.2} lg={4.2} md={4.2} sm={6.7} xs={6.7}>
            {selected !== "group_basic_details" &&
              selected !== "group_deposit_details" &&
              selected !== "personal_details" &&
              selected !== "proposed_surety" &&
              selected !== "family_chit_details" &&
              selected !== "md_details" &&
              selected !== "other_details" &&
              selected !== "address_details" &&
              selected !== "roles&rights" &&
              selected !== "auction_details" &&
              selected !== "collection_details" &&
              selected !== "dues_latest_details" &&
              selected !== "individual_details" &&
              selected !== "individual_latest_details" &&
              selected !== "collecting_details" &&
              selected !== "payment & receipt_records" &&
              selected !== "payment_due_details" &&
              selected !== "payment_track" &&
              selected !== "final_payment_surety" &&
              selected !== "guarantor_details" &&
              selected !== "suit_case_details" &&
              selected !== "case_proceeding_details" &&
              selected !== "auction_basic_details" &&
              selected !== "winner_details" &&
              selected !== "participants_details" &&
              selected !== "auction_rejected_tender" &&
              selected !== "special_member_permissions" &&
              selected !== "payment_paid_detail" &&
              selected !== "payment_paid_track" &&
              selected !== "records" && (
                <>
                  {!isAddTaxDetailsOpen &&
                    (role == "Associates-Development" || "Admin") &&
                    (isTransfer?.[0] ? null : (
                      <TouchButton
                        text={
                          selected === "relieving_details" ||
                          selected === "lawyer_details"
                            ? "Submit"
                            : selected === "auction_intimation_details"
                              ? "Intimation Letter"
                              : selected === "case_document_details"
                                ? "Update"
                                : selected === "group_roc_details"
                                  ? isEditMode && isGroup
                                    ? "Update"
                                    : "Save"
                                  : isEditMode
                                    ? "Update"
                                    : "Save"
                        }
                        onClick={() =>
                          handleConfiguration(configrationText, currentIndex)
                        }
                        style={{ float: "right", marginBottom: "15px" }}
                      />
                    ))}
                </>
              )}
          </Grid>
        </Grid>
      )}
    </>
  );
};

export default ApplicationForm;
