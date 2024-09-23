import { Box, Card, Grid, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import SideBarTab from "./SideBarTab";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import SubmitButton from "./Buttons/SubmitButton";
import FileUpload from "./FileUpload";
import ChangePassword from "./ChangePassword";
import Helpers from "../utills/Helpers";
import DateComponent from "./DateComponent";
import { useLocation } from "react-router-dom";
import { createHrsection, showHrdetails, updateHrsection, deleteHrsection } from "../redux/HrSectionSlice";
import { useDispatch, useSelector } from "react-redux";
import { text_color } from "../utills/style";
import CheckBoxComponent from "./CheckBoxComponent";
import TextAreaComponent from "./TextAreaComponent";


const ApplicationForm = ({ data, hoverIndex, setHoverIndex, modalForm }) => {
  const [selected, setSelected] = useState(data[0].name);
  const [isChecked, setIsChecked] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [email, setEmail] = useState("");
  const [aadhar, setAadhar] = useState("");
  const [names, setNames] = useState({
    fullName: "",
    fatherName: "",
    partnerName: "",
    address: "",
  });
  const { pathname } = useLocation();

  const handleAllNameChange = (event) => {
    const { name, value } = event.target;
    const capitalizedValue = value
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
    setNames((prevState) => ({
      ...prevState,
      [name]: capitalizedValue,
    }));
  };

  const handleCheck = () => {
    setIsChecked(!isChecked);
  };

  const currentIndex = data.findIndex((item) => item.name === selected);


  const dispatch = useDispatch();

  const { users, loading, error } = useSelector((state) => state.hrSection);


  const [newHrData, setNewHrData] = useState({
    full_name: '',
    age: '',
    branch: '',
    dob: '',
    // refCode: '',
    // ref_amt: '',
    father_name: '',
    gender: '',
    // emp_id: '',
    password: '123456',
    marital_status: '',
    salutation: '',
    life_patner_name: '',
    date_of_joining: '',
    designation: '',
    department: '',
    emp_role: '',
    reporting_manager: '',
    city: '',
    emp_rights: '',
    is_active: null,
    address: '',
    state: '',
    country: '',
    pincode: '',
    alter_mobile_no: '',
    emp_rights: '',
    is_active: true,
    created_by: 'somthing',
    state: '',
    country: '',
    pincode: '',
    mobile_no: '',
    email_id: '',
    adhar_no: '',
    ot_applicable: '',
    epf_number: '',
    pan_number: '',
    reliving_date: '2024-11-23',
    profile_pic: '',
    driving_card: '',
    smart_card: '',
    pan_card: '',
    sign_img: '',
    bank_book: '',
    adhar_card: ''
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    dispatch(showHrdetails());
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target || {};
    if (name) {
      setNewHrData({ ...newHrData, [name]: value });
    }
  };
  
  const handleFileChange = (key) => (file) => {
    setNewHrData((prevData) => ({
      ...prevData,
      [key]: file, 
    }));
  };
  const handleSubmit = () => {
    
    if (editingId) {
      dispatch(updateHrsection({ id: editingId, data: newHrData }));
      setEditingId(null);
    } else {
      dispatch(createHrsection(newHrData));
      console.log(newHrData, 'new hr data send successfully')
    }
    setNewHrData({
      full_name: '',
      age: '',
      branch: '',
      dob: '',
      // refCode: '',
      // ref_amt: '',
      father_name: '',
      gender: '',
      // emp_id: '',
      password: '',
      marital_status: '',
      salutation: '',
      life_patner_name: '',
      date_of_joining: '',
      designation: '',
      department: '',
      emp_role: '',
      reporting_manager: '',
      city: '',
      alter_mobile_no: '',
      emp_rights: '',
      is_active: '',
      address: '',
      reporting_manager: '',
      city: '',
      state: '',
      country: '',
      pincode: '',
      reporting_manager: '',
      city: '',
      alter_mobile_no: '',
      emp_rights: '',
      is_active: '',
      reporting_manager: '',
      city: '',
      state: '',
      country: '',
      pincode: '',
      mobile_no: '',
      email_id: '',
      adhar_no: '',
      ot_applicable: '',
      created_by:'',
      epf_number: '',
      pan_number: '',
      reliving_date: '',
      profile_pic: '',
      driving_card: '',
      smart_card: '',
      pan_card: '',
      sign_img: '',
      bank_book: '',
      adhar_card: ''
    });
  };

  // Handle edit button click
  const handleEdit = (user) => {
    setEditingId(user.id);
    setNewHrData({
      full_name: user.full_name,
      age: user.age,
      branch: user.branch,
      dob: user.dob,
      // refCode: user.refCode,
      // ref_amt: user.ref_amt,
      father_name: user.father_name,
      gender: user.gender,
      // emp_id: user.emp_id,
      password: user.password,
      marital_status: user.marital_status,
      salutation: user.salutation,
      life_partner_name: user.life_partner_name, // Fixed the typo in 'partner'
      date_of_joining: user.date_of_joining,
      designation: user.designation,
      department: user.department,
      emp_role: user.emp_role,
      reporting_manager: user.reporting_manager,
      city: user.city,
      alter_mobile_no: user.alter_mobile_no,
      emp_rights: user.emp_rights,
      is_active: user.is_active,
      created_by: user.created_by,
      address: user.address,
      state: user.state,
      country: user.country,
      pincode: user.pincode,
      mobile_no: user.mobile_no,
      email_id: user.email_id,
      adhar_no: user.adhar_no,
      ot_applicable: user.ot_applicable,
      epf_number: user.epf_number,
      pan_number: user.pan_number,
      reliving_date: user.reliving_date,
      profile_pic: user.profile_pic,
      driving_card: user.driving_card,
      smart_card: user.smart_card,
      pan_card: user.pan_card,
      sign_img: user.sign_img,
      bank_book: user.bank_book,
      adhar_card: user.adhar_card
    });

  };

  // Handle delete action
  const handleDelete = (id) => {
    dispatch(deleteHrsection(id));
  };

  // const [selected, setSelected] = useState(data[0].name);
  const [state, setState] = useState({ emp: "", name: "" });
  

  const salutation = [
    { id: 1, name: "MR" },
    { id: 2, name: "MRS" },
    { id: 3, name: "Mis" },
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
    { id: 1, name: "Employee" },
    { id: 2, name: "Agent" },
  ];

  const designationType = [
    { id: 1, name: "Full Stack Developer" },
    { id: 2, name: "Designer" },
    { id: 3, name: "Accountant" },
    { id: 4, name: "cashier" },
    { id: 5, name: "Financial analyst" },
    { id: 6, name: "recruitment" },
    { id: 7, name: "pay&salary" }
  ]
  
  const departmentType = [
    { id: 1, name: "Technical" },
    { id: 2, name: "Development" },
    { id: 3, name: "Accounts" },
    { id: 4, name: "HR" },
    { id: 5, name: "Banking" }
  ]
  
  const employeeRole = [
    { id: 1, name: "senior manager" },
    { id: 2, name: "general manager" },
    { id: 3, name: "managers" },
    { id: 4, name: "associates" }
  ]
  

  const introducerName = [
    { id: 1, name: "Ganeshan" },
    { id: 2, name: "Krishnaveni" },
    { id: 3, name: "Kalai" },
    { id: 4, name: "Sivakannan" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setState({ ...state, [name]: value });
  };
 
  const handleSave = () => {
    Helpers.notifySuccess('Form Submitted Successfully !')
  }
  const handleNext = () => {
    if (currentIndex < data.length - 1) {
      setSelected(data[currentIndex + 1].name);
      //  scrollToTop();
    }
  };
  const handleDoubleClick = () => {
    handleSave();
    handleNext();
    handleSubmit();
  }
  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelected(data[currentIndex - 1].name);
    }
  };


  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      {modalForm ? (
        <Grid container spacing={2}>
          <Grid
            item
            xl={2}
            lg={2}
            md={2}
            sm={2}
            xs={2}
            sx={{ width: "100%", height: "50vh" }}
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
            sm={10}
            xs={10}
            sx={{
              height: "85vh",
              overflow: "auto",
              "& .css-1ic19cg-MuiGrid-root": {
                width: "100%",

              },
              "&::-webkit-scrollbar": {
                width: "2px",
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
          // ref={containerRef} 
          >
            <Typography
              variant="h6"
              sx={{
                textAlign: "center",
                color: "#b1d0e0",
                fontWeight: "600",
                padding: "3px",
              }}
            >
              {Helpers.transformString(selected)}
            </Typography>
            {selected === "group_basic_details" && (
              <Grid container spacing={2} p={3}>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"Full Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"Full Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"Full Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"Full Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"Full Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"Full Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"Full Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    label={"Father's Name"}
                    isLabel
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    label={"Partner Name"}
                    isLabel
                    size={"small"}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"Email"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    label={"Aadhar Card"}
                    isLabel
                    size={"small"}
                    adhar
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"Date"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown isLabel label={"Branch"} isSearch data={branch} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown isLabel label={"Salutation"} data={salutation} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown isLabel label={"Gender"} data={gender} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Marital status"}
                    data={maritalStatus}
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <SubmitButton text={"Prev"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                  <Box sx={{ float: "right" }}>
                    <SubmitButton text={"Next"} />
                  </Box>
                </Grid>
              </Grid>
            )}
          </Grid>
        </Grid>
      ) : (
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
                        sx={{
                          height: "90vh",
                          overflow: "auto",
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
                        <Typography
                          variant="h6"
                          sx={{
                            textAlign: "center",
                            color: "#b1d0e0",
                            fontWeight: "600",
                            padding: "3px",
                          }}
                        >
                          {Helpers.transformString(selected)}
                        </Typography>
                        {/* <PersonalDetails /> */}
                        {selected === "personal_details" && (
                          <Grid container spacing={2} p={3}>
                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  label={"Full Name"}
                                  isLabel
                                  size={"small"}
                                  name={"emp"}
                                  value={state.emp}
                                  onChange={handleChange}
                                  edit
                                // adhar
                                />
                              </Grid>
                            )}
                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  label={"Chit Id"}
                                  isLabel
                                  size={"small"}
                                // value={state}
                                // onChange={setState}
                                />
                              </Grid>
                            )}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Branch"}
                                isSearch
                                name="branch"
                                data={branch}
                                value={newHrData.branch}
                                onChange={handleInputChange}
                              />
                            </Grid>
                          
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DropDown
                                isLabel
                                label={"Salutation"}
                                name="salutation"
                                data={salutation}
                                value={newHrData.salutation}
                                onChange={handleInputChange}
                              />
                            </Grid>
                            {pathname == "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  label={"Full Name"}
                                  isLabel
                                  size={"small"}
                                  name={"full_name"}
                                  value={newHrData.full_name}
                                  onChange={handleInputChange}
                                  edit={true}
                                // adhar
                                />
                              </Grid>
                            )}
                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label={"Replacement for transfer"}
                                  isSearch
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
                                />
                              </Grid>
                            )}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <DateComponent label={"Birthday"}
                                name={"dob"}
                                value={newHrData.dob}
                                onChange={handleInputChange} />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  label={"Age"}
                                  isLabel
                                  size={"small"}
                                  name={"age"}
                                  value={newHrData.age}
                                  onChange={handleInputChange}
                                  
                                />
                            </Grid>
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
                                />
                              </Grid>
                            )}
                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                {/* new or existing */}
                                <DropDown
                                  isLabel
                                  label={"Customer Type"}
                                  isSearch
                                />
                              </Grid>
                            )}
                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown isLabel label={"Gender"} />
                              </Grid>
                            )}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                label={"Father's Name"}
                                isLabel
                                size={"small"}
                                name={"father_name"}
                                value={newHrData.father_name}
                                onChange={handleInputChange}
                                
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                label={"Partner's Name"}
                                isLabel
                                size={"small"}
                                name={"life_patner_name"}
                                value={newHrData.life_patner_name}
                                onChange={handleInputChange}
                               
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                label={"Aadhar Card"}
                                isLabel
                                size={"small"}
                                name={"adhar_no"}
                                value={newHrData.adhar_no}
                                onChange={handleInputChange}
                                adhar={true}
                              />
                            </Grid>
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
                                  placeholder="Enter your email"
                                  errorText="Invalid email address"
                                />
                              </Grid>
                            )}
                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent label={"Date of birth"} />
                              </Grid>
                            )}
                            {pathname !== "/hr" && (
                             <Grid>
                               <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label={"Marital status"}
                                  isSearch
                                  data={branch}
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label={"Salutation"}
                                  data={salutation}
                                />
                              </Grid> 
                             </Grid>
                            )}
                              {/* {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Full Name"}
                                    isLabel
                                    name="fullName"
                                    size={"small"}
                                    value={names.fullName}
                                    onChange={handleAllNameChange}
                                    fullname
                                    edit
                                  />
                                </Grid>
                              )} */}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Replacement for transfer"}
                                    isSearch
                                  />
                                </Grid>
                              )}
                              
                              {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent label={"Birthday"} />
                              </Grid> */}
                              {/* {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  
                                  <DropDown
                                    isLabel
                                    label={"Marital Status"}
                                    data={maritalStatus}
                                    value={selectedStatus}
                                    onChange={(e) =>
                                      setSelectedStatus(e.target.value)
                                    }
                                  />
                                </Grid>
                              )} */}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  {/* new or existing */}
                                  <DropDown
                                    isLabel
                                    label={"Customer Type"}
                                    isSearch
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown isLabel label={"Gender"} />
                                </Grid>
                              )}
                              {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  label={"Father Name"}
                                  isLabel
                                  name="fatherName"
                                  size={"small"}
                                  value={names.fatherName}
                                  onChange={handleAllNameChange}
                                  fathername
                                  edit
                                />
                              </Grid> */}
                              {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  label={"Partner Name"}
                                  isLabel
                                  name="partnerName"
                                  size={"small"}
                                  value={names.partnerName}
                                  onChange={handleAllNameChange}
                                  partnername
                                  disabled={["unmarried", "divorced"]
                                    .filter((e) => e === selectedStatus)
                                    .includes(selectedStatus)}
                                  edit
                                />
                              </Grid> */}
                              {/* {pathname == "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Email"}
                                    isLabel
                                    size={"small"}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    email
                                    edit
                                  />
                                </Grid>
                              )} */}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DateComponent label={"Date of birth"} />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <DropDown
                                    isLabel
                                    label={"Marital status"}
                                    isSearch
                                    data={branch}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Application Fees"}
                                    isLabel
                                    size={"small"}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Application Fee SGST"}
                                    isLabel
                                    size={"small"}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Application Fee CGST"}
                                    isLabel
                                    size={"small"}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Type of Occupation"}
                                    isLabel
                                    size={"small"}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Annual Income"}
                                    isLabel
                                    size={"small"}
                                  />
                                </Grid>
                              )}
                              {pathname !== "/hr" && (
                                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                  <InputComponent
                                    label={"Other Income"}
                                    isLabel
                                    size={"small"}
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
                                  <InputComponent
                                    label={"Canvasser Comment"}
                                    isLabel
                                    size={"small"}
                                  />
                                </Grid>
                              )}
                               <Grid container spacing={2} p={3}>
                              <Grid
                                item
                                xl={6}
                                lg={6}
                                md={6}
                                sm={6}
                                xs={6}
                                mt={8}
                              >
                                <Box onClick={handlePrev}>
                                  <SubmitButton text={"Prev"} />
                                </Box>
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
                                <Box
                                  onClick={handleNext}
                                  sx={{ float: "right" }}
                                >
                                  <SubmitButton text={"Next"} />
                                </Box>
                              </Grid>
                            </Grid>
                            </Grid>
                         
                        )}
                        {/* <Address_details /> */}
                        {/* {selected === "address_details" && (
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
                                <InputComponent
                                  label={"Canvasser Comment"}
                                  isLabel
                                  size={"small"}
                                />
                              </Grid>
                            )}
                            
                           
                          </Grid>
                        )} */}
                        {/* <Address_details /> */}
                        {selected === "address_details" && (
                          <Grid container spacing={2} p={3}>

                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Address"}
                                  size={"small"}
                                />
                              </Grid>
                            )}
                            {pathname == "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Address"}
                                  size={"small"}
                                  name={"address"}
                                  value={newHrData.address}
                                  onChange={handleInputChange}
                                />
                              </Grid>
                            )}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"City"}
                                size={"small"}
                                name={"city"}
                                value={newHrData.city}
                                onChange={handleInputChange}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"State"}
                                size={"small"}
                                name={"state"}
                                value={newHrData.state}
                                onChange={handleInputChange}
                              />
                            </Grid>
                            {pathname == "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Country"}
                                  size={"small"}
                                  name={"country"}
                                  value={newHrData.country}
                                  onChange={handleInputChange}
                                />
                              </Grid>
                            )}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Pincode"}
                                size={"small"}
                                name={"pincode"}
                                value={newHrData.pincode}
                                onChange={handleInputChange}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Mobile No"}
                                size={"small"}
                                name={"mobile_no"}
                                value={newHrData.mobile_no}
                                onChange={handleInputChange}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"Alternative MobileNo"}
                                size={"small"}
                                name={"alter_mobile_no"}
                                value={newHrData.alter_mobile_no}
                                onChange={handleInputChange}
                              />
                            </Grid>
                            {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"PF No"}
                                size={"small"}
                              />
                            </Grid> */}
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <InputComponent
                                isLabel
                                label={"PAN No"}
                                size={"small"}
                              />
                            </Grid>
                            {/* {pathname == "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <h2 style={{ color: text_color }}>Over Time</h2>
                                <div style={{ display: "flex", gap: 5 }}>
                                  <div onClick={handleCheck}>
                                    <CheckBoxComponent
                                      checkLabel={"Yes"}
                                      checked={isChecked}
                                    />
                                  </div>
                                  <div onClick={handleCheck}>
                                    <CheckBoxComponent
                                      checkLabel={"No"}
                                      checked={!isChecked}
                                    />
                                  </div>
                                </div>
                              </Grid>
                            )} */}
                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Email"}
                                  size={"small"}
                                />
                              </Grid>
                            )}
                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label={"Introducer Type"}
                                  data={introducerType}
                                />
                              </Grid>
                            )}
                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label={"Introducer Name"}
                                  data={introducerName}
                                  isSearch
                                />
                              </Grid>
                            )}
                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Nominee Name"}
                                  size={"small"}
                                />
                              </Grid>
                            )}
                            {pathname !== "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Nominee Relationship"}
                                  size={"small"}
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
                                <InputComponent
                                  isLabel
                                  label={"Nominee Address"}
                                  size={"small"}
                                />
                              </Grid>
                            )}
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
                                  onClick={handlePrev}
                                >
                                  <SubmitButton text={"Prev"} />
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
                                  <Box
                                    sx={{ float: "right" }}
                                    onClick={handleNext}
                                  >
                                    <SubmitButton text={"Next"} />
                                  </Box>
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
                              />
                              {/* current , tempotry,bussiness */}
                            </Grid>
                            {pathname == "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DateComponent label={"Date of Joining"}
                                  name={"date_of_joining"}
                                  value={newHrData.date_of_joining}
                                  onChange={handleInputChange} />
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
                                />
                              </Grid>
                            )}
                            {pathname == "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"Set Password"}
                                  size={"small"}
                                  name={"pan_number"}
                                  value={newHrData.pan_number}
                                  onChange={handleInputChange}
                                />
                              </Grid>
                            )}
                            {pathname == "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label={"PF No"}
                                  size={"small"}
                                  name={"epf_number"}
                                  value={newHrData.epf_number}
                                  onChange={handleInputChange}
                                />
                              </Grid>
                            )}
                            {pathname == "/hr" && (
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <h2 style={{ color: text_color }}>Over Time</h2>
                                <div style={{ display: 'flex', gap: 5 }}>
                                  <CheckBoxComponent
                                    name="ot_applicable"
                                    checkLabel="Yes"
                                    checked={newHrData.ot_applicable === 'yes'}
                                    onChange={handleInputChange}
                                  />
                                  <CheckBoxComponent
                                    name="ot_applicable"
                                    checkLabel="No"
                                    checked={newHrData.ot_applicable === 'no'}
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
                                  onClick={handlePrev}
                                >
                                  <SubmitButton text={"Prev"} />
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
                                  <Box
                                    sx={{ float: "right" }}
                                    onClick={handleNext}
                                  >
                                    <SubmitButton text={"Next"} />
                                  </Box>
                                </Grid>
                              </Grid>
                            </Grid>
                          </Grid>
                        )}
                        {/* <Surety_details /> */}
                        {selected === "document_details" && (
                          <Grid container spacing={2} p={1} mt={3}>
                            {pathname !== "/hr" && (
                              <Grid
                                item
                                xl={12}
                                lg={12}
                                md={12}
                                sm={12}
                                xs={12}
                              >
                                <FileUpload
                                  label={["Aathar Card", "card"]}
                                  fieldLength={8}
                                />
                              </Grid>
                            )}
                            {pathname == "/hr" && (
                              <Grid
                                item
                                xl={12}
                                lg={12}
                                md={12}
                                sm={12}
                                xs={12}
                              >
                                <FileUpload
                                  labels={[
                                    "Personal Photo",
                                    "Aadhar Card",
                                    "Pan Card",
                                    "Bank Passbook",
                                    "Driving License",
                                    "Voter ID",
                                    "Smart Card",
                                    "Sign Img"
                                  ]}
                                  newHrData={newHrData}
                                  onFileChange={handleFileChange}
                                />
                              </Grid>
                            )}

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
                                  onClick={handlePrev}
                                >
                                  <SubmitButton text={"Prev"} />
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
                                  <Box
                                    sx={{ float: "right" }}
                                    onClick={handleDoubleClick}
                                  >
                                    <SubmitButton text={"Submit"} />
                                  </Box>
                                </Grid>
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
                            <Grid container spacing={2} p={3}>
                              <Grid
                                item
                                xl={12}
                                lg={12}
                                md={12}
                                sm={12}
                                xs={12}
                              >
                                <SubmitButton
                                  text={"Update"}
                                  buttonStyle={{ float: "right" }}
                                />
                              </Grid>
                            </Grid>
                          </div>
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
    </>
  );
};

const styles = {
  mainCard: {
    backgroundColor: "rgba(255, 255, 255, 0.13)",
    backdropFilter: "blur(10px)",
    transition:
      "opacity 289ms cubic-bezier(0.4, 0, 0.2, 1) 0ms, transform 192ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
    margin: "1vh",
  },
};

export default ApplicationForm;
