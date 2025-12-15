import { Box, Button, Card, Grid } from "@mui/material";
import { background_color } from "../../../utills/style";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import DropDown from "../../../components/DropDown";
import InputComponent from "../../../components/InputComponent";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../../redux/resourceSlice";
import { useEffect, useRef, useState } from "react";
import TableComponent from "../../../components/TableComponent";
import TouchButton from "../../../components/Buttons/TouchButton";
import ModalComponent from "../../../components/ModalComponent";

const dummyHead = [
  { id: 1, head: "id" },
  { id: 2, head: "account_name" },
  { id: 3, head: "branch" },
  { id: 4, head: "report_type" },
  { id: 5, head: "sub_ledger" },
  { id: 6, head: "account_code" },
];
const dummyData = [
  {
    id: 1,
    account_name: "IOB Bank",
    branch: "Kancheepuram",
    report_type: "Balance Sheet",
    sub_ledger: "Assets",
    account_code: "AC1001",
  },
  {
    id: 2,
    account_name: "HDFC Bank",
    branch: "Chennai",
    report_type: "Trial Balance",
    sub_ledger: "Liabilities",
    account_code: "AC1002",
  },
  {
    id: 3,
    account_name: "SBI Main",
    branch: "Madurai",
    report_type: "Income Statement",
    sub_ledger: "Revenue",
    account_code: "AC1003",
  },
  {
    id: 4,
    account_name: "Axis Bank",
    branch: "Coimbatore",
    report_type: "Ledger Summary",
    sub_ledger: "Expenses",
    account_code: "AC1004",
  },
  {
    id: 5,
    account_name: "Canara Bank",
    branch: "Tiruchy",
    report_type: "Day Book",
    sub_ledger: "Capital",
    account_code: "AC1005",
  },
  {
    id: 1,
    account_name: "IOB Bank",
    branch: "Kancheepuram",
    report_type: "Balance Sheet",
    sub_ledger: "Assets",
    account_code: "AC1001",
  },
  {
    id: 2,
    account_name: "HDFC Bank",
    branch: "Chennai",
    report_type: "Trial Balance",
    sub_ledger: "Liabilities",
    account_code: "AC1002",
  },
  {
    id: 3,
    account_name: "SBI Main",
    branch: "Madurai",
    report_type: "Income Statement",
    sub_ledger: "Revenue",
    account_code: "AC1003",
  },
  {
    id: 4,
    account_name: "Axis Bank",
    branch: "Coimbatore",
    report_type: "Ledger Summary",
    sub_ledger: "Expenses",
    account_code: "AC1004",
  },
  {
    id: 5,
    account_name: "Canara Bank",
    branch: "Tiruchy",
    report_type: "Day Book",
    sub_ledger: "Capital",
    account_code: "AC1005",
  },
  {
    id: 1,
    account_name: "IOB Bank",
    branch: "Kancheepuram",
    report_type: "Balance Sheet",
    sub_ledger: "Assets",
    account_code: "AC1001",
  },
  {
    id: 2,
    account_name: "HDFC Bank",
    branch: "Chennai",
    report_type: "Trial Balance",
    sub_ledger: "Liabilities",
    account_code: "AC1002",
  },
  {
    id: 3,
    account_name: "SBI Main",
    branch: "Madurai",
    report_type: "Income Statement",
    sub_ledger: "Revenue",
    account_code: "AC1003",
  },
  {
    id: 4,
    account_name: "Axis Bank",
    branch: "Coimbatore",
    report_type: "Ledger Summary",
    sub_ledger: "Expenses",
    account_code: "AC1004",
  },
  {
    id: 5,
    account_name: "Canara Bank",
    branch: "Tiruchy",
    report_type: "Day Book",
    sub_ledger: "Capital",
    account_code: "AC1005",
  },
];

const dummyAccountTypes = [
  { id: 1, name: "savings" },
  { id: 2, name: "current" },
  { id: 3, name: "fixed_deposit" },
  { id: 4, name: "recurring_deposit" },
  { id: 5, name: "nri_account" },
  { id: 6, name: "joint_account" },
  { id: 7, name: "demat_acount" },
];

export default function Headers() {
  const [filterState, setFilterState] = useState({
    branchFilter: "",
    headFilter: "",
  });
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const gridRef = useRef();
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches")
  );
  const dispatch = useDispatch();
  useEffect(() => {
    if (!getAllBranch) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        })
      );
    }
  }, [dispatch, getAllBranch]);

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

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      branchFilter: chitId,
    }));
  };
  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      headFilter: searchValue.toLowerCase(),
    }));
  };
  const handleHeaderOpen = () => {
    setIsOpen(!isOpen);
  };
  const handleHeaderClose = () => {
    setIsOpen(false);
    setSelectedRowData([]);
  };

  const openHeaderApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setIsOpen(true);
  };

  const branchList = getAllBranch?.branches?.map((item, index) => ({
    id: index,
    name: item.branch,
  }));

  const filteredData = dummyData.filter((e) => {
    const branch = filterState?.branchFilter
      ? e.branch?.toLowerCase().includes(filterState.branchFilter.toLowerCase())
      : true;

    const headers = filterState.headFilter
      ? e.account_name
          .toLowerCase()
          .includes(filterState.headFilter.toLowerCase())
      : true;
    return branch && headers;
  });

  const handleResetFilters = () => {
    setFilterState({
      branchFilter: "",
      headFilter: "",
    });
  };
  return (
    <div className="scroll-to-top" ref={gridRef}>
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box>
            <Grid container spacing={2} p={1}>
              <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                <DropDown
                  isLabel
                  isSearch
                  label={"Branch"}
                  data={branchList}
                  value={filterState.branchFilter}
                  onChange={handleAll}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                <InputComponent
                  isLabel
                  label={"Header Name"}
                  size={"small"}
                  placeholder={"Search headers"}
                  value={filterState.headFilter}
                  onChange={handleSearch}
                />
              </Grid>
              <Grid mt={3} item xl={1.5} lg={1.5} md={1.5} sm={6} xs={6}>
                <TouchButton text={"Reset"} onClick={handleResetFilters} />
              </Grid>
              <Grid item xl={4.5} lg={4.5} md={4.5} sm={6} xs={12}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: {
                      xl: "flex-end",
                      lg: "flex-end",
                      md: "flex-start",
                      sm: "flex-start",
                      xs: "flex-start",
                    },
                    marginTop: 3,
                    gap: 1.5,
                  }}
                >
                  <TouchButton
                    text={"Opening Balance"}
                    success
                    onClick={() => navigate("/account/headers/op_balance")}
                  />
                  <TouchButton
                    text={"Create Headers"}
                    success
                    onClick={handleHeaderOpen}
                  />
                </Box>
              </Grid>
            </Grid>
            <TableComponent
              heading={dummyHead}
              rows={filteredData}
              openModal={true}
              getTotalPage={handleCurrentPage}
              getTotalRowPage={handleCurrentRowPage}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
              initialCurrentPage={currentPage}
              initialRowsPerPage={rowsPerPage}
              // loading={loading}
              // selectedData={openApplicationModel}
            />
          </Box>
        </Grid>
      </Card>
      <ModalComponent
        open={isOpen}
        key={isOpen ? "open" : "closed"}
        onClose={handleHeaderClose}
        title={"Create Header"}
        width={"550px"}
        selectedProp="AccountsHeaderCreation"
        dropDownData={[branchList, dummyAccountTypes]}
        selectedData={selectedRowData}
      />
    </div>
  );
}
