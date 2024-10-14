import React, { useState, useEffect } from "react";
import TableComponent from "./TableComponent";
import { Box, Card, Grid } from "@mui/material";
import SearchComponent from "./SearchComponent";
import DateComponent from "./DateComponent";
import DropDown from "./DropDown";
import { background_color } from "../utills/style";
import { showHrdetails } from "../redux/HrSectionSlice";
import { useDispatch, useSelector } from "react-redux";
import SubmitButton from "./Buttons/SubmitButton";
import dayjs from "dayjs";
import moment from "moment/moment";

const branchList = [
  { id: 11, name: "All" },
  { id: 1, name: "Mayiladurai" },
  { id: 2, name: "chennai" },
  { id: 3, name: "Pondicherry" },
  { id: 4, name: "Kombakonam" },
  { id: 5, name: "Tanjavur" },
  { id: 6, name: "T-nager" },
  { id: 7, name: "Sivakasi" },
  { id: 8, name: "Karaikudi" },
  { id: 9, name: "Madurai" },
  { id: 10, name: "Thirunelveli" },
];

const EmployeeList = () => {
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [subModules, setSubModules] = useState("");
  const [search, setSearch] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);

  const { users, loading, error } = useSelector((state) => state.hrSection);
  
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(showHrdetails());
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

  const filteredUsers = users.filter((user) => {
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

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <Card sx={{ background: background_color }}>
        <Box>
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
          </Box>
          <Box p={1}>
            <TableComponent
              heading={headings}
              rows={filteredUsers}
              selectedData={setSelectedSeries}
              checkBox
            />
          </Box>
        </Box>
      </Card>
    </div>
  );
};

export default EmployeeList;
