import React, { useState, useEffect } from "react";
import TableComponent from "./TableComponent";
import { Box, Card, Grid } from "@mui/material";
import SearchComponent from "./SearchComponent";
import DateComponent from "./DateComponent";
import DropDown from "./DropDown";
import { background_color } from "../utills/style";
import { fetchDynamicResource, createDynamicResource, setResource } from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import SubmitButton from "./Buttons/SubmitButton";
import dayjs from "dayjs";
import moment from "moment/moment";



const EmployeeList = () => {
  const [selectedSeries, setSelectedSeries] = useState(false);
  
  const resources = useSelector((state) => state.resource.resources);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchDynamicResource({ resourceType: 'posts' }));
  }, [dispatch]);

  // const handleUpdateResources = () => {
  //   const newResources = [
  //     {
  //       body
  //         :
  //         "cupiditate quo est a modi nesciunt soluta\nipsa voluptas error itaque dicta in\nautem qui minus magnam et distinctio eum\naccusamus ratione error aut",
  //       id
  //         :
  //         100,
  //       title
  //         :
  //         "hello there!",
  //       userId
  //         :
  //         10
  //     },
  //   ];

  //   dispatch(setResource({
  //     resourceType: "posts",
  //     data: newResources
  //   }));
  // };
 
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

  const filterOptions = {
    searchFields: [
      { key: "full_name",label: "Search by Name", placeholder: "Search by Name" }
    ],
    dropdownFields: [
      {
        key: "branch",
        label: "Branch",
        options: [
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
        ],
      },
    ],
    datePickerFields: [
      { key: "date_of_joining", label: "Joining Date", type: "year" }
    ],
  };

  // if (loading) return <p>Loading...</p>;
  // if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <Card sx={{ background: background_color }}>
        <Box>
          <Box p={1}>
            <TableComponent
              heading={headings}
              rows={resources.employees}
              selectedData={setSelectedSeries}
              checkBox
              filterOptions={filterOptions}
            />
          </Box>
        </Box>
      </Card>
    </div>
  );
};

export default EmployeeList;
