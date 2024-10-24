import { Box, Card, Grid, TextField, Typography } from "@mui/material";
import React, { useEffect, useState, useMemo } from "react";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import SideBarTab from "./SideBarTab";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import SubmitButton from "./Buttons/SubmitButton";
import FileUpload from "./FileUpload";
import ChangePassword from "./ChangePassword";
import Helpers from "../utills/Helpers";
import DateComponent from "./DateComponent";
import { useLocation, useNavigate } from "react-router-dom";
import { unwrapResult } from "@reduxjs/toolkit";
import {
  fetchDynamicResource,
  createDynamicResource,
} from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import {
  background_color,
  font_color,
  text_color,
  success,
} from "../utills/style";
import CheckBoxComponent from "./CheckBoxComponent";
import TextAreaComponent from "./TextAreaComponent";
import Loader from "../components/loader/Loader";
import RangeSlider from "./RangeSlider";
import TimeComponent from "./TimeComponent";
import SweetAlert from "./SweetAlert";
import styled from "styled-components";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import TouchButton from "./Buttons/TouchButton";
import { instance } from "../utills/instance";
import moment from 'moment'
import { GoPlusCircle } from "react-icons/go";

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
`;

const ProfileImage = styled.img`
  width: 75px;
  height: 75px;
  border-radius: 50%;
`;

const Age = styled.p`
  margin: 0;
