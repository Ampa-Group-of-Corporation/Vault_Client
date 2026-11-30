import { Box, Card, Grid } from "@mui/material";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { background_color } from "../utills/style";
import DropDown from "./DropDown";
import TouchButton from "./Buttons/TouchButton";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import { useDispatch, useSelector } from "react-redux";
import { fetchDynamicResource, getResourceCode } from "../redux/resourceSlice";
import DateComponent from "./DateComponent";
import Cookies from "universal-cookie";
import moment from "moment";

const Canvasser = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [modelCreation, setModelCreation] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState(null);
  const [filterState, setFilterState] = useState({
    branchFilter: "",
  });
  const [filterDate, setFilterDate] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const Cookie = new Cookies();
  const dispatch = useDispatch();

  const role = Cookie.get("emp_role");
  const emp_id = Cookie.get("emp_id");

  const gridRef = useRef();
  const getAllCanvasser = useSelector((state) =>
    getResourceCode(state, "getAllCanvasserActivities"),
  );
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getAllBranch]);

  const branchList = [
    // { id: "all", name: "All" },
    ...(getAllBranch?.branches?.map((item) => ({
      id: item.branch,
      name: item.branch,
    })) || []),
  ];

  const loadingRedux = useSelector((state) => state.resource.loading);

  const heading = [
    {
      id: 1,
      head: "updatedAt",
      transform: (e, i) => {
        return i + 1;
      },
      change: () => "S.No",
    },
    {
      id: 1,
      head: "date",
      transform: (e) => {
        if (!e) return "-";
        return moment(e).format("DD-MM-YYYY");
      },
    },
    { id: 2, head: "Time In" },
    {
      id: 3,
      head: "customer_name",
    },
    { id: 4, head: "purpose_of_visit" },
    { id: 5, head: "details_of_customer" },
    {
      id: 6,
      head: "chit_application_obtained",
      transform: (e) => {
        return e === true ? "Yes" : "No";
      },
    },
    { id: 7, head: "chit_id" },
    // { id: 8, head: "chit_value" },
    { id: 9, head: "application_type" },
    { id: 4, head: "mobile_number" },
  ];

  useEffect(() => {
    if (!getAllCanvasser) {
      const params = {};

      if (role !== "Super Admin") {
        params.employee_id = emp_id;
      }

      dispatch(
        fetchDynamicResource({
          resourceType: "getAllCanvasserActivities",
          params,
        }),
      );
    }
  }, [dispatch, getAllCanvasser, emp_id, role]);

  useEffect(() => {
    if (gridRef.current) {
      gridRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [rowsPerPage, currentPage]);

  const filteredRows = useMemo(() => {
    const allRows = getAllCanvasser?.data ?? [];
    let filtered = [...allRows];

    if (role !== "Super Admin" && emp_id) {
      filtered = filtered.filter(
        (row) => String(row.employee_id) === String(emp_id),
      );
    }
    // Branch filter
    if (filterState.branchFilter) {
      filtered = filtered.filter(
        (row) => row.branch === filterState.branchFilter,
      );
    }

    // Date filter
    const rawDate = selectedDate?.target?.value;

    if (rawDate) {
      filtered = filtered.filter((row) =>
        moment(row.date).isSame(moment(rawDate), "day"),
      );
    }

    return filtered;
  }, [getAllCanvasser?.data, filterState.branchFilter, selectedDate, emp_id]);

  const handleBranch = (e) => {
    const branch = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      branchFilter: branch,
    }));
    setCurrentPage(1);
  };

  const handleCurrentPage = (page) => {
    setCurrentPage(page);
  };

  const handleCurrentRowPage = (page) => {
    setCurrentRowPage(page);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
    setCurrentRowPage(newRowsPerPage);
  };

  const handleReset = () => {
    setCurrentPage(1);
    setSelectedDate(null);
    setFilterDate(true);
    setFilterState({ branchFilter: "" });
  };

  const handleSeriesModalOpen = () => {
    setSelectedSeries(null);
    setModelCreation(true);
  };

  const handleonCloseModal = () => {
    setModelCreation(false);
    setSelectedSeries(null);
  };

  const handleOpen = (row) => {
    setSelectedSeries(row);
    setModelCreation(true);
  };

  return (
    <div className="scroll-to-top" ref={gridRef}>
      <Card sx={{ background: background_color }}>
        <Box>
          <Grid container spacing={2} p={1}>
            {role === "Super Admin" && (
              <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                <DropDown
                  isLabel
                  label="Branch"
                  isSearch
                  data={branchList}
                  value={filterState.branchFilter}
                  onChange={handleBranch}
                />
              </Grid>
            )}
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DateComponent
                label={"Date"}
                reset={filterDate}
                setDate={setFilterDate}
                value={selectedDate?.target?.value}
                onChange={setSelectedDate}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
              <Box
                sx={{
                  display: "flex",
                  marginTop: 3,
                }}
              >
                {role !== "Super Admin" && (
                  <TouchButton
                    success
                    onClick={handleSeriesModalOpen}
                    text="Add"
                  />
                )}
                &nbsp;&nbsp;
                <TouchButton error text="Reset" onClick={handleReset} />
              </Box>
            </Grid>
          </Grid>

          <Box p={1}>
            <TableComponent
              heading={heading}
              sort="desc"
              rows={filteredRows}
              loading={loadingRedux}
              selectedData={handleOpen}
              openModal
              getTotalPage={handleCurrentPage}
              getTotalRowPage={handleCurrentRowPage}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
              initialCurrentPage={currentPage}
              initialRowsPerPage={rowsPerPage}
            />
          </Box>

          <ModalComponent
            title="Canvasser"
            key={modelCreation ? "open" : "closed"}
            open={modelCreation}
            onClose={handleonCloseModal}
            selectedProp="canvasserCretion"
            selectedData={selectedSeries}
            width="600px"
          />
        </Box>
      </Card>
    </div>
  );
};

export default Canvasser;
