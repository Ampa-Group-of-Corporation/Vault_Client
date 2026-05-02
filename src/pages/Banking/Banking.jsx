import { Box, Card, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useRef, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ModalComponent from "../../components/ModalComponent";
import SearchComponent from "../../components/SearchComponent";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import TouchButton from "../../components/Buttons/TouchButton";
import Helpers from "../../utills/Helpers";
import DropDown from "../../components/DropDown";
import Cookies from "universal-cookie";
import LocalDatabase from "../../utills/LocalDatabase";
const duesHeading = [
  {
    id: 1,
    head: "id",
    change: () => {
      return "S.No";
    },
  },
  { id: 2, head: "branch" },
  {
    id: 3,
    head: "deposit_bank_name",
    change: () => {
      return "Bank Name";
    },
  },
  {
    id: 4,
    head: "account_no",
    change: () => {
      return "Account Number";
    },
  },
  {
    id: 5,
    head: "deposit_type",
    change: () => {
      return "Account Type";
    },
  },
  {
    id: 6,
    head: "chit_id",
  },
  {
    id: 7,
    head: "deposit_amount",
  },
  {
    id: 8,
    head: "banking_status",
    change: () => {
      return "Bank Status";
    },
    transform: (e) => {
      return Helpers?.toCapitalize(e) || "-";
    },
  },
];

const bankList = [
  { id: 1, name: "CUB Bank" },
  { id: 2, name: "The Karur Vysya Bank" },
  { id: 3, name: "Axis Bank" },
];

const interestList = [
  { id: 1, name: "Monthly" },
  { id: 2, name: "Not Enough Money" },
  { id: 3, name: "Quarterly" },
  { id: 4, name: "Halfyearly" },
  { id: 5, name: "Yearly" },
];

const approvedStatus = [
  { id: 1, name: "Approved" },
  { id: 2, name: "Cancelled" },
  { id: 3, name: "Renewed" },
];

const checkqueList = [
  {
    id: 1,
    name: "Mayiladuthurai - KVB Ltd, A/c No: 1232115000004112",
  },
  {
    id: 2,
    name: "T.Nagar, Chennai - KVB Ltd, A/c No: 1232115000016669",
  },
  {
    id: 3,
    name: "Mayiladuthurai - CUB Ltd, A/c No: 005109000047818",
  },
  {
    id: 4,
    name: "New colony, Chrompet - KVB Ltd, A/c No: 1873115000000848",
  },
  {
    id: 5,
    name: "Aminjikarai, Chennai - AXIS BANK Ltd, A/c No: 922020016497765",
  },
];

export default function Banking() {
  const [showForm, setShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const cookies = new Cookies();
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const loading = useSelector((state) => state.resource.loading);
  const getAllChit = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const BankDetails = useSelector((state) =>
    getResourceCode(state, "getAllBankDetails"),
  );

  const getAllBranch = useSelector(
    (state) => state.resource.globalStore.getAllBranches,
  );

  const application = useSelector((state) =>
    getResourceCode(state, "getAllApplications"),
  );
  const gridRef = useRef();
  const groups = useSelector((state) => getResourceCode(state, "getGroups"));

  const dispatch = useDispatch();

  const [filterState, setFilterState] = useState({
    chitFilter: "",
    bankFilter: "",
    branchFilter: "",
  });

  const role = cookies.get("emp_role");

  const handleSearch = (e) => {
    const selectValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      chitFilter: selectValue,
    }));
  };

  const handleSelect = (e) => {
    const selectValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      bankFilter: selectValue,
    }));
  };

  const handleBranchSelect = (e) => {
    const selectValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      branchFilter: selectValue,
    }));
  };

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

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setShowForm(true);
  };

  useEffect(() => {
    if (!application) {
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, application]);

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getAllBranch]);

  useEffect(() => {
    if (!getAllChit) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChit]);

  useEffect(() => {
    if (!BankDetails) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBankDetails" }));
    }
  }, [dispatch, BankDetails]);

  useEffect(() => {
    if (!groups) {
      dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
    }
  }, [dispatch, groups]);

  const chitList = getAllChit?.map((item, index) => ({
    id: index + 1,
    name: item.name,
  }));

  const applicationChitMatch = BankDetails?.data?.filter((e) => {
    const filterdName = filterState?.chitFilter
      ? e.chit_id === filterState?.chitFilter
      : true;

    const bankName = filterState?.bankFilter
      ? e.deposit_bank_name === filterState?.bankFilter
      : true;

    const branchName = filterState?.branchFilter
      ? e.branch === filterState?.branchFilter
      : true;

    return filterdName && bankName && branchName;
  });

  const handleReset = () => {
    setFilterState({
      chitFilter: "",
      bankFilter: "",
      branchFilter: "",
    });
  };

  const handleClose = () => {
    setShowForm(false);
  };

  const branchList = getAllBranch?.branches?.map((item, index) => ({
    id: `${index + 1}`,
    name: `${item.branch}`,
  }));

  const isBankEmployee = LocalDatabase.bankings?.includes(role);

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
              <Grid item xl={3} lg={3} md={3} sm={3} xs={12}>
                <DropDown
                  isLabel
                  isSearch
                  label={"Select Chit ID"}
                  data={chitList}
                  value={filterState.chitFilter}
                  onChange={handleSearch}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={3} xs={12}>
                <DropDown
                  isLabel
                  isSearch
                  label={"Select Bank Name"}
                  data={bankList}
                  value={filterState.bankFilter}
                  onChange={handleSelect}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={3} xs={12}>
                <DropDown
                  isLabel
                  isSearch
                  label={"Select Branch Name"}
                  data={branchList}
                  value={filterState.branchFilter}
                  onChange={handleBranchSelect}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                <Box sx={{ display: "flex", marginTop: 3 }}>
                  {isBankEmployee && (
                    <TouchButton
                      success
                      onClick={openApplicationModel}
                      text={"Add"}
                    />
                  )}
                  &nbsp; &nbsp;
                  <TouchButton error text={"Reset"} onClick={handleReset} />
                </Box>
              </Grid>
            </Grid>
            <TableComponent
              heading={duesHeading}
              rows={applicationChitMatch}
              openModal={true}
              loading={loading}
              selectedData={openApplicationModel}
              getTotalPage={handleCurrentPage}
              getTotalRowPage={handleCurrentRowPage}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
              initialCurrentPage={currentPage}
              initialRowsPerPage={rowsPerPage}
            />
          </Box>
        </Grid>
      </Card>
      <ModalComponent
        open={showForm}
        key={showForm ? "open" : "closed"}
        selectedProp={"banking_details"}
        title={"Bank Details"}
        onClose={handleClose}
        selectedData={selectedRowData}
        width={"600px"}
        dropDownData={[
          bankList,
          chitList,
          interestList,
          approvedStatus,
          checkqueList,
          groups,
          branchList,
        ]}
      />
    </div>
  );
}
