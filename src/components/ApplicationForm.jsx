import { Box, Card, Checkbox, Dialog, Grid, Typography } from "@mui/material";
import React, { useEffect, useState, useMemo, useRef } from "react";
import SideBarTab from "./SideBarTab";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import SubmitButton from "./Buttons/SubmitButton";
import FileUpload from "./FileUpload";
import Helpers from "../utills/Helpers";
import DateComponent from "./DateComponent";
import { useLocation, useParams } from "react-router-dom";
import {
  fetchDynamicResource,
  createDynamicResource,
  getResourceCode,
} from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import {
  background_color,
  font_color,
  text_color,
  success,
  delete_bg_color,
  font1,
} from "../utills/style";
import CheckBoxComponent from "./CheckBoxComponent";
import TextAreaComponent from "./TextAreaComponent";
import Loader from "../components/loader/Loader";
import RangeSlider from "./RangeSlider";
import TimeComponent from "./TimeComponent";
import SweetAlert from "./SweetAlert";
import styled from "styled-components";
import TableComponent from "./TableComponent";
import TouchButton from "./Buttons/TouchButton";
import { instance } from "../utills/instance";
import moment from "moment";
import { GoPlusCircle } from "react-icons/go";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";
import NavigationButton from "./NavigationButton";
import { IoArrowBackCircle } from "react-icons/io5";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import { Button } from "antd";
import local from "../utills/LocalDatabase";
import useValidation from "../middleware/useValidation";

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 0.5rem;
  gap: 1rem;
  font-family: "Garet";
  font-size: 14px;
  font-weight: 600;
  color: rgb(177, 208, 224);
`;

const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const SectionTitle = styled.span`
  font-weight: 600;
  font-size: 1.25rem;
`;

const ContentContainer = styled.div`
  width: 100%;
`;

const ProfileCard = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #575e87;
  padding: 1rem;
`;

const ProfileDetails = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
`;

const ProfileInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-family: "garet";
`;

const ProfileImage = styled.img`
  width: 75px;
  height: 75px;
  border-radius: 50%;
`;

