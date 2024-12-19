import React, { useState, useEffect } from "react";
import TableComponent from "./TableComponent";
import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import SearchComponent from "./SearchComponent";
import DateComponent from "./DateComponent";
import DropDown from "./DropDown";
import { background_color } from "../utills/style";
import { createDynamicResource, fetchDynamicResource, getResourceCode } from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import moment from "moment/moment";
import TouchButton from "./Buttons/TouchButton";
import SubmitButton from "./Buttons/SubmitButton";
import Loader from "./loader/Loader";
import ApplicationForm from "./ApplicationForm";
import { FaAddressCard, FaTv, FaUser } from "react-icons/fa";
import { IoDocumentAttach, IoSettings } from "react-icons/io5";
import { IoIosArrowBack } from "react-icons/io";
import { instance } from "../utills/instance";

const branchList = [
  { id: 1, name: "tambram" },
  { id: 2, name: "chennai" },
  { id: 3, name: "pondichery" },
  { id: 4, name: "coimbathore" },
  { id: 5, name: "salem" },
  { id: 6, name: "T-nager" },
  { id: 7, name: "Sivakasi" },
  { id: 8, name: "salem" },
  { id: 9, name: "Madurai" },
  { id: 10, name: "Thirunelveli" },
];

const headings = [
  { id: 1, head: "branch" },
  { id: 2, head: "full_name" },
  { id: 3, head: "email_id" },
  { id: 5, head: "mobile_no" },
  { id: 6, head: "department" },
  { id: 7, head: "designation" },
  { id: 8, head: "emp_role" },
  {
    id: 9,
    head: "date_of_joining",
    transform: (e) => {
      return moment(e).format("DD-MM-YYYY");
    },
  },
];

const EmployeeList = () => {
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [subModules, setSubModules] = useState("");
  const [showForm, setShowForm] = useState(false);
  // const employee = useSelector((state) => getResourceCode(state,"getAllEmployees"));
  const employee = useSelector((state) => state.resource.globalStore.getAllEmployees)
  const [devApplication,setDevApplication] = useState(employee)
  const loading = useSelector((state) => state.resource.loading)
  // const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(null);
  const dispatch = useDispatch();
  
  const arr = [
    {
      icon: (
        <FaUser size={hoverIndex === 0 ? 25 : 20} color="rgb(228, 187, 109)" />
      ),
      name: "personal_details",
    },
    {
      icon: (
        <FaAddressCard
          size={hoverIndex === 1 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "address_details",
    },

    {
      icon: (
        <FaTv
          size={hoverIndex === 2 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "roles&rights",
    },

    {
      icon: (
        <IoDocumentAttach
          size={hoverIndex === 3 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "document_details",
    },
    {
      icon: (
        <IoSettings
          size={hoverIndex === 4 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "change_password",
    },
  ];

  useEffect(() => {
    setShowForm(false);
  }, []);

  const updateData = async () => {
      try {
        const response = await dispatch(fetchDynamicResource({ resourceType: 'getAllEmployees' }));
        if (response?.payload?.data) {
          setDevApplication(response?.payload?.data)
          if (selectedSeries) {
            const updatedSelected = response?.payload?.data.find(
              (row) => row.id === selectedSeries.id
            );
            setSelectedSeries(updatedSelected || {});
          }
        }
      } catch (err) {
        console.error(err);
      }
    };

     useEffect(()=>{
        if(!employee){
          dispatch(fetchDynamicResource({
            resourceType:"getAllEmployees"
           }))
         }
       },[employee])

  const filteredUsers = devApplication?.filter((user) => {
    const BranchList =
      !subModules || subModules === "All" || user.branch === subModules;
    const EmployeeNames =
      !search || user.full_name.toLowerCase().includes(search.toLowerCase());
    const joiningDate = selectedYear
      ? dayjs(user.date_of_joining).isSame(dayjs(selectedYear), "year")
      : true;

    return BranchList && EmployeeNames && joiningDate;
  });

  const handleSubModuleChange = (e) => {
    setSubModules(e.target.value);
  };

  const handleInputSearch = (e) => {
    setSearch(e.target.value);
  };
  const handleDateChange = (date) => {
    setSelectedYear(date);
  };

  const handleReset = () => {
    setSubModules("");
    setSearch("");
    setSelectedYear(null);
  };

  return (
    <div>
      <Card sx={{ background: background_color }}>
        <Box>
          {!showForm && (
            <Box
              sx={{
                borderRadius: "1px",
              }}
            >
              <Grid
                container
                spacing={2}
                sx={{ width: "100%" }}
                p={1}
                mt={-2}
                ml={-1}
              >
                <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Branch"}
                    isSearch
                    data={branchList}
                    value={subModules}
                    onChange={handleSubModuleChange}
                  />
                </Grid>
                <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                  <SearchComponent
                    labelSearch={"Search"}
                    onChange={handleInputSearch}
                    value={search}
                    placeholder={"Enter Employee Name"}
                  />
                </Grid>
                <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                  <DateComponent
                    label={"Date"}
                    picker={"year"}
                    value={selectedYear}
                    onChange={handleDateChange}
                  />
                </Grid>
                <Grid item xl={3} lg={3} md={3} sm={12} xs={12} mt={3}>
                  <SubmitButton text={"Reset"} onClick={handleReset} />
                </Grid>
              </Grid>
              {
                loading ? (
                  <Dialog open={true} sx={{
                    '& .css-yiavyu-MuiBackdrop-root-MuiDialog-backdrop': {
                      backgroundColor: "#ffffff4f"
                    }
                  }}>
                    <Loader />
                  </Dialog>
                ) : (
                  <Box p={1}>
                    <TableComponent
                      heading={headings}
                      rows={filteredUsers}
                      selectedData={(e) => { setSelectedSeries(e); setShowForm(true) }}
                      openModal
                      checkBox
                    />
                  </Box>
                )
              }
            </Box>
          )}

          {showForm && (
            <Box p={3}>
              <Button
                variant="outlined"
                startIcon={<IoIosArrowBack />}
                sx={{
                  borderColor: "white",
                  color: "white",
                  "&:hover": {
                    borderColor: "white",
                  },
                }}
                onClick={() => {
                  setSelectedSeries(false);
                  setShowForm(false);
                }}
              >
                Back
              </Button>

              <ApplicationForm
                data={arr}
                configrationText={"application_update"}
                modalForm
                hoverIndex={hoverIndex}
                setHoverIndex={setHoverIndex}
                selectedData={selectedSeries}
                modelApplication
                updateData={updateData}
              />
            </Box>
          )
          }
        </Box>
      </Card>
    </div>
  );
};

export default EmployeeList;
