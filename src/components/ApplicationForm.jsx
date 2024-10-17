import { Box, Card, Grid, TextField, Typography } from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import SideBarTab from "./SideBarTab";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import SubmitButton from "./Buttons/SubmitButton";
import FileUpload from "./FileUpload";
import ChangePassword from "./ChangePassword";
import Helpers from "../utills/Helpers";
import DateComponent from "./DateComponent";
import { useLocation, useNavigate } from "react-router-dom";
import { unwrapResult } from '@reduxjs/toolkit';
import { fetchDynamicResource,createDynamicResource} from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import { background_color, text_color } from "../utills/style";
import CheckBoxComponent from "./CheckBoxComponent";
import TextAreaComponent from "./TextAreaComponent";
import Loader from "../components/loader/Loader";
import RangeSlider from "./RangeSlider";
import TimeComponent from "./TimeComponent";
import SweetAlert from "./SweetAlert";
import styled from 'styled-components';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import axios from "axios";

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 0.5rem;
  gap: 1rem;
  font-family: 'Garet';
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
    font-size:1.25rem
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

const getAllSuretyMembers = [
  {
    "aadhar_no": "2345 5678 8653",
    "member_name": "Aravind",
    "surety_id": "SWE1214",
  },
  {

    "aadhar_no": "9874 1234 5678",
    "member_name": "Meena",
    "surety_id": "SWE2345",
  },
  {
    "aadhar_no": "1234 5678 9101",
    "member_name": "Kumar",
  },
  {
    "aadhar_no": "4532 5678 9123",
    "member_name": "Ravi",
    "surety_id": "SWE3456",
  },
  {
    "aadhar_no": "6789 1234 8765",
    "member_name": "Lakshmi",
    "surety_id": "SWE4567",
  },
  {
    "aadhar_no": "8765 4321 2345",
    "member_name": "Rohit",
  },
  {
    "aadhar_no": "5647 8974 1234",
    "member_name": "Suresh",
    "surety_id": "SWE5678",
  },
  {
    "aadhar_no": "7894 5643 2190",
    "member_name": "Priya",

  },
  {
    "aadhar_no": "9087 6543 1234",
    "member_name": "Rahul",
    "surety_id": "SWE6789",

  },
  {
    "aadhar_no": "1298 7654 8976",
    "member_name": "Deepa",

  }
]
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
]
const suretyDataType = [
  { id: 1, name: "Surety To" },
  { id: 2, name: "Surety From" },
]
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

const ChitType = [
  { id: 1, name: "MC45k/2024/0001" },
  { id: 2, name: "MC50k/2024/0002" },
  { id: 3, name: "MC60k/2024/0003" },
  { id: 4, name: "MC70k/2024/0004" },
  { id: 5, name: "MC80k/2024/0005" },
  { id: 6, name: "MC45k/2024/0001" },
  { id: 7, name: "MC50k/2024/0002" },
  { id: 8, name: "MC60k/2024/0003" },
  { id: 9, name: "MC70k/2024/0004" },
  { id: 10, name: "MC80k/2024/0005" },
]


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
]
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