const Age = styled.p`
  margin: 0;
`;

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
  resetBtn,
  closeModal,
  updateApi,
  configrationText,
  branchList,
  back,
  getAllAttribute,
  groupedData,
  updateData,
  employeeList,
  setShowForm,
  getInstallment,
  excessAmount,
}) => {
  const [selected, setSelected] = useState(data[0].name);
  const [sliderValue, setSliderValue] = useState([0, 100]);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [introducerType, setIntroducerType] = useState(null);
  const [isGroupFee, setIsGroupFee] = useState(true);
  const [isTransferFee, setIsTransferFee] = useState(true);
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
  const [selectedDocuments, setSelectedDocuments] = useState([]);
  const [editSelectedDocuments, setEditSelectedDocuments] = useState([]);
  const [getLotList, setGetLotList] = useState([]);
  const [transferdBy, setTransferedBy] = useState(null);
  const [searchValue, setSearchValue] = useState(null);
  const [suretyData, setSuretyData] = useState(null);
  const [triggerSuretyAlert, setTriggerSuretyAlert] = React.useState(false);
  const [triggerErrorAlert, setTriggerErrorAlert] = React.useState(false);
  const [triggerRequestAlert, setTriggerRequestAlert] = React.useState(false);
  const [refCode, setRefCode] = useState(null);
  const [getLotno, setGetLotno] = useState(null);
  const [triggerReconsidertAlert, setTriggerReconsiderAlert] =
    React.useState(false);
  const [triggerRejectedtAlert, setTriggerRejectedtAlert] =
    React.useState(false);
  const [editApplication, setEditApplication] = useState(selectedData);
  const [error, setError] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState({});
  const [editGroupCreation, setEditGroupCreation] = useState(selectedData);
  const [terminationDate, setTerminationDate] = useState("");
  const [firstAuctionDate, setFirstAuctionDate] = useState("");
  const [nextAuctionDate, setNextAuctionDate] = useState("");
  const getAllApplications = useSelector(
    (state) => getResourceCode(state, "getAllApplications")
    // (state) => state.resource.globalStore.getAllApplications
  );
  const loadingRedux = useSelector((state) => state.resource.loading);
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches")
  );
  const { pathname } = useLocation();
  const currentIndex = data.findIndex((item) => item.name === selected);

  const getAllChits = useSelector(
    (state) => getResourceCode(state, "getAllChits")
    // state.resource.globalStore.getAllChits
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
    }
  );
  const [taxData, setTaxData] = useState(latestUpdate || {});
  const [lot, setLOT] = useState(false);
  const [lotList, setLotList] = useState(null);
  const [checked, setChecked] = useState(false);
  const [pricedValue, setPricedValue] = useState(null);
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
    country: "",
    pincode: "",
    mobile_no: "",
    aadhar_no: "",
    // personal_photo: "",
    // driving_license: "",
    // smart_card: "",
    // pan_card: "",
    // signature: "",
    // bank_passbook: "",
    // aadhar_card: "",
    // voter_id: "",
  };
  const [newHrData, setNewHrData] = useState({
    ...defaultQuery,
    ref_amt: "",
    ot_applicable: "",
    emp_rights: "",
    is_active: "",
    created_by: "",
    email: "",
    age: "",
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
    alt_mobile_no: "",
    updated_by: "",
    canvasser_comment: "",
  });

  const [collectionDetails, setCollectionDetails] = useState({
    ins_no: editApplication?.ins_no,
    ins_paid_date: "",
    amount_type: "",
    charge_type: "",
    mode_of_payment: "",
    chit_id: "",
    lot_no: "",
    available_amount: editApplication?.ins_due,
    payment_type: {
      deposit_bank: "",
      source_bank: "",
      "cheque-trans_no": "",
      "cheque-trans_date": "",
    },
    cashier_comment: "",
    cashier_executive: "",
  });

  const [finalPaymentSurety, setFinalPaymentSurety] = useState({
    final_surety_type: "",
    final_undertaking_months: "",
    final_property_type: "",
    final_property_value: "",
    property_doument_holder: "",
    property_reg_number: "",
    property_reg_date: "",
    final_personal_surety: "",
    final_amount: "",
    final_divident: "",
    remaining_duration: "",
    final_total: "",
    settle_amount: "",
    employee_type: "",
    salary_slip:"",
    business_it_paper:"",
    final_surety_attachment: "",
    final_surety_comment: "",
  });

  const handleFinalSurety = (e) => {
    const { name, value } = e.target;

    if (name === "final_surety_type") setFinalSelectedSurity(value);
    if (name === "final_property_type") setFinalPersonalProperty(value);
    if (name === "final_property_value") setSelectedFinalProperties(value);
    if (name === "final_personal_surety") setFinalPersonalSurety(value);

    setFinalPaymentSurety((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFinalSurtySave = () => {
    alert(finalPaymentSurety);
  };

  const isPropertySecurity =
    finalPaymentSurety?.final_surety_type === "property_security";
  const isHouseProperty = [
    "house_property(tiled)",
    "house_property(terraced)",
  ].includes(finalPersonalProperty);
  const isRegistered = [
    "registered_memorandum",
    "registered_security_bond",
  ].includes(finalPaymentSurety?.final_property_value);
  const isMere = ["mere_deposit"].includes(
    finalPaymentSurety?.final_property_value
  );

  useEffect(() => {
    if (numberOfPolicy > 0) {
      const newPolicies = Array.from({ length: numberOfPolicy }, () => ({
        policy_holder_name: "",
        policy_holder_number: "",
        registration_number: "",
        registration_date: "",
        surrounder_value: "",
      }));
      setPolicyData(newPolicies);
    } else {
      setPolicyData([]);
    }
  }, [numberOfPolicy]);

  useEffect(() => {
    if (numberOfSurety > 0 ) {
      const newPolicies = Array.from({ length: numberOfSurety }, () => ({
        name: "",
        phone_number: "",
        employer_name: "",
        address: "",
        aadhar_no: "",
        ...(editApplication?.personal_surety === "employee_surety"
          ? { net_salary: "", employee_annual_income:"" }
          : { business_annual_income: "" }),
      }));
      setSuretysetData(newPolicies);
    } else {
      setSuretysetData([]);
    }
  }, [numberOfSurety, editApplication?.personal_surety]);

  useEffect(() => {
    if (numberOfGuaranty > 0) {
      const newPolicies = Array.from({ length: numberOfGuaranty }, () => ({
        guaranty_number: "",
        amount: "",
        date_of_matured: "",
      }));
      setGuarantyData(newPolicies);
    } else {
      setGuarantyData([]);
    }
  }, [numberOfGuaranty]);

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

  const handleChangeCheck = () => {
    setChecked(!checked);
  };
  const handlePolicyChange = (index, field, value) => {
    setPolicyData((prev) =>
      prev.map((policy, i) =>
        i === index ? { ...policy, [field]: value } : policy
      )
    );
  };
  const handleGuarantyChange = (index, field, value) => {
    setGuarantyData((prev) =>
      prev.map((policy, i) =>
        i === index ? { ...policy, [field]: value } : policy
      )
    );
  };

  const handleSuretysetChange = (index, field, value) => {
    setSuretysetData((prev) =>
      prev.map((policy, i) =>
        i === index ? { ...policy, [field]: value } : policy
      )
    );
  };

  //  const handlePolicySubmit = () => {
  //   const policyDataArray = { GuarantyData: [...GuarantyData] };
  //   console.log(policyDataArray);
  //  }

  const handleCollectionChange = ({ target: { name, value } }) => {
    try {
      if (name.startsWith("payment_type.")) {
        const fieldName = name.split(".")[1];
        setCollectionDetails((prev) => ({
          ...prev,
          payment_type: {
            ...prev.payment_type,
            [fieldName]: value,
          },
        }));
      } else {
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
      }
    } catch (error) {
      console.error("Error in form handling:", error);
    }
  };
  const departmentType = getAllAttribute?.departments?.map((depart) => ({
    id: depart?.id,
    name: depart?.department,
  }));
  const designationType = getAllAttribute?.designations?.map((desc) => ({
    id: desc?.id,
    name: desc?.designation,
  }));
  const employeeRole = getAllAttribute?.emp_roles?.map((emp) => ({
    id: emp?.id,
    name: emp?.emp_role,
  }));
  // useEffect(() => {
  //   getAllProposed();
  // }, []);

  const handleSaveCollection = async () => {
    if (role !== "Cashier-Collection") return;
    const payload = {
      ins_no: collectionDetails.ins_no,
      ins_paid_date: collectionDetails.ins_paid_date,
      amount_type: collectionDetails.amount_type,
      mode_of_payment: collectionDetails.mode_of_payment,
      ...(collectionDetails.amount_type === "charges" && {
        charge_type: collectionDetails.charge_type,
      }),
      ...(["NEFT", "IMPS", "Cheque"].includes(
        collectionDetails.mode_of_payment
      ) && {
        payment_type: {
          deposit_bank: collectionDetails.payment_type.deposit_bank,
          "cheque-trans_no": collectionDetails.payment_type["cheque-trans_no"],
          "cheque-trans_date":
            collectionDetails.payment_type["cheque-trans_date"],
          ...(collectionDetails.mode_of_payment === "Cheque" && {
            source_bank: collectionDetails.payment_type.source_bank,
          }),
        },
      }),
      ...(collectionDetails.mode_of_payment === "Prize Money Adjustment" && {
        chit_id: collectionDetails.chit_id,
        lot_no: collectionDetails.lot_no,
      }),
      available_amount: collectionDetails.available_amount,
      cashier_executive: cashierExecutive,
      cashier_comment: collectionDetails.cashier_comment,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "markInstallmentAsPaid",
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: payload,
        })
      ).unwrap();
      if (response?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({
            resourceType: "getInstallmentsById",
            params: {
              applicant_id: selectedData?.applicant_id,
            },
          })
        );
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllUnpaidDues",
          })
        );
        setCollectionDetails({
          ins_no: "",
          ins_paid_date: "",
          amount_type: "",
          charge_type: "",
          mode_of_payment: "",
          chit_id: "",
          lot_no: "",
          available_amount: "",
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

  const convertToValue = (inputString) => {
    if (inputString) {
      const match = Helpers.convertValue(inputString);
      return Math.round(match * 0.005);
    }
    return 0;
  };

  const handleInputChange = (e) => {
    // if (role === "senior_manager") return;

    const { name, value } = e.target || {};
    const integerFields = [];

    if (name) {
      if (pathname === "/hr") {
        if (name === "marital_status") {
          setSelectedStatus(value);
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
          if (name === "replacement_for_transfer") {
            parsedValue =
              value === "yes" ? true : value === "no" ? false : prev[name];
            setLOT(parsedValue);
          }
          if (name === "employee_name") {
            setRefCode(value);
          }
          if (name === "lot_no") {
            setGetLotno(value);
          }
          if (name === "marital_status") {
            setSelectedStatus(value);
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
      setErrorMessage((prev) => ({
        ...prev,
        [name]: "",
      }));
      if (name === "chit_id") {
        setLotList(value);
        setNewApplicationForm((prev) => ({
          ...prev,
          employee_share: convertToValue(value),
        }));
      }
      if (name === "introducer_type") setSelectedState(value);
    }
  };

  // const handleSuretyChange = (e) => {
  //   // if (role === "senior_manager") return;

  //   const { name, value } = e.target;

  //   if (name === "property_value") {
  //     setSelectedProperties(value);
  //   }
  //   if (name === "surety_type") {
  //     setSelectedSurity(value);
  //     setPricedValue(null);
  //   }
  //   if (name === "property_type") {
  //     setSelectedPersonalProperty(value);
  //   }
  //   if (name === "personal_surety") {
  //     setSelectedPersonalSurety(value);
  //   }
  //   if (name === "surety_chit_id") {
  //     setEditApplication((prev) => ({
  //       ...prev,
  //       surety_lot_no: "",
  //     }));
  //   }

  //   setEditApplication((prev) => ({
  //     ...prev,
  //     [name]: value,
  //   }));

  // };
  const handleSuretyChange = (e) => {
    const { name, value } = e.target;

    if (name === "property_value") setSelectedProperties(value);
    if (name === "surety_type") {
      setSelectedSurity(value);
      setPricedValue(null);
    }
    if (name === "property_type") setSelectedPersonalProperty(value);
    if (name === "personal_surety") setSelectedPersonalSurety(value);

    if (name === "surety_chit_id") {
      setEditApplication((prev) => ({
        ...prev,
        surety_lot_no: "",
      }));
    }

    if (
      [
        "employee_type",
        "annual_salary",
        "no_of_guarantee",
        "surety_address",
      ].includes(name)
    ) {
      setEditApplication((prev) => ({
        ...prev,
        personal_surety_value: {
          ...prev.personal_surety_value,
          [name]: value,
        },
      }));
    } else {
      setEditApplication((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  const cachedData = useMemo(() => getAllChits, []);

  const filteredApplications = getAllApplications?.filter(
    (application) =>
      application.chit_id?.toLowerCase() ===
      editApplication?.surety_chit_id?.toLowerCase()
  );

  const applicantOptions = filteredApplications?.map((application, index) => ({
    id: index,
    name: `${application.lot_no}(${application.full_name})`,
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

  const handleSaveSurety = async () => {
    if (role !== "General Manager-Development" && rights !== "first_approval") {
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
      surety_type: editApplication.surety_type,
      surety_comment: editApplication.surety_comment,
      ...([
        "chit_undertaking",
        "full_settlement",
        "continuous_property",
        "final_settlement",
      ].includes(editApplication.surety_type) && {
        surety_chit_id: editApplication.surety_chit_id,
        surety_future_due: editApplication.surety_future_due,
        surety_lot_no: editApplication.surety_lot_no,
      }),
      ...(editApplication.surety_type === "undertaking" && {
        undertaking_months: editApplication.undertaking_months,
      }),

      ...(editApplication.surety_type === "property_security" && {
        property_type: editApplication.property_type,
        property_value: editApplication.property_value,
      }),
    
      ...(editApplication.surety_type === "personal_surety" && {
        personal_surety_type: editApplication?.personal_surety_type,
        personal_surety_value: {
          surety_address:
            editApplication?.personal_surety_value?.surety_address,

          ...(["employee_surety", "business_surety"].includes(
            editApplication?.personal_surety_type
          )
            ? {
              no_of_guarantee:
                editApplication?.personal_surety_value?.no_of_guarantee,
              annual_salary:
                editApplication?.personal_surety_value?.annual_salary,
            }
            : {}),

          ...(editApplication?.personal_surety_type === "employee_surety"
            ? {
              employee_type:
                editApplication?.personal_surety_value?.employee_type,
            }
            : {}),
        },
      }),

      ...(editApplication.surety_type === "others" && {
        surety_attachment: editApplication.surety_attachment,
        other_surety_type: editApplication.other_surety_type,
      }),
    };

    let finalData = postData;
    let headers = {};

    if (editApplication.surety_type === "others") {
      finalData = Helpers.createFormData(postData);

      headers = {
        "Content-Type": "multipart/form-data",
      };
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: `updateSuretyDetails/${editApplication?.applicant_id}`,
          data: postData,
          header: headers,
        })
      ).unwrap();
      if (response?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" })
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
        })
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" })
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
        })
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" })
        );
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };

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
        })
      );
      if (response?.payload?.data?.status === 200) {
        Swal.fire({
          title: "Success",
          text: "Application Final Approval and Installment updated successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
        setShowForm(false);
        const preAppResponse = await dispatch(
          fetchDynamicResource({
            resourceType: `preApplication`,
            params: {
              applicant_id: selectedData?.applicant_id,
              chit_id: selectedData?.chit_id,
              // replacement_for_transfer: selectedData?.replacement_for_transfer,
            },
          })
        );
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" })
        );
        if (preAppResponse?.payload?.data?.installments?.length > 0) {
          await dispatch(
            fetchDynamicResource({ resourceType: "getAllUnpaidDues" })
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

  const handlePaidFirstApproval = async () => {
    if (role !== "Cashier-Collection") {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const postData = {
      ins_no: editApplication?.ins_no,
      ins_first_approval: true,
      updated_by: role,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "firstInstallmentApproval",
          params: {
            applicant_id: editApplication?.applicant_id,
          },
          data: postData,
        })
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" })
        );
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllPaidInstallments" })
        );
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };

  const handlePaidFinalApproval = async () => {
    if (role !== "Branch Manager-Collection") {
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
      ins_no: editApplication?.ins_no,
      ins_final_approval: true,
      updated_by: role,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "finalInstallmentApproval",
          params: {
            applicant_id: editApplication?.applicant_id,
          },
          data: postData,
        })
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" })
        );
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllPaidInstallments" })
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
        })
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" })
        );
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };

  const handleSubmit = async () => {
    if (
      role !== "Senior Manager-Human Resource" &&
      role !== "Admin" &&
      role !== "Associates-Development" &&
      role !== "General Manager-Human Resource"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }

    const isValid = validationData(
      newHrData,
      [
        "spouse_name",
        "aadhar_no",
        "email",
        "pincode",
        "mobile_no",
        "pan_number",
      ],
      { selectedStatus }
    );

    if (!isValid) return;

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
        })
      );
      if (response.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllEmployees",
          })
        );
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

  const validateFields = (section) => {
    const newErrors = {};

    const commonPersonalFields = [
      "branch",
      "salutation",
      "gender",
      "marital_status",
      "father_name",
      "aadhar_no",
      "full_name",
      ...(selectedStatus && !["unmarried", "divorced"].includes(selectedStatus)
        ? ["spouse_name"]
        : []),
    ];
    const commonAddressFields = [
      "address",
      "state",
      "country",
      "pincode",
      "mobile_no",
      "city",
    ];
    const commonRolesFields = [
      "emp_role",
      "department",
      "designation",
      "emp_rights",
      "pan_number",
      "reporting_manager",
      "password",
      "epf_number",
    ];

    // const requiredFileFields = [
    //   "personal_photo",
    //   "aadhar_card",
    //   "pan_card",
    //   "bank_passbook",
    //   "driving_license",
    //   "voter_id",
    //   "signature",
    //   "smart_card",
    // ];
    const specificPersonalFields =
      pathname === "/hr"
        ? ["email"]
        : pathname === "/development/application"
          ? [
            "other_income",
            "chit_id",
            "smart_card_no",
            "canvasser_comment",
            "occupation",
            "source_income",
            "monthly_income",
          ]
          : [];

    const specificAddressFields =
      pathname === "/development/application"
        ? [
          "email",
          "nominee_relation",
          "nominee_name",
          "nominee_address",
          "introducer_type",
          "nominee_contact",
          ...(introducerType === "employee"
            ? ["employee_name", "employee_share"]
            : []),
          ...(introducerType === "agent"
            ? ["agent_name", "agent_commission"]
            : []),
        ]
        : [];

    // const specificRolesFields = pathname === "/hr" ? [] : [];
    const requiredFields = {
      personal_details: [...commonPersonalFields, ...specificPersonalFields],
      address_details: [...commonAddressFields, ...specificAddressFields],
      "roles&rights": [...commonRolesFields],
      // document_details: requiredFileFields,
      other_details: [...commonAddressFields, ...specificAddressFields],
    };

    const dataToValidate = pathname === "/hr" ? newHrData : newApplicationForm;
    const fieldsToValidate = requiredFields[section] || [];

    fieldsToValidate.forEach((field) => {
      if (!dataToValidate[field]) {
        const formattedField = field
          .replace(/_/g, " ")
          .replace(/([a-z])([A-Z])/g, "$1 $2");
        newErrors[field] = `${formattedField} is required`;
      }
    });
    // if (section === "document_details") {
    //   requiredFileFields.forEach((field) => {
    //     if (!dataToValidate[field] || !dataToValidate[field].name) {
    //       newErrors[field] = `${field.replace(/_/g, " ")} is required`;
    //     }
    //   });
    // }

    const hrPaths = ["/hr", "/hr/employeelist"];
    if (
      (pathname === "/development/application" &&
        selected === "personal_details" &&
        !newApplicationForm?.dob) ||
      (hrPaths.includes(pathname) &&
        selected === "personal_details" &&
        !newHrData?.dob)
    ) {
      newErrors.dob = "Date of Birth is required";
    }

    if (
      (pathname == "/hr" || pathname == "/hr/employeelist") &&
      selected === "roles&rights" &&
      !newHrData?.date_of_joining
    ) {
      newErrors.date_of_joining = "Date of joining is required";
    }
    if (Object.keys(newErrors).length > 0) {
      setErrorMessage(newErrors);
      return false;
    }
    setErrorMessage({});
    return true;
  };
  const handleSelectedSurety = (e) => {
    const input = e.target.value;
    setSearchValue(input);
    if (input.length === 14) {
      const matchedSurety = local.getAllSuretyMembers.find(
        (surety) => surety.aadhar_no === input
      );
      if (matchedSurety) {
        setSuretyData({
          aadhar_no: matchedSurety.aadhar_no,
          member_name: matchedSurety.member_name,
          surety_id: matchedSurety.surety_id,
        });
        if (
          matchedSurety?.surety_id === null ||
          matchedSurety?.surety_id === "" ||
          matchedSurety?.surety_id === undefined
        ) {
          setTriggerSuretyAlert(true);
        }
      } else {
        setSuretyData({ member_name: "", surety_id: "" });
        setTriggerErrorAlert(true);
      }
    } else {
      setSuretyData({ member_name: "", surety_id: "" });
    }
  };
  const getIntroducer = employeeList?.map((e, index) => ({
    id: index + 1,
    name: e.full_name,
  }));
  const getrefCode = employeeList?.find(
    (e) => e.full_name === refCode
  )?.ref_code;

  const isHRPath = pathname === "/hr" || pathname === "/hr/employeelist";

  const formData =
    pathname === "/hr"
      ? newHrData
      : pathname === "/hr/employeelist"
        ? editApplication
        : newApplicationForm;

  const formLabel = isHRPath
    ? local.commonApplicationLabels?.map((label) => label.name)
    : [
      ...local.commonApplicationLabels,
      { id: 9, name: "Passport", key: "passport" },
    ];

  const handleFileChange = (formType, key, file) => {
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

  const { validationData } = useValidation();

  useEffect(() => {
    if (getAllApplications) {
      const chitId = editApplication?.chit_id || lotList;
      const filteredApplications = getAllApplications?.filter(
        (app) => app.chit_id === chitId && app.transfered_member !== true
      );
      setGetLotList(
        filteredApplications?.map((app, index) => ({
          id: index + 1,
          name: app.lot_no,
        }))
      );
      setTransferedBy(
        filteredApplications?.find(
          (app) => app.lot_no === newApplicationForm?.lot_no
        )?.full_name || ""
      );
    }
  }, [
    editApplication,
    getAllApplications,
    lotList,
    newApplicationForm?.lot_no,
  ]);

  const handleSaveApplication = async () => {
    if (
      role !== "Senior Manager-Development" &&
      role !== "General Manager-Development" &&
      role !== "Associates-Development" &&
      role !== "Assistant Manager-Development" &&
      rights !== "first_approval"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const isValidation = validationData(
      newApplicationForm,
      [
        "spouse_name",
        "aadhar_no",
        "smart_card_no",
        "pincode",
        "mobile_no",
        "alt_mobile_no",
        "email",
        "nominee_contact",
      ],
      { selectedStatus }
    );

    if (!isValidation) return;

    const isValid =
      validateFields("personal_details") && validateFields("other_details");

    if (
      !isValid ||
      (Array.isArray(selectedDocuments) && selectedDocuments.length < 4)
    ) {
      toast.error("Fill all mandatory fields and upload at least 4 documents");
      return;
    }

    const postData = {
      ...newApplicationForm,
      ...(lot
        ? {
          lot_no: getLotno,
          transfer_by: transferdBy,
        }
        : {}),
      created_by: role,
      aadhar_no: newApplicationForm.aadhar_no.replace(/\s/g, ""),
      ...(newApplicationForm.introducer_type === "employee"
        ? {
          employee_name: newApplicationForm.employee_name,
          employee_share: newApplicationForm.employee_share,
          ref_code: getrefCode,
        }
        : newApplicationForm.introducer_type === "agent"
          ? {
            agent_name: newApplicationForm.agent_name,
            agent_commission: newApplicationForm.agent_commission,
          }
          : {}),
    };

    const formData = Helpers.createFormData(postData);

    try {
      setLoading(true);
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createApplication",
          data: formData,
          header: {
            "Content-Type": "multipart/form-data",
          },
        })
      );
      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" })
        );
        resetForm();
      }
    } catch (e) {
      let errorMessage =
        "The application with the same Aadhaar Number already exist. Try with another chit";

      if (e.response && e.response.data && e.response.data.message) {
        errorMessage = e.response.data.message;
      } else if (e.message) {
        errorMessage = e.message;
      }
      Swal.fire({
        title: "Warning",
        text: errorMessage,
        icon: "warning",
        confirmButtonText: "Ok",
      });
    }
    setLoading(false);
  };

  const resetForm = () => {
    setSelected(data[0]?.name || "");
    setSelectedDocuments([]);
    setNewApplicationForm({
      ...defaultQuery,
      smart_card_no: "",
      replacement_for_transfer: false,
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
      auction_start_time: editGroupCreation?.auction_start_time,
      auction_end_time: editGroupCreation.auction_end_time,
    };

    try {
      const response = await instance.post(
        `/getSecondAuctionDate?commencement_date=${formatedDate}`,
        payload
      );
      if (response.status === 200) {
        setAllAuctions(response.data);
        setNextAuctionDate(
          new Date(response.data[1]?.auction_date).toISOString()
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

  const handleStartTimeChange = (time) => {
    const actionstart = new Date(time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setEditGroupCreation({
      ...editGroupCreation,
      auction_start_time: actionstart,
    });
    setTimeError("");
  };
  const handleEndTimeChange = (time) => {
    const actionend = new Date(time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setEditGroupCreation({ ...editGroupCreation, auction_end_time: actionend });
    setTimeError("");
  };

  const handleRequestClick = () => {
    setTriggerRequestAlert(true);
  };

  const handleApplicationEdit = (e) => {
    if (role === "Senior Manager-Development") return;

    const { name, value } = e.target;
    const integerFields = [];
    let parsedValue = value;

    if (integerFields.includes(name)) {
      parsedValue = parseInt(value, 10);
    }
    if (name === "chit_id") {
      setLotList(value);
      setEditApplication((prev) => ({
        ...prev,
        chit_id: value,
        employee_share: convertToValue(value),
      }));
    }
    if (name === "employee_name") {
      setRefCode(value);
    }
    if (name === "lot_no") {
      setGetLotno(value);
    }
    if (name === "marital_status") {
      setSelectedStatus(value);
    }
    if (name === "introducer_type") {
      setIntroducerType(value);
    }

    setEditApplication((prevState) => ({
      ...prevState,
      [name]: parsedValue,
    }));
  };

  const handleEditAppUpdate = async () => {
    if (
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
    const postData = {
      ...editApplication,
      ...(lot === true ? { lot_no: getLotno } : {}),
      updated_by: role,
    };

    const formData = Helpers.createFormData(postData);

    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: isHRPath ? "updateEmployee" : "updateApplication",
          data: formData,
          params: {
            applicant_id: !isHRPath ? editApplication?.applicant_id : null,
            emp_id: isHRPath ? editApplication?.emp_id : null,
          },
          header: {
            "Content-Type": "multipart/form-data",
          },
        })
      ).unwrap();
      if (response?.data?.status === 200) {
        setShowForm(false);
        if (!isHRPath) {
          await dispatch(
            fetchDynamicResource({ resourceType: "getAllApplications" })
          );
        } else {
          await dispatch(
            fetchDynamicResource({ resourceType: "getAllEmployees" })
          );
        }
        updateData();
      }
    } catch (e) {
      console.log(e.message);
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
        tax_announcement_date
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
        })
      ).unwrap();
      if (response?.data?.status === 200) {
        closeModal(false);
        await dispatch(
          fetchDynamicResource({
            resourceType: "getGroups",
          })
        );
      } else {
        console.error(
          "Error saving changes:",
          response?.message || "Unknown error"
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
      : null
  );
  const today = dayjs();

  const addTaxDetails = async () => {
    if (role === "Admin") return;
    try {
      const response = await instance.post(
        `addTaxDetails?group_id=${editGroupCreation.group_id}`,
        taxData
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
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        if (response.status === 200) {
          toast.success("ROC details updated successfully..!");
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
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        if (response.status === 200) {
          toast.success("ROC details created successfully !");
          closeModal(false);
          updateApi();
        }
      } catch (error) {
        console.error("Error saving changes:", error);
      }
    }
  };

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

  if (loadingRedux) {
    return (
      <Dialog
        open={true}
        sx={{
          "& .css-yiavyu-MuiBackdrop-root-MuiDialog-backdrop": {
            backgroundColor: "#ffffff4f",
          },
        }}
      >
        <Loader />
      </Dialog>
    );
  }
  const updateAuctionDetails = async () => {
    const payload = {
      auction_date: editGroupCreation?.auction_date,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "updateAuctionDetails",
          params: {
            auction_no: editGroupCreation?.auction_no,
            chit_id: editGroupCreation?.chit_id,
          },
          data: payload,
        })
      );
      if (response?.payload?.data?.status === 200) {
        updateApi();
      }
    } catch (error) {
      console.log("error while updating auctiondate :", error.message);
    }
  };
  return (
    <>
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
                  minHeight: 90,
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
                        value={editGroupCreation.chit_id}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Amount"}
                        size={"small"}
                        value={editGroupCreation.amount}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Total Members"}
                        size={"small"}
                        value={editGroupCreation.groupDetails.member}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Duration"}
                        size={"small"}
                        value={editGroupCreation.groupDetails.duration}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label={"Auction Date"}
                        size={"small"}
                        value={editGroupCreation.auction_date}
                        onChange={(e) => {
                          setEditGroupCreation({
                            ...editGroupCreation,
                            auction_date: e?.target?.value,
                          });
                        }}
                      // disabled
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <TimeComponent
                        timeLabel={"Start time"}
                        value={
                          editGroupCreation.groupDetails.auction_start_time
                        }
                        disabled
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <TimeComponent
                        timeLabel={"End Time"}
                        size={"small"}
                        value={editGroupCreation.groupDetails.auction_end_time}
                        disabled
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Min Bid Amount"}
                        size={"small"}
                        value={editGroupCreation.groupDetails.min_bid_amount}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Max Bid Amount"}
                        size={"small"}
                        value={editGroupCreation.groupDetails.max_bid_amount}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Min Prize Amount"}
                        size={"small"}
                        value={editGroupCreation.groupDetails.max_prize_amount}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Max Prize Amount"}
                        size={"small"}
                        value={editGroupCreation.groupDetails.min_prize_amount}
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
                    />
                  </>
                )}
              {selected === "winner_details" &&
                (pathname === "/auction/future" ||
                  pathname === "/auction/completed") && (
                  <>
                    <TableComponent
                      heading={groupedData?.winner_heading}
                      rows={groupedData?.winner}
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
                      value={editGroupCreation?.amount}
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
                        />
                      </Grid>
                    </Grid>
                  </Grid>

                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label={"Commencement Date"}
                      // format={"DD-MM-YYYY"}
                      name={"commencement_date"}
                      value={editGroupCreation?.commencement_date}
                      onChange={handleCommencement}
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
                </Grid>
              )}
              {selected === "auction_details" && (
                <div>
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <TimeComponent
                        timeLabel={"Auction Start Time"}
                        value={editGroupCreation?.auction_start_time}
                        onChange={handleStartTimeChange}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <TimeComponent
                        timeLabel={"Auction End Time"}
                        value={editGroupCreation?.auction_end_time}
                        onChange={handleEndTimeChange}
                      />
                      {timeError && (
                        <div style={{ color: "red" }}>{timeError}</div>
                      )}
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label={"First Auction Date"}
                        name={"first_auction_date"}
                        disabled
                        value={editGroupCreation?.commencement_date}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label={"Next Auction Date"}
                        name={"next_auction_date"}
                        value={
                          nextAuctionDate
                            ? nextAuctionDate
                            : editGroupCreation?.next_auction_date
                        }
                        onChange={handleNextAuctiondate}
                      />
                    </Grid>
                    <>
                      <RangeSlider
                        onChange={(event, newValue) =>
                          setSliderValue(
                            newValue || editGroupCreation?.bid_range
                          )
                        }
                        sliderValue={sliderValue}
                        rangeLabel={"Bid Range"}
                      />
                    </>
                  </Grid>
                </div>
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
                      value={deposit_date}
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
                      value={maturity_date}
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
                        number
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
                        number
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
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <FileUpload
                        labels={["PSO Document"]}
                        data={rocData}
                        onFileChange={handleFileChange}
                        formType={"roc_file"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <FileUpload
                        labels={["Registration Document"]}
                        data={rocData}
                        onFileChange={handleFileChange}
                        formType={"roc_file"}
                      />
                    </Grid>
                  </Grid>
                </div>
              )}
              <>
                {selected === "payment_due_details" && (
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        isLabel
                        label={"Payment Due Date"}
                        value={editApplication?.due_date}
                        disabled
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Payment Type"}
                        value={editApplication?.payment_type}
                        size={"small"}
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
                        label={"Member Name"}
                        value={editApplication?.member_name}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Ticket No"}
                        value={editApplication?.ticket}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Auction No"}
                        value={editApplication?.auction}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Prized Amount"}
                        value={editApplication?.prized_amount}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Total to Pay Amount"}
                        value={editApplication?.total_pay_amount}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Status"}
                        value={editApplication?.status}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"CEO Comments"}
                        value={editApplication?.cashier_comment}
                        size={"small"}
                      />
                    </Grid>
                    {(role === "Cashier-Collection" ||
                      role === "Branch Manager-Collection") && (
                        <Box
                          sx={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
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
                              text={
                                role === "Cashier-Collection"
                                  ? "Approve"
                                  : role === "Branch Manager-Collection"
                                    ? "Approve"
                                    : null
                              }
                              onClick={
                                role === "Cashier-Collection"
                                  ? handlePaidFirstApproval
                                  : role === "Branch Manager-Collection"
                                    ? handlePaidFinalApproval
                                    : null
                              }
                            />
                          </Box>
                        </Box>
                      )}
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
                      heading={local.paymentTrackHeading}
                      rows={local.paymentTrackData}
                    />
                  </Grid>
                )}
              </>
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
                      {pathname !== "/hr" && (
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
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Replacement for Transfer"}
                            data={local.dropdown}
                            name={"replacement_for_transfer"}
                            value={
                              newApplicationForm.replacement_for_transfer ===
                              false
                                ? "no"
                                : "yes"
                            }
                            onChange={handleInputChange}
                          />
                        </Grid>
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
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Salutation"}
                            name="salutation"
                            data={local.salutation}
                            value={newApplicationForm.salutation}
                            onChange={handleInputChange}
                            error={ErrorMessage.salutation}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Salutation"}
                            name="salutation"
                            data={local.salutation}
                            value={newHrData?.salutation}
                            onChange={handleInputChange}
                            error={ErrorMessage.salutation}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Full Name"}
                            isLabel
                            size={"small"}
                            name={"full_name"}
                            value={newApplicationForm.full_name}
                            onChange={handleInputChange}
                            capital
                            helperText={ErrorMessage.full_name}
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
                            value={newApplicationForm.gender}
                            onChange={handleInputChange}
                            capital={true}
                            error={ErrorMessage.gender}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Marital status"}
                            isSearch
                            data={local.marital_status}
                            name={"marital_status"}
                            value={newApplicationForm.marital_status}
                            onChange={handleInputChange}
                            error={ErrorMessage.marital_status}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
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
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Spouse Name"}
                            isLabel
                            size={"small"}
                            onChange={handleInputChange}
                            value={newApplicationForm.spouse_name}
                            name={"spouse_name"}
                            capital
                            letter
                            partnername
                            disabled={["unmarried", "divorced"]
                              .filter((e) => e === selectedStatus)
                              .includes(selectedStatus)}
                            helperText={ErrorMessage.spouse_name}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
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
                                fontSize: "12px",
                                lineHeight: 1,
                                letterSpacing: 1.5,
                              }}
                            >
                              {ErrorMessage.dob}
                            </span>
                          )}
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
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
                            value={newHrData?.gender}
                            onChange={handleInputChange}
                            capital={true}
                            error={ErrorMessage.gender}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DateComponent
                            label={"Birthday"}
                            name={"dob"}
                            value={newHrData?.dob}
                            onChange={handleInputChange}
                            error={Boolean(ErrorMessage.dob)}
                          />
                          {ErrorMessage.dob && (
                            <span
                              style={{
                                color: "#f3de05",
                                fontSize: "12px",
                                lineHeight: 1,
                                letterSpacing: 1.5,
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
                            value={newHrData?.marital_status}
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
                            value={newHrData?.spouse_name}
                            onChange={handleInputChange}
                            capital
                            letter
                            partnername
                            disabled={["unmarried", "divorced"]
                              .filter((e) => e === selectedStatus)
                              .includes(selectedStatus)}
                            helperText={ErrorMessage.spouse_name}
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
                            adhar={true}
                            helperText={ErrorMessage.aadhar_no}
                            errorText={"Aadhar Card Error"}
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
                            value={newApplicationForm.source_income}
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
                            number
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
                          <InputComponent
                            isLabel
                            label={"State"}
                            size={"small"}
                            name={"state"}
                            value={newApplicationForm.state}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.state}
                            letter
                            capital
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
                            helperText={ErrorMessage.country}
                            capital
                            letter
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
                            helperText={ErrorMessage.email}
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
                            helperText={ErrorMessage.nominee_name}
                            letter
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Nominee Relationship"}
                            size={"small"}
                            data={local.nominee_relationship}
                            name={"nominee_relation"}
                            value={newApplicationForm.nominee_relation}
                            onChange={handleInputChange}
                            error={ErrorMessage.nominee_relation}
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
                            helperText={ErrorMessage.nominee_contact}
                            number
                            maxLength={10}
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
                            error={ErrorMessage.nominee_address}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Introducer Type"}
                            data={local.introducer_type}
                            // onChange={handleChange}
                            name={"introducer_type"}
                            value={newApplicationForm.introducer_type}
                            onChange={handleInputChange}
                            error={ErrorMessage.introducer_type}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          {selectedState === "employee" ? (
                            <DropDown
                              isLabel
                              label={"Employee Name"}
                              data={getIntroducer}
                              isSearch
                              name={"employee_name"}
                              value={newApplicationForm.employee_name}
                              onChange={handleInputChange}
                              error={ErrorMessage.employee_name}
                            />
                          ) : selectedState === "agent" ? (
                            <InputComponent
                              isLabel
                              label={"Agent Name"}
                              size={"small"}
                              name={"agent_name"}
                              value={newApplicationForm.agent_name}
                              onChange={handleInputChange}
                              helperText={ErrorMessage.agent_name}
                              letter
                            />
                          ) : (
                            <InputComponent
                              isLabel
                              label={"Introducer Name"}
                              size={"small"}
                            />
                          )}
                        </Grid>
                      )}
                      {pathname !== "/hr" && selectedState === "employee" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Refferal Code"}
                            size={"small"}
                            name={"ref_code"}
                            value={getrefCode}
                            onChange={handleInputChange}
                            disabled
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && selectedState === "employee" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Employee Share"}
                            size={"small"}
                            name={"employee_share"}
                            value={newApplicationForm.employee_share}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.employee_share}
                            disabled
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr" && selectedState === "agent" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Agent Commission"}
                            size={"small"}
                            name={"agent_commission"}
                            value={newApplicationForm.agent_commission}
                            onChange={handleInputChange}
                            helperText={ErrorMessage.agent_commission}
                            number
                          />
                        </Grid>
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
                          <InputComponent
                            isLabel
                            label={"State"}
                            size={"small"}
                            name={"state"}
                            value={newHrData?.state}
                            onChange={handleInputChange}
                            capital
                            letter
                            edit={!!ErrorMessage.state}
                            helperText={ErrorMessage.state}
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
                            helperText={ErrorMessage.country}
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
                                fontSize: "12px",
                                lineHeight: 1,
                                letterSpacing: 1.5,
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
                            value={newHrData?.emp_rights}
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
                            maxLength={6}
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
                            />
                            <CheckBoxComponent
                              name="ot_applicable"
                              checkLabel="No"
                              checked={newHrData.ot_applicable === "no"}
                              onChange={handleInputChange}
                            />
                          </div>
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

                  {selected === "document_details" && pathname == "/hr" && (
                    <Grid container spacing={2} p={1} mt={3}>
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        <FileUpload
                          labels={formLabel}
                          data={formData}
                          onFileChange={handleFileChange}
                          errorText={ErrorMessage}
                          setErrorMessage={setErrorMessage}
                          formType={"newHrData"}
                        />
                      </Grid>
                    </Grid>
                  )}

                  {selected === "document_details" &&
                    pathname === "/development/application" && (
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
                          />
                          {error && (
                            <Typography
                              color="error"
                              variant="body2"
                              sx={{ fontWeight: 600, fontFamily: "garet" }}
                            >
                              Please select at least 4 documents.
                            </Typography>
                          )}
                        </Grid>
                        <Grid
                          container
                          spacing={2}
                          p={1}
                          mt={3}
                          paddingLeft={"16px"}
                        >
                          {formLabel?.map((label) => {
                            const key = label.key;

                            if (selectedDocuments.includes(label.name)) {
                              return (
                                <Grid
                                  item
                                  xl={11}
                                  lg={11}
                                  md={11}
                                  sm={12}
                                  xs={12}
                                  key={key}
                                >
                                  <FileUpload
                                    labels={[label.name]}
                                    data={newApplicationForm}
                                    onFileChange={handleFileChange}
                                    formType="newApplicationForm"
                                  />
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
                          <DropDown
                            isLabel
                            label={"Chit Id"}
                            name={"chit_id"}
                            value={editApplication?.chit_id}
                            size={"small"}
                            data={getAllChits}
                            onChange={handleApplicationEdit}
                            isSearch
                            onScroll={handleScroll}
                            loading={loading}
                            itemsToShow={itemsToShow}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Replacement For Transfer"}
                            isLabel
                            size={"small"}
                            name={"replacement_for_transfer"}
                            value={
                              editApplication?.replacement_for_transfer ===
                                false ||
                              editApplication?.replacement_for_transfer ===
                                null ||
                              editApplication?.replacement_for_transfer ===
                                undefined
                                ? "no"
                                : "yes"
                            }
                            disabled
                          />
                        </Grid>
                      )}
                      {(editApplication?.replacement_for_transfer === true ||
                        lot) &&
                        pathname !== "/hr/employeelist" && (
                          <>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Lot No"}
                                name="lot_no"
                                size={"small"}
                                value={editApplication?.lot_no}
                                disabled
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
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Salutation"}
                            name="salutation"
                            data={local.salutation}
                            value={editApplication?.salutation}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Salutation"}
                            name="salutation"
                            data={local.salutation}
                            value={editApplication?.salutation}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Full Name"}
                            isLabel
                            size={"small"}
                            name={"full_name"}
                            onChange={handleApplicationEdit}
                            value={editApplication?.full_name}
                            letter
                            capital
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Full Name"}
                            isLabel
                            size={"small"}
                            name={"full_name"}
                            onChange={handleApplicationEdit}
                            value={editApplication?.full_name}
                            letter
                            capital
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Gender"}
                            data={local.gender}
                            name={"gender"}
                            value={editApplication?.gender}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Gender"}
                            data={local.gender}
                            name={"gender"}
                            value={editApplication?.gender}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            label={"Marital status"}
                            isLabel
                            size={"small"}
                            name={"marital_status"}
                            data={local.marital_status}
                            value={editApplication?.marital_status}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            label={"Marital status"}
                            isLabel
                            size={"small"}
                            name={"marital_status"}
                            data={local.marital_status}
                            value={editApplication?.marital_status}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Father's Name"}
                            isLabel
                            size={"small"}
                            name={"father_name"}
                            value={editApplication?.father_name}
                            onChange={handleApplicationEdit}
                            letter
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Father's Name"}
                            isLabel
                            size={"small"}
                            name={"father_name"}
                            value={editApplication?.father_name}
                            onChange={handleApplicationEdit}
                            letter
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Spouse Name"}
                            isLabel
                            size={"small"}
                            value={editApplication?.spouse_name}
                            name={"spouse_name"}
                            capital
                            letter
                            partnername
                            disabled={["unmarried", "divorced"].includes(
                              selectedStatus
                            )}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                                fontSize: "12px",
                                fontFamily: "garet",
                                lineHeight: 1,
                                letterSpacing: 1.5,
                              }}
                            >
                              {ErrorMessage.dob}
                            </span>
                          )}
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Aadhar Card"}
                            isLabel
                            size={"small"}
                            name={"aadhar_no"}
                            value={editApplication?.aadhar_no}
                            onChange={handleApplicationEdit}
                            adhar
                            errorText={"Aadhar Card is not valid. Please"}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Spouse Name"}
                            isLabel
                            size={"small"}
                            value={editApplication?.spouse_name}
                            name={"spouse_name"}
                            capital
                            letter
                            partnername
                            disabled={["unmarried", "divorced"].includes(
                              selectedStatus
                            )}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DateComponent
                            isLabel
                            label={"Date of birth"}
                            name={"dob"}
                            size={"small"}
                            value={editApplication?.dob}
                            onChange={handleApplicationEdit}
                          />
                          {ErrorMessage.dob && (
                            <span
                              style={{
                                color: "#f3de05",
                                fontSize: "12px",
                                fontFamily: "garet",
                                lineHeight: 1,
                                letterSpacing: 1.5,
                              }}
                            >
                              {ErrorMessage.dob}
                            </span>
                          )}
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Aadhar Card"}
                            isLabel
                            size={"small"}
                            name={"aadhar_no"}
                            value={editApplication?.aadhar_no}
                            onChange={handleApplicationEdit}
                            adhar
                            errorText={"Aadhar Card Error"}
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
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            label={"Source Of Income"}
                            isLabel
                            data={local.source_income}
                            size={"small"}
                            value={editApplication?.source_income}
                            name={"source_income"}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Monthly Income"}
                            isLabel
                            size={"small"}
                            value={editApplication?.monthly_income}
                            name={"monthly_income"}
                            number
                            onChange={handleApplicationEdit}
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
                            number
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
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"State"}
                            size={"small"}
                            name={"state"}
                            value={editApplication.state || ""}
                            onChange={handleApplicationEdit}
                            capital
                            letter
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
                            value={editApplication.country || ""}
                            onChange={handleApplicationEdit}
                            capital
                            letter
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
                          />
                        </Grid>
                      )}
                      {pathname == "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Alternative mobile_no"}
                            size={"small"}
                            name={"alter_mobile_no"}
                            value={editApplication?.alter_mobile_no}
                            onChange={handleApplicationEdit}
                            number
                            maxLength={10}
                          />
                        </Grid>
                      )}
                    </Grid>
                  )}
                  {selected === "other_details" && (
                    <Grid container spacing={2} p={3}>
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <TextAreaComponent
                            isLabel
                            textAreaLabel={"Address"}
                            size={"small"}
                            name={"address"}
                            value={editApplication?.address}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"State"}
                            size={"small"}
                            name={"state"}
                            value={editApplication?.state}
                            onChange={handleApplicationEdit}
                            letter
                            capital
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Country"}
                            size={"small"}
                            name={"country"}
                            value={editApplication?.country}
                            onChange={handleApplicationEdit}
                            capital
                            letter
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                          />
                        </Grid>
                      )}

                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Alternative mobile_no"}
                            size={"small"}
                            name={"alt_mobile_no"}
                            value={editApplication?.alt_mobile_no}
                            onChange={handleApplicationEdit}
                            number
                            maxLength={10}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"First Approval"}
                            name={"appFirstApproval"}
                            size={"small"}
                            value={
                              editApplication?.appFirstApproval ? "Yes" : "No"
                            }
                            disabled
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Final Approval"}
                            size={"small"}
                            data={local.dropdown}
                            name={"appFinalApproval"}
                            value={
                              editApplication?.appFinalApproval ? "yes" : "no"
                            }
                            disabled
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"FirstIns Paid"}
                            size={"small"}
                            name={"isFirstInsPaid"}
                            value={
                              editApplication?.isFirstInsPaid ? "Yes" : "No"
                            }
                            disabled
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            label={"Updated By"}
                            isLabel
                            size={"small"}
                            value={editApplication?.updated_by}
                            name={"updated_by"}
                            disabled
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Nominee Relationship"}
                            size={"small"}
                            name={"nominee_relation"}
                            data={local.nominee_relationship}
                            value={editApplication?.nominee_relation}
                            onChange={handleApplicationEdit}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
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
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Introducer Type"}
                            name={"introducer_type"}
                            size={"small"}
                            data={local.introducer_type}
                            value={editApplication?.introducer_type}
                            onChange={handleApplicationEdit}
                            disabled={true}
                          />
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          {editApplication?.introducer_type === "employee" ? (
                            <InputComponent
                              isLabel
                              label="Employee Name"
                              name="employee_name"
                              data={getIntroducer}
                              size={"small"}
                              value={editApplication?.employee_name || ""}
                              onChange={handleApplicationEdit}
                              disabled
                              helperText={ErrorMessage.employee_name}
                            />
                          ) : editApplication?.introducer_type === "agent" ? (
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
                          ) : (
                            <InputComponent
                              isLabel
                              label="Introducer Name"
                              size="small"
                              value=""
                              disabled
                            />
                          )}
                        </Grid>
                      )}
                      {pathname !== "/hr/employeelist" &&
                        editApplication?.introducer_type === "employee" && (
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
                        )}
                      {pathname !== "/hr/employeelist" &&
                        editApplication?.introducer_type === "employee" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Employee Share"}
                              size={"small"}
                              name={"employee_share"}
                              value={editApplication?.employee_share}
                              onChange={handleApplicationEdit}
                              number
                              disabled
                              helperText={ErrorMessage.employee_share}
                            />
                          </Grid>
                        )}
                      {pathname !== "/hr/employeelist" &&
                        editApplication?.introducer_type === "agent" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Agent Commission"}
                              size={"small"}
                              name={"agent_commission"}
                              value={editApplication?.agent_commission}
                              onChange={handleApplicationEdit}
                              disabled
                              helperText={ErrorMessage.agent_commission}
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
                            label={"Reporting Manager"}
                            data={getIntroducer}
                            name={"reporting_manager"}
                            value={editApplication.reporting_manager}
                            onChange={handleInputChange}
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
                            value={editApplication.emp_rights}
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
                            maxLength={6}
                            number
                            // letter
                            value={editApplication?.password}
                            onChange={handleApplicationEdit}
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
                            />
                            <CheckBoxComponent
                              name="ot_applicable"
                              checkLabel="No"
                              checked={editApplication.ot_applicable === "no"}
                              onChange={handleApplicationEdit}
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
                      {(role === "Senior Manager-Development" ||
                        role === "General Manager-Development") && (
                        <Box
                          sx={{
                            display: "flex",
                            width: "100%",
                            justifyContent: "flex-end",
                            paddingInlineEnd: "3rem",
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: "2rem",
                            }}
                          >
                            <Button
                              variant="contained"
                              color="primary"
                              size="small"
                              onClick={handlePaymentSurety}
                            >
                              Add Payment Surety
                            </Button>
                          </Box>
                        </Box>
                      )}
                      {(role === "Senior Manager-Development" ||
                        role === "General Manager-Development") &&
                        paymentSurety && (
                          <Grid container spacing={2} p={3}>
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
                              {(finalSelectedSurity === "undertaking" ||
                                finalPaymentSurety?.surety_type ===
                                  "undertaking") && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"No. of Months"}
                                    size={"small"}
                                    name={"final_undertaking_months"}
                                    value={
                                      finalPaymentSurety.final_undertaking_months
                                    }
                                    onChange={handleFinalSurety}
                                    number
                                  />
                                </Grid>
                              )}
                              {(finalSelectedSurity === "property_security" ||
                                finalPaymentSurety?.surety_type ===
                                  "property_security") && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Property Type"}
                                    data={local.finalSecurityDrop}
                                    name={"final_property_type"}
                                    value={
                                      finalPaymentSurety?.final_property_type
                                    }
                                    onChange={handleFinalSurety}
                                  />
                                </Grid>
                              )}
                              {(local.finalSecurity.includes(
                                finalPersonalProperty
                              ) ||
                                local.finalSecurity.includes(
                                  finalPaymentSurety?.final_property_type
                                )) &&
                                finalPaymentSurety?.final_surety_type ===
                                  "property_security" && (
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
                                        name="final_property_value"
                                        value="registered_security_bond"
                                        checked={
                                          finalPaymentSurety?.property_value ===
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
                                        name="final_property_value"
                                        value="mere_deposit"
                                        checked={
                                          finalPaymentSurety?.property_value ===
                                            "mere_deposit" ||
                                          selectedfinalProperties ===
                                            "mere_deposit"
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
                                        name="final_property_value"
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
                              {isPropertySecurity &&
                                isRegistered &&
                                isHouseProperty && (
                                  <Grid
                                    container
                                    paddingLeft={"1rem"}
                                    paddingTop={"1rem"}
                                    spacing={2}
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
                                        label={"Document Holder"}
                                        name={"property_doument_holder"}
                                        value={
                                          finalPaymentSurety?.property_doument_holder
                                        }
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
                                      <InputComponent
                                        isLabel
                                        label={"Registration Number"}
                                        name={"property_reg_number"}
                                        value={
                                          finalPaymentSurety.property_reg_number
                                        }
                                        size={"small"}
                                        onChange={handleSuretyChange}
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
                                      <DateComponent
                                        isLabel
                                        label={"Registration Date"}
                                        name={"property_reg_date"}
                                        value={
                                          finalPaymentSurety.property_reg_date
                                        }
                                        size={"small"}
                                        onChange={handleSuretyChange}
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
                                        label="Charges"
                                        size="small"
                                        name="no_of_guarantee"
                                        value={numberOfSurety}
                                        onChange={(e) =>
                                          setNumberOfSurety(
                                            parseInt(e.target.value, 10) || 0
                                          )
                                        }
                                        number
                                      />
                                    </Grid>
                                    {/* {checked && ( */}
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
                                              label={"Pledged ChitID"}
                                              size={"small"}
                                              data={getAllChits}
                                              onChange={handleSuretyChange}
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
                                              label="Lot No"
                                              value={guaranty.lot_no}
                                              size={"small"}
                                              onChange={(e) =>
                                                handleSuretysetChange(
                                                  index,
                                                  "lot_no",
                                                  e.target.value
                                                )
                                              }
                                              // isLabel
                                              // label={"Lot No"}
                                              // size={"small"}
                                              // onChange={handleSuretyChange}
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
                                              onChange={handleSuretyChange}
                                            />
                                          </Grid>
                                        </Grid>
                                      ))}
                                    </Grid>
                                    {/* )} */}
                                  </Grid>
                                )}
                              {isPropertySecurity &&
                                isHouseProperty &&
                                isMere && (
                                  <Grid
                                    container
                                    paddingLeft={"1rem"}
                                    paddingTop={"1rem"}
                                    spacing={2}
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
                                        label={"Document Holder"}
                                        size={"small"}
                                        onChange={handleSuretyChange}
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
                                        label={"Document Number"}
                                        size={"small"}
                                        onChange={handleSuretyChange}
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
                                      <DateComponent
                                        isLabel
                                        label={"Document Date"}
                                        size={"small"}
                                        onChange={handleSuretyChange}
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
                                        label="Charges"
                                        size="small"
                                        name="no_of_guarantee"
                                        value={numberOfSurety}
                                        onChange={(e) =>
                                          setNumberOfSurety(
                                            parseInt(e.target.value, 10) || 0
                                          )
                                        }
                                        number
                                      />
                                    </Grid>
                                    {/* {checked && ( */}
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
                                          label={"Pledged ChitID"}
                                          data={getAllChits}
                                          name={"surety_chit_id"}
                                          value={
                                            editApplication?.surety_chit_id
                                          }
                                          onChange={handleSuretyChange}
                                          isSearch
                                          onScroll={handleScroll}
                                          loading={loading}
                                          itemsToShow={itemsToShow}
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
                                          label={"Lot No"}
                                          data={applicantOptions}
                                          name={"surety_lot_no"}
                                          value={editApplication?.surety_lot_no}
                                          onChange={handleSuretyChange}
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
                                              onChange={handleSuretyChange}
                                            />
                                          </Grid>
                                        </Grid>
                                      ))}
                                    </Grid>
                                    {/* )} */}
                                  </Grid>
                                )}
                               {finalSelectedSurity === "personal_surety" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Personal / Business Type"}
                                    data={local.personalSurety}
                                    name={"final_personal_surety"}
                                    value={
                                      finalPaymentSurety?.final_personal_surety
                                    }
                                    onChange={handleFinalSurety}
                                  />
                                </Grid>
                              )}
                              {finalSelectedSurity === "personal_surety" && (
                                <Grid container spacing={2} pl={2} pt={2}>
                                  {[
                                    "employee_surety",
                                    "business_surety",
                                  ].includes(finalPersonalSurety) ? (
                                    <>
                                      {finalPersonalSurety ===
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
                                            value={
                                              finalPaymentSurety?.employee_type
                                            }
                                            onChange={handleFinalSurety}
                                          />
                                        </Grid>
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
                                          label="Number of Guarantee"
                                          size="small"
                                          name="no_of_guarantee"
                                          value={numberOfSurety}
                                          onChange={(e) =>
                                            setNumberOfSurety(
                                              parseInt(e.target.value, 10) || 0
                                            )
                                          }
                                          number
                                        />
                                      </Grid>
                                      <Grid container pl={2} pt={2} spacing={2}>
                                        {SuretysetData.map(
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
                                                  value={
                                                    guaranty.name
                                                  }
                                                  size={"small"}
                                                  onChange={(e) =>
                                                    handleSuretysetChange(
                                                      index,
                                                      "name",
                                                      e.target.value
                                                    )
                                                  }
                                                />
                                              </Grid>
                                              {finalPersonalSurety ===
                                                "employee_surety" && (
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
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </Grid>
                                              )}
                                              {finalPersonalSurety ===
                                                "business_surety" && (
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
                                                    value={
                                                      guaranty.business_annual_income
                                                    }
                                                    size={"small"}
                                                    onChange={(e) =>
                                                      handleSuretysetChange(
                                                        index,
                                                        "business_annual_income",
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </Grid>
                                              )}
                                              {finalPersonalSurety ===
                                                "employee_surety" && (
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
                                                    label="Member Annual Income"
                                                    size="small"
                                                    value={
                                                      guaranty.member_annual_income
                                                    }
                                                    onChange={(e) =>
                                                      handleSuretysetChange(
                                                        index,
                                                        "member_annual_income",
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </Grid>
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
                                                  value={guaranty.phone_number}
                                                  size={"small"}
                                                  onChange={(e) =>
                                                    handleSuretysetChange(
                                                      index,
                                                      "phone_number",
                                                      e.target.value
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
                                                  label="Aadhar Number"
                                                  value={guaranty.aadhar_no}
                                                  size={"small"}
                                                  onChange={(e) =>
                                                    handleSuretysetChange(
                                                      index,
                                                      "aadhar_no",
                                                      e.target.value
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
                                                  label="Address"
                                                  value={guaranty.address}
                                                  size={"small"}
                                                  onChange={(e) =>
                                                    handleSuretysetChange(
                                                      index,
                                                      "address",
                                                      e.target.value
                                                    )
                                                  }
                                                />
                                              </Grid>
                                            </Grid>
                                          )
                                        )}
                                      </Grid>
                                      {finalPersonalSurety ===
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
                                            name={"business_it_paper"}
                                            value={finalPaymentSurety.business_it_paper}
                                            data={local.dropdown}
                                            onChange={handleFinalSurety}
                                          />
                                        </Grid>
                                      )}
                                      {finalPersonalSurety ===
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
                                            name={"salary_slip"}
                                            value={finalPaymentSurety.salary_slip}
                                            data={local.dropdown}
                                            onChange={handleFinalSurety}
                                          />
                                        </Grid>
                                      )}
                                    </>
                                  ) : null}
                                </Grid>
                              )}
                              {finalSelectedSurity === "others"  && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Others"}
                                    data={local.otherstype}
                                    name={"other_surety_type"}
                                    value={editApplication?.other_surety_type}
                                    onChange={handleSuretyChange}
                                  />
                                </Grid>
                              )}
                              {finalSelectedSurity === "others" &&
                                editApplication?.other_surety_type ===
                                  "bank_guarantee" && (
                                  <Grid
                                    container
                                    paddingLeft={2}
                                    spacing={2}
                                    paddingTop={2}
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
                                        name={"bank_name"}
                                        isLabel
                                        label={"Bank Name"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        name={"bank_guarantee_number"}
                                        isLabel
                                        label={"Bank Guarantee Number"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        name={"bank_guarantee_amout"}
                                        isLabel
                                        label={"Bank Guarantee Amount"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        name={"issue_date"}
                                        isLabel
                                        label={"Issue Date"}
                                        onChange={handleSuretyChange}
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
                                        name={"valid_upto"}
                                        isLabel
                                        label={"Valid Upto"}
                                        onChange={handleSuretyChange}
                                      />
                                    </Grid>
                                  </Grid>
                                )}
                              {finalSelectedSurity === "others" &&
                                editApplication?.other_surety_type ===
                                  "gold_guarantee" && (
                                  <Grid
                                    container
                                    paddingLeft={2}
                                    spacing={2}
                                    paddingTop={2}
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
                                        label={"Item Name"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        label={"Item Weight"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        label={"Item Details"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        label={"Valuation Amount"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        label={"Locker Location"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
                                      />
                                    </Grid>
                                  </Grid>
                                )}
                              {finalSelectedSurity === "others" &&
                                editApplication?.other_surety_type ===
                                  "sip_guarantee" && (
                                  <Grid
                                    container
                                    paddingLeft={2}
                                    spacing={2}
                                    paddingTop={2}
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
                                        label={"Bank Name"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        label={"Issued Date"}
                                        onChange={handleSuretyChange}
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
                                        label={"Valid Upto"}
                                        onChange={handleSuretyChange}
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
                                        label={"Prize Amount"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        label={"Guarantee Amount"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        label={"Guarantee Number"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
                                        number
                                      />
                                    </Grid>
                                    <Grid
                                      item
                                      xl={12}
                                      lg={12}
                                      md={12}
                                      sm={12}
                                      xs={12}
                                    >
                                      <InputComponent
                                        isLabel
                                        label={"Split Guarantee"}
                                        placeholder="Enter number of guarantee"
                                        value={numberOfGuaranty || ""}
                                        onChange={(e) =>
                                          setNumberOfGuaranty(
                                            parseInt(e.target.value, 10) || 0
                                          )
                                        }
                                        size={"small"}
                                      />
                                    </Grid>
                                    {GuarantyData.map((guaranty, index) => (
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
                                            value={guaranty.guaranty_number}
                                            size={"small"}
                                            onChange={(e) =>
                                              handleGuarantyChange(
                                                index,
                                                "guaranty_number",
                                                e.target.value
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
                                            value={guaranty.amount}
                                            size={"small"}
                                            onChange={(e) =>
                                              handleGuarantyChange(
                                                index,
                                                "amount",
                                                e.target.value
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
                                            value={guaranty.amount}
                                            size={"small"}
                                            onChange={(e) =>
                                              handleGuarantyChange(
                                                index,
                                                "amount",
                                                e.target.value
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
                                            value={guaranty.date_of_matured}
                                            onChange={(e) =>
                                              handleGuarantyChange(
                                                index,
                                                "date_of_matured",
                                                e.target.value
                                              )
                                            }
                                          />
                                        </Grid>
                                      </Grid>
                                    ))}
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
                                        label={"Amount Paid to Subscriber"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        label={"Separate Deposit Amount"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        label={"Separate Deposit Number"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        label={"Separate Maturity Amount"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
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
                                        label="Separate deposite Maturity Date"
                                        // value={}
                                        onChange={handleGuarantyChange}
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
                                        label={"Intrest Rate"}
                                        onChange={handleSuretyChange}
                                        size={"small"}
                                        number
                                      />
                                    </Grid>
                                  </Grid>
                                )}
                              {finalSelectedSurity === "others" &&
                                editApplication?.other_surety_type ===
                                  "lic_policy" && (
                                  <Grid
                                    container
                                    paddingLeft={2}
                                    spacing={2}
                                    paddingTop={2}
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
                                        label={"Bank Name"}
                                        placeholder="Enter number of policies"
                                        value={numberOfPolicy || ""}
                                        onChange={(e) =>
                                          setNumberOfPolicy(
                                            parseInt(e.target.value, 10) || 0
                                          )
                                        }
                                        size={"small"}
                                      />
                                    </Grid>
                                    {policyData.map((policy, index) => (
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
                                              handlePolicyChange(
                                                index,
                                                "policy_holder_name",
                                                e.target.value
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
                                            value={policy.policy_holder_number}
                                            size={"small"}
                                            onChange={(e) =>
                                              handlePolicyChange(
                                                index,
                                                "policy_holder_number",
                                                e.target.value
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
                                            value={policy.registration_number}
                                            size={"small"}
                                            onChange={(e) =>
                                              handlePolicyChange(
                                                index,
                                                "registration_number",
                                                e.target.value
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
                                              handlePolicyChange(
                                                index,
                                                "registration_date",
                                                e.target.value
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
                                            value={policy.surrounder_value}
                                            size={"small"}
                                            onChange={(e) =>
                                              handlePolicyChange(
                                                index,
                                                "surrounder_value",
                                                e.target.value
                                              )
                                            }
                                          />
                                        </Grid>
                                      </Grid>
                                    ))}
                                  </Grid>
                                )}
                              {[
                                "chit_undertaking",
                                "full_settlement",
                                "continuous_property",
                                "final_settlement",
                              ].includes(finalSelectedSurity) && (
                                <Grid
                                  container
                                  spacing={2}
                                  sx={{
                                    paddingTop: "16px",
                                    paddingLeft: "16px",
                                  }}
                                >
                                  {finalSelectedSurity === "chit_undertaking" && (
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
                                          label={"Priced Type"}
                                          data={local.pricedType}
                                          value={pricedValue}
                                          onChange={(e) =>
                                            setPricedValue(e.target.value)
                                          }
                                        />
                                      </Grid>
                                    )}
                                  {pricedValue === "Priced" && (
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
                                        label="Number of Charges"
                                        size="small"
                                        value={numberOfGuaranty || ""}
                                        onChange={(e) =>
                                          setNumberOfGuaranty(
                                            parseInt(e.target.value, 10) || 0
                                          )
                                        }
                                      />
                                    </Grid>
                                  )}
                                  {GuarantyData.map((guaranty, index) => (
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
                                          label={"Chit Id"}
                                          data={getAllChits}
                                          name={"surety_chit_id"}
                                          value={
                                            editApplication?.surety_chit_id
                                          }
                                          onChange={handleSuretyChange}
                                          isSearch
                                          onScroll={handleScroll}
                                          loading={loading}
                                          itemsToShow={itemsToShow}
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
                                          label={"Lot No"}
                                          data={applicantOptions}
                                          name={"surety_lot_no"}
                                          value={editApplication?.surety_lot_no}
                                          onChange={handleSuretyChange}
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
                                        <DateComponent
                                          label={"Termination Date"}
                                          name={"termination_date"}
                                          onChange={handleSuretyChange}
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
                                          label={"Future Due"}
                                          size={"small"}
                                          name={"surety_future_due"}
                                          value={
                                            editApplication?.surety_future_due
                                          }
                                          onChange={handleSuretyChange}
                                          number
                                        />
                                      </Grid>
                                    </Grid>
                                  ))}
 
                                  {pricedValue !== "Priced" &&
                                    finalSelectedSurity !==
                                      "continuous_property" &&
                                      finalSelectedSurity !== "full_settlement" &&
                                    editApplication?.surety_type !==
                                      "continuous_property" && (
                                      <>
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
                                            label={"Chit Id"}
                                            data={getAllChits}
                                            name={"surety_chit_id"}
                                            value={
                                              editApplication?.surety_chit_id
                                            }
                                            onChange={handleSuretyChange}
                                            isSearch
                                            onScroll={handleScroll}
                                            loading={loading}
                                            itemsToShow={itemsToShow}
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
                                            label={"Lot No"}
                                            data={applicantOptions}
                                            name={"surety_lot_no"}
                                            value={
                                              editApplication?.surety_lot_no
                                            }
                                            onChange={handleSuretyChange}
                                            isSearch
                                          />
                                        </Grid>
                                      </>
                                    )}
                                     {finalSelectedSurity === "full_settlement" && (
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
                                                label="Dementation"
                                                size="small"
                                                name="no_of_guarantee"
                                                value={numberOfSurety}
                                                onChange={(e) =>
                                                  setNumberOfSurety(
                                                    parseInt(
                                                      e.target.value,
                                                      10
                                                    ) || 0
                                                  )
                                                }
                                                number
                                              />
                                            </Grid>
                                             <Grid
                                             container
                                             pl={2}
                                             pt={2}
                                             spacing={2}
                                           >
                                             {SuretysetData.map(
                                               (guaranty, index) => (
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
                                                 > <Grid
                                                 item
                                                 xl={6}
                                                 lg={6}
                                                 md={6}
                                                 sm={12}
                                                 xs={12}
                                               >
                                                 <DropDown
                                                   isLabel
                                                   label={"Chit Id"}
                                                   data={getAllChits}
                                                   name={"surety_chit_id"}
                                                   value={
                                                     editApplication?.surety_chit_id
                                                   }
                                                   onChange={handleSuretyChange}
                                                   isSearch
                                                   onScroll={handleScroll}
                                                   loading={loading}
                                                   itemsToShow={itemsToShow}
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
                                                   label={"Lot No"}
                                                   data={applicantOptions}
                                                   name={"surety_lot_no"}
                                                   value={
                                                     editApplication?.surety_lot_no
                                                   }
                                                   onChange={handleSuretyChange}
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
                                                     <DateComponent
                                                       label={"Termination Date"}
                                                       name={"termination_date"}
                                                       onChange={
                                                         handleSuretyChange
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
                                                           label="Settlement Amount"
                                                           size="small"
                                                           name={"settle_amount"}
                                                           value={finalPaymentSurety.settle_amount}
                                                           onChange={
                                                             handleFinalSurety
                                                           }
                                                         />
                                                      </Grid>
                                                   {(pricedValue !== "Non-Priced" &&
                                                     pricedValue !== "Priced" ) && (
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
                                                           label={"Futur Due"}
                                                           size={"small"}
                                                           name={
                                                             "surety_future_due"
                                                           }
                                                           value={
                                                             editApplication?.surety_future_due
                                                           }
                                                           onChange={
                                                             handleSuretyChange
                                                           }
                                                           number
                                                         />
                                                       </Grid>
                                                     )}
                                                 </Grid>
                                               )
                                             )}
                                           </Grid>
                                           </>
                                          )}
                                  {(pricedValue === "Non-Priced" && finalSelectedSurity == "chit_undertaking") && (
                                    <Grid
                                      container
                                      spacing={2}
                                      sx={{
                                        border: "2px solid #31396c",
                                        margin: " 12px 0px 0px 16px",
                                        padding: "10px",
                                      }}
                                    >
                                      <Grid
                                        item
                                        xl={12}
                                        lg={12}
                                        md={12}
                                        sm={12}
                                        xs={12}
                                      >
                                        <h1
                                          style={{
                                            fontFamily: "Garet",
                                            fontSize: "1rem",
                                            fontWeight: 600,
                                            color: "#adcbdd",
                                          }}
                                        >
                                          Chit Credit :{" "}
                                        </h1>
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
                                          label={"Amount"}
                                          name={"final_amount"}
                                          value={finalPaymentSurety.final_amount}
                                          size={"small"}
                                          onChange={handleFinalSurety}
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
                                          label={"Divident"}
                                          name={"final_divident"}
                                          value={finalPaymentSurety.final_divident}
                                          size={"small"}
                                          onChange={handleFinalSurety}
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
                                          label={"Total"}
                                          size={"small"}
                                          name={"final_total"}
                                          value={finalPaymentSurety.final_total}
                                          onChange={handleFinalSurety}
                                          number
                                        />
                                      </Grid>
                                    </Grid>
                                  )}
                                  {(["final_settlement","chit_undertaking"].includes(finalSelectedSurity) && pricedValue !== "Priced") && (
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
                                          label={"Future Due"}
                                          size={"small"}
                                          name={"surety_future_due"}
                                          value={
                                            editApplication?.surety_future_due
                                          }
                                          onChange={handleSuretyChange}
                                          number
                                        />
                                      </Grid>
                                    )}
                                  {finalSelectedSurity === "final_settlement" && (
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
                                            label={"Remaining Duration"}
                                            size={"small"}
                                            name={"remaining_duration"}
                                            value={
                                              finalPaymentSurety.remaining_duration
                                            }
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
                                            checked={checked}
                                            onChange={handleChangeCheck}
                                            checkLabel={""}
                                            size={"medium"}
                                          />
                                        </Grid>
                                        {checked && (
                                          <Grid
                                            container
                                            paddingLeft={2}
                                            spacing={2}
                                            paddingTop={2}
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
                                                label={"Chit ID"}
                                                size={"small"}
                                                data={getAllChits}
                                                onChange={handleSuretyChange}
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
                                                label={"Lot No"}
                                                data={applicantOptions}
                                                name={"surety_lot_no"}
                                                value={
                                                  editApplication?.surety_lot_no
                                                }
                                                onChange={handleSuretyChange}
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
                                                label={"Settlement Amount"}
                                                size={"small"}
                                                onChange={handleFinalSurety}
                                              />
                                            </Grid>
                                          </Grid>
                                        )}
                                        {finalSelectedSurity ===
                                      "final_settlement" && (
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
                                          label="Charges"
                                          size="small"
                                          value={numberoffinalSurety}
                                          onChange={(e) =>
                                            setNumberOfFinalSurety(
                                              parseInt(e.target.value, 10) || 0
                                            )
                                          }
                                          number
                                        />
                                      </Grid>
                                      <Grid container pl={2} pt={2} spacing={2}>
                                    {SuretyfinalData.map((guaranty, index) => (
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
                                          label={"Chit Id"}
                                          data={getAllChits}
                                          name={"surety_chit_id"}
                                          value={
                                            editApplication?.surety_chit_id
                                          }
                                          onChange={handleSuretyChange}
                                          isSearch
                                          onScroll={handleScroll}
                                          loading={loading}
                                          itemsToShow={itemsToShow}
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
                                            label={"Lot No"}
                                            data={applicantOptions}
                                            name={"surety_lot_no"}
                                            value={
                                              editApplication?.surety_lot_no
                                            }
                                            onChange={handleSuretyChange}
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
                                            label={"Future Due"}
                                            size={"small"}
                                            onChange={handleSuretyChange}
                                          />
                                        </Grid>
                                      </Grid>
                                    ))}
                                   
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
                                           name="property_value"
                                           value="security_bond_reg"
                                           checked={
                                             editApplication?.property_value ===
                                               "security_bond_reg" ||
                                             selectedProperties ===
                                               "security_bond_reg"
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
                                           name="property_value"
                                           value="m.deposit"
                                           checked={
                                             editApplication?.property_value ===
                                               "m.deposit" ||
                                             selectedProperties === "m.deposit"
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
                                           name="property_value"
                                           value="memorandum_reg"
                                           checked={
                                             editApplication?.property_value ===
                                               "memorandum_reg" ||
                                             selectedProperties ===
                                               "memorandum_reg"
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
                                           Memorandum Registration
                                         </p>
                                       </Grid>
                                     </Grid>
                                      </>
                                    )}
                                      </>
                                    )}
                                </Grid>
                              )}
                              <Grid
                                item
                                xl={12}
                                lg={12}
                                md={12}
                                sm={12}
                                xs={12}
                              >
                                <FileUpload
                                  labels={["Surety Attachment"]}
                                  //  newHrData={newHrData}
                                  onFileChange={handleFileChange}
                                  data={editApplication}
                                />
                              </Grid>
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
                                  textAreaLabel={"Comments"}
                                  name={"surety_comment"}
                                  value={editApplication?.surety_comment}
                                  onChange={handleSuretyChange}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid
                                item
                                xl={12}
                                lg={12}
                                md={12}
                                sm={12}
                                xs={12}
                              >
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
                                    {role === "General Manager-Development" ? (
                                      <Box
                                        sx={{ float: "left" }}
                                        // onClick={() =>
                                        //   setTriggerRejectedtAlert(true)
                                        // }
                                      >
                                        <SubmitButton text={"Delete"} />
                                      </Box>
                                    ) : role ===
                                        "Assistant Manager-Development" ||
                                      role === "Associates-Development" ? (
                                      <Box
                                        sx={{ float: "left" }}
                                        // onClick={() =>
                                        //   setTriggerReconsiderAlert(true)
                                        // }
                                      >
                                        <SubmitButton text={"Cancel"} />
                                      </Box>
                                    ) : role ===
                                      "General Manager-Development" ? (
                                      <Box
                                        sx={{ float: "left" }}
                                        onClick={() => setShowForm(false)}
                                      >
                                        <SubmitButton text={"Cancel"} />
                                      </Box>
                                    ) : role === "Associates-Development" ? (
                                      <Box
                                        sx={{ float: "left" }}
                                        onClick={() => setShowForm(false)}
                                      >
                                        <SubmitButton text={"Cancel"} />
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
                                    {role === "Senior Manager-Development" ? (
                                      <Box
                                        sx={{ float: "right" }}
                                        onClick={handleFinalApproval}
                                      >
                                        <SubmitButton
                                          text={"Final Approve"}
                                          buttonStyle={{ background: success }}
                                        />
                                      </Box>
                                    ) : role ===
                                        "Assistant Manager-Development" ||
                                      role === "Associates-Development" ? (
                                      <Box
                                        sx={{ float: "right" }}
                                        onClick={handleFirstApproval}
                                      >
                                        <SubmitButton
                                          text={"Submit"}
                                          buttonStyle={{ background: success }}
                                        />
                                      </Box>
                                    ) : role === "Associates-Development" ? (
                                      <Box
                                        sx={{ float: "right" }}
                                        onClick={handleSaveSurety}
                                      >
                                        <SubmitButton text={"Submit"} />
                                      </Box>
                                    ) : role === "Associates-Development" ? (
                                      <Box sx={{ float: "right" }}>
                                        <SubmitButton text={"Submit"} />
                                      </Box>
                                    ) : null}
                                  </Grid>
                                </Grid>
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
                                    selectedData?.app_final_approval ==
                                      false ? (
                                      <Box
                                        sx={{ float: "left" }}
                                        onClick={() =>
                                          setTriggerRejectedtAlert(true)
                                        }
                                      >
                                        <SubmitButton text={"Rejected"} />
                                      </Box>
                                    ) : role ===
                                        "General Manager-Development" &&
                                      selectedData?.surety_type !== null &&
                                      selectedData?.app_first_approval ==
                                        false ? (
                                      <Box
                                        sx={{ float: "left" }}
                                        onClick={() =>
                                          setTriggerReconsiderAlert(true)
                                        }
                                      >
                                        <SubmitButton text={"Reconsider"} />
                                      </Box>
                                    ) : role ===
                                        "General Manager-Development" &&
                                      selectedData?.surety_type == null ? (
                                      <Box
                                        sx={{ float: "left" }}
                                        onClick={() => setShowForm(false)}
                                      >
                                        <SubmitButton text={"Cancel"} />
                                      </Box>
                                    ) : role === "Associates-Development" ? (
                                      <Box
                                        sx={{ float: "left" }}
                                        onClick={() => setShowForm(false)}
                                      >
                                        <SubmitButton text={"Cancel"} />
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
                                    selectedData?.app_final_approval ==
                                      false ? (
                                      <Box
                                        sx={{ float: "right" }}
                                        onClick={handleFinalApproval}
                                      >
                                        <SubmitButton
                                          text={"Approve"}
                                          buttonStyle={{ background: success }}
                                        />
                                      </Box>
                                    ) : role ===
                                        "General Manager-Development" &&
                                      selectedData?.surety_type !== null &&
                                      selectedData?.app_first_approval ==
                                        false ? (
                                      <Box
                                        sx={{ float: "right" }}
                                        onClick={handleFirstApproval}
                                      >
                                        <SubmitButton
                                          text={"Approve"}
                                          buttonStyle={{ background: success }}
                                        />
                                      </Box>
                                    ) : role === "Associates-Development" &&
                                      selectedData?.surety_type == null ? (
                                      <Box
                                        sx={{ float: "right" }}
                                        onClick={handleSaveSurety}
                                      >
                                        <SubmitButton text={"Submit"} />
                                      </Box>
                                    ) : role === "Associates-Development" ? (
                                      <Box sx={{ float: "right" }}>
                                        <SubmitButton text={"Submit"} />
                                      </Box>
                                    ) : null}
                                  </Grid>
                                </Grid>
                              )}
                            </Grid>
                          </Grid>
                        )}
                      <Grid container spacing={2} p={3}>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Surety Type"}
                            data={local.surety_type}
                            name={"surety_type"}
                            value={editApplication?.surety_type}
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
                                value={editApplication?.property_type}
                                onChange={handleSuretyChange}
                              />
                            </Grid>
                          )}
                        {(PropertySecurity.includes(selectedPersonalProperty) ||
                          PropertySecurity.includes(
                            editApplication?.property_type
                          )) &&
                          editApplication?.surety_type ===
                          "property_security" && (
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
                                value={editApplication?.other_surety_type}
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
                                label={"Personal / Business Typse"}
                                data={local.personalSurety}
                                name={"personal_surety_type"}
                                value={editApplication?.personal_surety_type}
                                onChange={handleSuretyChange}
                              />
                            </Grid>
                          )}
                        {(selectedSurity === "personal_surety" ||
                          editApplication?.surety_type ===
                          "personal_surety") && (
                            <Grid container spacing={2} pl={2} py={2}>
                              {["employee_surety"].includes(
                                selectedPersonalSurety
                              ) ||
                                ["employee_surety"].includes(
                                  editApplication?.personal_surety_type
                                ) ? (
                                <>
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <DropDown
                                      isLabel
                                      label="Employee Type"
                                      data={local.employeeType}
                                      name="employee_type"
                                      value={
                                        editApplication?.personal_surety_value
                                          ?.employee_type
                                      }
                                      onChange={handleSuretyChange}
                                    />
                                  </Grid>
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <InputComponent
                                      isLabel
                                      label="Annual Salary"
                                      size="small"
                                      name="annual_salary"
                                      value={
                                        editApplication?.personal_surety_value
                                          ?.annual_salary
                                      }
                                      onChange={handleSuretyChange}
                                      number
                                    />
                                  </Grid>
                                </>
                              ) : null}

                              {["business_surety"].includes(
                                selectedPersonalSurety
                              ) ||
                                ["business_surety"].includes(
                                  editApplication?.personal_surety_type
                                ) ? (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="Annual Income"
                                    size="small"
                                    name="annual_salary"
                                    value={
                                      editApplication?.personal_surety_value
                                        ?.annual_salary
                                    }
                                    onChange={handleSuretyChange}
                                    number
                                  />
                                </Grid>
                              ) : null}

                              {["employee_surety", "business_surety"].includes(
                                selectedPersonalSurety
                              ) ||
                                ["employee_surety", "business_surety"].includes(
                                  editApplication?.personal_surety_type
                                ) ? (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label="No of Guarantee"
                                    size="small"
                                    name="no_of_guarantee"
                                    value={
                                      editApplication?.personal_surety_value
                                        ?.no_of_guarantee
                                    }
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
                                  value={
                                    editApplication?.personal_surety_value
                                      ?.surety_address
                                  }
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
                                <DropDown
                                  isLabel
                                  label={"Chit Id"}
                                  data={getAllChits}
                                  name={"surety_chit_id"}
                                  value={editApplication?.surety_chit_id}
                                  onChange={handleSuretyChange}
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
                                  name={"surety_lot_no"}
                                  value={editApplication?.surety_lot_no}
                                  onChange={handleSuretyChange}
                                  isSearch
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Future Due"}
                                  size={"small"}
                                  name={"surety_future_due"}
                                  value={editApplication?.surety_future_due}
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
                                  selectedData?.app_final_approval ==
                                  false ? (
                                  <Box
                                    sx={{ float: "left" }}
                                    onClick={() =>
                                      setTriggerRejectedtAlert(true)
                                    }
                                  >
                                    <SubmitButton text={"Reject"} />
                                  </Box>
                                ) : role ===
                                  "General Manager-Development" &&
                                  selectedData?.surety_type !== null &&
                                  selectedData?.app_first_approval ==
                                  false ? (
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
                                  selectedData?.app_final_approval ==
                                  false ? (
                                  <Box
                                    sx={{ float: "right" }}
                                    onClick={handleFinalApproval}
                                  >
                                    <SubmitButton
                                      text={"Final Approve"}
                                      buttonStyle={{ background: success }}
                                    />
                                  </Box>
                                ) : role ===
                                  "General Manager-Development" &&
                                  selectedData?.surety_type !== null &&
                                  selectedData?.app_first_approval ==
                                  false ? (
                                  <Box
                                    sx={{ float: "right" }}
                                    onClick={handleFirstApproval}
                                  >
                                    <SubmitButton
                                      text={"First Approve"}
                                      buttonStyle={{ background: success }}
                                    />
                                  </Box>
                                ) : role === "General Manager-Development" &&
                                  selectedData?.surety_type == null ? (
                                  <Box
                                    sx={{ float: "right" }}
                                    onClick={handleSaveSurety}
                                  >
                                    <SubmitButton text={"Submit"} />
                                  </Box>
                               ) : role === "General Manager-Development" &&
                               selectedData?.surety_type == null ? (
                               <Box
                                 sx={{ float: "right" }}
                                 onClick={handleSaveSurety}
                               >
                                 <SubmitButton text={"Update"} />
                               </Box>
                                ) : null}
                              </Grid>
                            </Grid>
                          )}
                        </Grid>
                      
                    </Grid>
                  )}
                  {selected === "final_payment_surety" && (
                    <Grid container spacing={2} p={3}>
                      {/* {role === "Senior Manager-Development" && ( */}
                      <Box
                        sx={{
                          display: "flex",
                          width: "100%",
                          justifyContent: "flex-end",
                          paddingInlineEnd: "3rem",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "2rem",
                          }}
                        >
                          {/* <TouchButton
                              variant="contained"
                              success
                              size="small"
                              onClick={handlePaymentSurety}
                              text={"Add Payment Surety"}
                            /> */}
                        </Box>
                      </Box>
                      {/* )} */}
                      {/* {role === "Senior Manager-Development" && ( */}
                      <Grid container spacing={2} p={3}>
                        <Grid container spacing={2} p={3}>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Surety Type"}
                              data={local.surety_type}
                              name={"surety_type"}
                              value={editApplication?.surety_type}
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
                                  data={local.finalSecurityDrop}
                                  name={"property_type"}
                                  value={editApplication?.property_type}
                                  onChange={handleSuretyChange}
                                />
                              </Grid>
                            )}
                          {(local.finalSecurity.includes(
                            selectedPersonalProperty
                          ) ||
                            local.finalSecurity.includes(
                              editApplication?.property_type
                            )) &&
                            editApplication?.surety_type ===
                            "property_security" && (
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
                                    fontFamily: "Garet",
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
                              </Grid>
                            )}
                          {editApplication?.surety_type ===
                            "property_security" &&
                            selectedPersonalProperty?.includes(
                              "house_property"
                            ) &&
                            [
                              "registered_memorandum",
                              "registered_security_bond",
                            ].includes(editApplication?.property_value) && (
                              <Grid
                                container
                                paddingLeft={"1rem"}
                                paddingTop={"1rem"}
                                spacing={2}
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
                                    label={"Document Holder"}
                                    size={"small"}
                                    onChange={handleSuretyChange}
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
                                    label={"Registration Number"}
                                    size={"small"}
                                    onChange={handleSuretyChange}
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
                                  <DateComponent
                                    isLabel
                                    label={"Registration Date"}
                                    size={"small"}
                                    onChange={handleSuretyChange}
                                  />
                                </Grid>
                                <Grid
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    margin: "1.5rem",
                                  }}
                                  item
                                  xl={6}
                                  lg={6}
                                  md={6}
                                  sm={12}
                                  xs={12}
                                >
                                  <CheckBoxComponent
                                    checked={checked}
                                    onChange={handleChangeCheck}
                                    checkLabel={"Charges"}
                                    size={"medium"}
                                  />
                                </Grid>
                                {checked && (
                                  <Grid
                                    container
                                    paddingLeft={2}
                                    spacing={2}
                                    paddingTop={2}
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
                                        label={"Pledged ChitID"}
                                        size={"small"}
                                        data={getAllChits}
                                        onChange={handleSuretyChange}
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
                                        label={"Lot No"}
                                        size={"small"}
                                        onChange={handleSuretyChange}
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
                                        label={"Future Due"}
                                        size={"small"}
                                        onChange={handleSuretyChange}
                                      />
                                    </Grid>
                                  </Grid>
                                )}
                              </Grid>
                            )}
                          {editApplication?.surety_type ===
                            "property_security" &&
                            selectedPersonalProperty?.includes(
                              "house_property"
                            ) &&
                            ["mere_deposit"].includes(
                              editApplication?.property_value
                            ) && (
                              <Grid
                                container
                                paddingLeft={"1rem"}
                                paddingTop={"1rem"}
                                spacing={2}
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
                                    label={"Document Holder"}
                                    size={"small"}
                                    onChange={handleSuretyChange}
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
                                    label={"Document Number"}
                                    size={"small"}
                                    onChange={handleSuretyChange}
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
                                  <DateComponent
                                    isLabel
                                    label={"Document Date"}
                                    size={"small"}
                                    onChange={handleSuretyChange}
                                  />
                                </Grid>
                                <Grid
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    margin: "1.5rem",
                                  }}
                                  item
                                  xl={6}
                                  lg={6}
                                  md={6}
                                  sm={12}
                                  xs={12}
                                >
                                  <CheckBoxComponent
                                    checked={checked}
                                    onChange={handleChangeCheck}
                                    checkLabel={"Charges"}
                                    size={"medium"}
                                  />
                                </Grid>
                                {checked && (
                                  <Grid
                                    container
                                    paddingLeft={2}
                                    spacing={2}
                                    paddingTop={2}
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
                                        label={"Pledged ChitID"}
                                        size={"small"}
                                        data={getAllChits}
                                        onChange={handleSuretyChange}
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
                                        label={"Lot No"}
                                        size={"small"}
                                        onChange={handleSuretyChange}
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
                                        label={"Future Due"}
                                        size={"small"}
                                        onChange={handleSuretyChange}
                                      />
                                    </Grid>
                                  </Grid>
                                )}
                              </Grid>
                            )}
                          {(selectedSurity === "undertaking" ||
                            editApplication?.surety_type ===
                            "undertaking") && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"No. of Months"}
                                  size={"small"}
                                  name={"undertaking_months"}
                                  value={editApplication?.undertaking_months}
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
                                  value={editApplication?.other_surety_type}
                                  onChange={handleSuretyChange}
                                />
                              </Grid>
                            )}
                          {selectedSurity === "others" &&
                            editApplication?.other_surety_type ===
                            "bank_guarantee" && (
                              <Grid
                                container
                                paddingLeft={2}
                                spacing={2}
                                paddingTop={2}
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
                                    name={"bank_name"}
                                    isLabel
                                    label={"Bank Name"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    name={"bank_guarantee_number"}
                                    isLabel
                                    label={"Bank Guarantee Number"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    name={"bank_guarantee_amout"}
                                    isLabel
                                    label={"Bank Guarantee Amount"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    name={"issue_date"}
                                    isLabel
                                    label={"Issue Date"}
                                    onChange={handleSuretyChange}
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
                                    name={"valid_upto"}
                                    isLabel
                                    label={"Valid Upto"}
                                    onChange={handleSuretyChange}
                                  />
                                </Grid>
                              </Grid>
                            )}
                          {selectedSurity === "others" &&
                            editApplication?.other_surety_type ===
                            "gold_guarantee" && (
                              <Grid
                                container
                                paddingLeft={2}
                                spacing={2}
                                paddingTop={2}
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
                                    label={"Item Name"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    label={"Item Weight"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    label={"Item Details"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    label={"Valuation Amount"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    label={"Locker Location"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
                                  />
                                </Grid>
                              </Grid>
                            )}
                          {selectedSurity === "others" &&
                            editApplication?.other_surety_type ===
                            "sip_guarantee" && (
                              <Grid
                                container
                                paddingLeft={2}
                                spacing={2}
                                paddingTop={2}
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
                                    label={"Bank Name"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    label={"Issued Date"}
                                    onChange={handleSuretyChange}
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
                                    label={"Valid Upto"}
                                    onChange={handleSuretyChange}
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
                                    label={"Prize Amount"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    label={"Guarantee Amount"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    label={"Guarantee Number"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
                                    number
                                  />
                                </Grid>
                                <Grid
                                  item
                                  xl={12}
                                  lg={12}
                                  md={12}
                                  sm={12}
                                  xs={12}
                                >
                                  <InputComponent
                                    isLabel
                                    label={"Split Guarantee"}
                                    placeholder="Enter number of guarantee"
                                    value={numberOfGuaranty || ""}
                                    onChange={(e) =>
                                      setNumberOfGuaranty(
                                        parseInt(e.target.value, 10) || 0
                                      )
                                    }
                                    size={"small"}
                                  />
                                </Grid>
                                {GuarantyData.map((guaranty, index) => (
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
                                        value={guaranty.guaranty_number}
                                        size={"small"}
                                        onChange={(e) =>
                                          handleGuarantyChange(
                                            index,
                                            "guaranty_number",
                                            e.target.value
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
                                        value={guaranty.amount}
                                        size={"small"}
                                        onChange={(e) =>
                                          handleGuarantyChange(
                                            index,
                                            "amount",
                                            e.target.value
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
                                        value={guaranty.date_of_matured}
                                        onChange={(e) =>
                                          handleGuarantyChange(
                                            index,
                                            "date_of_matured",
                                            e.target.value
                                          )
                                        }
                                      />
                                    </Grid>
                                  </Grid>
                                ))}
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
                                    label={"Amount Paid to Used"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    label={"Separate Deposit Amount"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    label={"Separate Deposit Number"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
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
                                    label={"Intrest Rate"}
                                    onChange={handleSuretyChange}
                                    size={"small"}
                                    number
                                  />
                                </Grid>
                              </Grid>
                            )}
                          {selectedSurity === "others" &&
                            editApplication?.other_surety_type ===
                            "lic_policy" && (
                              <Grid
                                container
                                paddingLeft={2}
                                spacing={2}
                                paddingTop={2}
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
                                    label={"Bank Name"}
                                    placeholder="Enter number of policies"
                                    value={numberOfPolicy || ""}
                                    onChange={(e) =>
                                      setNumberOfPolicy(
                                        parseInt(e.target.value, 10) || 0
                                      )
                                    }
                                    size={"small"}
                                  />
                                </Grid>
                                {policyData.map((policy, index) => (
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
                                          handlePolicyChange(
                                            index,
                                            "policy_holder_name",
                                            e.target.value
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
                                        value={policy.policy_holder_number}
                                        size={"small"}
                                        onChange={(e) =>
                                          handlePolicyChange(
                                            index,
                                            "policy_holder_number",
                                            e.target.value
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
                                        value={policy.registration_number}
                                        size={"small"}
                                        onChange={(e) =>
                                          handlePolicyChange(
                                            index,
                                            "registration_number",
                                            e.target.value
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
                                          handlePolicyChange(
                                            index,
                                            "registration_date",
                                            e.target.value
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
                                        value={policy.surrounder_value}
                                        size={"small"}
                                        onChange={(e) =>
                                          handlePolicyChange(
                                            index,
                                            "surrounder_value",
                                            e.target.value
                                          )
                                        }
                                      />
                                    </Grid>
                                  </Grid>
                                ))}
                              </Grid>
                            )}


                          {(selectedSurity === "personal_surety" ||
                            editApplication?.surety_type ===
                            "personal_surety") && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label={"Personal Surety Type"}
                                  data={local.personalSurety}
                                  name={"personal_surety"}
                                  value={editApplication?.personal_surety}
                                  onChange={handleSuretyChange}
                                />
                              </Grid>
                            )}
                          {(selectedSurity === "personal_surety" ||
                            editApplication?.surety_type ===
                            "personal_surety") && (
                              <Grid container spacing={2} pl={2} pt={2}>
                                {[
                                  "employee_surety",
                                  "business_surety",
                                ].includes(selectedPersonalSurety) ||
                                  [
                                    "employee_surety",
                                    "business_surety",
                                  ].includes(
                                    editApplication?.personal_surety
                                  ) ? (
                                  <>
                                    {selectedPersonalSurety ===
                                      "employee_surety" &&
                                      editApplication?.personal_surety ===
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
                                            value={
                                              editApplication?.employee_type
                                            }
                                            onChange={handleSuretyChange}
                                          />
                                        </Grid>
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
                                        label="Number of Guarantee"
                                        size="small"
                                        name="no_of_guarantee"
                                        value={numberOfSurety}
                                        onChange={(e) =>
                                          setNumberOfSurety(
                                            parseInt(e.target.value, 10) || 0
                                          )
                                        }
                                        // number
                                      />
                                    </Grid>
                                    <Grid container pl={2} pt={2} spacing={2}>
                                      {SuretysetData.map(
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
                                                value={guaranty.name}
                                                size={"small"}
                                                onChange={(e) =>
                                                  handleSuretysetChange(
                                                    index,
                                                    "guaranty_number",
                                                    e.target.value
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
                                                label="Phone Number"
                                                value={guaranty.phone_number}
                                                size={"small"}
                                                onChange={(e) =>
                                                  handleSuretysetChange(
                                                    index,
                                                    "phone_number",
                                                    e.target.value
                                                  )
                                                }
                                              />
                                            </Grid>
                                            {editApplication?.personal_surety ===
                                              "employee_surety" && (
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
                                                    value={guaranty.employer_name}
                                                    size={"small"}
                                                    onChange={(e) =>
                                                      handleSuretysetChange(
                                                        index,
                                                        "employer_name",
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </Grid>
                                              )}
                                            {editApplication?.personal_surety ===
                                              "employee_surety" && (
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
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </Grid>
                                              )}
                                            {editApplication?.personal_surety ===
                                              "business_surety" && (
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
                                                    label="Annual Income"
                                                    value={
                                                      guaranty.business_annual_income
                                                    }
                                                    size={"small"}
                                                    onChange={(e) =>
                                                      handleSuretysetChange(
                                                        index,
                                                        "business_annual_income",
                                                        e.target.value
                                                      )
                                                    }
                                                  />
                                                </Grid>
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
                                                value={guaranty.phone_number}
                                                size={"small"}
                                                onChange={(e) =>
                                                  handleSuretysetChange(
                                                    index,
                                                    "phone_number",
                                                    e.target.value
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
                                                label="Aadhar Number"
                                                value={guaranty.aadhar_no}
                                                size={"small"}
                                                onChange={(e) =>
                                                  handleSuretysetChange(
                                                    index,
                                                    "aadhar_no",
                                                    e.target.value
                                                  )
                                                }
                                              />
                                            </Grid>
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
                                                textAreaLabel="Address"
                                                value={guaranty.address}
                                                size={"small"}
                                                onChange={(e) =>
                                                  handleSuretysetChange(
                                                    index,
                                                    "address",
                                                    e.target.value
                                                  )
                                                }
                                              />
                                            </Grid>


                                          </Grid>
                                        )
                                      )}
                                    </Grid>
                                    {selectedPersonalSurety ===
                                      "business_surety" &&
                                      editApplication?.personal_surety ===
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
                                            data={local.dropdown}
                                            onChange={handleSuretyChange}
                                          />
                                        </Grid>
                                      )}
                                    {selectedPersonalSurety ===
                                      "employee_surety" &&
                                      editApplication?.personal_surety ===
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
                                            data={local.dropdown}
                                            onChange={handleSuretyChange}
                                          />
                                        </Grid>
                                      )}
                                  </>
                                ) : null}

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
                                {selectedSurity === "chit_undertaking" &&
                                  editApplication?.surety_type ===
                                  "chit_undertaking" && (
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
                                        label={"Priced Type"}
                                        data={local.pricedType}
                                        value={pricedValue}
                                        onChange={(e) =>
                                          setPricedValue(e.target.value)
                                        }
                                      />
                                    </Grid>
                                  )}

                                {pricedValue === "Priced" && (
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
                                      label="Number of Charges"
                                      size="small"
                                      value={numberOfGuaranty || ""}
                                      onChange={(e) =>
                                        setNumberOfGuaranty(
                                          parseInt(e.target.value, 10) || 0
                                        )
                                      }
                                    />
                                  </Grid>
                                )}
                                {GuarantyData.map((guaranty, index) => (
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
                                        label={"Chit Id"}
                                        data={getAllChits}
                                        name={"surety_chit_id"}
                                        value={
                                          editApplication?.surety_chit_id
                                        }
                                        onChange={handleSuretyChange}
                                        isSearch
                                        onScroll={handleScroll}
                                        loading={loading}
                                        itemsToShow={itemsToShow}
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
                                        label={"Lot No"}
                                        data={applicantOptions}
                                        name={"surety_lot_no"}
                                        value={editApplication?.surety_lot_no}
                                        onChange={handleSuretyChange}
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
                                      <DateComponent
                                        label={"Termination Date"}
                                        name={"termination_date"}
                                        onChange={handleSuretyChange}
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
                                        label={"Future Due"}
                                        size={"small"}
                                        name={"surety_future_due"}
                                        value={
                                          editApplication?.surety_future_due
                                        }
                                        onChange={handleSuretyChange}
                                        number
                                      />
                                    </Grid>
                                  </Grid>
                                ))}
                                {pricedValue !== "Priced" && (
                                  <>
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
                                        label={"Chit Id"}
                                        data={getAllChits}
                                        name={"surety_chit_id"}
                                        value={
                                          editApplication?.surety_chit_id
                                        }
                                        onChange={handleSuretyChange}
                                        isSearch
                                        onScroll={handleScroll}
                                        loading={loading}
                                        itemsToShow={itemsToShow}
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
                                        label={"Lot No"}
                                        data={applicantOptions}
                                        name={"surety_lot_no"}
                                        value={editApplication?.surety_lot_no}
                                        onChange={handleSuretyChange}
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
                                      <DateComponent
                                        label={"Termination Date"}
                                        name={"termination_date"}
                                        onChange={handleSuretyChange}
                                      />
                                    </Grid>
                                  </>
                                )}
                                {selectedSurity === "full_settlement" &&
                                  editApplication?.surety_type ===
                                  "full_settlement" && (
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
                                        label="Settlement Amount"
                                        size="small"
                                        onChange={handleSuretyChange}
                                      />
                                    </Grid>
                                  )}
                                {pricedValue === "Non-Priced" && (
                                  <Grid
                                    container
                                    spacing={2}
                                    sx={{
                                      border: "2px solid #31396c",
                                      margin: " 12px 0px 0px 16px",
                                      padding: "10px",
                                    }}
                                  >
                                    <Grid
                                      item
                                      xl={12}
                                      lg={12}
                                      md={12}
                                      sm={12}
                                      xs={12}
                                    >
                                      <h3
                                        style={{
                                          fontFamily: "Garet",
                                          fontWeight: 600,
                                          color: "#adcbdd",
                                        }}
                                      >
                                        Chit Credit :{" "}
                                      </h3>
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
                                        label={"Amount"}
                                        size={"small"}
                                        onChange={handleSuretyChange}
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
                                        label={"Dividend"}
                                        size={"small"}
                                        onChange={handleSuretyChange}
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
                                        label={"Total"}
                                        size={"small"}
                                        onChange={handleSuretyChange}
                                        number
                                      />
                                    </Grid>
                                  </Grid>
                                )}
                                {pricedValue !== "Non-Priced" &&
                                  pricedValue !== "Priced" && (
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
                                        label={"Futur Due"}
                                        size={"small"}
                                        name={"surety_future_due"}
                                        value={
                                          editApplication?.surety_future_due
                                        }
                                        onChange={handleSuretyChange}
                                        number
                                      />
                                    </Grid>
                                  )}
                              </Grid>
                            )}
                          <Grid
                            item
                            xl={12}
                            lg={12}
                            md={12}
                            sm={12}
                            xs={12}
                          >
                            <FileUpload
                              labels={["Upload Documents"]}
                              onFileChange={handleFileChange}
                              data={editApplication}
                            />
                          </Grid>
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
                              textAreaLabel={"Final Surety Comments"}
                              name={"final_surety_comment"}
                              value={editApplication?.final_surety_comment}
                              onChange={handleSuretyChange}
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
                                  selectedData?.app_final_approval ==
                                  false ? (
                                  <Box
                                    sx={{ float: "left" }}
                                    onClick={() =>
                                      setTriggerRejectedtAlert(true)
                                    }
                                  >
                                    <SubmitButton text={"Reject"} />
                                  </Box>
                                ) : role ===
                                  "General Manager-Development" &&
                                  selectedData?.surety_type !== null &&
                                  selectedData?.app_first_approval ==
                                  false ? (
                                  <Box
                                    sx={{ float: "left" }}
                                    onClick={() =>
                                      setTriggerReconsiderAlert(true)
                                    }
                                  >
                                    <SubmitButton text={"Reconsider"} />
                                  </Box>

                                ) : role === "Associates-Development" ? (
                                  <Box
                                    sx={{ float: "left" }}
                                    onClick={() => setShowForm(false)}
                                  >
                                    <SubmitButton text={"Cancel"} />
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
                                  selectedData?.app_final_approval ==
                                  false ? (
                                  <Box
                                    sx={{ float: "right" }}
                                    onClick={handleFinalApproval}
                                  >
                                    <SubmitButton
                                      text={"Final Approve"}
                                      buttonStyle={{ background: success }}
                                    />
                                  </Box>
                                ) : role ===
                                  "General Manager-Development" &&
                                  selectedData?.surety_type !== null &&
                                  selectedData?.app_first_approval ==
                                  false ? (
                                  <Box
                                    sx={{ float: "right" }}
                                    onClick={handleFirstApproval}
                                  >
                                    <SubmitButton
                                      text={"First Approve"}
                                      buttonStyle={{ background: success }}
                                    />
                                  </Box>
                                ) : role === "Associates-Development" &&
                                  selectedData?.surety_type == null ? (
                                  <Box
                                    sx={{ float: "right" }}
                                    onClick={handleSaveSurety}
                                  >
                                    <SubmitButton text={"Submit"} />
                                  </Box>
                                ) : role === "Associates-Development" ? (
                                  <Box sx={{ float: "right" }}>
                                    <SubmitButton text={"Submit"} />
                                  </Box>
                                ) : null}
                              </Grid>
                            </Grid>
                          )}
                        </Grid>
                      </Grid>
                      {/* )} */}
                    </Grid>
                  )}
                  {selected === "family_chit_details" && (
                    <Grid container spacing={2} p={3}>
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        <Container>
                          <TitleContainer>
                            <SectionTitle>
                              <span>S/C Number : STR673254</span>
                            </SectionTitle>
                          </TitleContainer>
                          <ContentContainer>
                            <ProfileCard>
                              <ProfileDetails>
                                <ProfileImage
                                  src={Helpers.getProfileImage(26, "male")}
                                  alt="profile"
                                />
                                <ProfileInfo>
                                  <p>Jacky Jhon</p>
                                  <p>MC10L/2020/0001</p>
                                  <span>9998634387</span>
                                </ProfileInfo>
                              </ProfileDetails>
                              <Age>26</Age>
                            </ProfileCard>
                            {/* Duplicate the card structure for other profiles */}
                            <ProfileCard>
                              <ProfileDetails>
                                <ProfileImage
                                  src={Helpers.getProfileImage(52, "female")}
                                  alt="profile"
                                />
                                <ProfileInfo>
                                  <p>Miya</p>
                                  <p>MC10L/2020/0001</p>
                                  <span>9998634387</span>
                                </ProfileInfo>
                              </ProfileDetails>
                              <Age>52</Age>
                            </ProfileCard>
                          </ContentContainer>
                        </Container>
                      </Grid>
                    </Grid>
                  )}


                  {selected === "document_details" &&
                    pathname == "/hr/employeelist" && (
                      <Grid container spacing={2} p={1} mt={3}>
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <FileUpload
                            labels={formLabel}
                            data={editApplication}
                            onFileChange={handleFileChange}
                            errorText={ErrorMessage}
                            setErrorMessage={setErrorMessage}
                            formType={"editDetails"}
                          />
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
                              error={Boolean(ErrorMessage.dob)}
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Employee Status"}
                            />
                          </Grid>
                          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                            <TextAreaComponent
                              textAreaLabel={"Relieving Reason"}
                              value={editApplication.reason}
                            />
                          </Grid>
                        </Grid>
                      </div>
                    )}
                  {selected === "document_details" &&
                    (pathname === "/development/application" || pathname === "/payment/surety" ||
                      isDynamicGroupPath === true) && (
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
                          />
                          {error && (
                            <Typography
                              color="error"
                              variant="body2"
                              sx={{ fontWeight: 600 }}
                            >
                              Please select at least 4 documents.
                            </Typography>
                          )}
                        </Grid>
                        <Grid
                          container
                          spacing={2}
                          p={1}
                          mt={3}
                          paddingLeft={"16px"}
                        >
                          {formLabel?.map((label) => {
                            const key = label.key;
                            if (editSelectedDocuments.includes(label.name)) {
                              return (
                                <Grid
                                  item
                                  xl={11}
                                  lg={11}
                                  md={11}
                                  sm={12}
                                  xs={12}
                                  key={key}
                                >
                                  <FileUpload
                                    labels={[label.name]}
                                    data={editApplication}
                                    onFileChange={handleFileChange}
                                    formType={"editDetails"}
                                  />
                                </Grid>
                              );
                            }
                            return null;
                          })}
                        </Grid>
                      </Grid>
                    )}
                </>
              )}
              <>
                {selected === "dues_latest_details" && (
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        isLabel
                        label={"Collection/Due Date"}
                        value={editApplication?.ins_due_date}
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
                        label={"No Of Ins Dues"}
                        value={String(editApplication.ins_no)}
                        size={"small"}
                        disabled
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Excess Amount"}
                        value={
                          getInstallment?.length > 0
                            ? excessAmount(
                              getInstallment[0]?.chit_id,
                              getInstallment
                            )
                            : ""
                        }
                        size={"small"}
                        disabled
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"No Of Ins Due Amount"}
                        value={String(editApplication?.ins_due)}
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
                {selected === "collection_details" && (
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label="Collection / Paid Date"
                        name="ins_paid_date"
                        value={collectionDetails.ins_paid_date}
                        onChange={handleCollectionChange}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label="No Of Ins Due"
                        value={String(editApplication?.ins_no)}
                        onChange={handleCollectionChange}
                        size="small"
                      />
                    </Grid>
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
                      collectState.selectedMode === "IMPS") && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              label="Deposit Bank"
                              isLabel
                              data={local.depositBank}
                              name={"payment_type.deposit_bank"}
                              onChange={handleCollectionChange}
                              value={collectionDetails.payment_type.deposit_bank}
                            />
                          </Grid>
                          {collectState.selectedMode === "Cheque" && (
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
                                collectionDetails.payment_type[
                                "cheque-trans_date"
                                ]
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
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Lot No"
                            name="lot_no"
                            value={collectionDetails.lot_no}
                            size="small"
                            onChange={handleCollectionChange}
                          />
                        </Grid>
                      </>
                    )}
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label="Amount"
                        name="available_amount"
                        value={String(editApplication?.ins_due)}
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
                        {/* <TouchButton /...update later don't distrub.../
                            text={"Add"} 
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
                      />
                    </Box>
                  </Grid>
                )}
                {role === "Cashier-Collection" && (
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
                        <SubmitButton
                          text={"Collect"}
                          onClick={handleSaveCollection}
                        />
                      )}
                    </Box>
                  </Box>
                )}
              </>
              <>
                {selected === "collecting_details" && (
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        size={"small"}
                        label={"Collection / Paid Date"}
                        value={moment(editApplication?.ins_paid_date)
                          .utc()
                          .format("DD-MM-YYYY")}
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
                        value={
                          editApplication?.ins_no || selectedData?.ins_no || "0"
                        }
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Amount Paid"}
                        value={
                          editApplication?.ins_due ||
                          selectedData?.ins_due ||
                          "0"
                        }
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Status"}
                        value={editApplication?.ins_approval_status}
                        size={"small"}
                      />
                    </Grid>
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
                    {(role === "Cashier-Collection" ||
                      role === "Branch Manager-Collection") && (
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
                            {role === "Cashier-Collection" &&
                              editApplication?.ins_first_approval === false && (
                                <SubmitButton
                                  text={"Approve"}
                                  onClick={handlePaidFirstApproval}
                                />
                              )}
                            {role === "Branch Manager-Collection" &&
                              editApplication?.ins_final_approval === false && (
                                <SubmitButton
                                  text={"Approve"}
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
                      <div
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
                      </div>

                      <TableComponent
                        heading={local.paidHeadings}
                        rows={local.paidDetails}
                        selectedPagination
                      />
                    </Box>
                  </Grid>
                )}
              </>
              <>
                {selected === "payment_paid_detail" && (
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        isLabel
                        label={"Payment Due Date"}
                        value={editApplication?.due_date}
                        disabled
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Payment Transaction Date"}
                        value={editApplication?.transaction_date}
                        size={"small"}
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
                        label={"Member Name"}
                        value={editApplication?.member_name}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Ticket No"}
                        value={editApplication?.ticket_no}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Auction No"}
                        value={editApplication?.auction_no}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Prized Amount"}
                        value={editApplication?.prize_amount}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"GST"}
                        value={editApplication?.gst}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Settlement Amount"}
                        value={String(editApplication?.settlement) ?? ""}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Due Amount"}
                        value={editApplication?.due_amount}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Amount Paid"}
                        value={editApplication?.amount_paid}
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"CEO Comments"}
                        value={editApplication?.comments}
                        size={"small"}
                      />
                    </Grid>
                    {(role === "Cashier-Collection" ||
                      role === "Branch Manager-Collection") && (
                        <Box
                          sx={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            paddingBlockStart: "24px",
                            paddingInlineStart: "16px",
                          }}
                        >
                          <Box>
                            <TouchButton error text={"Close"} onClick={back} />
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              flexWrap: "wrap",
                              gap: "0.5rem",
                            }}
                          >
                            <TouchButton
                              text={
                                role === "Cashier-Collection"
                                  ? "Approve"
                                  : role === "Branch Manager-Collection"
                                    ? "Approve"
                                    : null
                              }
                              onClick={
                                role === "Cashier-Collection"
                                  ? handlePaidFirstApproval
                                  : role === "Branch Manager-Collection"
                                    ? handlePaidFinalApproval
                                    : null
                              }
                            />
                          </Box>
                        </Box>
                      )}
                  </Grid>
                )}
                {selected === "payment_paid_track" && (
                  <Grid
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "1rem",
                    }}
                  >
                    <TableComponent
                      heading={local.paymentTrackHeading}
                      rows={local.paymentTrackData}
                    />
                  </Grid>
                )}
              </>
              {triggerReconsidertAlert && (
                <SweetAlert
                  title="Surety Details Reconsider"
                  text="*Surety details have been reconsider due to unmet criteria. Please review and resubmit*"
                  icon="error"
                  showConfirmButton={true}
                  confirmButtonText="Confirm"
                  showCancelButton={true}
                  cancelButtonText="Cancel"
                  onConfirm={handleReconsider}
                  onCancel={() => setTriggerReconsiderAlert(false)}
                  trigger={true}
                  input="text"
                  inputPlaceholder="Enter Reconsider Reason"
                  inputState={reconsiderInputValue}
                  setInputState={setReconsiderInputValue}
                />
              )}
              {triggerRejectedtAlert && (
                <SweetAlert
                  title="Surety Details Rejection"
                  text="*Surety details have been rejected due to unmet criteria*"
                  icon="error"
                  showConfirmButton={true}
                  confirmButtonText="Confirm"
                  showCancelButton={true}
                  cancelButtonText="Cancel"
                  onConfirm={handleRejected}
                  onCancel={() => setTriggerRejectedtAlert(false)}
                  trigger={true}
                  input="text"
                  inputPlaceholder="Enter Reconsider Reason"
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
            {!isAddTaxDetailsOpen && (
              <NavigationButton
                currentIndex={currentIndex}
                totalIndex={data?.length}
                setSelected={setSelected}
                data={data}
                validateFields={validateFields}
                selectedData={selectedData}
                gridRef={gridRef}
              />
            )}
          </Grid>
          <Grid item xl={4.2} lg={4.2} md={4.2} sm={6.7} xs={6.7}>
            {selected !== "group_basic_details" &&
              selected !== "personal_details" &&
              selected !== "proposed_surety" &&
              selected !== "family_chit_details" &&
              selected !== "other_details" &&
              selected !== "address_details" &&
              selected !== "roles&rights" &&
              selected !== "auction_details" &&
              selected !== "collection_details" &&
              selected !== "dues_latest_details" &&
              selected !== "collecting_details" &&
              selected !== "payment & receipt_records" &&
              selected !== "payment_due_details" &&
              selected !== "payment_track" &&
              selected !== "final_payment_surety" &&
              selected !== "records" && (
                <>
                  {!isAddTaxDetailsOpen &&
                    (role == "Associates-Development" || "Admin") && (
                      <TouchButton
                        text={
                          selected == "relieving_details" ? "Submit" : "Save"
                        }
                        onClick={() =>
                          handleConfiguration(configrationText, currentIndex)
                        }
                        style={{ float: "right", marginBottom: "15px" }}
                      />
                    )}
                </>
              )}
          </Grid>
        </Grid>
      )}
    </>
  );
};

export default ApplicationForm;
