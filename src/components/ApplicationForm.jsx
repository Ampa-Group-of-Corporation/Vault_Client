import { Box, Button, Card, Checkbox, Grid, TextField, Typography } from "@mui/material";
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
  updateDynamicResource,
} from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import { background_color, font_color, text_color, success } from "../utills/style";
import CheckBoxComponent from "./CheckBoxComponent";
import TextAreaComponent from "./TextAreaComponent";
import Loader from "../components/loader/Loader";
import RangeSlider from "./RangeSlider";
import TimeComponent from "./TimeComponent";
import SweetAlert from "./SweetAlert";
import styled from "styled-components";
import axios from "axios";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import TouchButton from "./Buttons/TouchButton";
import { instance } from "../utills/instance";
import moment from "moment-timezone";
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
  { id: 8, head: "Details" }
];

const paidHeadings = [
  { id: 1, head: "Ins No" },
  { id: 2, head: "Amount" },
  { id: 3, head: "Details" }
]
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
    details: "Chit Subscribtion Recieved"

  },
  {
    ins_no: 2,
    divedend: 5000,
    due_date: "12/11/2024",
    charges: 0,
    disc: 0,
    net_due: 15000,
    ins_amount: 15000,
    details: "Chit Subscribtion Recieved"

  },
]

const reciptHeading = [
  { id: 1, head: "Mode Of Pay" },
  { id: 2, head: "Deposit Bank" },
  { id: 3, head: "Cheque No" },
  { id: 4, head: "Cheque Bank" },
  { id: 5, head: "Amount" },
  { id: 6, head: "Comments" }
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
]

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
const marital_status = [
  { id: 1, name: "married" },
  { id: 2, name: "unmarried" },
  { id: 3, name: "divorced" },
  { id: 4, name: "widowed" },
];
const branchList = [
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
const introducer_type = [
  { id: 1, name: "employee" },
  { id: 2, name: "agent" },
];
const nominee_relationship = [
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
const surety_type = [
  {
    id: 1,
    name: "undertaking",
    change: () => "Under Taking"
  },
  {
    id: 2,
    name: "property_security",
    change: () => "Property Security"
  },
  {
    id: 3,
    name: "personal_surety_type",
    change: () => "Business / Personal Surety Type"
  },
  {
    id: 4,
    name: "chit_undertaking",
    change: () => "Chit Undertaking"
  },
  {
    id: 5,
    name: "full_settlement",
    change: () => "Full Settlement"
  },
  {
    id: 6,
    name: "final_settlement",
    change: () => "Final Settlement"
  },
  {
    id: 7,
    name: "continuous_property",
    change: () => "Continuous Property"
  },
  {
    id: 8,
    name: "other_surety_type",
    change: () => "Others"
  }
];

const otherstype = [
  { id: 1, name: "bank_guarantee" },
  { id: 2, name: "own_signature" },
  { id: 3, name: "lic_policy" },
  { id: 4, name: "sip_guarantee" },
  { id: 5, name: "gold_guarantee" },
];
const employeeType = [
  { id: 1, name: "government_sector" },
  { id: 2, name: "private_sector" },
];
const PropertySecurity = [
  { id: 1, name: "house_property" },
  { id: 2, name: "vacant_site" },
  { id: 3, name: "flat_apartment" },
  { id: 4, name: "commercial_property" },
];
const personalSurety = [
  { id: 1, name: "employee_surety" },
  { id: 2, name: "business_surety" },
  { id: 3, name: "spouse_surety" },
  { id: 4, name: "pensioner_surety" },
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
const source_income = [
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
const chitList = [
  { id: 1, name: "1.5L/2024/0001" },
  { id: 2, name: "5L/2024/0003" }
]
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
  openTransferModal
}) => {
  const [selected, setSelected] = useState(data[0].name);
  const [sliderValue, setSliderValue] = useState([5, 30]);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [groupFee, setGroupFee] = useState(true);
  const [transferFee, setTransferFee] = useState(true);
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
  const [triggerReconsidertAlert, setTriggerReconsiderAlert] = React.useState(false);
  const [triggerRejectedtAlert, setTriggerRejectedtAlert] = React.useState(false);
  const [selectedMode, setSelectedMode] = useState("Cash")
  const [dropdownValue, setDropdownValue] = useState('');
  const [error, setError] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState({});
  const [editGroupCreation, setEditGroupCreation] = useState(selectedData);
  const [editApplication, setEditApplication] = useState(selectedData);
  const [applicantDob, setApplicantDob] = useState("")
  const [commencementDate, setCommencementDate] = useState("");
  const [terminationDate, setTerminationDate] = useState("");
  const [firstAuctionDate, setFirstAuctionDate] = useState("");
  const [nextAuctionDate, setNextAuctionDate] = useState("");
  const { pathname } = useLocation();

  const currentIndex = data.findIndex((item) => item.name === selected);
  const allAllApplication = useSelector((state) => state.resource.resources.getAllApplications) || [];
  const getAllChits = useSelector((state) => state.resource.resources.getAllChits) || [];

  const dispatch = useDispatch();
  const applications = useSelector((state) => state.resource.resources.applications)
  const [reconsiderInputValue, setReconsiderInputValue] = useState('');
  const [rejectedInputValue, setRejectedInputValue] = useState('');
  const [reconsiderData, setReconsiderData] = useState({
    reconsider_app: 'true',
    reconsider_reason: '',
  })
  const [rejectedData, setRejectedData] = useState({
    reject_app: 'true',
    reject_reason: '',
  })
  const { navigate } = useNavigate()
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
    smart_card_no: "",
    replacement_for_transfer: false,
    aadhar_no: "",
    salutation: "",
    gender: "",
    full_name: "",
    chit_id: "",
    dob: "",
    marital_status: "",
    father_name: "",
    spouse_name: "",
    occupation: "",
    source_income: "",
    monthly_income: "",
    other_income: "",
    address: "",
    city: "",
    pincode: "",
    state: "",
    country: "",
    email: "",
    mobile_no: "",
    alt_mobile_no: "",
    nominee_name: "",
    nominee_relation: "",
    nominee_contact: "",
    nominee_address: "",
    introducer_type: "",
    employee_name: "",
    ref_code: "DRT2343",
    employee_share: "",
    // appFirstApproval: false,
    // appFinalApproval: false,
    // reConsiderApp: false,
    // createdBy: "ADMIN",
    // updatedBy: "ASSOCIATED",
    // isFirstInsPaid: false,
    canvasser_comment: "",
    agent_name: "",
    agent_commission: "",
  });

  const [suretyDetails, setSuretyDetails] = useState({
    surety_type: "",
    personal_surety_type: "",
    employee_type: "",
    property_type: "",
    property_value: "",
    undertaking_months: "",
    no_of_guarantee: "",
    employee_type: "",
    annual_salary: "",
    surety_address: "",
    surety_comment: "",
    surety_future_due: "",
    surety_chit_id: "",
    surety_lot_no: "",
    other_surety_type: "",
    surety_attachment: "",

  })
console.log("testig...",suretyDetails)
  const [selectedProperties, setSelectedProperties] = useState(null);

  // const handleProperty = (value) => {
  //   setSelectedProperties(value);
  // };

  const integerFields = [
    "employee_share",
    "agent_commission",
    "monthly_income",
    "other_income",
    "pincode",
    "mobile_no",
    "alt_mobile_no",
    "nominee_contact",
  ];


  const handleInputChange = (e) => {
    const { name, value } = e.target || {};
    const booleanFields = ["replacement_for_transfer"];
    const integerFields = [];

    if (name) {
      if (pathname === "/hr") {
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
          if (booleanFields.includes(name)) {
            parsedValue = value === "Yes" ? true : value === "No" ? false : prev[name];
          }
          if (name === "marital_status") {
            setSelectedStatus(value);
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
      if (name === "introducer_type") setSelectedState(value);
      if (name === "dob") setSelectedDate(value);
    }
  };

  const handleSuretyChange = (e) => {

    const { name, value, type, checked } = e.target;

    if (name === "property_value") {
      setSelectedProperties(value);
    }
    if (name === "surety_type") {

      setSelectedSurity(value);

      // if (value !== "property_security") {
      //   setSelectedPersonalProperty(null);
      // }
    }
    if (name === "property_type") {
      setSelectedPersonalProperty(value);
    }
    if (name === "personal_surety_type") {
      setSelectedPersonalSurety(value);
    }

    setEditApplication((prev) => ({
      ...prev,
      [name]: value,
    }));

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
    } else if (formType === "suretyDetails") {
      setSuretyDetails((prevDetails) => ({
        ...prevDetails,
        [key]: file,
      }));
    }
    validateFields();
  };


  // useEffect(()=>{
  //   dispatch(fetchDynamicResource({
  //     resourceType:'getAllChits',
  //   }));
  // },[dispatch])

  // const cachedData = useMemo(() => chitList, []);

  // const loadMoreItems = () => {
  //   if (itemsToShow < cachedData?.length) {
  //     setIsFetching(true);
  //     setTimeout(() => {
  //       setItemsToShow((prev) => prev + 5);
  //       setIsFetching(false);
  //     }, 1000);
  //   }
  // };

  // const handleScroll = (e) => {
  //   const bottom =
  //     e.target.scrollHeight - e.target.scrollTop === e.target.clientHeight;
  //   if (bottom && !isFetching) {
  //     loadMoreItems();
  //   }
  // };


  const handleSaveApplication = async () => {

    const postData =
      newApplicationForm.introducer_type === "employee"
        ? {
          ...newApplicationForm,
          agent_name: undefined,
          agent_commission: undefined,
        }
        : {
          ...newApplicationForm,
          employee_name: undefined,
          employee_share: undefined,
        };

    dispatch(
      createDynamicResource({
        resourceType: "createApplication",
        data: postData,
        successMessage: "Application created successfully",
        errorMessage: "Failed to create application",
      })
    )
      .unwrap()
      .then(() => {
        dispatch(
          fetchDynamicResource({
            resourceType: "getAllApplications",
          })
        );
      })
      .catch((error) => {
        console.error("Error creating application:", error);
      });

  };
console.log("editApplication",editApplication)
  const handleSaveSurety = async () => {

    const postData = {
      surety_type: editApplication.surety_type,
      surety_comment: editApplication.surety_comment,

      ...(editApplication.surety_type === "undertaking" && {
        undertaking_months: editApplication.undertaking_months,
      }),

      ...(editApplication.surety_type === "property_security" && {
        property_type: editApplication.property_type,
        property_value: editApplication.property_value,
      }),

      ...(editApplication.surety_type === "personal_surety_type" && {
        surety_address: editApplication.surety_address,
        ...(editApplication.personal_surety_type === "employee_surety" ||
          editApplication.personal_surety_type === "business_surety") && {
          employee_type: editApplication.employee_type,
          no_of_guarantee: editApplication.no_of_guarantee,
          annual_salary: editApplication.annual_salary,
        },
      }),

      ...(["chit_undertaking", "full_settlement", "continuous_property", "final_settlement"].includes(suretyDetails.surety_type) && {
        surety_chit_id: editApplication.surety_chit_id,
        surety_future_due: editApplication.surety_future_due,
        surety_lot_no: editApplication.surety_lot_no,
      }),

      ...(editApplication.surety_type === "other_surety_type" && {
        surety_attachment: editApplication.surety_attachment,
        other_surety_type: editApplication.other_surety_type,
      }),
    };
console.log("postData...",postData)
    try {
      // Dispatch the update action and await it
      await dispatch(
        createDynamicResource({
          resourceType: `updateSuretyDetails/${selectedData?.applicant_id}`,
          successMessage: "Surety Details Updated successfully",
          errorMessage: "Failed to fetch Surety Details",
          data: postData,
        })
      ).unwrap();
      await dispatch(
        fetchDynamicResource({
          resourceType: "getAllApplications",
        })
      );

      // Reset surety details after successful save
      setSuretyDetails({
        annual_salary: "",
        employee_type: "",
        no_of_guarantee: "",
        personal_surety_type: "",
        property_type: "",
        property_value: "",
        surety_comment: "",
        surety_type: "",
        surety_address: "",
        surety_chit_id: "",
        surety_future_due: "",
        surety_lot_no: "",
        undertaking_months: "",
        surety_attachment: "",
      });

    } catch (error) {
      console.error("Error updating surety details:", error);
    }
  };


  const handleFirstApproval = async () => {
    await dispatch(
      updateDynamicResource({
        resourceType: "firstApplicationApproval",
        applicantId: selectedData?.applicant_id,
        data:
        {
          app_first_approval: true
        },
        successMessage: "Application status updated successfully",
        errorMessage: "Failed to update application status",
      })
    )
  }

  const handleReconsider = async (inputValue) => {

    const updatedReconsiderData = {
      ...reconsiderData,
      reconsider_reason: inputValue,
    };

    await dispatch(
      updateDynamicResource({
        resourceType: "firstApplicationApproval",
        applicantId: selectedData?.applicant_id,
        data: updatedReconsiderData,
        successMessage: "Application status updated successfully",
        errorMessage: "Failed to update application status",
      })
    )
    setTriggerReconsiderAlert(false);
    setReconsiderInputValue('')
  }

  const handleFinalApproval = async () => {
    await dispatch(
      updateDynamicResource({
        resourceType: "finalApplicationApproval",
        applicantId: selectedData?.applicant_id,
        data:
        {
          app_final_approval: true
        },
        successMessage: "Application status updated successfully",
        errorMessage: "Failed to update application status",
      })
    )
  }

  const handleRejected = async (inputValue) => {

    const updatedRejectedData = {
      ...rejectedData,
      reject_reason: inputValue,
    };

    await dispatch(
      updateDynamicResource({
        resourceType: "finalApplicationApproval",
        applicantId: selectedData?.applicant_id,
        data: updatedRejectedData,
        successMessage: "Application status updated successfully",
        errorMessage: "Failed to update application status",
      })
    );

    setTriggerRejectedtAlert(false);
    setRejectedInputValue('');
  };



  const handleSubmit = () => {
    dispatch(
      createDynamicResource({
        resourceType: "createEmployee",
        data: newHrData,
        successMessage: "HR section created successfully",
        errorMessage: "Failed to create HR section",
        customName: "hr_data"
      }))
    // Reset form fields
    setNewHrData({
      ...defaultQuery,
      reliving_date: "",
      ot_applicable: "",
      emp_rights: "",
      is_active: true,
      created_by: "",
      emp_role: "",
      reporting_manager: "",
      date_of_joining: "",
      designation: "",
      department: "",
      password: "",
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
        : pathname === "/development/application"
          ? [
            "other_income",
            "chit_id",
            "aadhar_no",
            "smart_card_no",
            "full_name",
            "canvasser_comment",
            "occupation",
            "source_income",
            "monthly_income",
            "father_name",
            "marital_status",
            ...(selectedStatus && !["unmarried", "divorced"].includes(selectedStatus) ? ["spouse_name"] : []),

          ]
          : [];

    const specificAddressFields = [
      "email",
      "city",
      "nominee_relation",
      "nominee_name",
      "nominee_address",
      "introducer_type",
      "employee_share",
      "agent_commission",
      "pincode",
      "mobile_no",
      "alt_mobile_no",
      "nominee_contact",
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
  const handleApplicationNext = () => {
    if (currentIndex < data.length - 1) {
      setSelected(data[currentIndex + 1].name);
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
  // const handleRequestClick = () => {
  //   setTriggerRequestAlert(true);
  // };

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

  // const handleSelectSurity = (e) => {
  //   const selectedSurity = e.target.value;
  //   setSelectedSurity(selectedSurity);
  //   setSelectedPersonalSurety(null);
  //   setSelectedPersonalProperty(null);
  // };

  const handleSelectMode = (event) => {
    setSelectedMode(event.target.value);
  };

  // Handle dropdown change
  const handleDropdownChange = (event) => {
    setDropdownValue(event.target.value);
  };


  // const handleSelectPersonalSurety = (e) => {
  //   const selectValue = e.target.value;
  //   setSelectedPersonalSurety(selectValue);
  // };
  // const handleSelectPersonalProperty = (e) => {
  //   const selectValue = e.target.value;
  //   setSelectedPersonalProperty(selectValue);
  // };
  // const handleSave = () => {
  //   Helpers.notifySuccess("Form Submitted Successfully !");
  // };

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
    { id: 3, name: "Others" }
  ]
  const chargeTypes = [
    { id: 1, name: "Application Fees" },
    { id: 2, name: "Transfer Fees" },
    { id: 3, name: "Bank Charges" },
    { id: 4, name: "Document Charges" },
    { id: 5, name: "Notice Charges" },
    { id: 6, name: "Chit Payment Charges Fees" },
    { id: 7, name: "GST" },
    { id: 8, name: "Others" }
  ]
  const modeOfPayment = [
    { id: 1, name: "Cash" },
    { id: 1, name: "Cheque" },
    { id: 1, name: "NEFT" },
    { id: 1, name: "IMPS" },
    { id: 1, name: "Prize Money Adjustment" }

  ]
  const depositBank = [
    { id: 1, name: "Karur Vice Bank" },
    { id: 2, name: "State Bank India" },
    { id: 3, name: "Indian Overseas Bank" },
    { id: 4, name: "Axis Bank" },
  ]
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
    transfer_fee_amt,
    is_group_fee,
    is_transferfee,
    member,
    subsequent_auction_day_1,
    bankDetails = {},
    rocDetails = {},
    // taxDetails = {},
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

  // const {
  //   tax_announcement_date,
  //   af_gst_amount,
  //   admission_fee,
  //   tf_gst_amount,
  //   transfer_fee,
  // } = taxDetails[0] || {};

  const dummyTaxDetails = [
    {
      tax_announcement_date: '2024-01-01',
      af_gst_amount: 50,
      admission_fee: 200,
      tf_gst_amount: 10,
      transfer_fee: 100,
    },
    {
      tax_announcement_date: '2024-02-01',
      af_gst_amount: 75,
      admission_fee: 250,
      tf_gst_amount: 15,
      transfer_fee: 150,
    },
    {
      tax_announcement_date: '2024-03-01',
      af_gst_amount: 60,
      admission_fee: 300,
      tf_gst_amount: 12,
      transfer_fee: 120,
    },
    {
      tax_announcement_date: '2024-04-01',
      af_gst_amount: 80,
      admission_fee: 350,
      tf_gst_amount: 20,
      transfer_fee: 180,
    },
  ];
  const {
    tax_announcement_date,
    af_gst_amount,
    admission_fee,
    tf_gst_amount,
    transfer_fee,
  } = dummyTaxDetails[0] || {};

  const formatDateToKolkata = (date) => {
    if (!date) return "";
    const kolkataDate = moment.tz(date, "Asia/Kolkata").format("YYYY-MM-DD");
    return kolkataDate;
  };


  const handleCommencement = (date) => {

    const formattedDate = formatDateToKolkata(date);
    setCommencementDate(formattedDate);
    setFirstAuctionDate(formattedDate);

    const addMonthsToDate = (date, months) => {
      if (!moment(date).isValid()) return "Invalid Date";

      const updatedDate = moment(date).add(months, "months").tz("Asia/Kolkata");
      return updatedDate.format("YYYY-MM-DD");
    };

    const nextAuction = addMonthsToDate(formattedDate, 1);
    setNextAuctionDate(nextAuction);

    if (duration && !isNaN(duration)) {
      const updatedTerminationDate = addMonthsToDate(date, parseInt(duration));
      setTerminationDate(updatedTerminationDate); // Update termination date
    }
  };



  const [auctionStartTime, setAuctionStartTime] = useState(null);
  const [auctionEndTime, setAuctionEndTime] = useState(null);
  const [timeError, setTimeError] = useState("");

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

  const handlDayChange = (time) => {
    return new Date(time).toLocaleDateString([], {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };



  const handleGroupEdit = (event, newValue = null, field = null) => {
    if (field === "groupFee") {
      setGroupFee((prev) => !prev);
      setEditGroupCreation((prevState) => ({
        ...prevState,
        is_group_fee: !groupFee ? "yes" : "no",
      }));
    } else if (field === "transferFee") {
      setTransferFee((prev) => !prev);
      setEditGroupCreation((prevState) => ({
        ...prevState,
        is_transferfee: !transferFee ? "yes" : "no",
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
        setGroupFee(false);
      }
      if (name === "transfer_fee_amt" && value) {
        setTransferFee(false);
      }
      setEditGroupCreation((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };
  const [taxDetails, setTaxDetails] = useState(() => {
    return selectedData?.updated_tax ? JSON.parse(selectedData.updated_tax) : null;
  });
  

  const handleApplicationEdit = (e) => {

    const { name, value } = e.target;

    if (name === "marital_status") {
      setSelectedStatus(value);
    }
    if (name === "dob") setApplicantDob(value);

    setEditApplication((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  const handleApplicationNextSave = async () => {
    try {
      const response = await instance.post(
        `updateApplication?applicant_id=${editApplication.applicant_id}`,
        editApplication,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Changes saved:", response.data);
      Helpers.notifySuccess("Application Updated Successfully", response)
    } catch (error) {
      console.error("Error saving changes:", error);
      Helpers.notifySuccess("Error saving changes:",error)
    }
  };
  const handleEditSave = async () => {
    try {
      const postData = {
        ...editGroupCreation,
        first_auction_date:
          editGroupCreation.first_auction_date === null
            ? firstAuctionDate
            : editGroupCreation.first_auction_date,
        next_auction_date:
          editGroupCreation.next_auction_date === null
            ? nextAuctionDate
            : editGroupCreation.next_auction_date,
        auction_start_time: auctionStartTime,
        auction_end_time: auctionEndTime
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

      console.log("Changes saved:", response.data);
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };

  const [isAddTaxDetailsOpen, setIsAddTaxDetailsOpen] = useState(false);
  const [taxData, setTaxData] = useState({
    tax_announcement_date: "",
    admission_fee: "",
    af_gst_amount: "",
    transfer_fee: "",
    tf_gst_amount: "",
  });

  const handleAddTaxDetailsOpen = () => {
    if (!isAddTaxDetailsOpen) {
      setTaxData({
        tax_announcement_date: "",
        admission_fee: "",
        af_gst_amount: "",
        transfer_fee: "",
        tf_gst_amount: "",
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
      id: 1, head: "tax_announcement_date", change: (e) => {
        return "Tax Announcement"
      }
    },
    { id: 2, head: "admission_fee" },
    {
      id: 3, head: "af_gst_amount",
      change: (e) => {
        return "Admission Gst Fee"
      }
    },
    { id: 4, head: "transfer_fee" },
    {
      id: 5, head: "tf_gst_amount",
      change: (e) => {
        return "Transfer Gst Fee"
      }
    },
  ];


  const handleEditTax = (e) => {
    const { name, value } = e.target;
    setTaxData((prevTax) => ({
      ...prevTax,
      [name]: value,
    }));
    setIsAddTaxDetailsOpen(true);
  };


  const handleTaxSave = async () => {
    try {
      const response = await instance.post(
        `createGroupTaxDetail?group_id=${editGroupCreation.group_id}`,
        taxData
      );

      console.log("Changes saved:", response.data);
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };

  const handleTaxEdit = async () => {
    try {
      const response = await instance.post(
        `updateGroupTaxDetails?group_id=${editGroupCreation.group_id}&id=${editGroupCreation.id}`,
        taxData
      );

      console.log("Changes saved:", response.data);
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };

  const [rocData, setRocData] = useState({ ...rocDetails[0] });
  const handleRocFileChange = (event) => {
    if (event && event.target && event.target.files) {
      const selectedFile = event.target.files[0];
      console.log("Selected file:", selectedFile);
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

      console.log("Changes saved:", response.data);
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };


  console.log(editApplication, "editApplication");
  const propertyTypes = ["house_property", "vacant_site", "flat_apartment", "commercial_property"];
  const roleActions = "hr";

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
            sm={2}
            xs={2}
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
                }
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
                      value={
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
                          next_auction_date ? next_auction_date : nextAuctionDate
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
                      <GoPlusCircle onClick={handleAddTaxDetailsOpen} style={{ float: "right" }} size={25} color="#ffff" cursor={"pointer"} />
                    </Grid>
                  </Grid>
                  <Grid container spacing={2} p={3}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label={"Tax Announcement Date"}
                        name={"tax_announcement_date"}
                        value={taxData.tax_announcement_date}
                        onChange={handleEditTax}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"GST for Admission Fee"}
                        isLabel
                        size={"small"}
                        name={"af_gst_amount"}
                        value={taxData.af_gst_amount}
                        onChange={handleEditTax}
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
                        label={"Admission Fee"}
                        isLabel
                        size={"small"}
                        name={"admission_fee"}
                        // value={taxData.admission_fee}
                        disabled={!groupFee}
                        value={taxData.admission_fee}
                        onChange={handleEditTax}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"GST for Transfer"}
                        isLabel
                        size={"small"}
                        name={"tf_gst_amount"}
                        value={taxData.tf_gst_amount}
                        onChange={handleEditTax}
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
                        name={"transfer_fee"}
                        // value={taxData.transfer_fee}
                        disabled={!transferFee}
                        value={taxData.transfer_fee}
                        onChange={handleEditTax}
                      />
                    </Grid>
                  </Grid>
                  {isAddTaxDetailsOpen && (
                    <Box p={1} onClick={handleOpenTaxDetails}>
                      <TableComponent
                        heading={heading}
                        rows={dummyTaxDetails}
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
                        onClick={handleTaxSave}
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
        (!modelApplication && !modelPaid && !modelDues) && (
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
                                      data={branchList}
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
                                      label={"Chit ID"}
                                      // data={cachedData
                                      //   .slice(0, itemsToShow)
                                      //   .map((chit) => ({
                                      //     id: chit.id,
                                      //     name: chit.name,
                                      //   }))}
                                      data={chitList}
                                      name={"chit_id"}
                                      value={newApplicationForm.chit_id}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.chit_id}
                                      isSearch
                                    // onScroll={handleScroll}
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
                                      name={"replacement_for_transfer"}
                                      value={
                                        newApplicationForm.replacement_for_transfer
                                          ? "Yes"
                                          : "No"
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </Grid>
                                )}
                                {/* {pathname !== "/hr" && (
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
                                      name={"is_transferfee"}
                                      value={
                                        newApplicationForm.is_transferfee
                                          ? "Yes"
                                          : "No"
                                      }
                                      onChange={handleInputChange}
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
                                      name={"full_name"}
                                      value={newApplicationForm.full_name}
                                      onChange={handleInputChange}
                                      capital={true}
                                      helperText={ErrorMessage.full_name}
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
                                      data={marital_status}
                                      name={"marital_status"}
                                      value={newApplicationForm.marital_status}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.marital_status}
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
                                      name={"father_name"}
                                      value={newApplicationForm.father_name}
                                      onChange={handleInputChange}
                                      capital={true}
                                      helperText={ErrorMessage.father_name}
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
                                      value={newApplicationForm.spouse_name}
                                      name={"spouse_name"}
                                      capital={true}
                                      partnername
                                      disabled={["unmarried", "divorced"].includes(selectedStatus)}
                                      helperText={
                                        (selectedStatus === null || selectedStatus === "" || !["unmarried", "divorced"].includes(selectedStatus))
                                        && ErrorMessage.spouse_name
                                      }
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
                                      name={"aadhar_no"}
                                      value={newApplicationForm.aadhar_no}
                                      onChange={handleInputChange}
                                      adhar={true}
                                      helperText={ErrorMessage.aadhar_no}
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
                                      data={marital_status}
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
                                      capital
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
                                      value={newApplicationForm.smart_card_no}
                                      name={"smart_card_no"}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.smart_card_no}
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
                                      data={source_income}
                                      size={"small"}
                                      value={newApplicationForm.source_income}
                                      name={"source_income"}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.source_income}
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
                                      value={newApplicationForm.monthly_income}
                                      name={"monthly_income"}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.monthly_income}
                                      number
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
                                      value={newApplicationForm.other_income}
                                      name={"other_income"}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.other_income}
                                      number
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
                                      value={
                                        newApplicationForm.canvasser_comment
                                      }
                                      name={"canvasser_comment"}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.canvasser_comment}
                                      capital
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
                                      capital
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
                                      capital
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
                                      capital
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
                                      name={"mobile_no"}
                                      value={newApplicationForm.mobile_no}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.mobile_no}
                                      phone_number={true}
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
                                      label={"Alternative mobile_no"}
                                      size={"small"}
                                      name={"alt_mobile_no"}
                                      value={newApplicationForm.alt_mobile_no}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.alt_mobile_no}
                                      phone_number={true}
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
                                      name={"nominee_name"}
                                      value={newApplicationForm.nominee_name}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.nominee_name}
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
                                      data={nominee_relationship}
                                      name={"nominee_relation"}
                                      value={newApplicationForm.nominee_relation}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.nominee_relation}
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
                                      name={"nominee_contact"}
                                      value={newApplicationForm.nominee_contact}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.nominee_contact}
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
                                      name={"nominee_address"}
                                      value={newApplicationForm.nominee_address}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.nominee_address}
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
                                      data={introducer_type}
                                      // onChange={handleChange}
                                      name={"introducer_type"}
                                      value={newApplicationForm.introducer_type}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.introducer_type}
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
                                      />
                                    ) : (
                                      <InputComponent
                                        isLabel
                                        label={"Introducer Name"}
                                        size={"small"}
                                      // name={"employee_name"}
                                      // value={newApplicationForm.employee_name}
                                      // onChange={handleInputChange}
                                      // helperText={ErrorMessage.employee_name}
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
                                      name={"ref_code"}
                                      value={newApplicationForm.ref_code}
                                      onChange={handleInputChange}
                                      helperText={ErrorMessage.ref_code}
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
                                        name={"employee_share"}
                                        value={newApplicationForm.employee_share}
                                        onChange={handleInputChange}
                                        helperText={ErrorMessage.employee_share}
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
                                        name={"agent_commission"}
                                        value={
                                          newApplicationForm.agent_commission
                                        }
                                        onChange={handleInputChange}
                                        helperText={
                                          ErrorMessage.agent_commission
                                        }
                                        number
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
                                      label={"Alternative mobile_no"}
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
                                    // onClick={handleRequestClick}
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
                            selected !== "family_chit_details" && selected !== "surety_details" && (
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
        )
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
                            <KeyboardBackspaceIcon onClick={goBackToTable} sx={{ marginTop: '0.15rem' }} />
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
                                  <DropDown
                                    isLabel
                                    label={"Branch"}
                                    isSearch
                                    name="branch"
                                    data={branchList}
                                    value={editApplication?.branch}
                                    onChange={handleApplicationEdit}
                                    size={"small"}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Chit Id"}
                                    name={"chit_id"}
                                    value={editApplication?.chit_id}
                                    size={"small"}
                                    data={chitList}
                                    onChange={handleApplicationEdit}
                                    isSearch
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    data={bool}
                                    label={"Replacement for Transfer"}
                                    name={"replacement_for_transfer"}
                                    value={
                                      editApplication?.replacement_for_transfer
                                        ? "Yes"
                                        : "No"
                                    }
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Salutation"}
                                    size={"small"}
                                    name="salutation"
                                    value={editApplication?.salutation}
                                    onChange={handleApplicationEdit}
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
                                    onChange={handleApplicationEdit}
                                    value={editApplication?.full_name}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Gender"}
                                    isLabel
                                    size={"small"}
                                    name={"gender"}
                                    value={editApplication?.gender}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    label={"Marital status"}
                                    isLabel
                                    size={"small"}
                                    name={"marital_status"}
                                    data={marital_status}
                                    value={editApplication?.marital_status}
                                    onChange={handleApplicationEdit}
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
                                    value={editApplication?.father_name}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Spouse Name"}
                                    isLabel
                                    size={"small"}
                                    value={editApplication?.spouse_name}
                                    name={"spouse_name"}
                                    capital={true}
                                    partnername
                                    disabled={["unmarried", "divorced"].includes(selectedStatus)}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DateComponent
                                    isLabel
                                    label={"Date of birth"}
                                    name={"dob"}
                                    size={"small"}
                                    defaultValue={editApplication?.dob ? formatDateToKolkata(editApplication?.dob) : applicantDob}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Aadhar Card"}
                                    isLabel
                                    size={"small"}
                                    name={"aadhar_no"}
                                    value={editApplication?.aadhar_no}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Occupation"}
                                    isLabel
                                    size={"small"}
                                    value={editApplication?.occupation}
                                    name={"occupation"}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Smart Card Number"}
                                    isLabel
                                    size={"small"}
                                    value={editApplication?.smart_card_no}
                                    name={"smart_card_no"}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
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
                              {pathname !== "/hr" && (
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
                              {pathname !== "/hr" && (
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
                              {pathname !== "/hr" && (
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
                              {pathname !== "/hr" && (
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
                              {pathname !== "/hr" && (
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
                              {pathname !== "/hr" && (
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
                              {pathname !== "/hr" && (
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
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    label={"Source Of Income"}
                                    isLabel
                                    data={source_income}
                                    size={"small"}
                                    value={editApplication?.source_income}
                                    name={"source_income"}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Monthly Income"}
                                    isLabel
                                    size={"small"}
                                    value={editApplication?.monthly_income}
                                    name={"monthly_income"}
                                    number={true}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Other Income"}
                                    isLabel
                                    size={"small"}
                                    value={editApplication?.other_income}
                                    name={"other_income"}
                                    number={true}
                                    onChange={handleApplicationEdit}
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
                                    value={editApplication?.canvasser_comment}
                                    name={"canvasser_comment"}
                                    onChange={handleApplicationEdit}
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
                                    value={editApplication?.address}
                                    onChange={handleApplicationEdit}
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
                                    value={editApplication?.city}
                                    onChange={handleApplicationEdit}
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
                                    value={editApplication?.city}
                                    onChange={handleApplicationEdit}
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
                                    value={editApplication?.pincode}
                                    onChange={handleApplicationEdit}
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
                                    value={editApplication?.state}
                                    onChange={handleApplicationEdit}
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
                                    value={editApplication?.country}
                                    onChange={handleApplicationEdit}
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
                                    value={editApplication?.mobile_no}
                                    onChange={handleApplicationEdit}
                                    phone_number
                                  />
                                </Grid>
                              )}

                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Alternative mobile_no"}
                                    size={"small"}
                                    name={"alt_mobile_no"}
                                    value={editApplication?.alt_mobile_no}
                                    onChange={handleApplicationEdit}
                                    phone_number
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
                                    value={editApplication?.email}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"First Approval"}
                                    name={"appFirstApproval"}
                                    size={"small"}
                                    value={editApplication?.appFirstApproval ? "Yes" : "No"}
                                    disabled
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Final Approval"}
                                    size={"small"}
                                    data={bool}
                                    name={"appFinalApproval"}
                                    value={editApplication?.appFinalApproval ? "Yes" : "No"}
                                    disabled
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"FirstIns Paid"}
                                    size={"small"}
                                    name={"isFirstInsPaid"}
                                    value={editApplication?.isFirstInsPaid ? "Yes" : "No"}
                                    disabled
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Created By"}
                                    isLabel
                                    size={"small"}
                                    value={editApplication?.createdBy}
                                    name={"createdBy"}
                                    disabled
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Updated By"}
                                    isLabel
                                    size={"small"}
                                    value={editApplication?.updatedBy}
                                    name={"updatedBy"}
                                    disabled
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
                                    value={editApplication?.nominee_name}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Nominee Relationship"}
                                    size={"small"}
                                    name={"nominee_relation"}
                                    data={nominee_relationship}
                                    value={editApplication?.nominee_relation}
                                    onChange={handleApplicationEdit}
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
                                    value={editApplication?.nominee_contact}
                                    onChange={handleApplicationEdit}
                                    phone_number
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
                                    name={"nominee_address"}
                                    value={editApplication?.nominee_address}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Introducer Type"}
                                    name={"introducer_type"}
                                    size={"small"}
                                    data={introducer_type}
                                    value={editApplication?.introducer_type}
                                    onChange={handleApplicationEdit}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  {editApplication?.introducer_type === "employee" ? (
                                    <DropDown
                                      isLabel
                                      label="Employee Name"
                                      name="employee_name"
                                      data={introducerName}
                                      size={"small"}
                                      value={editApplication?.employee_name || ""}
                                      onChange={handleApplicationEdit}
                                    />
                                  ) : editApplication?.introducer_type === "agent" ? (
                                    <InputComponent
                                      isLabel
                                      label="Agent Name"
                                      size="small"
                                      name="agent_name"
                                      value={editApplication?.agent_name || ""}
                                      onChange={handleApplicationEdit}
                                    />
                                  ) : (
                                    <InputComponent
                                      isLabel
                                      label="Introducer Name"
                                      size="small"
                                      value=""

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
                                    name={"ref_code"}
                                    value={editApplication?.ref_code}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" &&
                                editApplication?.introducer_type === "employee" && (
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
                                      name={"employee_share"}
                                      value={editApplication?.employee_share}
                                      onChange={handleApplicationEdit}
                                      number
                                    />
                                  </Grid>
                                )}
                              {pathname !== "/hr" &&
                                editApplication?.introducer_type === "agent" && (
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
                                      name={"agent_commission"}
                                      value={editApplication?.agent_commission}
                                      onChange={handleApplicationEdit}
                                    />
                                  </Grid>
                                )}
                            </Grid>
                          )}
                          {selected === "surety_details" && (
                            <Grid container spacing={2} p={3}>
                              <Grid container spacing={2} p={3}>
                                {pathname !== "/hr" && (
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <DropDown
                                      isLabel
                                      label={"Surety Type"}
                                      data={surety_type}
                                      name={"surety_type"}
                                      value={suretyDetails?.surety_type || editApplication?.surety_type}
                                      onChange={handleSuretyChange}

                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" &&
                                  (selectedSurity === "property_security" || editApplication?.surety_type === "property_security") && (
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
                                        name={"property_type"}
                                        value={suretyDetails?.property_type || editApplication?.property_type}
                                        onChange={handleSuretyChange}
                                      />
                                    </Grid>
                                  )}
                                {(propertyTypes.includes(selectedPersonalProperty) || propertyTypes.includes(editApplication?.property_type)) && editApplication?.surety_type === "property_security" && (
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
                                    <Grid sx={{ display: "flex", alignItems: "center" }}>
                                      <Checkbox
                                        name="property_value"
                                        value="registered_security_bond"
                                        checked={
                                          editApplication?.property_value === "registered_security_bond" ||
                                          selectedProperties === "registered_security_bond"
                                        }
                                        onChange={handleSuretyChange}
                                        sx={{ color: "white" }}
                                      />
                                      <p style={{ fontSize: "1rem", color: "#b1d0e0", fontWeight: 400 }}>
                                        Registered Security Bond
                                      </p>
                                    </Grid>

                                    {/* Mere Deposit */}
                                    <Grid sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                      <Checkbox
                                        name="property_value"
                                        value="mere_deposit"
                                        checked={
                                          editApplication?.property_value === "mere_deposit" ||
                                          selectedProperties === "mere_deposit"
                                        }
                                        onChange={handleSuretyChange}
                                        sx={{ color: "white" }}
                                      />
                                      <p style={{ fontSize: "1rem", color: "#b1d0e0", fontWeight: 400 }}>
                                        Mere Deposit
                                      </p>
                                    </Grid>

                                    {/* Registered Memorandum */}
                                    <Grid sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                      <Checkbox
                                        name="property_value"
                                        value="registered_memorandum"
                                        checked={
                                          editApplication?.property_value === "registered_memorandum" ||
                                          selectedProperties === "registered_memorandum"
                                        }
                                        onChange={handleSuretyChange}
                                        sx={{ color: "white" }}
                                      />
                                      <p style={{ fontSize: "1rem", color: "#b1d0e0", fontWeight: 400 }}>
                                        Registered Memorandum
                                      </p>
                                    </Grid>

                                  </Grid>
                                )}
                                {pathname !== "/hr" &&
                                  (selectedSurity === "undertaking" || editApplication?.surety_type === "undertaking") && (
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
                                        name={"undertaking_months"}
                                        value={suretyDetails?.undertaking_months || editApplication?.undertaking_months}
                                        onChange={handleSuretyChange}
                                      />
                                    </Grid>
                                  )}

                                {pathname !== "/hr" &&
                                  (selectedSurity === "other_surety_type" || editApplication?.surety_type === "other_surety_type") && (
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
                                        name={"other_surety_type"}
                                        value={suretyDetails?.other_surety_type || editApplication?.other_surety_type}
                                        onChange={handleSuretyChange}

                                      />
                                    </Grid>
                                  )}
                                {pathname !== "/hr" &&
                                  (selectedSurity === "other_surety_type" || editApplication?.surety_type === "other_surety_type") && (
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
                                        data={suretyDetails}

                                      />
                                    </Grid>
                                  )}
                                {pathname !== "/hr" &&
                                  (selectedSurity === "personal_surety_type"
                                    || editApplication?.surety_type === "personal_surety_type") && (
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
                                        name={"personal_surety_type"}
                                        value={suretyDetails?.personal_surety_type || editApplication?.personal_surety_type}
                                        onChange={handleSuretyChange}
                                      />
                                    </Grid>
                                  )}
                                {(selectedSurity === "personal_surety_type" && selectedPersonalSurety === "employee_surety") ||
                                  editApplication?.personal_surety_type === "employee_surety"
                                  && (selectedSurity === "personal_surety_type" && selectedPersonalSurety === "business_surety") ||
                                  editApplication?.personal_surety_type === "business_surety" ? (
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
                                        name={"no_of_guarantee"}
                                        value={suretyDetails?.no_of_guarantee || editApplication?.no_of_guarantee}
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
                                        label={"Employee Type"}
                                        data={employeeType}
                                        name={"employee_type"}
                                        value={suretyDetails?.employee_type || editApplication?.employee_type}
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
                                        label={"Anual Salary"}
                                        size={"small"}
                                        name={"annual_salary"}
                                        value={suretyDetails?.annual_salary || editApplication?.annual_salary}
                                        onChange={handleSuretyChange}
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
                                        name={"surety_address"}
                                        value={suretyDetails?.surety_address || editApplication?.surety_address}
                                        onChange={handleSuretyChange}
                                      />
                                    </Grid>
                                  </Grid>
                                ) : (selectedSurity === "personal_surety_type" && (selectedPersonalSurety === "pensioner_surety" || selectedPersonalSurety === "spouse_surety")) ||
                                  editApplication?.personal_surety_type === "pensioner_surety" ||
                                  editApplication?.personal_surety_type === "spouse_surety" ? (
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
                                      name={"surety_address"}
                                      value={suretyDetails?.surety_address || editApplication?.surety_address}
                                      onChange={handleSuretyChange}
                                    />
                                  </Grid>
                                ) : null}
                                {pathname !== "/hr" &&
                                  (selectedSurity === "chit_undertaking" ||
                                    selectedSurity === "full_settlement" ||
                                    selectedSurity === "continuous_property" ||
                                    selectedSurity === "final_settlement" ||
                                    editApplication?.surety_type === "chit_undertaking" ||
                                    editApplication?.surety_type === "full_settlement" ||
                                    editApplication?.surety_type === "continuous_property" ||
                                    editApplication?.surety_type === "final_settlement") && (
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
                                          data={chitList}
                                          name={"surety_chit_id"}
                                          value={suretyDetails?.surety_chit_id || editApplication?.surety_chit_id}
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
                                          label={"Lot No"}
                                          size={"small"}
                                          name={"surety_lot_no"}
                                          value={suretyDetails?.surety_lot_no || editApplication?.surety_lot_no}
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
                                          value={suretyDetails?.surety_future_due || editApplication?.surety_future_due}
                                          onChange={handleSuretyChange}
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
                                      name={"surety_comment"}
                                      value={suretyDetails?.surety_comment || editApplication?.surety_comment}
                                      onChange={handleSuretyChange}
                                      size={"small"}
                                    />
                                  </Grid>
                                )}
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
                                    {roleActions === "Admin" ? (
                                      <Box sx={{ float: "left" }} onClick={() => setTriggerRejectedtAlert(true)}>
                                        <SubmitButton text={"Rejected"} />
                                      </Box>
                                    ) : roleActions === "associate" ? (
                                      <Box sx={{ float: "left" }} onClick={() => setTriggerReconsiderAlert(true)}>
                                        <SubmitButton text={"Reconsider"} />
                                      </Box>
                                    ) : roleActions === "hr" ? (
                                      <Box sx={{ float: "left" }} >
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
                                  // onClick={handleRequestClick}
                                  >
                                    {roleActions === "Admin" ? (
                                      <Box sx={{ float: "right" }} onClick={handleFinalApproval}>
                                        <SubmitButton text={"Approved"} />
                                      </Box>
                                    ) : roleActions === "associate" ? (
                                      <Box sx={{ float: "right" }} onClick={handleFirstApproval}>
                                        <SubmitButton text={"Approved"} />
                                      </Box>
                                    ) : roleActions === "hr" ? (
                                      <Box sx={{ float: "right" }} onClick={handleSaveSurety}>
                                        <SubmitButton text={editApplication?.surety_type ? "Update" : "Submit"} />
                                      </Box>
                                    ) : null}
                                  </Grid>
                                </Grid>
                              </Grid>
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
                                  // onClick={handleRequestClick}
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
                          {/* {selected === "document_details" &&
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
                            )} */}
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
                          selected !== "family_chit_details" && selected !== "surety_details" && (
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
                                      {(selected === "personal_details") ? (
                                        <Box onClick={handleApplicationNext}>
                                          {" "}
                                          <SubmitButton text={"Next"} />
                                        </Box>
                                      ) : (pathname === "/hr" &&
                                        selected === "document_details") ||
                                        (pathname !== "/hr" &&
                                          selected === "other_details") ? (
                                        <Box onClick={handleApplicationNextSave}>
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
                            <KeyboardBackspaceIcon onClick={goBackToTable} sx={{ marginTop: '0.15rem' }} />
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

                              {(selectedMode == "Cheque" || selectedMode == "NEFT" || selectedMode == "IMPS") && (
                                <>
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                      <InputComponent
                                        isLabel
                                        label={"Source Bank"}
                                        name={"source_bank"}
                                        size={"small"}
                                      />
                                    </Grid>
                                  )}
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <InputComponent
                                      isLabel
                                      label={"Cheque/Trans No"}
                                      name={"cheque_trans_no"}
                                      size={"small"}
                                    />
                                  </Grid>
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <InputComponent
                                      isLabel
                                      label={"Chit ID"}
                                      name={"chit_id"}
                                      size={"small"}
                                    />
                                  </Grid>
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <InputComponent
                                      isLabel
                                      label={"Ticket No"}
                                      name={"ticket_no"}
                                      size={"small"}
                                    />
                                  </Grid>
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                            <Grid sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                              <Box>
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: 'center',
                                    justifyContent: "space-between",
                                    padding: "0.5rem",
                                  }}
                                >
                                  <h1 style={{
                                    fontSize: "16px",
                                    fontWeight: 600,
                                    color: "rgb(177, 208, 224)",
                                    fontFamily: "Garet",
                                  }}
                                  >Installment Due Track</h1>
                                  <TouchButton
                                    text={"Add"}
                                    sx={{ float: "right" }}
                                    onClick={openTransferModal}
                                    touchStyle={{
                                      background: success, "& .css-6h10dy-MuiButtonBase-root-MuiButton-root:hover": {
                                        background: '#32a852'
                                      }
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
                                  <h1 style={{
                                    fontSize: "16px",
                                    fontWeight: 600,
                                    color: "rgb(177, 208, 224)",
                                    fontFamily: "Garet",
                                  }}
                                  >Recipt Track</h1>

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
                        <Box sx={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: "24px"
                        }}>

                          <Box>
                            {(selected === "collection_details" || selected === "dues_latest_details") && (
                              <SubmitButton text={"Cancel"} />
                            )}
                          </Box>
                          <Box>
                            {selected === "collection_details" && (
                              <SubmitButton text={"Save"} />
                            )}
                            {selected === "dues_latest_details" && (
                              <SubmitButton text={"Collect"} onClick={handleNext} />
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
                            <KeyboardBackspaceIcon onClick={goBackToTable} sx={{ marginTop: '0.15rem' }} />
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
                              <Box sx={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                paddingBlockStart: "24px",
                                paddingInlineStart: '16px'
                              }}>
                                <Box>
                                  <TouchButton error text={"Close"} />
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                                  <SubmitButton text={"Approved"} />
                                  <SubmitButton text={"Rejected"} />
                                  <SubmitButton text={"Cancel"} />
                                </Box>
                              </Box>
                            </Grid>
                          )}

                          {selected === "payment_track & recipt_track" && (
                            <Grid sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                              <Box>
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: 'center',
                                    justifyContent: "space-between",
                                    padding: "0.5rem",
                                  }}
                                >
                                  <h1 style={{
                                    fontSize: "16px",
                                    fontWeight: 600,
                                    color: "rgb(177, 208, 224)",
                                    fontFamily: "Garet",
                                  }}
                                  >Payments Track</h1>
                                  <TouchButton
                                    text={"Track"}
                                    sx={{ float: "right" }}
                                    onClick={openTransferModal}
                                    touchStyle={{
                                      background: success, "& .css-6h10dy-MuiButtonBase-root-MuiButton-root:hover": {
                                        background: '#32a852'
                                      }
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
                                  <h1 style={{
                                    fontSize: "16px",
                                    fontWeight: 600,
                                    color: "rgb(177, 208, 224)",
                                    fontFamily: "Garet",
                                  }}
                                  >Receipt Track</h1>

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
          customClass={{ /* Your custom classes */ }}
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
          customClass={{ /* Your custom classes */ }}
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
    </>
  );
};

export default ApplicationForm;