const ApplicationForm = ({ data, hoverIndex, setHoverIndex, modalForm, selectedApplication, goBackToTable, modelApplication }) => {
  const [selected, setSelected] = useState(data[0].name);
  const [sliderValue, setSliderValue] = useState([5, 30]);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [groupFee, setGroupFee] = useState();
  const [transferFee, setTransferFee] = useState();
  const [durMonth, setDurMonth] = useState();
  const [commencement, setCommencement] = useState("");
  const [termination, setTermination] = useState("");
  const [futureDate, setFutureDate] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [itemsToShow, setItemsToShow] = useState(20);
  const [isFetching, setIsFetching] = useState(false);
  const [chitList, setChitList] = useState([])
  const { pathname } = useLocation();
  const { navigate } = useNavigate()
  const currentIndex = data.findIndex((item) => item.name === selected);
  const dispatch = useDispatch();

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
    // createdBy: "",
    // updatedBy: "",
    isFirstInsPaid: false,
    canvasserComment: "",
    agentName: "",
    agentCommission: ""
  });

  // const [editingId, setEditingId] = useState(null);
  const [selectedProperties, setSelectedProperties] = useState([]);
  const chitType = useSelector((state) => state.resource.resources)
  const handleProperty = (value) => {
    setSelectedProperties(value);
  };
  console.log(selectedApplication, 'gett the previous application')
 

  useEffect(() => {
    dispatch(fetchDynamicResource({ resourceType: 'getAllChits' })); //get all chits
  }, [dispatch]);

  // dispatch(createResource({
  //   resourceType: "someMultipartType",
  //   data: formData,
  //   headers: { 'Authorization': 'Bearer token' }  // Example additional header
  // }));
  

  const handleGroup = () => {
    setGroupFee(!groupFee);
  };
  const handleTransfer = () => {
    setTransferFee(!transferFee);
  };

  const addMonthsToDate = (date, months) => {
    if (!months) {
      months = 0;
    }
    let newDate = date ? new Date(date) : new Date();
    newDate.setMonth(newDate.getMonth() + months);
    console.log("newDate", newDate);
    return newDate.toISOString().split("T")[0];
  };

  const handleCommencement = (date) => {
    const formattedDate = date ? date.toISOString().split("T")[0] : "";
    setCommencement(formattedDate);
    if (durMonth) {
      setTermination(addMonthsToDate(date, parseInt(durMonth)));
    }
  };
  console.log("terrr", termination);

  const handleDurationMonth = (e) => {
    const duration = e.target.value;
    setDurMonth(duration);
    if (commencement) {
      const updatedFutureDate = addMonthsToDate(
        commencement,
        parseInt(duration)
      );
      console.log("updatedFutureDate", updatedFutureDate);
      setFutureDate(updatedFutureDate);
    }
  };
  const integerFields = [
    "employeeShare",
    "agentCommission",
    "monthlyIncome",
    "otherIncome",
    "pincode",
    "mobileNo",
    "altMobileNo",
    "nomineeContact"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target || {};

    const booleanFields = ["replacementForTransfer", "isTransferFee"];

    if (name) {
      if (pathname === '/hr') {
        setNewHrData((prev) => ({
          ...prev,
          [name]: value,
        }));
      } else {
        setNewApplicationForm((prev) => {
          let parsedValue = value;

          if (integerFields.includes(name)) {
            if (value === "") {
              parsedValue = "";
            }
            else if (/^\d*$/.test(value)) {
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
        [name]: '',
      }));

      if (name === "introducerType") setSelectedState(value);
      if (name === "dob") setSelectedDate(value);
      setSelectedStatus(value);
    }
  };

  const cachedData = useMemo(() => chitType?.chits, []);

  const loadMoreItems = () => {
    if (itemsToShow < cachedData.length) {
      setIsFetching(true);
      setTimeout(() => {
        setItemsToShow((prev) => prev + 20);
        setIsFetching(false);
      }, 0);
    }
  };

  const handleScroll = (e) => {
    const bottom = e.target.scrollHeight - e.target.scrollTop === e.target.clientHeight;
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
        dispatch(createDynamicResource({ resourceType: 'createApplication' ,data: postData}))
    // try {
    //   const response = await axios.post(
    //     "http://192.168.1.7:8080/createApplication",
    //     postData
    //   );
    //   console.log("Application form created successfully", response.data);
    //   Helpers.notifySuccess('Application created successfully!')
    //   navigate('/development/application')
    // } catch (error) {
    //   console.log("Error creating application form:", error);
    //   Helpers.notifyError("Error creating application form");
    // }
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
      .then(() => Helpers.notifySuccess('HR section created successfully'))
      .catch(() => Helpers.notifyError('Failed to create HR section'));

    // Reset form fields
    setNewHrData({
      ...defaultQuery,
      reliving_date: "2024-11-23",
      ot_applicable: "",
      emp_rights: "",
      is_active: true,
      created_by: "something",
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



  // const [selected, setSelected] = useState(data[0].name);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedSurity, setSelectedSurity] = useState(null);
  const [selectedPersonalSurety, setSelectedPersonalSurety] = useState(null);
  const [selectedPersonalProperty, setSelectedPersonalProperty] = useState(null);
  const [selectedDocuments, setSelectedDocuments] = useState([]);
  const [searchValue, setSearchValue] = useState(null);
  const [suretyData, setSuretyData] = useState(null)
  const [triggerSuretyAlert, setTriggerSuretyAlert] = React.useState(false);
  const [triggerErrorAlert, setTriggerErrorAlert] = React.useState(false);
  const [triggerRequestAlert, setTriggerRequestAlert] = React.useState(false);
  const [error, setError] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState({});

  const validateFields = (section) => {
    const newErrors = {};

    const commonPersonalFields = [
      'branch',
      'salutation',
      'gender',

    ];
    const commonAddressFields = [
      'address',
      'state',
      'country',
      'pincode',

    ];
    const commonRolesFields = [
      'emp_role',
      'department',
      'designation',
      'emp_rights',
      'pan_number',
      'reporting_manager'
    ];

    const requiredFileFields = [
      'profile_pic',
      'adhar_card',
      'pan_card',
      'bank_book',
      'driving_card',
      'voter_id',
      'sign_img',
      'smart_card'
    ];
    const specificPersonalFields = pathname === '/hr' ?
      [
        'marital_status',
        'father_name',
        'adhar_no',
        'full_name',
        'age',
        'email_id'
      ] :
      [
        "monthlyIncome",
        "otherIncome",
        'chitId',
        'aadharNo',
        'smartCardNo',
        "fullName",
        'canvasserComment',
        'smartCardNo',
        'occupation',
        'sourceIncome',
        'monthlyIncome',
        // 'spouseName',
        'fatherName',
        'maritalStatus',
        // 'createdBy',
        // 'updatedBy',

      ];
    const specificAddressFields = pathname === '/hr' ? [
      'mobile_no',
      'alter_mobile_no'

    ] : [
      'email',
      'city',
      "nomineeRelation",
      "nomineeContact",
      "nomineeName",
      "nomineeAddress",
      "introducerType",
      'agentName',
      'employeeName',
      // 'reConsiderApp',
      // "appFirstApproval",
      // 'appFinalApproval',
      // 'isFirstInsPaid',
      'refCode',
      "employeeShare",
      "agentCommission",
      "mobileNo",
      "altMobileNo",
      "nomineeContact",
    ];
    const specificRolesFields = pathname === '/hr' ? [] : [];
    const requiredFields = {
      personal_details: [
        ...commonPersonalFields,
        ...specificPersonalFields,
      ],
      address_details: [
        ...commonAddressFields,
        ...specificAddressFields
      ],
      "roles&rights": [
        ...commonRolesFields,
        ...specificRolesFields
      ],
      document_details: requiredFileFields,
      other_details: [
        ...commonAddressFields,
        ...specificAddressFields
      ]
    };

    const dataToValidate = pathname === '/hr' ? newHrData : newApplicationForm;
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
          newErrors[field] = `${field.replace(/_/g, ' ')} is required`;
        }
      });
    }
    if (Object.keys(newErrors).length > 0) {
      setErrorMessage(newErrors);
      return false;
    }
    return true;
  };


  // const data = [
  //   { name: 'personal_details' }, 
  //   { name: 'nominee_details' }, 

  // ];

  const handleNext = () => {
    const currentSection = data[currentIndex]?.name;

    if (validateFields(currentSection)) {
      if (currentIndex < data.length - 1) {
        setSelected(data[currentIndex + 1].name);
      }
    }
  };

  const handleNextSave = () => {
    if (pathname === '/hr') {
      handleSubmit();
    } else {
      handleSaveApplication();
    }
    handleNext();
  };
  const handleRequestClick = () => {
    setTriggerRequestAlert(true)
  }
  const handleSelectedSurety = (e) => {
    const input = e.target.value;
    setSearchValue(input);

    if (input.length === 14) {
      const matchedSurety = getAllSuretyMembers.find((surety) => surety.aadhar_no === input);
      if (matchedSurety) {
        setSuretyData({
          aadhar_no: matchedSurety.aadhar_no,
          member_name: matchedSurety.member_name,
          surety_id: matchedSurety.surety_id,
        });
        if (matchedSurety?.surety_id === null || matchedSurety?.surety_id === '' || matchedSurety?.surety_id === undefined) {
          setTriggerSuretyAlert(true);
        }
      } else {
        setSuretyData({ member_name: '', surety_id: '' });
        setTriggerErrorAlert(true);
      }
    } else {
      setSuretyData({ member_name: '', surety_id: '' });
    }
  };
  console.log(suretyData, 'getsurety data match aadhar')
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

  const handleSliderChange = (event, newValue) => {
    setSliderValue(newValue);
  };

  const handleChange = (e) => {
    const selectedValue = e.target.value;
    setSelectedState(selectedValue);
  };
  const handleSelectSurity = (e) => {
    const selectedSurity = e.target.value;
    setSelectedSurity(selectedSurity);
    setSelectedPersonalSurety(null);
    setSelectedPersonalProperty(null);
  };
  const handleSelectPersonalSurety = (e) => {
    const selectedValue = e.target.value;
    setSelectedPersonalSurety(selectedValue);
  };
  const handleSelectPersonalProperty = (e) => {
    const selectedValue = e.target.value;
    setSelectedPersonalProperty(selectedValue);
  };
  const handleSave = () => {
    Helpers.notifySuccess("Form Submitted Successfully !");
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelected(data[currentIndex - 1].name);
    }
  };
  const handleDuration = (e) => {
    setDurMonth(e.target.value);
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

  const customClass = {
    container: 'swal-container-custom',
    // popup: 'swal-popup-custom',
    // header: 'swal-header-custom',
    // title: 'swal-title-custom',
    // closeButton: 'swal-close-button-custom',
    // icon: 'swal-icon-custom',
    // image: 'swal-image-custom',
    // htmlContainer: 'swal-html-container-custom',
    // input: 'swal-input-custom',
    // inputLabel: 'swal-input-label-custom',
    // validationMessage: 'swal-validation-message-custom',
    // actions: 'swal-actions-custom',
    // confirmButton: 'swal-confirm-button-custom',
    // denyButton: 'swal-deny-button-custom',
    // cancelButton: 'swal-cancel-button-custom',
    // loader: 'swal-loader-custom',
    // footer: 'swal-footer-custom',
    // timerProgressBar: 'swal-timer-progress-bar-custom',
  };

  return (
    <>
      {modalForm ? (
        <Grid container spacing={2} sx={{ height: "100vh" }}>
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
              height: "50vh",
              "& .css-107gl53-MuiPaper-root-MuiCard-root": {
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
                    <InputComponent label={"Branch"} isLabel size={"small"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Chit ID"}
                      isLabel
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Chit Amount"}
                      isLabel
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Duration Type"}
                      isLabel
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Duration"}
                      isLabel
                      size={"small"}
                      onChange={handleDurationMonth}
                      value={durMonth}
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
                        <div onClick={handleGroup}>
                          <CheckBoxComponent
                            checkLabel="Group Fee"
                            name="group_fee"
                            checked={groupFee}
                            onChange={handleInputChange}
                            size={"small"}
                          />
                        </div>
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                        <div onClick={handleTransfer}>
                          <CheckBoxComponent
                            checkLabel={"Transfer Fee"}
                            name="tranfer_fee"
                            checked={transferFee}
                            onChange={handleInputChange}
                            size={"small"}
                          />
                        </div>
                      </Grid>
                    </Grid>
                  </Grid>

                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Group Fee Amount"}
                      isLabel
                      size={"small"}
                      disabled={!groupFee}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Transfer Fee Amount"}
                      isLabel
                      size={"small"}
                      disabled={!transferFee}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label={"Commencement Date"}
                      value={commencement}
                      onChange={handleCommencement}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    {/* <DateComponent
                   label={"Termination Date"}
                   value={termination}
                 /> */}
                    <InputComponent
                      label={"Termination Date"}
                      isLabel
                      size={"small"}
                      value={termination}
                    />
                  </Grid>
                </Grid>
              )}
              {selected === "auction_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    {/* <DateComponent label={"Auction Start Time"} /> */}
                    <TimeComponent timeLabel={"Auction Start Time"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent label={"Auction End Time"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent label={"First Auction Date"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent label={"Second Auction Date"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <RangeSlider
                      onChange={handleSliderChange}
                      value={sliderValue}
                      rangeLabel={"Min Bid - Max Bid"}
                    />
                  </Grid>
                </Grid>
              )}
              {selected === "group_deposit_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Account Number"}
                      isLabel
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Deposit Amount"}
                      isLabel
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent label={"Deposit Date"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Deposit Bank"}
                      isLabel
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown isLabel label={"Deposit Type"} isSearch />
                  </Grid>

                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent label={"Maturity Date"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <FileUpload
                      labels={["Attachment"]}
                      newHrData={newHrData}
                      onFileChange={handleFileChange}
                      data={newHrData}
                    />
                  </Grid>
                </Grid>
              )}
              {selected === "group_roc_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      isLabel
                      label={"Registration Office"}
                      isSearch
                      data={RegistrationOffice}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      isLabel
                      label={"Nearest Police Station"}
                      isSearch
                      data={nearestPolice}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent label={"PSO No"} isLabel size={"small"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent label={"PSO Date"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Registration No"}
                      isLabel
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent label={"Registration Date"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <FileUpload
                      labels={["PSO Document"]}
                      // newHrData={newHrData}
                      onFileChange={handleFileChange}
                      data={newHrData}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <FileUpload
                      labels={["Registration Document"]}
                      // newHrData={newHrData}
                      onFileChange={handleFileChange}
                      data={newHrData}
                    />
                  </Grid>
                </Grid>
              )}
              {selected === "tax_details" && (
                <Grid container spacing={2} p={3}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent label={"Tax Announcement Date"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Admission Fee"}
                      isLabel
                      size={"small"}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"GST for Admission Fee"}
                      isLabel
                      size={"small"}
                    />
                    <p
                      style={{
                        color: text_color,
                        fontSize: 12,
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
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"GST for Transfer"}
                      isLabel
                      size={"small"}
                    />
                    <p
                      style={{
                        color: text_color,
                        fontSize: 12,
                        fontFamily: "garet",
                        fontWeight: "600",
                        padding: 1,
                      }}
                    >
                      [ Include SGST + CGST Amount ]
                    </p>
                  </Grid>
                </Grid>
              )}
            </Grid>
            <Grid container spacing={2} p={3} >
              <Grid
                item
                xl={6}
                lg={6}
                md={6}
                sm={6}
                xs={6}
                onClick={handlePrev}
              >
                <SubmitButton text={"Prev"} />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <Box sx={{ float: "right" }} onClick={handleNext}>
                  <SubmitButton text={"Save"} />
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      ) : (
        !modelApplication && (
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
                        <Grid
                          item
                          xl={10}
                          lg={10}
                          md={10}
                          sm={12}
                          xs={12}
                        >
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
                                      data={branch}
                                      value={newApplicationForm.branch}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.branch}
                                    />
                                  </Grid>
                                )}
                                {pathname !== "/hr" && (
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <DropDown
                                      isLabel
                                      label={"Chit Id"}
                                      data={cachedData.slice(0, itemsToShow).map((chit) => ({ id: chit.id, name: chit.name }))}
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
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <DropDown
                                      isLabel
                                      label={"Replacement for Transfer"}
                                      data={bool}
                                      name={"replacementForTransfer"}
                                      value={newApplicationForm.replacementForTransfer ? "Yes" : "No"}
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
                                      value={newApplicationForm.isTransferFee ? "Yes" : "No"}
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
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <DateComponent
                                      label={"Date of birth"}
                                      name={"dob"}
                                      // value={newApplicationForm.dob}
                                      value={selectedDate}
                                      onChange={handleInputChange}
                                      error={ErrorMessage.dob} />
                                  </Grid>
                                )}
                                {pathname !== '/hr' && (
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

                                {pathname === '/hr' && (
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
                                      // onChange={handleChange}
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
                                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                            handleProperty("Registered Memorandum")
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
                                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                      <InputComponent
                                        isLabel
                                        label={"No. of Months"}
                                        size={"small"}
                                      />
                                    </Grid>
                                  )}
                                {pathname !== "/hr" &&
                                  selectedSurity === "Others" && (
                                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                      <DropDown
                                        isLabel
                                        label={"Others"}
                                        data={otherstype}
                                      />
                                    </Grid>
                                  )}
                                {pathname !== "/hr" &&
                                  selectedSurity === "Others" && (
                                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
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
                                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                    sx={{ paddingTop: "16px", paddingLeft: "16px" }}
                                  >
                                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                      <InputComponent
                                        isLabel
                                        label={"Number Of Guarenty"}
                                        size={"small"}
                                      />
                                    </Grid>
                                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                      <DropDown
                                        isLabel
                                        label={"Employee Type"}
                                        data={employeeType}
                                      />
                                    </Grid>
                                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                          data={chitList}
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
                                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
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
                            {selected === "surety_to_others" && (
                              <Grid container spacing={2} p={3}>
                                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                                  <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                  }}
                                  >
                                    <p style={{
                                      fontSize: '16px',
                                      fontWeight: 600,
                                      color: 'rgb(177, 208, 224)',
                                      fontFamily: 'Garet'
                                    }}
                                    >Surety's Information</p>
                                    <Grid item xl={8} lg={8} md={8} sm={12} xs={12}>
                                      <DropDown data={suretyDataType} />
                                    </Grid>
                                  </div>
                                </Grid>
                                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Aadhar Number"}
                                    size={"small"}
                                    value={searchValue}
                                    onChange={handleSelectedSurety}
                                    adhar
                                  />
                                </Grid>

                                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Member Name"}
                                    size={"small"}
                                    value={suretyData?.member_name}
                                  />
                                </Grid>
                                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Surety Id"}
                                    size={"small"}
                                    value={suretyData?.surety_id}
                                  />
                                </Grid>

                                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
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
                                      <Box
                                        sx={{ float: "right" }}

                                      >
                                        <SubmitButton text={"Request"} />
                                      </Box>
                                    </Grid>
                                  </Grid>
                                </Grid>
                              </Grid>
                            )}
                            {selected === "family_chit_details" && (
                              <Grid container spacing={2} p={3}>
                                <Grid item xl={12} lg={12} md={12} sm={12} xs={12} >
                                  <Container>
                                    <TitleContainer>
                                      <SectionTitle>
                                        <span>S/C Number : STR673254</span>
                                      </SectionTitle>
                                    </TitleContainer>
                                    <ContentContainer>
                                      <ProfileCard>
                                        <ProfileDetails>
                                          <ProfileImage src={Helpers.getProfileImage(26, 'male')} alt="profile" />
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
                                          <ProfileImage src={Helpers.getProfileImage(52, 'female')} alt="profile" />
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
                                  <Grid container spacing={2} p={1} mt={3} paddingLeft={"16px"}>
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
                          {(selected !== "surety_to_others" && selected !== "family_chit_details") && (
                            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                              <Grid container spacing={2}>
                                {selected !== "personal_details" && (
                                  <Grid item xl={6} lg={6} md={6} sm={6} xs={6} mt={8} onClick={handlePrev}>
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
                                      display: 'flex',
                                      justifyContent: selected === "personal_details" ? 'flex-end' : 'space-between',
                                      float: selected === "personal_details" ? 'right' : 'none'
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
                                        <Box onClick={handleNext}>  <SubmitButton text={"Next"} /></Box>
                                      ) : (
                                        ((pathname === "/hr" && selected === "document_details") ||
                                          (pathname !== "/hr" && selected === "other_details")) ? (
                                          <Box onClick={handleNextSave}> <SubmitButton text={"Save"} /></Box>
                                        ) : (
                                          <Box onClick={handleNext}>  <SubmitButton text={"Next"} /></Box>
                                        )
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
                        <div style={{ display: 'flex', justifyContent: 'flex-start', padding: '0.5rem' }}>
                          <div style={{ border: '2px solid #b1d0e0', width: '2rem', height: '1.8rem', borderRadius: '50%', cursor: 'pointer' }}>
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
                      <Grid
                        item
                        xl={10}
                        lg={10}
                        md={10}
                        sm={12}
                        xs={12}
                      >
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
                              {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Branch"}
                                    isSearch
                                    name="branch"
                                    data={branch}
                                    value={newHrData.branch}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.branch}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Branch"}
                                    isSearch
                                    value={selectedApplication?.branch}
                                    size={"small"}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Chit ID"}
                                    isSearch
                                    value={selectedApplication?.chit_id}
                                    size={"small"}
                                  />

                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    isLabel
                                    label={"Customer Type"}
                                    isSearch
                                    value={selectedApplication?.customer_type}
                                    size={"small"}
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
                                    value={newApplicationForm.replacementForTransfer ? "Yes" : "No"}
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
                                    value={newApplicationForm.isTransferFee ? "Yes" : "No"}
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
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DateComponent
                                    label={"Date of birth"}
                                    name={"dob"}
                                    // value={newApplicationForm.dob}
                                    value={selectedDate}
                                    onChange={handleInputChange}
                                    error={ErrorMessage.dob} />
                                </Grid>
                              )}
                              {pathname !== '/hr' && (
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

                              {pathname === '/hr' && (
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
                                    // onChange={handleChange}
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
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                          handleProperty("Registered Memorandum")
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
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <InputComponent
                                      isLabel
                                      label={"No. of Months"}
                                      size={"small"}
                                    />
                                  </Grid>
                                )}
                              {pathname !== "/hr" &&
                                selectedSurity === "Others" && (
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <DropDown
                                      isLabel
                                      label={"Others"}
                                      data={otherstype}
                                    />
                                  </Grid>
                                )}
                              {pathname !== "/hr" &&
                                selectedSurity === "Others" && (
                                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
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
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                  sx={{ paddingTop: "16px", paddingLeft: "16px" }}
                                >
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <InputComponent
                                      isLabel
                                      label={"Number Of Guarenty"}
                                      size={"small"}
                                    />
                                  </Grid>
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                    <DropDown
                                      isLabel
                                      label={"Employee Type"}
                                      data={employeeType}
                                    />
                                  </Grid>
                                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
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
                                        data={chitList}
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
                                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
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
                          {selected === "surety_to_others" && (
                            <Grid container spacing={2} p={3}>
                              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                                <div style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between'
                                }}
                                >
                                  <p style={{
                                    fontSize: '16px',
                                    fontWeight: 600,
                                    color: 'rgb(177, 208, 224)',
                                    fontFamily: 'Garet'
                                  }}
                                  >Surety's Information</p>
                                  <Grid item xl={8} lg={8} md={8} sm={12} xs={12}>
                                    <DropDown data={suretyDataType} />
                                  </Grid>
                                </div>
                              </Grid>
                              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Aadhar Number"}
                                  size={"small"}
                                  value={searchValue}
                                  onChange={handleSelectedSurety}
                                  adhar
                                />
                              </Grid>

                              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Member Name"}
                                  size={"small"}
                                  value={suretyData?.member_name}
                                />
                              </Grid>
                              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Surety Id"}
                                  size={"small"}
                                  value={suretyData?.surety_id}
                                />
                              </Grid>

                              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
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
                                    <Box
                                      sx={{ float: "right" }}

                                    >
                                      <SubmitButton text={"Request"} />
                                    </Box>
                                  </Grid>
                                </Grid>
                              </Grid>
                            </Grid>
                          )}
                          {selected === "family_chit_details" && (
                            <Grid container spacing={2} p={3}>
                              <Grid item xl={12} lg={12} md={12} sm={12} xs={12} >
                                <Container>
                                  <TitleContainer>
                                    <SectionTitle>
                                      <span>S/C Number : STR673254</span>
                                    </SectionTitle>
                                  </TitleContainer>
                                  <ContentContainer>
                                    <ProfileCard>
                                      <ProfileDetails>
                                        <ProfileImage src={Helpers.getProfileImage(26, 'male')} alt="profile" />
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
                                        <ProfileImage src={Helpers.getProfileImage(52, 'female')} alt="profile" />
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
                                <Grid container spacing={2} p={1} mt={3} paddingLeft={"16px"}>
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
                        {(selected !== "surety_to_others" && selected !== "family_chit_details") && (
                          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                            <Grid container spacing={2}>
                              {selected !== "personal_details" && (
                                <Grid item xl={6} lg={6} md={6} sm={6} xs={6} mt={8} onClick={handlePrev}>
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
                                    display: 'flex',
                                    justifyContent: selected === "personal_details" ? 'flex-end' : 'space-between',
                                    float: selected === "personal_details" ? 'right' : 'none'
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
                                      <Box onClick={handleNext}>  <SubmitButton text={"Next"} /></Box>
                                    ) : (
                                      ((pathname === "/hr" && selected === "document_details") ||
                                        (pathname !== "/hr" && selected === "other_details")) ? (
                                        <Box onClick={handleNextSave}> <SubmitButton text={"Save"} /></Box>
                                      ) : (
                                        <Box onClick={handleNext}>  <SubmitButton text={"Next"} /></Box>
                                      )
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



// // Handle edit button click

// const handleEdit = (user) => {
//   setEditingId(user.id);
//   setNewHrData({
//     full_name: user.full_name,
//     age: user.age,
//     branch: user.branch,
//     dob: user.dob,
//     // refCode: user.refCode,
//     // ref_amt: user.ref_amt,
//     father_name: user.father_name,
//     gender: user.gender,
//     // emp_id: user.emp_id,
//     password: user.password,
//     marital_status: user.marital_status,
//     salutation: user.salutation,
//     life_partner_name: user.life_partner_name, // Fixed the typo in 'partner'
//     date_of_joining: user.date_of_joining,
//     designation: user.designation,
//     department: user.department,
//     emp_role: user.emp_role,
//     reporting_manager: user.reporting_manager,
//     city: user.city,
//     alter_mobile_no: user.alter_mobile_no,
//     emp_rights: user.emp_rights,
//     is_active: user.is_active,
//     created_by: user.created_by,
//     address: user.address,
//     state: user.state,
//     country: user.country,
//     pincode: user.pincode,
//     mobile_no: user.mobile_no,
//     email_id: user.email_id,
//     adhar_no: user.adhar_no,
//     ot_applicable: user.ot_applicable,
//     epf_number: user.epf_number,
//     pan_number: user.pan_number,
//     reliving_date: user.reliving_date,
//     profile_pic: user.profile_pic,
//     driving_card: user.driving_card,
//     smart_card: user.smart_card,
//     pan_card: user.pan_card,
//     sign_img: user.sign_img,
//     bank_book: user.bank_book,
//     adhar_card: user.adhar_card
//   });
// };

// const customClass = {
// container: 'swal-container-custom',
// popup: 'swal-popup-custom',
// header: 'swal-header-custom',
// title: 'swal-title-custom',
// closeButton: 'swal-close-button-custom',
// icon: 'swal-icon-custom',
// image: 'swal-image-custom',
// htmlContainer: 'swal-html-container-custom',
// input: 'swal-input-custom',
// inputLabel: 'swal-input-label-custom',
// validationMessage: 'swal-validation-message-custom',
// actions: 'swal-actions-custom',
// confirmButton: 'swal-confirm-button-custom',
// denyButton: 'swal-deny-button-custom',
// cancelButton: 'swal-cancel-button-custom',
// loader: 'swal-loader-custom',
// footer: 'swal-footer-custom',
// timerProgressBar: 'swal-timer-progress-bar-custom',
// };