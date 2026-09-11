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
import Helpers from "../../../utills/Helpers";

const accountsHead = [
  { id: 1, head: "acc_id" },
  {
    id: 4,
    head: "branch",
    transform: (e) => {
      return e ?? "-";
    },
  },
  { id: 3, head: "acc_name" },
  { id: 2, head: "acc_code" },
  {
    id: 5,
    head: "report_type",
    transform: (e) => {
      return e ? Helpers.transformString(e) : "-";
    },
  },
  {
    id: 6,
    head: "subledger",
    transform: (e) => {
      return e ? e : "-";
    },
  },
  {
    id: 7,
    head: "acc_entry",
    transform: (e) => {
      return e ? e : "-";
    },
  },
  {
    id: 8,
    head: "opening_balances",
    transform: (e) => {
      return e?.[0]?.financial_year ?? "-";
    },
    change:() => "Financial Year"
  },
  {
    id: 9,
    head: "opening_balances",
    transform: (e) => {
      return e?.[0]?.opening_balance ?? "-";
    },
     change:() => "Opening Balance"
  },
];

const dummyAccountTypes = [
  { id: 1, name: "MANUAL" },
  { id: 2, name: "AUTOMATIC" },
];

export default function AccountHeader() {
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
    getResourceCode(state, "getAllBranches"),
  );
  const getAllAccHeaders = useSelector((state) =>
    getResourceCode(state, "getAccounts"),
  );
  const dispatch = useDispatch();
  useEffect(() => {
    if (!getAllBranch) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        }),
      );
    }
  }, [dispatch, getAllBranch]);

  useEffect(() => {
    if (!getAllAccHeaders) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAccounts",
        }),
      );
    }
  }, [dispatch, getAllAccHeaders]);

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

  const allBranchList = (getAllBranch?.branches || []).map((item) => ({
    id: item.branch_id,
    name: item.branch,
  }));

  const defaultBranch = {
    id: 0,
    name: "All",
  };

  const filteredBranchList = [defaultBranch, ...(allBranchList || [])];

  const filteredData = getAllAccHeaders?.data?.filter((e) => {
    const branch = filterState?.branchFilter
      ? e.branch?.toLowerCase().includes(filterState.branchFilter.toLowerCase())
      : true;

    const headers = filterState.headFilter
      ? e.acc_name.toLowerCase().includes(filterState.headFilter.toLowerCase())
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
                  data={filteredBranchList}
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
              heading={accountsHead}
              rows={filteredData}
              openModal={true}
              getTotalPage={handleCurrentPage}
              getTotalRowPage={handleCurrentRowPage}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
              initialCurrentPage={currentPage}
              initialRowsPerPage={rowsPerPage}
              // loading={loading}
              selectedData={openHeaderApplicationModel}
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
        dropDownData={[filteredBranchList, dummyAccountTypes]}
        selectedData={selectedRowData}
      />
    </div>
  );
}
