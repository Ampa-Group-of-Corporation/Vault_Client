import React, { useState, useEffect } from "react";
import TableComponent from "./TableComponent";
import { Box, Card, Grid } from "@mui/material";
import SearchComponent from "./SearchComponent";
import DateComponent from "./DateComponent";
import DropDown from "./DropDown";
import { background_color } from "../utills/style";
import { createDynamicResource,fetchDynamicResource } from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import moment from "moment/moment";
import TouchButton from "./Buttons/TouchButton";



const EmployeeList = () => {
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [EmployeeBranch, setEmployeeBranch] = useState("");
  const [search, setSearch] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);

  const employee = useSelector((state) => state.resource.resources.employees);
  
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchDynamicResource({resourceType:'getEmployees'}));
  }, [dispatch]);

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

  const filteredUsers = employee.filter((user) => {
    const BranchList =
      !EmployeeBranch || EmployeeBranch === "All" || user.branch === EmployeeBranch;
    const EmployeeNames =
      !search || user.full_name.toLowerCase().includes(search.toLowerCase());
    const joiningDate = selectedYear
      ? dayjs(user.date_of_joining).isSame(dayjs(selectedYear), "year")
      : true;

    return BranchList && EmployeeNames && joiningDate;
  });

  const handleSubModuleChange = (e) => {
    setEmployeeBranch(e.target.value);
  };

  const handleInputSearch = (e) => {
    setSearch(e.target.value);
  };
  const handleDateChange = (date) => {
    setSelectedYear(date);
  };

  const handleReset = () => {
    setEmployeeBranch("");
    setSearch("");
    setSelectedYear(null);
  };
  const employeefilterOptions = {
    searchFields: [
      { key: "full_name", label: "Full Name", placeholder: "Search by FullName" }
    ],
    dropdownFields: [
      {
        key: "branch",
        label: "Branch",
        options: [
          { id: 11, name: "All" },
          { id: 1, name: "Mayiladurai" },
          { id: 2, name: "chennai" },
          { id: 3, name: "pondichery" },
          { id: 4, name: "Kombakonam" },
          { id: 5, name: "Tanjavur" },
          { id: 6, name: "T-nager" },
          { id: 7, name: "Sivakasi" },
          { id: 8, name: "Karaikudi" },
          { id: 9, name: "Madurai" },
          { id: 10, name: "Thirunelveli" },
        ],
      },
    ],
    datePickerFields: [
      { key: "date_of_joining", label: "Joining Date", type: "year" }
    ],
  };

  return (
    <div>
      <Card sx={{ background: background_color }}>
        <Box>
          <Box p={1}>
            <TableComponent
              heading={headings}
              rows={filteredUsers}
              selectedData={setSelectedSeries}
              checkBox
              filterOptions={employeefilterOptions}
            />
          </Box>
        </Box>
      </Card>
    </div>
  );
};

export default EmployeeList;
