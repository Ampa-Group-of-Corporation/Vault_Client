import React, { useState, useEffect } from "react";
import TableComponent from "./TableComponent";
import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import SearchComponent from "./SearchComponent";
import DateComponent from "./DateComponent";
import DropDown from "./DropDown";
import { background_color, bg_color } from "../utills/style";
import { fetchDynamicResource } from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment/moment";
import SubmitButton from "./Buttons/SubmitButton";
import Loader from "./loader/Loader";
import ApplicationForm from "./ApplicationForm";
import { FaAddressCard, FaTv, FaUser } from "react-icons/fa";
import { IoDocumentAttach } from "react-icons/io5";
import { IoIosArrowBack } from "react-icons/io";
import { HiUserRemove } from "react-icons/hi";
import local from "../utills/LocalDatabase";
import TouchButton from "./Buttons/TouchButton";

const EmployeeList = () => {
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [subModules, setSubModules] = useState("");
  const [showForm, setShowForm] = useState(false);
  const getAllbranches = useSelector(
    (state) => state.resource.globalStore.getAllBranches
  );
  const employee = useSelector(
    (state) => state.resource.globalStore.getAllEmployees
  );
  const getallAttribute = useSelector(
    (state) => state.resource.globalStore.getAllEmployeeAttributes
  );
  const loading = useSelector((state) => state.resource.loading);
  const [selectedDate, setSelectedDate] = useState(null);
  const [employeeType, setEmployeeType] = useState(false);
  const [search, setSearch] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(null);
  const dispatch = useDispatch();

  const branchList = getAllbranches?.branches?.map((item) => ({
    id: item.id,
    name: item.branch,
  }));

  const employeeList = [
    { id: 1, name: "Active Employee" },
    { id: 2, name: "Relived Employee" },
  ];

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
        <FaTv size={hoverIndex === 2 ? 25 : 20} color="rgb(228, 187, 109)" />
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
        <HiUserRemove
          size={hoverIndex === 4 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "relieving_details",
    },
  ];

  useEffect(() => {
    setShowForm(false);
  }, []);

  useEffect(() => {
    if (!employee) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllEmployees",
        })
      );
    }
  }, [dispatch,employee]);

  useEffect(() => {
    if (!getallAttribute) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllEmployeeAttributes",
        })
      );
    }
  }, [dispatch,getallAttribute]);

  const date = selectedDate
    ? moment(selectedDate?.target?.value).format("DD-MM-YYYY")
    : selectedDate;

  const value = date;
  let day, month, year;

  if (value) {
    [day, month, year] = value.split("-");
  }

  const handleDateChange = (date) => {
    if (date?.target?.value) {
      setSelectedDate(moment(date.target.value).format("YYYY-MM-DD"));
    } else {
      setSelectedDate(moment(date).format("YYYY-MM-DD"));
    }
  };

  const filteredUsers = employee?.filter((e) => {
    const formattedDate = selectedDate
      ? moment(selectedDate).format("DD-MM-YYYY")
      : null;
    const joiningDate = formattedDate
      ? moment(e?.date_of_joining).format("DD-MM-YYYY") === formattedDate
      : true;
    const BranchList =
      !subModules || subModules === "All" || e.branch === subModules;
    const EmployeeNames =
      !search || e.full_name.toLowerCase().includes(search.toLowerCase());

    return BranchList && EmployeeNames && joiningDate;
  });

  const handleSubModuleChange = (e) => {
    setSubModules(e.target.value);
  };

  const handleInputSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleReset = () => {
    setSubModules("");
    setSearch("");
    setSelectedDate(null);
    setEmployeeType("")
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
                <DropDown
                    isLabel
                    label={"Employee Type"}
                    isSearch
                    data={employeeList}
                    value={employeeType}
                    onChange={(e) => setEmployeeType(e.target.value)}
                  />
                </Grid>
                <Grid item xl={3} lg={3} md={3} sm={12} xs={12} mt={3}>
                  <TouchButton
                    text={"Reset"}
                    error
                    onClick={handleReset}
                  />
                </Grid>
              </Grid>
              {loading ? (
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
              ) : (
                <TableComponent
                  heading={local.empheadings}
                  rows={filteredUsers}
                  selectedData={(e) => {
                    setSelectedSeries(e);
                    setShowForm(true);
                  }}
                  openModal
                  checkBox
                />
              )}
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
                employeeList={employee}
                getAllAttribute={getallAttribute}
                setShowForm={setShowForm}
              />
            </Box>
          )}
        </Box>
      </Card>
    </div>
  );
};

export default EmployeeList;
