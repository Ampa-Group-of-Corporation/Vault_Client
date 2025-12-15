import React, { useState, useEffect } from "react";
import TableComponent from "./TableComponent";
import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import SearchComponent from "./SearchComponent";
import DropDown from "./DropDown";
import { background_color, bg_color } from "../utills/style";
import {
  deleteDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../redux/resourceSlice";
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
import { Delete } from "@mui/icons-material";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";
import TooltipHover from "../utills/Tooltip";
import { useNavigate } from "react-router-dom";

const EmployeeList = () => {
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [subModules, setSubModules] = useState("");
  const [showForm, setShowForm] = useState(false);
  const getAllbranches = useSelector((state) =>
    getResourceCode(state, "getAllBranches")
  );
  const employee = useSelector((state) =>
    getResourceCode(state, "getAllEmployees")
  );
  const getallAttribute = useSelector((state) =>
    getResourceCode(state, "getAllEmployeeAttributes")
  );
  const loading = useSelector((state) => state.resource.loading);
  const [selectedDate, setSelectedDate] = useState(null);
  const [employeeType, setEmployeeType] = useState(false);
  const [search, setSearch] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [employeeId, setEmployeeId] = useState(null);
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const empId = cookies.get("emp_id");
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const gridRef = React.useRef();

  const branchList = getAllbranches?.branches?.map((item) => ({
    id: item.id,
    name: item.branch,
  }));

  const employeeList = [
    { id: 1, name: "Active", label: "Active Employee" },
    { id: 2, name: "Relieved", label: "Relieved Employee" },
  ];

  const arr = [
    {
      icon: (
        <TooltipHover
          title={"Personal Details"}
          icon={
            <FaUser
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "personal_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Address Details"}
          icon={
            <FaAddressCard
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "address_details",
    },

    {
      icon: (
        <TooltipHover
          title={"Roles & Rights"}
          icon={
            <FaTv
              size={hoverIndex === 2 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "roles&rights",
    },

    {
      icon: (
        <TooltipHover
          title={"Document Details"}
          icon={
            <IoDocumentAttach
              size={hoverIndex === 3 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "document_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Relieving Details"}
          icon={
            <HiUserRemove
              size={hoverIndex === 4 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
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
  }, [dispatch, employee]);

  useEffect(() => {
    if (!getallAttribute) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllEmployeeAttributes",
        })
      );
    }
  }, [dispatch, getallAttribute]);

  useEffect(() => {
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  const handleCurrentPage = (currentPage) => {
    setCurrentPage(currentPage);
  };

  const handleCurrentRowPage = (currentPage) => {
    setCurrentRowPage(currentPage);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    handleCurrentPage(newPage);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
    handleCurrentRowPage(newRowsPerPage);
  };

  const date = selectedDate
    ? moment(selectedDate?.target?.value).format("DD-MM-YYYY")
    : selectedDate;

  const value = date;
  let day, month, year;

  if (value) {
    [day, month, year] = value.split("-");
  }

  // const filteredUsers = employee?.filter((e) => {
  //   const formattedDate = selectedDate
  //     ? moment(selectedDate).format("DD-MM-YYYY")
  //     : null;
  //   const joiningDate = formattedDate
  //     ? moment(e?.date_of_joining).format("DD-MM-YYYY") === formattedDate
  //     : true;
  //   const BranchList =
  //     !subModules || subModules === "All" || e.branch === subModules;
  //   const EmployeeNames =
  //     !search || e.full_name.toLowerCase().includes(search.toLowerCase());

  //   return BranchList && EmployeeNames && joiningDate;
  // });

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

    const employeeStatusMatch = (() => {
      if (!employeeType || employeeType === "") return true;
      if (employeeType === "Active") return e.is_active === true;
      if (employeeType === "Relieved") return e.is_active === false;
      return true;
    })();

    return BranchList && EmployeeNames && joiningDate && employeeStatusMatch;
  });

  const handleSubModuleChange = (e) => {
    setSubModules(e.target.value);
  };

  const handleInputSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleEmployeeTypeChange = (e) => {
    setSelectedSeries(e);
    setShowForm(true);
    setEmployeeId(e?.emp_id);
  };

  const handleDeleteOpen = async () => {
    const passwordResult = await Swal.fire({
      title: "Authentication Required",
      text: "Enter your password to confirm deletion",
      input: "password",
      inputPlaceholder: "Enter password",
      inputAttributes: {
        autocapitalize: "off",
        autocorrect: "off",
      },
      showCancelButton: true,
      confirmButtonText: "Delete",
      inputValidator: (value) => {
        if (!value) return "Password is required!";
      },
    });

    if (!passwordResult.isConfirmed) return;
    const enteredPassword = passwordResult.value;

    try {
      const fetchEmp = await dispatch(
        fetchDynamicResource({
          resourceType: `getSelectedEmployee?emp_id=${empId}`,
        })
      );

      const empData = fetchEmp?.payload?.data;
      if (enteredPassword !== empData.password) {
        toast.error("Password does not match employee record.");
        return;
      }
      const deleteResponse = await dispatch(
        deleteDynamicResource({
          resourceType: "deleteEmployee",
          params: {
            emp_id: employeeId,
          },
        })
      );
      if (deleteResponse?.payload?.data?.status === 200) {
        setShowForm(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllEmployees" })
        );
      } else {
        console.error("Delete failed:", deleteResponse);
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const handleReset = () => {
    setSubModules("");
    setSearch("");
    setSelectedDate(null);
    setEmployeeType("");
  };

  return (
    <div className="scroll-to-top" ref={gridRef}>
      <Card sx={{ background: background_color, padding: "1rem" }}>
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
                ml={"-24px"}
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
                  <TouchButton text={"Reset"} error onClick={handleReset} />
                </Grid>
              </Grid>
              <TableComponent
                heading={local.empheadings}
                rows={filteredUsers}
                loading={loading}
                selectedData={handleEmployeeTypeChange}
                openModal
                checkBox
                getTotalPage={handleCurrentPage}
                getTotalRowPage={handleCurrentRowPage}
                onPageChange={handlePageChange}
                onRowsPerPageChange={handleRowsPerPageChange}
                initialCurrentPage={currentPage}
                initialRowsPerPage={rowsPerPage}
              />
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
              <Button
                variant="outlined"
                startIcon={<Delete />}
                sx={{
                  borderColor: "white",
                  color: "white",
                  "&:hover": {
                    borderColor: "white",
                  },
                  float: "right",
                }}
                onClick={handleDeleteOpen}
              >
                Delete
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