`;

const installmentDues = [
  { id: 1, head: "Ins No" },
  { id: 2, head: "Divedend" },
  { id: 3, head: "Due Date" },
  { id: 4, head: "Charges" },
  { id: 5, head: "Disc" },
  { id: 6, head: "Net Due" },
  { id: 7, head: "Ins Amount" },
  { id: 8, head: "Details" },
];

const paidHeadings = [
  { id: 1, head: "Ins No" },
  { id: 2, head: "Amount" },
  { id: 3, head: "Details" },
];
const paidDetails = [];
const installmentDueDummy = [
  {
    ins_no: 1,
    divedend: 5000,
    due_date: "10/10/2024",
    charges: 0,
    disc: 0,
    net_due: 3750,
    ins_amount: 3750,
    details: "Chit Subscribtion Recieved",
  },
  {
    ins_no: 2,
    divedend: 5000,
    due_date: "12/11/2024",
    charges: 0,
    disc: 0,
    net_due: 15000,
    ins_amount: 15000,
    details: "Chit Subscribtion Recieved",
  },
];

const reciptHeading = [
  { id: 1, head: "Mode Of Pay" },
  { id: 2, head: "Deposit Bank" },
  { id: 3, head: "Cheque No" },
  { id: 4, head: "Cheque Bank" },
  { id: 5, head: "Amount" },
  { id: 6, head: "Comments" },
];
const reciptDummyData = [
  {
    mode_of_pay: "Cheque",
    deposit_bank: "City Union Bank LTD-939743",
    cheque_no: "pI3243",
    cheque_bank: "CUB",
    amount: 5000,
    comments: "Cheque recived successfully",
  },
];

const getAllSuretyMembers = [
  {
    aadhar_no: "2345 5678 8653",
    member_name: "Aravind",
    surety_id: "SWE1214",
  },
  {
    aadhar_no: "9874 1234 5678",
    member_name: "Meena",
    surety_id: "SWE2345",
  },
  {
    aadhar_no: "1234 5678 9101",
    member_name: "Kumar",
  },
  {
    aadhar_no: "4532 5678 9123",
    member_name: "Ravi",
    surety_id: "SWE3456",
  },
  {
    aadhar_no: "6789 1234 8765",
    member_name: "Lakshmi",
    surety_id: "SWE4567",
  },
  {
    aadhar_no: "8765 4321 2345",
    member_name: "Rohit",
  },
  {
    aadhar_no: "5647 8974 1234",
    member_name: "Suresh",
    surety_id: "SWE5678",
  },
  {
    aadhar_no: "7894 5643 2190",
    member_name: "Priya",
  },
  {
    aadhar_no: "9087 6543 1234",
    member_name: "Rahul",
    surety_id: "SWE6789",
  },
  {
    aadhar_no: "1298 7654 8976",
    member_name: "Deepa",
  },
];
const salutation = [
  { id: 1, name: "MR" },
  { id: 2, name: "MRS" },
  { id: 3, name: "Mis" },
];
const bool = [
  { id: 1, name: "Yes" },
  { id: 2, name: "No" },
];
const gender = [
  { id: 1, name: "male" },
  { id: 2, name: "female" },
  { id: 3, name: "others" },
];
const maritalStatus = [
  { id: 1, name: "married" },
  { id: 2, name: "unmarried" },
  { id: 3, name: "divorced" },
  { id: 4, name: "widowed" },
];
const branch = [
  { id: 1, name: "Mayiladurai" },
  { id: 2, name: "Chennai" },
  { id: 3, name: "Pondicherry" },
  { id: 4, name: "Kombakonam" },
  { id: 5, name: "Tanjavur" },
  { id: 6, name: "T-nager" },
  { id: 7, name: "Sivakasi" },
  { id: 8, name: "Karaikudi" },
  { id: 9, name: "Madurai" },
  { id: 10, name: "Thirunelveli" },
];
const introducerType = [
  { id: 1, name: "employee" },
  { id: 2, name: "agent" },
];
const nomineeRelationship = [
  { id: 1, name: "Father" },
  { id: 2, name: "Mother" },
  { id: 3, name: "Brother" },
  { id: 4, name: "Sister" },
  { id: 5, name: "Spouse" },
  { id: 6, name: "Daughter" },
  { id: 7, name: "Son" },
  { id: 8, name: "Father_In_Law" },
  { id: 9, name: "Mother_In_Lawe" },
  { id: 10, name: "Son_In_Law" },
  { id: 11, name: "Daughter_In_Law" },
  { id: 12, name: "Brother_In_Law" },
  { id: 13, name: "Sister_In_Law" },
  { id: 14, name: "Grand_Father" },
  { id: 15, name: "Grand_Mother" },
  { id: 16, name: "Grand_Son" },
  { id: 13, name: "Grand_Daughter" },
  { id: 14, name: "Niece" },
  { id: 15, name: "Nephew" },
];
const suretyDataType = [
  { id: 1, name: "Surety To" },
  { id: 2, name: "Surety From" },
];
const suretyType = [
  { id: 1, name: "Property Security" },
  { id: 2, name: "UnderTaking" },
  { id: 3, name: "Business / Personal Surety" },
  { id: 4, name: "Chit Undertaking" },
  { id: 5, name: "Full Settlement" },
  { id: 6, name: "Final Settlement" },
  { id: 7, name: "Continous Property" },
  { id: 8, name: "Others" },
];
const otherstype = [
  { id: 1, name: "Bank Guarenty" },
  { id: 2, name: "Own Signature" },
  { id: 3, name: "LIC Policy" },
  { id: 4, name: "SIP Guarenty" },
  { id: 5, name: "Gold Surety" },
];
const employeeType = [
  { id: 1, name: "Goverment Sector" },
  { id: 2, name: "Private Sector" },
];
const PropertySecurity = [
  { id: 1, name: "House Property" },
  { id: 2, name: "Vecant Site" },
  { id: 3, name: "Flat / Apartment" },
  { id: 4, name: "Commercial" },
];
const personalSurety = [
  { id: 1, name: "Employee" },
  { id: 2, name: "Business" },
  { id: 3, name: "Spouse Surety" },
  { id: 4, name: "pensionar" },
];
const designationType = [
  { id: 1, name: "Full Stack Developer" },
  { id: 2, name: "Designer" },
  { id: 3, name: "Accountant" },
  { id: 4, name: "cashier" },
  { id: 5, name: "Financial analyst" },
  { id: 6, name: "recruitment" },
  { id: 7, name: "pay&salary" },
];

const departmentType = [
  { id: 1, name: "Technical" },
  { id: 2, name: "Development" },
  { id: 3, name: "Accounts" },
  { id: 4, name: "HR" },
  { id: 5, name: "Banking" },
];

const employeeRole = [
  { id: 1, name: "senior manager" },
  { id: 2, name: "general manager" },
  { id: 3, name: "managers" },
  { id: 4, name: "associates" },
];
const sourceIncome = [
  { id: 1, name: "Current Employement" },
  { id: 2, name: "Current Business" },
];
const introducerName = [
  { id: 1, name: "Ganeshan" },
  { id: 2, name: "Krishnaveni" },
  { id: 3, name: "Kalai" },
  { id: 4, name: "Sivakannan" },
];

const RegistrationOffice = [
  { id: 1, name: "Deputy Register of Chits,Mayiladurai" },
];

const nearestPolice = [{ id: 1, name: "Mayiladurai" }];

const ApplicationForm = ({
  data,
  hoverIndex,
  setHoverIndex,
  modalForm,
  goBackToTable,
  modelApplication,
  selectedData,
  modelDues,
  modelPaid,
  openTransferModal,
}) => {
  const [selected, setSelected] = useState(data[0].name);
  const [sliderValue, setSliderValue] = useState([5, 30]);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [groupFee, setGroupFee] = useState(true);
  const [transferFee, setTransferFee] = useState(true);
  const [editGroupCreation, setEditGroupCreation] = useState({
    ...selectedData,
    is_group_fee: groupFee,
    is_transferfee: transferFee,
  });
  const [commencementDate, setCommencementDate] = useState("");
  const [terminationDate, setTerminationDate] = useState("");
  const [firstAuctionDate, setFirstAuctionDate] = useState("");
  const [nextAuctionDate, setNextAuctionDate] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [itemsToShow, setItemsToShow] = useState(5);
  const [isFetching, setIsFetching] = useState(false);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedSurity, setSelectedSurity] = useState(null);
  const [selectedPersonalSurety, setSelectedPersonalSurety] = useState(null);
  const [selectedPersonalProperty, setSelectedPersonalProperty] =
    useState(null);
  const [selectedDocuments, setSelectedDocuments] = useState([]);
  const [searchValue, setSearchValue] = useState(null);
  const [suretyData, setSuretyData] = useState(null);
  const [triggerSuretyAlert, setTriggerSuretyAlert] = React.useState(false);
  const [triggerErrorAlert, setTriggerErrorAlert] = React.useState(false);
  const [triggerRequestAlert, setTriggerRequestAlert] = React.useState(false);
  const [selectedMode, setSelectedMode] = useState("Cash");
  const [dropdownValue, setDropdownValue] = useState("");
  const [error, setError] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState({});
  const [auctionStartTime, setAuctionStartTime] = useState(null);
  const [auctionEndTime, setAuctionEndTime] = useState(null);
  const [timeError, setTimeError] = useState("");
  const [selectedProperties, setSelectedProperties] = useState([]);
  const { pathname } = useLocation();
  const chitType = useSelector((state) => state.resource.resources.chits);
  const currentIndex = data.findIndex((item) => item.name === selected);
  const dispatch = useDispatch();
  const { navigate } = useNavigate();
  const defaultQuery = {
    full_name: "",
    age: "",
    branch: "",
    dob: "",
    father_name: "",
    gender: "",
    marital_status: "",
    salutation: "",
    life_patner_name: "",
    city: "",
    address: "",
    state: "",
    country: "",
    pincode: "",
    alter_mobile_no: "",
    country: "",
    pincode: "",
    mobile_no: "",
    email_id: "",
    adhar_no: "",
    profile_pic: "",
    driving_card: "",
    smart_card: "",
    pan_card: "",
    sign_img: "",
    bank_book: "",
    adhar_card: "",
    voter_id: "",
  };
  const [newHrData, setNewHrData] = useState({
    ...defaultQuery,
    reliving_date: "2024-11-23",
    ot_applicable: "",
    emp_rights: "",
    is_active: true,
    created_by: "somthing",
    emp_role: "",
    reporting_manager: "",
    date_of_joining: "",
    designation: "",
    department: "",
    password: "123456",
    epf_number: "",
    pan_number: "",
  });
  const [newApplicationForm, setNewApplicationForm] = useState({
    branch: "",
    smartCardNo: "",
    replacementForTransfer: false,
    aadharNo: "",
    salutation: "",
    gender: "",
    isTransferFee: false,
    fullName: "",
    chitId: "",
    dob: "",
    maritalStatus: "",
    fatherName: "",
    spouseName: "",
    occupation: "",
    sourceIncome: "",
    monthlyIncome: "",
    otherIncome: "",
    address: "",
    city: "",
    pincode: "",
    state: "",
    country: "",
    email: "",
    mobileNo: "",
    altMobileNo: "",
    nomineeName: "",
    nomineeRelation: "",
    nomineeContact: "",
    nomineeAddress: "",
    introducerType: "",
    employeeName: "",
    refCode: "DRT2343",
    employeeShare: "",
    appFirstApproval: false,
    appFinalApproval: false,
    reConsiderApp: false,
    createdBy: "ADMIN",
    updatedBy: "ASSOCIATED",
    isFirstInsPaid: false,
    canvasserComment: "",
    agentName: "",
    agentCommission: "",
  });

  const handleProperty = (value) => {
    setSelectedProperties(value);
  };

  const integerFields = [
    "employeeShare",
    "agentCommission",
    "monthlyIncome",
    "otherIncome",
    "pincode",
    "mobileNo",
    "altMobileNo",
    "nomineeContact",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target || {};
    const booleanFields = ["replacementForTransfer", "isTransferFee"];

    if (name) {
      if (pathname === "/hr") {
        setNewHrData((prev) => ({
          ...prev,
          [name]: value,
        }));
      } else {
        setNewApplicationForm((prev) => {
          const parsedValue = integerFields.includes(name)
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
          if (booleanFields.includes(name)) {
            if (value === "Yes") {
              parsedValue = true;
            } else if (value === "No") {
              parsedValue = false;
            } else {
              return prev;
            }
          }
          if (name === "introducerType") {
            const isEmployee = value === "employee";
            const isAgent = value === "agent";
            return {
              ...prev,
              introducerType: value,
              employeeName: isEmployee ? prev.employeeName : "",
              employeeShare: isEmployee ? prev.employeeShare : "",
              agentName: isAgent ? prev.agentName : "",
              agentCommission: isAgent ? prev.agentCommission : "",
            };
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

      if (name === "introducerType") setSelectedState(value);
      if (name === "dob") setSelectedDate(value);
      setSelectedStatus(value);
    }
  };

  const cachedData = useMemo(() => chitType, []);

  const loadMoreItems = () => {
    if (itemsToShow < cachedData.length) {
      setIsFetching(true);
      setTimeout(() => {
        setItemsToShow((prev) => prev + 5);
        setIsFetching(false);
      }, 1000);
    }
  };

  const handleScroll = (e) => {
    const bottom =
      e.target.scrollHeight - e.target.scrollTop === e.target.clientHeight;
    if (bottom && !isFetching) {
      loadMoreItems();
    }
  };

  const handleSaveApplication = async () => {
    const postData =
      newApplicationForm.introducerType === "employee"
        ? {
            ...newApplicationForm,
            agentName: undefined,
            agentCommission: undefined,
          }
        : {
            ...newApplicationForm,
            employeeName: undefined,
            employeeShare: undefined,
          };
    try {
      const response = await instance.post("createApplication", postData);
      Helpers.notifySuccess("Application created successfully!");
      navigate("/development/application");
    } catch (error) {
      Helpers.notifyError("Error creating application form");
    }
    // dispatch(
    //   createDynamicResource({
    //     resourceType: "createApplication",
    //     data: postData,
    //   })
    // );
  };

  const handleFileChange = (formType, key, file) => {
    if (formType === "newHrData") {
      setNewHrData((prevData) => ({
        ...prevData,
        [key]: file,
      }));
    } else if (formType === "newApplicationForm") {
      setNewApplicationForm((prevData) => ({
        ...prevData,
        [key]: file,
      }));
    }
    validateFields();
  };

  const handleSubmit = () => {
    dispatch(createDynamicResource(newHrData))
      .then(unwrapResult)
      .then(() => Helpers.notifySuccess("HR section created successfully"))
      .catch(() => Helpers.notifyError("Failed to create HR section"));

    // Reset form fields
    setNewHrData({
      ...defaultQuery,
      reliving_date: "2024-11-23",
      ot_applicable: "",
      emp_rights: "",
      is_active: true,
      created_by: "somthing",
      emp_role: "",
      reporting_manager: "",
      date_of_joining: "",
      designation: "",
      department: "",
      password: "123456",
      epf_number: "",
      pan_number: "",
    });
  };

  const validateFields = (section) => {
    const newErrors = {};

    const commonPersonalFields = ["branch", "salutation", "gender"];
    const commonAddressFields = [
      "address",
      "state",
      "country",
      "pincode",
      "mobile_no",
      "alter_mobile_no",
    ];
    const commonRolesFields = [
      "emp_role",
      "department",
      "designation",
      "emp_rights",
      "pan_number",
      "reporting_manager",
    ];

    const requiredFileFields = [
      "profile_pic",
      "adhar_card",
      "pan_card",
      "bank_book",
      "driving_card",
      "voter_id",
      "sign_img",
      "smart_card",
    ];
    const specificPersonalFields =
      pathname === "/hr"
        ? [
            "marital_status",
            "father_name",
            "adhar_no",
            "full_name",
            "age",
            "email_id",
          ]
        : [
            "monthlyIncome",
            "otherIncome",
            "chitId",
            "aadharNo",
            "smartCardNo",
            "isTransferFee",
            "fullName",
            "replacementForTransfer",
            "canvasserComment",
            "smartCardNo",
            "occupation",
            "sourceIncome",
            "monthlyIncome",
            "spouseName",
            "fatherName",
            "maritalStatus",
            "createdBy",
            "updatedBy",
            // 'app_fee',
            // 'app_fee_gst',
            // 'app_fee_cgst',
            // 'app_fee_sgst',
          ];
    const specificAddressFields = [
      "email_id",
      "city",
      "nominee_relation",
      "nominee_contact",
      "nominee_name",
      "nominee_address",
      "introducer_type",
      "introducer_name",
      "employeeShare",
      "agentCommission",
      "pincode",
      "mobileNo",
      "altMobileNo",
      "nomineeContact",
    ];

    const specificRolesFields = pathname === "/hr" ? [] : [];
    const requiredFields = {
      personal_details: [...commonPersonalFields, ...specificPersonalFields],
      address_details: [...commonAddressFields],
      "roles&rights": [...commonRolesFields, ...specificRolesFields],
      document_details: requiredFileFields,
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
    if (section === "document_details") {
      requiredFileFields.forEach((field) => {
        if (!dataToValidate[field] || !dataToValidate[field].name) {
          newErrors[field] = `${field.replace(/_/g, " ")} is required`;
        }
      });
    }
    if (Object.keys(newErrors).length > 0) {
      setErrorMessage(newErrors);
      return false;
    }
    return true;
  };

  const handleNext = () => {
    const currentSection = data[currentIndex]?.name;

    if (validateFields(currentSection)) {
      if (currentIndex < data.length - 1) {
        setSelected(data[currentIndex + 1].name);
      }
    }
  };
  const handleNextSave = () => {
    if (pathname === "/hr") {
      handleSubmit();
    } else {
      handleSaveApplication();
    }
    handleNext();
  };
  const handleRequestClick = () => {
    setTriggerRequestAlert(true);
  };
  const handleSelectedSurety = (e) => {
    const input = e.target.value;
    setSearchValue(input);

    if (input.length === 14) {
      const matchedSurety = getAllSuretyMembers.find(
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
  const handleDocumentChange = (event) => {
    const { value } = event.target;
    if (value.length > 4) {
      return;
    } else if (value.length < 4) {
      setError(true);
    } else {
      setError(false);
    }
    setSelectedDocuments(value);
  };

  const handleChange = (e) => {
    const selectValue = e.target.value;
    setSelectedState(selectValue);
  };

  const handleSelectSurity = (e) => {
    const selectedSurity = e.target.value;
    setSelectedSurity(selectedSurity);
    setSelectedPersonalSurety(null);
    setSelectedPersonalProperty(null);
  };

  const handleSelectMode = (event) => {
    setSelectedMode(event.target.value);
  };

  // Handle dropdown change
  const handleDropdownChange = (event) => {
    setDropdownValue(event.target.value);
  };

  const handleSelectPersonalSurety = (e) => {
    const selectValue = e.target.value;
    setSelectedPersonalSurety(selectValue);
  };
  const handleSelectPersonalProperty = (e) => {
    const selectValue = e.target.value;
    setSelectedPersonalProperty(selectValue);
  };
  const handleSave = () => {
    Helpers.notifySuccess("Form Submitted Successfully !");
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelected(data[currentIndex - 1].name);
    }
  };

  const commonApplicationLabels = [
    { id: 1, name: "Personal Photo" },
    { id: 2, name: "Aadhar Card" },
    { id: 3, name: "Pan Card" },
    { id: 4, name: "Bank Passbook" },
    { id: 5, name: "Driving License" },
    { id: 6, name: "Voter ID" },
    { id: 7, name: "Smart Card" },
    { id: 8, name: "Sign Img" },
  ];

  const formData = pathname === "/hr" ? newHrData : newApplicationForm;
  const commonLabelsNames = commonApplicationLabels.map((label) => label.name);
  const formLabel =
    pathname === "/hr"
      ? commonLabelsNames
      : [...commonApplicationLabels, { id: 9, name: "Pass Port" }];
  const propertyNames = PropertySecurity.map((item) => item.name);
  const paymentMode = [
    { id: 1, name: "Subscription" },
    { id: 2, name: "Charges" },
    { id: 3, name: "Others" },
  ];
  const chargeTypes = [
    { id: 1, name: "Application Fees" },
    { id: 2, name: "Transfer Fees" },
    { id: 3, name: "Bank Charges" },
    { id: 4, name: "Document Charges" },
    { id: 5, name: "Notice Charges" },
    { id: 6, name: "Chit Payment Charges Fees" },
    { id: 7, name: "GST" },
    { id: 8, name: "Others" },
  ];
  const modeOfPayment = [
    { id: 1, name: "Cash" },
    { id: 1, name: "Cheque" },
    { id: 1, name: "NEFT" },
    { id: 1, name: "IMPS" },
    { id: 1, name: "Prize Money Adjustment" },
  ];
  const depositBank = [
    { id: 1, name: "Karur Vice Bank" },
    { id: 2, name: "State Bank India" },
    { id: 3, name: "Indian Overseas Bank" },
    { id: 4, name: "Axis Bank" },
  ];
  const customClass = {
    container: "swal-container-custom",
  };

  const {
    id,
    group_id,
    active_status,
    amount,
    auction_end_time,
    auction_start_time,
    bid_range,
    branch,
    chit_id,
    commencement_date,
    termination_date,
    status,
    created_by,
    created_date,
    duration,
    duration_type,
    first_auction_date,
    next_auction_date,
    group_fee_amt,
    group_gst_amt,
    transfer_fee_amt,
    transfer_gst_amt,
    updated_tax,
    tax_announcement_date,
    is_group_fee,
    is_transferfee,
    member,
    subsequent_auction_day_1,
    bankDetails = {},
    rocDetails = {},
  } = selectedData || {};

  const {
    account_no,
    deposit_amount,
    deposit_bank_name,
    deposit_date,
    deposit_type,
    maturity_date,
  } = bankDetails[0] ? bankDetails[0] : {};

  const {
    nearest_police_station,
    pso_no,
    pso_date,
    pso_doc,
    registration_date,
    registration_doc,
    registration_no,
    registration_office_name,
  } = rocDetails[0] || {};


  
  const handleCommencement = (date) => {
    const formatDateToKolkata = (date) => {
      if (!date) return "";
      return moment(date).format("DD-MM-YYYY");
    };
  
    const formattedDate = formatDateToKolkata(date);
    setCommencementDate(formattedDate);
    setFirstAuctionDate(formattedDate);
  
    const addMonthsToDate = (date, months) => {
      if (!moment(date).isValid()) return "Invalid Date";
      const updatedDate = moment(date).add(months, "months");
      return updatedDate.format("DD-MM-YYYY");
    };
    const nextAuction = addMonthsToDate(date, 1);
    setNextAuctionDate(nextAuction);
  
    if (duration && !isNaN(duration)) {
      const updatedTerminationDate = addMonthsToDate(date, parseInt(duration));
      setTerminationDate(updatedTerminationDate); // Update termination date
    }
  };
  

  const handleStartTimeChange = (time) => {
    const actionstart = new Date(time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setAuctionStartTime(actionstart);
    setTimeError("");
  };
  const handleEndTimeChange = (time) => {
  
    const actionend = new Date(time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setAuctionEndTime(actionend);
    setTimeError("");
  };

  const handleGroupEdit = (event, newValue = null, field = null) => {
    if (field === "groupFee") {
      setGroupFee((prev) => !prev);
      setEditGroupCreation((prevState) => ({
        ...prevState,
        is_group_fee: !groupFee ? "true" : "false",
      }));
    } else if (field === "transferFee") {
      setTransferFee((prev) => !prev);
      setEditGroupCreation((prevState) => ({
        ...prevState,
        is_transferfee: !transferFee ? "true" : "false",
      }));
    } else if (field === "slider") {
      setSliderValue(newValue);
      setEditGroupCreation((prevState) => ({
        ...prevState,
        bid_range: `${newValue[0]}-${newValue[1]}`,
      }));
    } else {
      const { name, value } = event.target;
      if (name === "group_fee_amt" && value) {
        setEditGroupCreation((prevState) => ({
          ...prevState,
          [name]: value,
        }));
      } else if (name === "transfer_fee_amt" && value) {
        setEditGroupCreation((prevState) => ({
          ...prevState,
          [name]: value,
        }));
      }

      if (
        name === "group_fee_amt" ||
        name === "group_gst_amt" ||
        name === "transfer_fee_amt" ||
        name === "transfer_gst_amt" ||
        name === "tax_announcement_date"
      ) {
        setTaxData((prevTaxData) => ({
          ...prevTaxData,
          [name]: value,
        }));
      }
      
      const taxDetailsData = updated_tax ? JSON.parse(updated_tax) : [];

      const newTaxEntry = {
        ...taxDetailsData,
        [name]: value,
      };

      taxDetailsData.push(newTaxEntry);

    }
  };
  const [taxDetails, setTaxDetails] = useState(
    JSON.parse(selectedData?.updated_tax) || []
  );

  const handleEditSave = async () => {
    try {
      const postData = {
        ...editGroupCreation,
        ...taxData,
        first_auction_date:
          editGroupCreation.first_auction_date === null
            ? firstAuctionDate
            : editGroupCreation.first_auction_date,
        next_auction_date:
          editGroupCreation.next_auction_date === null
            ? nextAuctionDate
            : editGroupCreation.next_auction_date,
        auction_start_time: auctionStartTime,
        auction_end_time: auctionEndTime,
        commencement_date: commencementDate,
        termination_date: terminationDate,
      };
      const response = await instance.post(
        `updateGroup?group_id=${editGroupCreation.group_id}`,
        postData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status === 200) {
        setTaxDetails([taxData, ...taxDetails]);
      }
      
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };

  const [isAddTaxDetailsOpen, setIsAddTaxDetailsOpen] = useState(false);
  const [taxData, setTaxData] = useState({
    tax_announcement_date: "",
    group_fee_amt: "",
    group_gst_amt: "",
    transfer_fee_amt: "",
    transfer_gst_amt: "",
  });
  const handleAddTaxDetailsOpen = () => {
    if (!isAddTaxDetailsOpen) {
      setTaxData({
        tax_announcement_date: "",
        group_fee_amt: "",
        group_gst_amt: "",
        transfer_fee_amt: "",
        transfer_gst_amt: "",
      });
    } else {
      handleTaxEdit();
    }
    setIsAddTaxDetailsOpen(!isAddTaxDetailsOpen);
  };

  const handleOpenTaxDetails = () => {
    setIsAddTaxDetailsOpen(true);
  };

  const heading = [
    {
      id: 1,
      head: "tax_announcement_date",
      change: (e) => {
        return "Tax Announcement";
      },
    },
    {
      id: 2,
      head: "group_fee_amt",
      change: (e) => {
        return "Group Fee Amount";
      },
    },
    {
      id: 3,
      head: "group_gst_amt",
      change: (e) => {
        return "Group Gst Fee";
      },
    },
    {
      id: 4,
      head: "transfer_fee_amt",
      change: (e) => {
        return "Transfer Fee Amount";
      },
    },
    {
      id: 5,
      head: "transfer_gst_amt",
      change: (e) => {
        return "Transfer Gst Fee";
      },
    },
  ];

  const handleTaxEdit = async () => {
    try {
      const response = await instance.post(
        `updateGroupTaxDetails?group_id=${editGroupCreation.group_id}&id=${editGroupCreation.id}`,
        taxData
      );
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };

  const [rocData, setRocData] = useState({ ...rocDetails[0] });
  const handleRocFileChange = (event) => {
    if (event && event.target && event.target.files) {
      const selectedFile = event.target.files[0];
    } else {
      console.error("File input event is not properly set.");
    }
  };

  const handleRocChange = (event) => {
    const { name, value } = event.target;
    setRocData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleDateChange = (name, value) => {
    setRocData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleRocSubmit = async () => {
    try {
      const response = await instance.post(
        `updateRocDetails?group_id=${editGroupCreation.group_id}`,
        rocData
      );
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };

  return (
    <>
      {modalForm ? (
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
            sm={12}
            xs={12}
            sx={{
              width: "100%",
              height: "10vh",
              "&.css-13llpr4": {
                minHeight: 80,
              },
              "& .css-19tfdls-MuiPaper-root-MuiCard-root": {
                display: {
                  xs: "none",
                  sm: "none",
                  md: "block",
                },
              },
            }}
          >
            <SideBarTab
              hoverIndex={hoverIndex}
              setHoverIndex={setHoverIndex}
              tabs={data}
              setSelectedtab={setSelected}
              sidebarStyle={{
                ".css-13llpr4": {
                  minHeight: 90,
                },
              }}
            />
          </Grid>
          <Grid item xl={10} lg={10} md={10} sm={10} xs={10}>
            <Grid
              sx={{
                height: "68vh",
                overflow: "auto",
                "& .css-1ic19cg-MuiGrid-root": {
                  width: "100%",
                },
                "&::-webkit-scrollbar": {
                  width: "2px",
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
              // ref={containerRef}
            >
              {selected === "group_basic_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Branch"}
                      isLabel
                      size={"small"}
                      name={"branch"}
                      value={editGroupCreation?.branch}
                      // onChange={handleGroupEdit}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Chit ID"}
                      isLabel
                      size={"small"}
                      name={"chit_id"}
                      value={editGroupCreation?.chit_id}
                      // onChange={handleGroupEdit}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Amount"}
                      isLabel
                      size={"small"}
                      name={"amount"}
                      value={editGroupCreation?.amount}
                      // onChange={handleGroupEdit}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Duration Type"}
                      isLabel
                      size={"small"}
                      name={"duration_type"}
                      value={editGroupCreation?.duration_type}
                      // onChange={handleGroupEdit}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Duration"}
                      isLabel
                      size={"small"}
                      name={"duration"}
                      value={duration}
                      // onChange={handleGroupEdit}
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
                          name="group_fee"
                          checked={groupFee}
                          onChange={(e) => handleGroupEdit(e, null, "groupFee")}
                          size={"small"}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                        <CheckBoxComponent
                          checkLabel={"Transfer Fee"}
                          name="tranfer_fee"
                          checked={transferFee}
                          onChange={(e) =>
                            handleGroupEdit(e, null, "transferFee")
                          }
                          size={"small"}
                        />
                      </Grid>
                    </Grid>
                  </Grid>

                  {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Group Fee Amount"}
                      isLabel
                      size={"small"}
                      disabled={!groupFee}
                      value={group_fee_amt}
                      onChange={handleGroupEdit}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Transfer Fee Amount"}
                      isLabel
                      size={"small"}
                      disabled={!transferFee}
                      value={transfer_fee_amt}
                      onChange={handleGroupEdit}
                    />
                  </Grid> */}
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label={"Commencement Date"}
                      defaultValue={
                        commencement_date ? commencement_date : commencementDate
                      }
                      onChange={handleCommencement}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label={"Termination Date"}
                      defaultValue={
                        termination_date ? termination_date : terminationDate
                      }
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
                        value={auctionStartTime}
                        onChange={handleStartTimeChange}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <TimeComponent
                        timeLabel={"Auction End Time"}
                        value={auctionEndTime}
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
                        value={
                          first_auction_date
                            ? first_auction_date
                            : firstAuctionDate
                        }
                        onChange={handleGroupEdit}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label={"Next Auction Date"}
                        name={"next_auction_date"}
                        value={
                          next_auction_date
                            ? next_auction_date
                            : nextAuctionDate
                        }
                        onChange={handleGroupEdit}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <RangeSlider
                        onChange={(event, newValue) =>
                          handleGroupEdit(event, newValue, "slider")
                        }
                        value={sliderValue}
                        rangeLabel={"Min Bid - Max Bid"}
                      />
                    </Grid>
                  </Grid>
                  {/* <Grid
                    container
                    spacing={2}
                    sx={{ width: "100%" }}
                    p={1}
                    mt={-2}
                    ml={-1}
                  >
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12} ml={25}>
                      <TouchButton
                        text={"Save"}
                        onClick={handleEditSave}
                        style={{ marginTop: 3, float: "right" }}
                      />
                    </Grid>
                  </Grid> */}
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
                      <GoPlusCircle
                        onClick={handleAddTaxDetailsOpen}
                        style={{ float: "right" }}
                        size={25}
                        color="#ffff"
                        cursor={"pointer"}
                      />
                    </Grid>
                  </Grid>
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label={"Tax Announcement Date"}
                        name={"tax_announcement_date"}
                        value={taxData.tax_announcement_date}
                        onChange={handleGroupEdit}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"GST for Group Fee"}
                        isLabel
                        size={"small"}
                        name={"group_gst_amt"}
                        value={taxData.group_gst_amt}
                        onChange={handleGroupEdit}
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
                        label={"Group Fee"}
                        isLabel
                        size={"small"}
                        name={"group_fee_amt"}
                        disabled={!groupFee}
                        value={taxData.group_fee_amt}
                        onChange={handleGroupEdit}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"GST for Transfer Fee"}
                        isLabel
                        size={"small"}
                        name={"transfer_gst_amt"}
                        value={taxData.transfer_gst_amt}
                        onChange={handleGroupEdit}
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
                        label={"Transfer Fee"}
                        isLabel
                        size={"small"}
                        name={"transfer_fee_amt"}
                        // value={taxData.transfer_fee}
                        disabled={!transferFee}
                        value={taxData.transfer_fee_amt}
                        onChange={handleGroupEdit}
                      />
                    </Grid>
                  </Grid>
                  {isAddTaxDetailsOpen && (
                    <Box p={1} onClick={handleOpenTaxDetails}>
                      <TableComponent
                        heading={heading}
                        rows={taxDetails}
                        openModal
                        selectedData={setTaxData}
                        selectedPagination={selected}
                      />
                    </Box>
                  )}
                  <Grid
                    container
                    spacing={2}
                    sx={{ width: "100%" }}
                    p={1}
                    mt={-2}
                    ml={-1}
                  >
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12} ml={25}>
                      <TouchButton
                        text={"Save"}
                        onClick={handleEditSave}
                        style={{ marginTop: 3, float: "right" }}
                      />
                    </Grid>
                  </Grid>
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
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Deposit Amount"}
                      isLabel
                      size={"small"}
                      value={deposit_amount}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Deposit Date"}
                      isLabel
                      size={"small"}
                      value={deposit_date}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Deposit Bank"}
                      isLabel
                      size={"small"}
                      value={deposit_bank_name}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Deposit Type"}
                      isLabel
                      size={"small"}
                      value={deposit_type}
                    />
                  </Grid>

                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Maturity Date"}
                      isLabel
                      size={"small"}
                      value={maturity_date}
                    />
                  </Grid>
                  {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <FileUpload
                      labels={["Attachment"]}
                      newHrData={newHrData}
                      onFileChange={handleFileChange}
                      data={newHrData}
                    />
                  </Grid> */}
                </Grid>
              )}
              {selected === "group_roc_details" && (
                <div>
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      {/* <DropDown
                      isLabel
                      label={"Registration Office"}
                      isSearch
                      data={RegistrationOffice}
                      value={registration_office_name}
                    /> */}
                      <InputComponent
                        label={"Registration Office"}
                        isLabel
                        size={"small"}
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
                        data={nearestPolice}
                        name={"nearest_police_station"}
                        value={rocData?.nearest_police_station}
                        onChange={handleRocChange}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"PSO No"}
                        isLabel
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
                        defaultValue={rocData?.pso_date}
                        onChange={handleRocChange}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"Registration No"}
                        isLabel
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
                        defaultValue={rocData?.registration_date}
                        onChange={handleRocChange}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <FileUpload
                        labels={["PSO Document"]}
                        data={newHrData}
                        onFileChange={handleRocFileChange}
                        // errorText={ErrorMessage}
                        // setErrorMessage={setErrorMessage}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <FileUpload
                        labels={["Registration Document"]}
                        data={newHrData}
                        onFileChange={handleRocFileChange}
                        // errorText={ErrorMessage}
                        // setErrorMessage={setErrorMessage}
                      />
                    </Grid>
                  </Grid>
                  <Grid
                    container
                    spacing={2}
                    sx={{ width: "100%" }}
                    p={1}
                    mt={-2}
                    ml={-1}
                  >
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12} ml={25}>
                      <TouchButton
                        text={"Save"}
                        onClick={handleRocSubmit}
                        style={{ marginTop: 3, float: "right" }}
                      />
                    </Grid>
                  </Grid>
                </div>
              )}
            </Grid>
          </Grid>
        </Grid>
      ) : (
        !modelApplication ||
        !modelDues ||
        (!modelPaid && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {" "}
            <Box
              sx={{
                width: "800px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {" "}
              <Box sx={{ padding: "10px", width: "100%" }}>
                <Grid container spacing={2}>
                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <Card sx={{ background: "rgba(255, 255, 255, 0.13)" }}>
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        <Typography
                          variant="h6"
                          sx={{
                            textAlign: "center",
                            color: "#b1d0e0",
                            fontWeight: "600",
                            fontFamily: "Garet",
                            padding: "3px",
                            marginTop: "1rem",
                          }}
                        >
                          {Helpers.transformString(selected)}
                        </Typography>
                      </Grid>
                      <Grid container spacing={2} p={2}>
                        <Grid
                          item
                          xl={2}
                          lg={2}
                          md={2}
                          sm={12}
                          xs={12}
                          sx={{
                            display: { xs: "none", sm: "none", md: "block" },
                          }}
                        >
                          <SideBarTab
                            hoverIndex={hoverIndex}
                            setHoverIndex={setHoverIndex}
                            tabs={data}
                            setSelectedtab={setSelected}
                          />
                        </Grid>
                        <Grid item xl={10} lg={10} md={10} sm={12} xs={12}>
                          <Grid
                            sx={{
                              height: "90vh",
                              overflow: "auto",
                              marginTop: "0.5rem",
                              "& .css-1ic19cg-MuiGrid-root": {
                                width: "100%",
                              },
                              "&::-webkit-scrollbar": {
                                width: "0px",
                              },
                              "&::-webkit-scrollbar-thumb": {
                                backgroundColor: "#888",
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
                            {selected === "personal_details" && (
                              <Grid container spacing={2} p={3}>
                                {pathname !== "/hr" && (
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
                                      label={"Branch"}
                                      isSearch
                                      name="branch"
                                      data={branch}
                                      value={newApplicationForm.branch}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.branch}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      data={cachedData
                                        .slice(0, itemsToShow)
                                        .map((chit) => ({
                                          id: chit.id,
                                          name: chit.name,
                                        }))}
                                      name={"chitId"}
                                      value={newApplicationForm.chitId}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.chitId}
                                      isSearch
                                      onScroll={handleScroll}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Replacement for Transfer"}
                                      data={bool}
                                      name={"replacementForTransfer"}
                                      value={
                                        newApplicationForm.replacementForTransfer
                                          ? "Yes"
                                          : "No"
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Transfer Fees"}
                                      data={bool}
                                      name={"isTransferFee"}
                                      value={
                                        newApplicationForm.isTransferFee
                                          ? "Yes"
                                          : "No"
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Salutation"}
                                      name="salutation"
                                      data={salutation}
                                      value={newApplicationForm.salutation}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.salutation}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Full Name"}
                                      isLabel
                                      size={"small"}
                                      name={"fullName"}
                                      value={newApplicationForm.fullName}
                                      onChange={handleInputChange}
                                      capital={true}
                                      helperText={ErrorMessage.fullName}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Gender"}
                                      data={gender}
                                      name={"gender"}
                                      value={newApplicationForm.gender}
                                      onChange={handleInputChange}
                                      capital={true}
                                      error={ErrorMessage.gender}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Marital status"}
                                      isSearch
                                      data={maritalStatus}
                                      name={"maritalStatus"}
                                      value={newApplicationForm.maritalStatus}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.maritalStatus}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Father's Name"}
                                      isLabel
                                      size={"small"}
                                      name={"fatherName"}
                                      value={newApplicationForm.fatherName}
                                      onChange={handleInputChange}
                                      capital={true}
                                      helperText={ErrorMessage.fatherName}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Spouse Name"}
                                      isLabel
                                      size={"small"}
                                      onChange={handleInputChange}
                                      value={newApplicationForm.spouseName}
                                      name={"spouseName"}
                                      //  capital={true}
                                      partnername
                                      disabled={["unmarried", "divorced"]
                                        .filter((e) => e === selectedStatus)
                                        .includes(selectedStatus)}
                                      // helperText={ErrorMessage.spouseName}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DateComponent
                                      label={"Date of birth"}
                                      name={"dob"}
                                      // value={newApplicationForm.dob}
                                      value={selectedDate}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.dob}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Aadhar Card"}
                                      isLabel
                                      size={"small"}
                                      name={"aadharNo"}
                                      value={newApplicationForm.aadharNo}
                                      onChange={handleInputChange}
                                      adhar={true}
                                      helperText={ErrorMessage.aadharNo}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"Salutation"}
                                      name="salutation"
                                      data={salutation}
                                      value={newHrData.salutation}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.salutation}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Full Name"}
                                      isLabel
                                      size={"small"}
                                      name={"full_name"}
                                      value={newHrData.full_name}
                                      onChange={handleInputChange}
                                      capital={true}
                                      helperText={ErrorMessage.full_name}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    {/* new or existing */}
                                    <DropDown
                                      isLabel
                                      label={"Gender"}
                                      data={gender}
                                      name={"gender"}
                                      value={newHrData.gender}
                                      onChange={handleInputChange}
                                      capital={true}
                                      error={ErrorMessage.gender}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DateComponent
                                      label={"Birthday"}
                                      name={"dob"}
                                      value={newHrData.dob}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.dob}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Age"}
                                      isLabel
                                      size={"small"}
                                      name={"age"}
                                      value={newHrData.age}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.age}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    {/* new or existing */}
                                    <DropDown
                                      isLabel
                                      label={"Marital Status"}
                                      data={maritalStatus}
                                      name={"marital_status"}
                                      value={newHrData.marital_status}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.marital_status}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Father's Name"}
                                      isLabel
                                      size={"small"}
                                      name={"father_name"}
                                      value={newHrData.father_name}
                                      onChange={handleInputChange}
                                      capital={true}
                                      helperText={ErrorMessage.father_name}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Partner's Name"}
                                      isLabel
                                      size={"small"}
                                      name={"life_patner_name"}
                                      value={newHrData.life_patner_name}
                                      onChange={handleInputChange}
                                      capital={true}
                                      partnername
                                      disabled={["unmarried", "divorced"]
                                        .filter((e) => e === selectedStatus)
                                        .includes(selectedStatus)}
                                    />
                                  </Grid>
                                )}
                                {pathname === "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Aadhar Card"}
                                      isLabel
                                      size={"small"}
                                      name={"adhar_no"}
                                      value={newHrData.adhar_no}
                                      onChange={handleInputChange}
                                      adhar={true}
                                      helperText={ErrorMessage.adhar_no}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Email"}
                                      isLabel
                                      size={"small"}
                                      name={"email_id"}
                                      value={newHrData.email_id}
                                      onChange={handleInputChange}
                                      email={true}
                                      required
                                      helperText={ErrorMessage.email_id}
                                      errorText="Invalid email address"
                                    />
                                  </Grid>
                                )}
                                {/* {pathname !== "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Application Fees"}
                              isLabel
                              size={"small"}
                              value={newApplicationForm}
                              name={"app_fee"}
                              onChange={handleInputChange}
                              helperText={ErrorMessage.app_fee}
                            />
                          </Grid>
                        )}
                        {pathname !== "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Application Fee GST"}
                              isLabel
                              size={"small"}
                              value={newApplicationForm.app_fee_gst}
                              name={"app_fee_gst"}
                              onChange={handleInputChange}
                              helperText={ErrorMessage.app_fee_gst}
                            />
                          </Grid>
                        )}
                        {pathname !== "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Application Fee SGST"}
                              isLabel
                              size={"small"}
                              value={newApplicationForm.app_fee_sgst}
                              name={"app_fee_sgst"}
                              onChange={handleInputChange}
                              helperText={ErrorMessage.app_fee_sgst}
                            />
                          </Grid>
                        )}
                        {pathname !== "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Application Fee CGST"}
                              isLabel
                              size={"small"}
                              value={newApplicationForm.app_fee_cgst}
                              name={"app_fee_cgst"}
                              onChange={handleInputChange}
                              helperText={ErrorMessage.app_fee_cgst}
                            />
                          </Grid>
                        )} */}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Occupation"}
                                      isLabel
                                      size={"small"}
                                      value={newApplicationForm.occupation}
                                      name={"occupation"}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.occupation}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Smart Card Number"}
                                      isLabel
                                      size={"small"}
                                      value={newApplicationForm.smartCardNo}
                                      name={"smartCardNo"}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.smartCardNo}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DropDown
                                      label={"Source Of Income"}
                                      isLabel
                                      data={sourceIncome}
                                      size={"small"}
                                      value={newApplicationForm.sourceIncome}
                                      name={"sourceIncome"}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.sourceIncome}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Monthly Income"}
                                      isLabel
                                      size={"small"}
                                      value={newApplicationForm.monthlyIncome}
                                      name={"monthlyIncome"}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.monthlyIncome}
                                      inputMode="numeric"
                                      pattern="\d*"
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Other Income"}
                                      isLabel
                                      size={"small"}
                                      value={newApplicationForm.otherIncome}
                                      name={"otherIncome"}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.otherIncome}
                                      inputMode="numeric"
                                      pattern="\d*"
                                    />
                                  </Grid>
                                )}
                                {/* {pathname !== "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Created By"}
                              isLabel
                              size={"small"}
                              value={newApplicationForm.createdBy}
                              name={"createdBy"}
                              onChange={handleInputChange}
                              helperText={ErrorMessage.createdBy}
                            />
                          </Grid>
                        )}
                        {pathname !== "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              label={"Updated By"}
                              isLabel
                              size={"small"}
                              value={newApplicationForm.updatedBy}
                              name={"updatedBy"}
                              onChange={handleInputChange}
                              helperText={ErrorMessage.updatedBy}
                            />
                          </Grid>
                        )} */}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={12}
                                    lg={12}
                                    md={12}
                                    sm={12}
                                    xs={12}
                                  >
                                    <TextAreaComponent
                                      textAreaLabel={"Canvasser Comment"}
                                      isLabel
                                      size={"small"}
                                      value={
                                        newApplicationForm.canvasserComment
                                      }
                                      name={"canvasserComment"}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.canvasserComment}
                                    />
                                  </Grid>
                                )}
                              </Grid>
                            )}
                            {selected === "other_details" && (
                              <Grid container spacing={2} p={3}>
                                {pathname !== "/hr" && (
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
                                      size={"small"}
                                      name={"address"}
                                      value={newApplicationForm.address}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.address}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"City"}
                                      size={"small"}
                                      name={"city"}
                                      value={newApplicationForm.city}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.city}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"City"}
                                      size={"small"}
                                      name={"city"}
                                      value={newHrData.city}
                                      onChange={handleInputChange}
                                      capital={true}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Pincode"}
                                      size={"small"}
                                      name={"pincode"}
                                      value={newApplicationForm.pincode}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.pincode}
                                      inputMode="numeric"
                                      pattern="\d*"
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"State"}
                                      size={"small"}
                                      name={"state"}
                                      value={newApplicationForm.state}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.state}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Country"}
                                      size={"small"}
                                      name={"country"}
                                      value={newApplicationForm.country}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.country}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Mobile No"}
                                      size={"small"}
                                      name={"mobileNo"}
                                      value={newApplicationForm.mobileNo}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.mobileNo}
                                      inputMode="numeric"
                                      pattern="\d*"
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Alternative MobileNo"}
                                      size={"small"}
                                      name={"altMobileNo"}
                                      value={newApplicationForm.altMobileNo}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.altMobileNo}
                                      inputMode="numeric"
                                      pattern="\d*"
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Email"}
                                      size={"small"}
                                      name={"email"}
                                      value={newApplicationForm.email}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.email}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Nominee Name"}
                                      size={"small"}
                                      name={"nomineeName"}
                                      value={newApplicationForm.nomineeName}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.nomineeName}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Nominee Relationship"}
                                      size={"small"}
                                      data={nomineeRelationship}
                                      name={"nomineeRelation"}
                                      value={newApplicationForm.nomineeRelation}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.nomineeRelation}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Nominee Contact"}
                                      size={"small"}
                                      name={"nomineeContact"}
                                      value={newApplicationForm.nomineeContact}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.nomineeContact}
                                      inputMode="numeric"
                                      pattern="\d*"
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      textAreaLabel={"Nominee Address"}
                                      size={"small"}
                                      name={"nomineeAddress"}
                                      value={newApplicationForm.nomineeAddress}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.nomineeAddress}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Introducer Type"}
                                      data={introducerType}
                                      // onChange={handleChange}
                                      name={"introducerType"}
                                      value={newApplicationForm.introducerType}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.introducerType}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    {selectedState === "employee" ? (
                                      <DropDown
                                        isLabel
                                        label={"Employee Name"}
                                        data={introducerName}
                                        isSearch
                                        name={"employeeName"}
                                        value={newApplicationForm.employeeName}
                                        onChange={handleInputChange}
                                        error={ErrorMessage.employeeName}
                                      />
                                    ) : selectedState === "agent" ? (
                                      <InputComponent
                                        isLabel
                                        label={"Agent Name"}
                                        size={"small"}
                                        name={"agentName"}
                                        value={newApplicationForm.agentName}
                                        onChange={handleInputChange}
                                        helperText={ErrorMessage.agentName}
                                      />
                                    ) : (
                                      <InputComponent
                                        isLabel
                                        label={"Introducer Name"}
                                        size={"small"}
                                        // name={"employeeName"}
                                        // value={newApplicationForm.employeeName}
                                        // onChange={handleInputChange}
                                        // helperText={ErrorMessage.employeeName}
                                      />
                                    )}
                                  </Grid>
                                )}
                                {/* {pathname !== "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Re-Consider App"}
                              data={bool}
                              name={"reConsiderApp"}
                              value={newApplicationForm.reConsiderApp ? "Yes" : "No"} 
                              onChange={handleInputChange}
                              error={ErrorMessage.reConsiderApp}
                            />
                          </Grid>
                        )} */}
                                {pathname !== "/hr" && (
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
                                      label={"Refferal Code"}
                                      size={"small"}
                                      name={"refCode"}
                                      value={newApplicationForm.refCode}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.refCode}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" &&
                                  selectedState === "employee" && (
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
                                        label={"Employee Share"}
                                        size={"small"}
                                        name={"employeeShare"}
                                        value={newApplicationForm.employeeShare}
                                        onChange={handleInputChange}
                                        helperText={ErrorMessage.employeeShare}
                                        inputMode="numeric"
                                        pattern="\d*"
                                      />
                                    </Grid>
                                  )}
                                {pathname !== "/hr" &&
                                  selectedState === "agent" && (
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
                                        label={"Agent Commission"}
                                        size={"small"}
                                        name={"agentCommission"}
                                        value={
                                          newApplicationForm.agentCommission
                                        }
                                        onChange={handleInputChange}
                                        helperText={
                                          ErrorMessage.agentCommission
                                        }
                                        inputMode="numeric"
                                        pattern="\d*"
                                      />
                                    </Grid>
                                  )}
                                {/* {pathname !== "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"First Approval"}
                              data={bool}
                              name={"appFirstApproval"}
                              value={newApplicationForm.appFirstApproval ? "Yes" : "No"} 
                              onChange={handleInputChange}
                              error={ErrorMessage.appFirstApproval}
                            />
                          </Grid>
                        )}
                        {pathname !== "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"Final Approval"}
                              size={"small"}
                              data={bool}
                              name={"appFinalApproval"}
                              value={newApplicationForm.appFinalApproval ? "Yes" : "No"}
                              onChange={handleInputChange}
                              error={ErrorMessage.appFinalApproval}
                            />
                          </Grid>
                        )}
                        {pathname !== "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DropDown
                              isLabel
                              label={"FirstIns Paid"}
                              size={"small"}
                              name={"isFirstInsPaid"}
                              value={newApplicationForm.isFirstInsPaid ? "Yes" : "No"}
                              onChange={handleInputChange}
                              error={ErrorMessage.isFirstInsPaid}
                            />
                          </Grid>
                        )} */}
                              </Grid>
                            )}
                            {selected === "address_details" && (
                              <Grid container spacing={2} p={3}>
                                {pathname == "/hr" && (
                                  <Grid
                                    item
                                    xl={12}
                                    lg={12}
                                    md={12}
                                    sm={12}
                                    xs={12}
                                  >
                                    <TextAreaComponent
                                      textAreaLabel={"Address"}
                                      name={"address"}
                                      value={newHrData.address || ""}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.address}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"State"}
                                      size={"small"}
                                      name={"state"}
                                      value={newHrData.state}
                                      onChange={handleInputChange}
                                      capital={true}
                                      edit={!!ErrorMessage.state}
                                      helperText={ErrorMessage.state}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"Country"}
                                      size={"small"}
                                      name={"country"}
                                      value={newHrData.country}
                                      onChange={handleInputChange}
                                      capital={true}
                                      helperText={ErrorMessage.country}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"Pincode"}
                                      size={"small"}
                                      name={"pincode"}
                                      value={newHrData.pincode}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.pincode}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"Mobile No"}
                                      size={"small"}
                                      name={"mobile_no"}
                                      value={newHrData.mobile_no}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.mobile_no}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"Alternative MobileNo"}
                                      size={"small"}
                                      name={"alter_mobile_no"}
                                      value={newHrData.alter_mobile_no}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.alter_mobile_no}
                                    />
                                  </Grid>
                                )}
                              </Grid>
                            )}
                            {selected === "surety_details" && (
                              <Grid container spacing={2} p={3}>
                                {pathname !== "/hr" && (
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
                                      label={"Surety Type"}
                                      data={suretyType}
                                      onChange={handleSelectSurity}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" &&
                                  selectedSurity === "Property Security" && (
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
                                        label={"Property Type"}
                                        data={PropertySecurity}
                                        onChange={handleSelectPersonalProperty}
                                      />
                                    </Grid>
                                  )}
                                {selectedPersonalProperty &&
                                  propertyNames.includes(
                                    selectedPersonalProperty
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
                                        <CheckBoxComponent
                                          name="Registered Security Bond"
                                          value="Registered Security Bond"
                                          checked={
                                            selectedProperties ===
                                            "Registered Security Bond"
                                          }
                                          onChange={() =>
                                            handleProperty(
                                              "Registered Security Bond"
                                            )
                                          }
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
                                        <CheckBoxComponent
                                          name="Mere Deposit"
                                          value="Mere Deposit"
                                          checked={
                                            selectedProperties ===
                                            "Mere Deposit"
                                          }
                                          onChange={() =>
                                            handleProperty("Mere Deposit")
                                          }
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
                                        <CheckBoxComponent
                                          name="Registered Memorandum"
                                          value="Registered Memorandum"
                                          checked={
                                            selectedProperties ===
                                            "Registered Memorandum"
                                          }
                                          onChange={() =>
                                            handleProperty(
                                              "Registered Memorandum"
                                            )
                                          }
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
                                {pathname !== "/hr" &&
                                  selectedSurity === "UnderTaking" && (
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
                                        label={"No. of Months"}
                                        size={"small"}
                                      />
                                    </Grid>
                                  )}
                                {pathname !== "/hr" &&
                                  selectedSurity === "Others" && (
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
                                        label={"Others"}
                                        data={otherstype}
                                      />
                                    </Grid>
                                  )}
                                {pathname !== "/hr" &&
                                  selectedSurity === "Others" && (
                                    <Grid
                                      item
                                      xl={12}
                                      lg={12}
                                      md={12}
                                      sm={12}
                                      xs={12}
                                    >
                                      <FileUpload
                                        labels={["Others Document"]}
                                        //  newHrData={newHrData}
                                        onFileChange={handleFileChange}
                                        data={newHrData}
                                      />
                                    </Grid>
                                  )}
                                {pathname !== "/hr" &&
                                  selectedSurity ===
                                    "Business / Personal Surety" && (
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
                                        label={"Personal / Business Type"}
                                        data={personalSurety}
                                        onChange={handleSelectPersonalSurety}
                                      />
                                    </Grid>
                                  )}
                                {selectedPersonalSurety === "Employee" ||
                                selectedPersonalSurety === "Business" ? (
                                  <Grid
                                    container
                                    spacing={2}
                                    sx={{
                                      paddingTop: "16px",
                                      paddingLeft: "16px",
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
                                        label={"Number Of Guarenty"}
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
                                      <DropDown
                                        isLabel
                                        label={"Employee Type"}
                                        data={employeeType}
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
                                        label={"Anual Salary"}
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
                                      <TextAreaComponent
                                        isLabel
                                        textAreaLabel={"Address"}
                                        size={"small"}
                                      />
                                    </Grid>
                                  </Grid>
                                ) : selectedPersonalSurety === "pensionar" ||
                                  selectedPersonalSurety === "Spouse Surety" ? (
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
                                      size={"small"}
                                    />
                                  </Grid>
                                ) : null}
                                {pathname !== "/hr" &&
                                  (selectedSurity === "Chit Undertaking" ||
                                    selectedSurity === "Full Settlement" ||
                                    selectedSurity === "Continous Property" ||
                                    selectedSurity === "Final Settlement") && (
                                    <Grid
                                      container
                                      spacing={2}
                                      sx={{
                                        paddingTop: "16px",
                                        paddingLeft: "16px",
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
                                          data={chitType}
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
                                          label={"Lot No"}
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
                                          label={"Future Due"}
                                          size={"small"}
                                        />
                                      </Grid>
                                    </Grid>
                                  )}
                                {pathname !== "/hr" && (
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
                                      size={"small"}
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
                                    value={newHrData.emp_role}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.emp_role}
                                  />
                                  {/* current , tempotry,bussiness */}
                                </Grid>
                                {pathname == "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DateComponent
                                      label={"Date of Joining"}
                                      name={"date_of_joining"}
                                      value={newHrData.date_of_joining}
                                      onChange={handleInputChange}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"Department"}
                                      data={departmentType}
                                      name={"department"}
                                      value={newHrData.department}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.department}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"Designation"}
                                      data={designationType}
                                      name={"designation"}
                                      value={newHrData.designation}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.designation}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"Reporting Manager"}
                                      data={introducerName}
                                      name={"reporting_manager"}
                                      value={newHrData.reporting_manager}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.reporting_manager}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"Employee Rights"}
                                      size={"small"}
                                      name={"emp_rights"}
                                      value={newHrData.emp_rights}
                                      onChange={handleInputChange}
                                      // capital={true}
                                      helperText={ErrorMessage.emp_rights}
                                    />
                                  </Grid>
                                )}
                                {pathname == "/hr" && (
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
                                      label={"Pan Number"}
                                      size={"small"}
                                      name={"pan_number"}
                                      value={newHrData.pan_number}
                                      onChange={handleInputChange}
                                      capital={true}
                                      helperText={ErrorMessage.pan_number}
                                    />
                                  </Grid>
                                )}
                                {/* {pathname == "/hr" && (
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label={"Retype Password"}
                              size={"small"}
                              name={"pan_number"}
                              value={newHrData.pan_number}
                              onChange={handleInputChange}
                              error={ErrorMessage.pan_number}
                            />
                          </Grid>
                        )} */}
                                {pathname == "/hr" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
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
                                        checked={
                                          newHrData.ot_applicable === "yes"
                                        }
                                        onChange={handleInputChange}
                                      />
                                      <CheckBoxComponent
                                        name="ot_applicable"
                                        checkLabel="No"
                                        checked={
                                          newHrData.ot_applicable === "no"
                                        }
                                        onChange={handleInputChange}
                                      />
                                    </div>
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Rights"}
                                      size={"small"}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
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
                                      label={"Reporting To"}
                                      size={"small"}
                                    />
                                  </Grid>
                                )}
                              </Grid>
                            )}
                            {selected === "surety_to_others" && (
                              <Grid container spacing={2} p={3}>
                                <Grid
                                  item
                                  xl={12}
                                  lg={12}
                                  md={12}
                                  sm={12}
                                  xs={12}
                                >
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "space-between",
                                    }}
                                  >
                                    <p
                                      style={{
                                        fontSize: "16px",
                                        fontWeight: 600,
                                        color: "rgb(177, 208, 224)",
                                        fontFamily: "Garet",
                                      }}
                                    >
                                      Surety's Information
                                    </p>
                                    <Grid
                                      item
                                      xl={8}
                                      lg={8}
                                      md={8}
                                      sm={12}
                                      xs={12}
                                    >
                                      <DropDown data={suretyDataType} />
                                    </Grid>
                                  </div>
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
                                    label={"Aadhar Number"}
                                    size={"small"}
                                    value={searchValue}
                                    onChange={handleSelectedSurety}
                                    adhar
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
                                    label={"Member Name"}
                                    size={"small"}
                                    value={suretyData?.member_name}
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
                                    label={"Surety Id"}
                                    size={"small"}
                                    value={suretyData?.surety_id}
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
                                      <SubmitButton text={"Cancel"} />
                                    </Grid>
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={6}
                                      xs={6}
                                      mt={8}
                                      onClick={handleRequestClick}
                                    >
                                      <Box sx={{ float: "right" }}>
                                        <SubmitButton text={"Request"} />
                                      </Box>
                                    </Grid>
                                  </Grid>
                                </Grid>
                              </Grid>
                            )}
                            {selected === "family_chit_details" && (
                              <Grid container spacing={2} p={3}>
                                <Grid
                                  item
                                  xl={12}
                                  lg={12}
                                  md={12}
                                  sm={12}
                                  xs={12}
                                >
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
                                            src={Helpers.getProfileImage(
                                              26,
                                              "male"
                                            )}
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
                                            src={Helpers.getProfileImage(
                                              52,
                                              "female"
                                            )}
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
                              pathname == "/hr" && (
                                <Grid container spacing={2} p={1} mt={3}>
                                  <Grid
                                    item
                                    xl={12}
                                    lg={12}
                                    md={12}
                                    sm={12}
                                    xs={12}
                                  >
                                    <FileUpload
                                      labels={formLabel}
                                      data={formData}
                                      onFileChange={handleFileChange}
                                      errorText={ErrorMessage}
                                      setErrorMessage={setErrorMessage}
                                    />
                                  </Grid>
                                </Grid>
                              )}
                            {selected === "document_details" &&
                              pathname !== "/hr" && (
                                <Grid container spacing={2} mt={3}>
                                  <Grid
                                    item
                                    xl={11}
                                    lg={11}
                                    md={11}
                                    sm={12}
                                    xs={12}
                                  >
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
                                      <Typography color="error" variant="body2">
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
                                    <Grid
                                      item
                                      xl={11}
                                      lg={11}
                                      md={11}
                                      sm={12}
                                      xs={12}
                                    >
                                      <FileUpload
                                        labels={selectedDocuments}
                                        data={formData}
                                        onFileChange={handleFileChange}
                                      />
                                    </Grid>
                                  </Grid>
                                </Grid>
                              )}
                            {selected === "change_password" && (
                              // <ChangePassword />
                              <div>
                                <Grid container spacing={2} p={3}>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={12}
                                    xs={12}
                                  >
                                    <InputComponent
                                      label={"Old Password"}
                                      isLabel
                                      size={"small"}
                                      labelStyle={{
                                        margin: 5,
                                        color: "#b1d0e0",
                                        fontSize: 16,
                                        fontWeight: 600,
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
                                    <InputComponent
                                      label={"New Password"}
                                      isLabel
                                      size={"small"}
                                      labelStyle={{
                                        margin: 5,
                                        color: "#b1d0e0",
                                        fontSize: 16,
                                        fontWeight: 600,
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
                                    <InputComponent
                                      label={"Confirm Password"}
                                      isLabel
                                      size={"small"}
                                      labelStyle={{
                                        margin: 5,
                                        color: "#b1d0e0",
                                        fontSize: 16,
                                        fontWeight: 600,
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
                                    <InputComponent
                                      label={"Change Mobile NO"}
                                      isLabel
                                      size={"small"}
                                      labelStyle={{
                                        margin: 5,
                                        color: "#b1d0e0",
                                        fontSize: 16,
                                        fontWeight: 600,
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
                                    <InputComponent
                                      label={"Change Email ID"}
                                      isLabel
                                      size={"small"}
                                      labelStyle={{
                                        margin: 5,
                                        color: "#b1d0e0",
                                        fontSize: 16,
                                        fontWeight: 600,
                                      }}
                                    />
                                  </Grid>
                                </Grid>
                              </div>
                            )}
                          </Grid>
                          {selected !== "surety_to_others" &&
                            selected !== "family_chit_details" && (
                              <Grid
                                item
                                xl={12}
                                lg={12}
                                md={12}
                                sm={12}
                                xs={12}
                              >
                                <Grid container spacing={2}>
                                  {selected !== "personal_details" && (
                                    <Grid
                                      item
                                      xl={6}
                                      lg={6}
                                      md={6}
                                      sm={6}
                                      xs={6}
                                      mt={8}
                                      onClick={handlePrev}
                                    >
                                      <SubmitButton text={"Prev"} />
                                    </Grid>
                                  )}
                                  <Grid
                                    item
                                    xl={
                                      selected === "personal_details" ? 12 : 6
                                    }
                                    lg={
                                      selected === "personal_details" ? 12 : 6
                                    }
                                    md={
                                      selected === "personal_details" ? 12 : 6
                                    }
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
                                    >
                                      <Box>
                                        {/* Show Prev based on selected conditions */}
                                        {/* {((pathname === "/hr" && (selected === "address_details" || selected === "roles&rights" || selected === "document_details")) ||
                                (pathname !== "/hr" && selected === "otherdetails")) && (
                                  <SubmitButton text={"Prev"} onClick={handlePrev} />
                                )} */}
                                      </Box>
                                      <Box>
                                        {/* Show Save or Next based on selected conditions */}
                                        {selected === "personal_details" ? (
                                          <Box onClick={handleNext}>
                                            {" "}
                                            <SubmitButton text={"Next"} />
                                          </Box>
                                        ) : (pathname === "/hr" &&
                                            selected === "document_details") ||
                                          (pathname !== "/hr" &&
                                            selected === "other_details") ? (
                                          <Box onClick={handleNextSave}>
                                            {" "}
                                            <SubmitButton text={"Save"} />
                                          </Box>
                                        ) : (
                                          <Box onClick={handleNext}>
                                            {" "}
                                            <SubmitButton text={"Next"} />
                                          </Box>
                                        )}
                                      </Box>
                                    </Box>
                                  </Grid>
                                </Grid>
                              </Grid>
                            )}
                        </Grid>
                      </Grid>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </Box>
        ))
      )}
      {modelApplication && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {" "}
          <Box
            sx={{
              width: "800px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {" "}
            <Box sx={{ padding: "10px", width: "100%" }}>
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <Card sx={{ background: "rgba(255, 255, 255, 0.13)" }}>
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <Typography
                        variant="h6"
                        sx={{
                          textAlign: "center",
                          color: "#b1d0e0",
                          fontWeight: "600",
                          fontFamily: "Garet",
                          padding: "3px",
                          marginTop: "1rem",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "flex-start",
                            padding: "0.5rem",
                          }}
                        >
                          <div
                            style={{
                              border: "2px solid #b1d0e0",
                              width: "2rem",
                              height: "2rem",
                              borderRadius: "50%",
                              cursor: "pointer",
                            }}
                          >
                            <KeyboardBackspaceIcon onClick={goBackToTable} />
                          </div>
                        </div>
                        {Helpers.transformString(selected)}
                      </Typography>
                    </Grid>
                    <Grid container spacing={2} p={2}>
                      <Grid
                        item
                        xl={2}
                        lg={2}
                        md={2}
                        sm={12}
                        xs={12}
                        sx={{
                          display: { xs: "none", sm: "none", md: "block" },
                        }}
                      >
                        <SideBarTab
                          hoverIndex={hoverIndex}
                          setHoverIndex={setHoverIndex}
                          tabs={data}
                          setSelectedtab={setSelected}
                        />
                      </Grid>
                      <Grid item xl={10} lg={10} md={10} sm={12} xs={12}>
                        <Grid
                          sx={{
                            height: "90vh",
                            overflow: "auto",
                            marginTop: "0.5rem",
                            "& .css-1ic19cg-MuiGrid-root": {
                              width: "100%",
                            },
                            "&::-webkit-scrollbar": {
                              width: "0px",
                            },
                            "&::-webkit-scrollbar-thumb": {
                              backgroundColor: "#888",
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
                          {selected === "personal_details" && (
                            <Grid container spacing={2} p={3}>
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Branch"}
                                    isSearch
                                    name="branch"
                                    value={selectedData?.branch}
                                    size={"small"}
                                    error={ErrorMessage.branch}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Chit Id"}
                                    name={"chitId"}
                                    value={selectedData?.chit_id}
                                    size={"small"}
                                    error={ErrorMessage.chitId}
                                    isSearch
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Replacement for Transfer"}
                                    data={bool}
                                    name={"replacementForTransfer"}
                                    value={
                                      newApplicationForm.replacementForTransfer
                                        ? "Yes"
                                        : "No"
                                    }
                                    onChange={handleInputChange}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Transfer Fees"}
                                    data={bool}
                                    name={"isTransferFee"}
                                    value={
                                      newApplicationForm.isTransferFee
                                        ? "Yes"
                                        : "No"
                                    }
                                    onChange={handleInputChange}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Salutation"}
                                    name="salutation"
                                    data={salutation}
                                    value={newApplicationForm.salutation}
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
                                    name={"fullName"}
                                    value={newApplicationForm.fullName}
                                    onChange={handleInputChange}
                                    capital={true}
                                    helperText={ErrorMessage.fullName}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Gender"}
                                    data={gender}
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
                                    data={maritalStatus}
                                    name={"maritalStatus"}
                                    value={newApplicationForm.maritalStatus}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.maritalStatus}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Father's Name"}
                                    isLabel
                                    size={"small"}
                                    name={"fatherName"}
                                    value={newApplicationForm.fatherName}
                                    onChange={handleInputChange}
                                    capital={true}
                                    helperText={ErrorMessage.fatherName}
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
                                    value={newApplicationForm.spouseName}
                                    name={"spouseName"}
                                    partnername
                                    disabled={["unmarried", "divorced"]
                                      .filter((e) => e === selectedStatus)
                                      .includes(selectedStatus)}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DateComponent
                                    label={"Date of birth"}
                                    name={"dob"}
                                    value={selectedDate}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.dob}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Aadhar Card"}
                                    isLabel
                                    size={"small"}
                                    name={"aadharNo"}
                                    value={newApplicationForm.aadharNo}
                                    onChange={handleInputChange}
                                    adhar={true}
                                    helperText={ErrorMessage.aadharNo}
                                  />
                                </Grid>
                              )}
                              {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Salutation"}
                                    name="salutation"
                                    data={salutation}
                                    value={newHrData.salutation}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.salutation}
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
                                    value={newHrData.full_name}
                                    onChange={handleInputChange}
                                    capital={true}
                                    helperText={ErrorMessage.full_name}
                                  />
                                </Grid>
                              )}
                              {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Gender"}
                                    data={gender}
                                    name={"gender"}
                                    value={newHrData.gender}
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
                                    value={newHrData.dob}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.dob}
                                  />
                                </Grid>
                              )}
                              {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Age"}
                                    isLabel
                                    size={"small"}
                                    name={"age"}
                                    value={newHrData.age}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.age}
                                  />
                                </Grid>
                              )}
                              {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Marital Status"}
                                    data={maritalStatus}
                                    name={"marital_status"}
                                    value={newHrData.marital_status}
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
                                    value={newHrData.father_name}
                                    onChange={handleInputChange}
                                    capital={true}
                                    helperText={ErrorMessage.father_name}
                                  />
                                </Grid>
                              )}
                              {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Partner's Name"}
                                    isLabel
                                    size={"small"}
                                    name={"life_patner_name"}
                                    value={newHrData.life_patner_name}
                                    onChange={handleInputChange}
                                    capital={true}
                                    partnername
                                    disabled={["unmarried", "divorced"]
                                      .filter((e) => e === selectedStatus)
                                      .includes(selectedStatus)}
                                  />
                                </Grid>
                              )}
                              {pathname === "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Aadhar Card"}
                                    isLabel
                                    size={"small"}
                                    name={"adhar_no"}
                                    value={newHrData.adhar_no}
                                    onChange={handleInputChange}
                                    adhar={true}
                                    helperText={ErrorMessage.adhar_no}
                                  />
                                </Grid>
                              )}
                              {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Email"}
                                    isLabel
                                    size={"small"}
                                    name={"email_id"}
                                    value={newHrData.email_id}
                                    onChange={handleInputChange}
                                    email={true}
                                    required
                                    helperText={ErrorMessage.email_id}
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
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Smart Card Number"}
                                    isLabel
                                    size={"small"}
                                    value={newApplicationForm.smartCardNo}
                                    name={"smartCardNo"}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.smartCardNo}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    label={"Source Of Income"}
                                    isLabel
                                    data={sourceIncome}
                                    size={"small"}
                                    value={newApplicationForm.sourceIncome}
                                    name={"sourceIncome"}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.sourceIncome}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Monthly Income"}
                                    isLabel
                                    size={"small"}
                                    value={newApplicationForm.monthlyIncome}
                                    name={"monthlyIncome"}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.monthlyIncome}
                                    inputMode="numeric"
                                    pattern="\d*"
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Other Income"}
                                    isLabel
                                    size={"small"}
                                    value={newApplicationForm.otherIncome}
                                    name={"otherIncome"}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.otherIncome}
                                    inputMode="numeric"
                                    pattern="\d*"
                                  />
                                </Grid>
                              )}

                              {pathname !== "/hr" && (
                                <Grid
                                  item
                                  xl={12}
                                  lg={12}
                                  md={12}
                                  sm={12}
                                  xs={12}
                                >
                                  <TextAreaComponent
                                    textAreaLabel={"Canvasser Comment"}
                                    isLabel
                                    size={"small"}
                                    value={newApplicationForm.canvasserComment}
                                    name={"canvasserComment"}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.canvasserComment}
                                  />
                                </Grid>
                              )}
                            </Grid>
                          )}
                          {selected === "other_details" && (
                            <Grid container spacing={2} p={3}>
                              {pathname !== "/hr" && (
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
                                    value={newHrData.city}
                                    onChange={handleInputChange}
                                    capital={true}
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
                                    inputMode="numeric"
                                    pattern="\d*"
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
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Mobile No"}
                                    size={"small"}
                                    name={"mobileNo"}
                                    value={newApplicationForm.mobileNo}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.mobileNo}
                                    inputMode="numeric"
                                    pattern="\d*"
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Alternative MobileNo"}
                                    size={"small"}
                                    name={"altMobileNo"}
                                    value={newApplicationForm.altMobileNo}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.altMobileNo}
                                    inputMode="numeric"
                                    pattern="\d*"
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
                                    helperText={ErrorMessage.email}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Nominee Name"}
                                    size={"small"}
                                    name={"nomineeName"}
                                    value={newApplicationForm.nomineeName}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.nomineeName}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Nominee Relationship"}
                                    size={"small"}
                                    data={nomineeRelationship}
                                    name={"nomineeRelation"}
                                    value={newApplicationForm.nomineeRelation}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.nomineeRelation}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Nominee Contact"}
                                    size={"small"}
                                    name={"nomineeContact"}
                                    value={newApplicationForm.nomineeContact}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.nomineeContact}
                                    inputMode="numeric"
                                    pattern="\d*"
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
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
                                    textAreaLabel={"Nominee Address"}
                                    size={"small"}
                                    name={"nomineeAddress"}
                                    value={newApplicationForm.nomineeAddress}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.nomineeAddress}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Introducer Type"}
                                    data={introducerType}
                                    name={"introducerType"}
                                    value={newApplicationForm.introducerType}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.introducerType}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  {selectedState === "employee" ? (
                                    <DropDown
                                      isLabel
                                      label={"Employee Name"}
                                      data={introducerName}
                                      isSearch
                                      name={"employeeName"}
                                      value={newApplicationForm.employeeName}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.employeeName}
                                    />
                                  ) : selectedState === "agent" ? (
                                    <InputComponent
                                      isLabel
                                      label={"Agent Name"}
                                      size={"small"}
                                      name={"agentName"}
                                      value={newApplicationForm.agentName}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.agentName}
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

                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Refferal Code"}
                                    size={"small"}
                                    name={"refCode"}
                                    value={newApplicationForm.refCode}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.refCode}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" &&
                                selectedState === "employee" && (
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
                                      label={"Employee Share"}
                                      size={"small"}
                                      name={"employeeShare"}
                                      value={newApplicationForm.employeeShare}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.employeeShare}
                                      inputMode="numeric"
                                      pattern="\d*"
                                    />
                                  </Grid>
                                )}
                              {pathname !== "/hr" &&
                                selectedState === "agent" && (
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
                                      label={"Agent Commission"}
                                      size={"small"}
                                      name={"agentCommission"}
                                      value={newApplicationForm.agentCommission}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.agentCommission}
                                      inputMode="numeric"
                                      pattern="\d*"
                                    />
                                  </Grid>
                                )}
                            </Grid>
                          )}
                          {selected === "address_details" && (
                            <Grid container spacing={2} p={3}>
                              {pathname == "/hr" && (
                                <Grid
                                  item
                                  xl={12}
                                  lg={12}
                                  md={12}
                                  sm={12}
                                  xs={12}
                                >
                                  <TextAreaComponent
                                    textAreaLabel={"Address"}
                                    name={"address"}
                                    value={newHrData.address || ""}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.address}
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
                                    value={newHrData.state}
                                    onChange={handleInputChange}
                                    capital={true}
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
                                    value={newHrData.country}
                                    onChange={handleInputChange}
                                    capital={true}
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
                                    value={newHrData.pincode}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.pincode}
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
                                    value={newHrData.mobile_no}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.mobile_no}
                                  />
                                </Grid>
                              )}
                              {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Alternative MobileNo"}
                                    size={"small"}
                                    name={"alter_mobile_no"}
                                    value={newHrData.alter_mobile_no}
                                    onChange={handleInputChange}
                                    helperText={ErrorMessage.alter_mobile_no}
                                  />
                                </Grid>
                              )}
                            </Grid>
                          )}
                          {selected === "surety_details" && (
                            <Grid container spacing={2} p={3}>
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Surety Type"}
                                    data={suretyType}
                                    onChange={handleSelectSurity}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" &&
                                selectedSurity === "Property Security" && (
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
                                      label={"Property Type"}
                                      data={PropertySecurity}
                                      onChange={handleSelectPersonalProperty}
                                    />
                                  </Grid>
                                )}
                              {selectedPersonalProperty &&
                                propertyNames.includes(
                                  selectedPersonalProperty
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
                                      <CheckBoxComponent
                                        name="Registered Security Bond"
                                        value="Registered Security Bond"
                                        checked={
                                          selectedProperties ===
                                          "Registered Security Bond"
                                        }
                                        onChange={() =>
                                          handleProperty(
                                            "Registered Security Bond"
                                          )
                                        }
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
                                      <CheckBoxComponent
                                        name="Mere Deposit"
                                        value="Mere Deposit"
                                        checked={
                                          selectedProperties === "Mere Deposit"
                                        }
                                        onChange={() =>
                                          handleProperty("Mere Deposit")
                                        }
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
                                      <CheckBoxComponent
                                        name="Registered Memorandum"
                                        value="Registered Memorandum"
                                        checked={
                                          selectedProperties ===
                                          "Registered Memorandum"
                                        }
                                        onChange={() =>
                                          handleProperty(
                                            "Registered Memorandum"
                                          )
                                        }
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
                              {pathname !== "/hr" &&
                                selectedSurity === "UnderTaking" && (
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
                                      label={"No. of Months"}
                                      size={"small"}
                                    />
                                  </Grid>
                                )}
                              {pathname !== "/hr" &&
                                selectedSurity === "Others" && (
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
                                      label={"Others"}
                                      data={otherstype}
                                    />
                                  </Grid>
                                )}
                              {pathname !== "/hr" &&
                                selectedSurity === "Others" && (
                                  <Grid
                                    item
                                    xl={12}
                                    lg={12}
                                    md={12}
                                    sm={12}
                                    xs={12}
                                  >
                                    <FileUpload
                                      labels={["Others Document"]}
                                      //  newHrData={newHrData}
                                      onFileChange={handleFileChange}
                                      data={newHrData}
                                    />
                                  </Grid>
                                )}
                              {pathname !== "/hr" &&
                                selectedSurity ===
                                  "Business / Personal Surety" && (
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
                                      label={"Personal / Business Type"}
                                      data={personalSurety}
                                      onChange={handleSelectPersonalSurety}
                                    />
                                  </Grid>
                                )}
                              {selectedPersonalSurety === "Employee" ||
                              selectedPersonalSurety === "Business" ? (
                                <Grid
                                  container
                                  spacing={2}
                                  sx={{
                                    paddingTop: "16px",
                                    paddingLeft: "16px",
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
                                      label={"Number Of Guarenty"}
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
                                    <DropDown
                                      isLabel
                                      label={"Employee Type"}
                                      data={employeeType}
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
                                      label={"Anual Salary"}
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
                                    <TextAreaComponent
                                      isLabel
                                      textAreaLabel={"Address"}
                                      size={"small"}
                                    />
                                  </Grid>
                                </Grid>
                              ) : selectedPersonalSurety === "pensionar" ||
                                selectedPersonalSurety === "Spouse Surety" ? (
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
                                    size={"small"}
                                  />
                                </Grid>
                              ) : null}
                              {pathname !== "/hr" &&
                                (selectedSurity === "Chit Undertaking" ||
                                  selectedSurity === "Full Settlement" ||
                                  selectedSurity === "Continous Property" ||
                                  selectedSurity === "Final Settlement") && (
                                  <Grid
                                    container
                                    spacing={2}
                                    sx={{
                                      paddingTop: "16px",
                                      paddingLeft: "16px",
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
                                        data={chitType}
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
                                        label={"Lot No"}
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
                                        label={"Future Due"}
                                        size={"small"}
                                      />
                                    </Grid>
                                  </Grid>
                                )}
                              {pathname !== "/hr" && (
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
                                    size={"small"}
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
                                  value={newHrData.emp_role}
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
                                    value={newHrData.date_of_joining}
                                    onChange={handleInputChange}
                                  />
                                </Grid>
                              )}
                              {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Department"}
                                    data={departmentType}
                                    name={"department"}
                                    value={newHrData.department}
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
                                    value={newHrData.designation}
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
                                    data={introducerName}
                                    name={"reporting_manager"}
                                    value={newHrData.reporting_manager}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.reporting_manager}
                                  />
                                </Grid>
                              )}
                              {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Employee Rights"}
                                    size={"small"}
                                    name={"emp_rights"}
                                    value={newHrData.emp_rights}
                                    onChange={handleInputChange}
                                    // capital={true}
                                    helperText={ErrorMessage.emp_rights}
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
                                    value={newHrData.pan_number}
                                    onChange={handleInputChange}
                                    capital={true}
                                    helperText={ErrorMessage.pan_number}
                                  />
                                </Grid>
                              )}

                              {pathname == "/hr" && (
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
                                      checked={
                                        newHrData.ot_applicable === "yes"
                                      }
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
                          {selected === "surety_to_others" && (
                            <Grid container spacing={2} p={3}>
                              <Grid
                                item
                                xl={12}
                                lg={12}
                                md={12}
                                sm={12}
                                xs={12}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                  }}
                                >
                                  <p
                                    style={{
                                      fontSize: "16px",
                                      fontWeight: 600,
                                      color: "rgb(177, 208, 224)",
                                      fontFamily: "Garet",
                                    }}
                                  >
                                    Surety's Information
                                  </p>
                                  <Grid
                                    item
                                    xl={8}
                                    lg={8}
                                    md={8}
                                    sm={12}
                                    xs={12}
                                  >
                                    <DropDown data={suretyDataType} />
                                  </Grid>
                                </div>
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
                                  label={"Aadhar Number"}
                                  size={"small"}
                                  value={searchValue}
                                  onChange={handleSelectedSurety}
                                  adhar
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
                                  label={"Member Name"}
                                  size={"small"}
                                  value={suretyData?.member_name}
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
                                  label={"Surety Id"}
                                  size={"small"}
                                  value={suretyData?.surety_id}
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
                                    <SubmitButton text={"Cancel"} />
                                  </Grid>
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={6}
                                    xs={6}
                                    mt={8}
                                    onClick={handleRequestClick}
                                  >
                                    <Box sx={{ float: "right" }}>
                                      <SubmitButton text={"Request"} />
                                    </Box>
                                  </Grid>
                                </Grid>
                              </Grid>
                            </Grid>
                          )}
                          {selected === "family_chit_details" && (
                            <Grid container spacing={2} p={3}>
                              <Grid
                                item
                                xl={12}
                                lg={12}
                                md={12}
                                sm={12}
                                xs={12}
                              >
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
                                          src={Helpers.getProfileImage(
                                            26,
                                            "male"
                                          )}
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
                                          src={Helpers.getProfileImage(
                                            52,
                                            "female"
                                          )}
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
                            pathname == "/hr" && (
                              <Grid container spacing={2} p={1} mt={3}>
                                <Grid
                                  item
                                  xl={12}
                                  lg={12}
                                  md={12}
                                  sm={12}
                                  xs={12}
                                >
                                  <FileUpload
                                    labels={formLabel}
                                    data={formData}
                                    onFileChange={handleFileChange}
                                    errorText={ErrorMessage}
                                    setErrorMessage={setErrorMessage}
                                  />
                                </Grid>
                              </Grid>
                            )}
                          {selected === "document_details" &&
                            pathname !== "/hr" && (
                              <Grid container spacing={2} mt={3}>
                                <Grid
                                  item
                                  xl={11}
                                  lg={11}
                                  md={11}
                                  sm={12}
                                  xs={12}
                                >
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
                                    <Typography color="error" variant="body2">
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
                                  <Grid
                                    item
                                    xl={11}
                                    lg={11}
                                    md={11}
                                    sm={12}
                                    xs={12}
                                  >
                                    <FileUpload
                                      labels={selectedDocuments}
                                      data={formData}
                                      onFileChange={handleFileChange}
                                    />
                                  </Grid>
                                </Grid>
                              </Grid>
                            )}
                          {selected === "change_password" && (
                            // <ChangePassword />
                            <div>
                              <Grid container spacing={2} p={3}>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Old Password"}
                                    isLabel
                                    size={"small"}
                                    labelStyle={{
                                      margin: 5,
                                      color: "#b1d0e0",
                                      fontSize: 16,
                                      fontWeight: 600,
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"New Password"}
                                    isLabel
                                    size={"small"}
                                    labelStyle={{
                                      margin: 5,
                                      color: "#b1d0e0",
                                      fontSize: 16,
                                      fontWeight: 600,
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Confirm Password"}
                                    isLabel
                                    size={"small"}
                                    labelStyle={{
                                      margin: 5,
                                      color: "#b1d0e0",
                                      fontSize: 16,
                                      fontWeight: 600,
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Change Mobile NO"}
                                    isLabel
                                    size={"small"}
                                    labelStyle={{
                                      margin: 5,
                                      color: "#b1d0e0",
                                      fontSize: 16,
                                      fontWeight: 600,
                                    }}
                                  />
                                </Grid>
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Change Email ID"}
                                    isLabel
                                    size={"small"}
                                    labelStyle={{
                                      margin: 5,
                                      color: "#b1d0e0",
                                      fontSize: 16,
                                      fontWeight: 600,
                                    }}
                                  />
                                </Grid>
                              </Grid>
                            </div>
                          )}
                        </Grid>
                        {selected !== "surety_to_others" &&
                          selected !== "family_chit_details" && (
                            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                              <Grid container spacing={2}>
                                {selected !== "personal_details" && (
                                  <Grid
                                    item
                                    xl={6}
                                    lg={6}
                                    md={6}
                                    sm={6}
                                    xs={6}
                                    mt={8}
                                    onClick={handlePrev}
                                  >
                                    <SubmitButton text={"Prev"} />
                                  </Grid>
                                )}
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
                                  >
                                    <Box></Box>
                                    <Box>
                                      {selected === "personal_details" ? (
                                        <Box onClick={handleNext}>
                                          {" "}
                                          <SubmitButton text={"Next"} />
                                        </Box>
                                      ) : (pathname === "/hr" &&
                                          selected === "document_details") ||
                                        (pathname !== "/hr" &&
                                          selected === "other_details") ? (
                                        <Box onClick={handleNextSave}>
                                          {" "}
                                          <SubmitButton text={"Save"} />
                                        </Box>
                                      ) : (
                                        <Box onClick={handleNext}>
                                          {" "}
                                          <SubmitButton text={"Next"} />
                                        </Box>
                                      )}
                                    </Box>
                                  </Box>
                                </Grid>
                              </Grid>
                            </Grid>
                          )}
                      </Grid>
                    </Grid>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Box>
      )}

      {modelDues && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {" "}
          <Box
            sx={{
              width: "80%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {" "}
            <Box sx={{ padding: "10px", width: "100%" }}>
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <Card sx={{ background: "rgba(255, 255, 255, 0.13)" }}>
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <Typography
                        variant="h6"
                        sx={{
                          textAlign: "center",
                          color: "#b1d0e0",
                          fontWeight: "600",
                          fontFamily: "Garet",
                          padding: "3px",
                          marginTop: "1rem",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "flex-start",
                            padding: "0.5rem",
                          }}
                        >
                          <div
                            style={{
                              border: "2px solid #b1d0e0",
                              width: "2rem",
                              height: "2rem",
                              borderRadius: "50%",
                              cursor: "pointer",
                            }}
                          >
                            <KeyboardBackspaceIcon
                              onClick={goBackToTable}
                              sx={{ marginTop: "0.15rem" }}
                            />
                          </div>
                        </div>
                        {Helpers.transformString(selected)}
                      </Typography>
                    </Grid>
                    <Grid container spacing={2} p={2}>
                      <Grid
                        item
                        xl={2}
                        lg={2}
                        md={2}
                        sm={12}
                        xs={12}
                        sx={{
                          display: { xs: "none", sm: "none", md: "block" },
                        }}
                      >
                        <SideBarTab
                          hoverIndex={hoverIndex}
                          setHoverIndex={setHoverIndex}
                          tabs={data}
                          setSelectedtab={setSelected}
                        />
                      </Grid>
                      <Grid item xl={10} lg={10} md={10} sm={12} xs={12}>
                        <Grid
                          sx={{
                            height: "90vh",
                            overflow: "auto",
                            marginTop: "0.5rem",
                            "& .css-1ic19cg-MuiGrid-root": {
                              width: "100%",
                            },
                            "&::-webkit-scrollbar": {
                              width: "0px",
                            },
                            "&::-webkit-scrollbar-thumb": {
                              backgroundColor: "#888",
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
                          {selected === "dues_latest_details" && (
                            <Grid container spacing={2} p={3}>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Transaction Date"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Chit ID"}
                                  value={selectedData?.chit_id}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Ticket No"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Member Name"}
                                  value={selectedData?.member_name}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Branch"}
                                  value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"No Of Ins Dues"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"App Fee Amount"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"App Fee GST"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"App Fee SGST"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"App Fee CGST"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Net Due Amount"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Excess Amount"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"No Of Ins Due Amount"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"To Pay"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Amount Paid"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Winner Status"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Surety Type"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Dividend With Held"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Collection Executive"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                            </Grid>
                          )}
                          {selected === "collection_details" && (
                            <Grid container spacing={2} p={3}>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent
                                  label={"Transaction Date"}
                                  name={"transaction_date"}
                                  onChange={handleChange}
                                  // value={selectedData?.branch}
                                  // error={ErrorMessage.branch}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label="Amount Paid For"
                                  data={paymentMode}
                                  name="documents"
                                  onChange={handleDocumentChange}
                                  // value={selectedData?.branch}
                                  // error={ErrorMessage.branch}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  label={"Charge Type"}
                                  isLabel
                                  data={chargeTypes}
                                  name="documents"
                                  onChange={handleDropdownChange}
                                  value={dropdownValue}
                                  // error={ErrorMessage.branch}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  label={"Mode Of Type"}
                                  isLabel
                                  data={modeOfPayment}
                                  onChange={handleSelectMode}
                                  value={selectedMode}
                                  // error={ErrorMessage.branch}
                                />
                              </Grid>

                              {(selectedMode == "Cheque" ||
                                selectedMode == "NEFT" ||
                                selectedMode == "IMPS") && (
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
                                      label={"Deposit Bank"}
                                      isLabel
                                      data={depositBank}
                                      onChange={handleDropdownChange}
                                      value={dropdownValue}
                                      // error={ErrorMessage.branch}
                                    />
                                  </Grid>
                                  {selectedMode == "Cheque" && (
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
                                        label={"Source Bank"}
                                        name={"source_bank"}
                                        size={"small"}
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
                                      label={"Cheque/Trans No"}
                                      name={"cheque_trans_no"}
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
                                      label={"Cheque/Trans Date"}
                                      name={"cheque_transaction_date"}
                                      onChange={handleChange}
                                      // value={selectedData?.branch}
                                      // error={ErrorMessage.branch}
                                    />
                                  </Grid>
                                </>
                              )}
                              {selectedMode == "Prize Money Adjustment" && (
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
                                      label={"Chit ID"}
                                      name={"chit_id"}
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
                                      label={"Ticket No"}
                                      name={"ticket_no"}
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
                                      label={"Available Prize Amount"}
                                      name={"available_prize_amount"}
                                      size={"small"}
                                    />
                                  </Grid>
                                </>
                              )}
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Amount"}
                                  name={"amount"}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Denomination Details/Comments"}
                                  name={"denomination_details_comments"}
                                  size={"small"}
                                />
                              </Grid>
                            </Grid>
                          )}
                          {selected === "installments_due & recipt_track" && (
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
                                  <TouchButton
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
                                  />
                                </div>

                                <TableComponent
                                  heading={installmentDues}
                                  rows={installmentDueDummy}
                                />
                              </Box>
                              <Box>
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "flex-start",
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
                                    Recipt Track
                                  </h1>
                                </div>

                                <TableComponent
                                  heading={reciptHeading}
                                  rows={reciptDummyData}
                                  selectedPagination
                                />
                              </Box>
                            </Grid>
                          )}
                        </Grid>
                        <Box
                          sx={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "24px",
                          }}
                        >
                          <Box>
                            {(selected === "collection_details" ||
                              selected === "dues_latest_details") && (
                              <SubmitButton text={"Cancel"} />
                            )}
                          </Box>
                          <Box>
                            {selected === "collection_details" && (
                              <SubmitButton text={"Save"} />
                            )}
                            {selected === "dues_latest_details" && (
                              <SubmitButton
                                text={"Collect"}
                                onClick={handleNext}
                              />
                            )}
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Box>
      )}
      {modelPaid && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {" "}
          <Box
            sx={{
              width: "80%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {" "}
            <Box sx={{ padding: "10px", width: "100%" }}>
              <Grid container spacing={2}>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <Card sx={{ background: "rgba(255, 255, 255, 0.13)" }}>
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <Typography
                        variant="h6"
                        sx={{
                          textAlign: "center",
                          color: "#b1d0e0",
                          fontWeight: "600",
                          fontFamily: "Garet",
                          padding: "3px",
                          marginTop: "1rem",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "flex-start",
                            padding: "0.5rem",
                          }}
                        >
                          <div
                            style={{
                              border: "2px solid #b1d0e0",
                              width: "2rem",
                              height: "2rem",
                              borderRadius: "50%",
                              cursor: "pointer",
                            }}
                          >
                            <KeyboardBackspaceIcon
                              onClick={goBackToTable}
                              sx={{ marginTop: "0.15rem" }}
                            />
                          </div>
                        </div>
                        {Helpers.transformString(selected)}
                      </Typography>
                    </Grid>
                    <Grid container spacing={2} p={2}>
                      <Grid
                        item
                        xl={2}
                        lg={2}
                        md={2}
                        sm={12}
                        xs={12}
                        sx={{
                          display: { xs: "none", sm: "none", md: "block" },
                        }}
                      >
                        <SideBarTab
                          hoverIndex={hoverIndex}
                          setHoverIndex={setHoverIndex}
                          tabs={data}
                          setSelectedtab={setSelected}
                        />
                      </Grid>
                      <Grid item xl={10} lg={10} md={10} sm={12} xs={12}>
                        <Grid
                          sx={{
                            height: "90vh",
                            overflow: "auto",
                            marginTop: "0.5rem",
                            "& .css-1ic19cg-MuiGrid-root": {
                              width: "100%",
                            },
                            "&::-webkit-scrollbar": {
                              width: "0px",
                            },
                            "&::-webkit-scrollbar-thumb": {
                              backgroundColor: "#888",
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
                          {selected === "collecting_details" && (
                            <Grid container spacing={2} p={3}>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Recipt Number"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Transaction Date"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Chit ID"}
                                  value={selectedData?.chit_id}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Ticket No"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Member Name"}
                                  value={selectedData?.member_name}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"No Of Ins Paid"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Amount Paid"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Status"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Collection Executive"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Amount Paid For"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Denomination Details/Comments"}
                                  // value={selectedData?.branch}
                                  size={"small"}
                                />
                              </Grid>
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
                                  <TouchButton error text={"Close"} />
                                </Box>
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    flexWrap: "wrap",
                                    gap: "0.5rem",
                                  }}
                                >
                                  <SubmitButton text={"Approved"} />
                                  <SubmitButton text={"Rejected"} />
                                  <SubmitButton text={"Cancel"} />
                                </Box>
                              </Box>
                            </Grid>
                          )}

                          {selected === "payment_track & recipt_track" && (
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
                                  <h1
                                    style={{
                                      fontSize: "16px",
                                      fontWeight: 600,
                                      color: "rgb(177, 208, 224)",
                                      fontFamily: "Garet",
                                    }}
                                  >
                                    Payments Track
                                  </h1>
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
                                  heading={paidHeadings}
                                  rows={paidDetails}
                                  selectedPagination
                                />
                              </Box>
                              <Box>
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "flex-start",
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
                                    Receipt Track
                                  </h1>
                                </div>

                                <TableComponent
                                  heading={reciptHeading}
                                  rows={reciptDummyData}
                                  selectedPagination
                                />
                              </Box>
                            </Grid>
                          )}
                        </Grid>
                      </Grid>
                    </Grid>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Box>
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
    </>
  );
};

export default ApplicationForm;
