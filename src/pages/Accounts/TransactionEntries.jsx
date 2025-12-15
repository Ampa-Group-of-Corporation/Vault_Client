import { Box, Card, Grid } from "@mui/material";
import { background_color } from "../../utills/style";
import DropDown from "../../components/DropDown";
import { useState, useMemo, useRef, useEffect } from "react";
import DateComponent from "../../components/DateComponent";
import TableComponent from "../../components/TableComponent";
import moment from "moment";
import TouchButton from "../../components/Buttons/TouchButton";
import { useNavigate } from "react-router-dom";
import Helpers from "../../utills/Helpers";

const dummyAccountTypes = [
  { id: 1, name: "savings" },
  { id: 2, name: "current" },
  { id: 3, name: "fixed_deposit" },
  { id: 4, name: "recurring_deposit" },
  { id: 5, name: "nri_account" },
  { id: 6, name: "joint_account" },
  { id: 7, name: "demat_acount" },
];

const entriesHeading = [
  { id: 1, head: "id" },
  { id: 2, head: "entry_date" },
  { id: 3, head: "account_type" },
  { id: 4, head: "amount" },
  { id: 5, head: "entry_status" },
  { id: 6, head: "entry_description" },
];

const dummyEntries = [
  {
    id: 1,
    entry_date: "2025-11-01",
    account_type: "Savings",
    amount: 2500,
    entry_status: "Completed",
    entry_description: "Monthly savings deposit",
  },
  {
    id: 2,
    entry_date: "2025-11-02",
    account_type: "Current",
    amount: 12500,
    entry_status: "Pending",
    entry_description: "Business transaction awaiting approval",
  },
  {
    id: 3,
    entry_date: "2025-11-03",
    account_type: "Fixed Deposit",
    amount: 50000,
    entry_status: "Completed",
    entry_description: "FD maturity reinvestment",
  },
  {
    id: 4,
    entry_date: "2025-11-04",
    account_type: "Recurring Deposit",
    amount: 3000,
    entry_status: "Completed",
    entry_description: "Monthly recurring installment",
  },
  {
    id: 5,
    entry_date: "2025-11-05",
    account_type: "NRI Account",
    amount: 8700,
    entry_status: "Failed",
    entry_description: "International transfer declined",
  },
  {
    id: 6,
    entry_date: "2025-11-06",
    account_type: "Joint Account",
    amount: 12000,
    entry_status: "Completed",
    entry_description: "Joint household expense contribution",
  },
  {
    id: 7,
    entry_date: "2025-11-07",
    account_type: "Demat Account",
    amount: 45000,
    entry_status: "Completed",
    entry_description: "Stock purchase settlement",
  },
  {
    id: 8,
    entry_date: "2025-11-08",
    account_type: "Savings",
    amount: 2000,
    entry_status: "Pending",
    entry_description: "Auto-debit under process",
  },
  {
    id: 9,
    entry_date: "2025-11-09",
    account_type: "Fixed Deposit",
    amount: 75000,
    entry_status: "Completed",
    entry_description: "New fixed deposit created",
  },
  {
    id: 10,
    entry_date: "2025-11-10",
    account_type: "Current",
    amount: 9800,
    entry_status: "Completed",
    entry_description: "Vendor payment",
  },
];

export default function TransactionEntries() {
  const [initialAccountTypes, setInitialAccountTypes] = useState("Add Entries");
  const [dateRange, setDateRange] = useState({
    startDate: null,
    endDate: null,
  });
  const [filterState, setFilterState] = useState({
    accountFilter: "",
  });
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const gridRef = useRef();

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

  const handleRangeChange = ({ startDate, endDate }) => {
    setDateRange({ startDate, endDate });
  };

  const handleAccountTypeChange = (event) => {
    setFilterState({
      ...filterState,
      accountFilter: event.target.value,
    });
  };

  const handleNavigations = (e) => {
    setInitialAccountTypes(e.target.value);
    navigate(`/account/transaction/${e.target.value}`);
  };

  const filteredEntries = useMemo(() => {
    let filtered = [...dummyEntries];

    // Filter by account type
    if (filterState.accountFilter && filterState.accountFilter !== "") {
      filtered = filtered.filter(
        (entry) =>
          Helpers.transform(entry.account_type) === filterState.accountFilter
      );
    }

    // Filter by date range
    if (dateRange.startDate || dateRange.endDate) {
      filtered = filtered.filter((entry) => {
        const entryDate = moment(entry.entry_date);

        // If only start date is selected
        if (dateRange.startDate && !dateRange.endDate) {
          return entryDate.isSameOrAfter(moment(dateRange.startDate), "day");
        }

        // If only end date is selected
        if (!dateRange.startDate && dateRange.endDate) {
          return entryDate.isSameOrBefore(moment(dateRange.endDate), "day");
        }

        // If both dates are selected
        if (dateRange.startDate && dateRange.endDate) {
          return (
            entryDate.isSameOrAfter(moment(dateRange.startDate), "day") &&
            entryDate.isSameOrBefore(moment(dateRange.endDate), "day")
          );
        }

        return true;
      });
    }

    return filtered;
  }, [filterState.accountFilter, dateRange.startDate, dateRange.endDate]);

  // Reset filters function
  const handleResetFilters = () => {
    setFilterState({ accountFilter: "" });
    setDateRange({ startDate: null, endDate: null });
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
              <Grid mt={0.5} item xl={3} lg={3} md={3} sm={3} xs={12}>
                <DropDown
                  isLabel
                  isSearch
                  label={"Account Type"}
                  data={dummyAccountTypes}
                  value={Helpers.transformString(filterState.accountFilter)}
                  onChange={handleAccountTypeChange}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
                <DateComponent
                  isRangeFilter={true}
                  startDate={dateRange.startDate}
                  endDate={dateRange.endDate}
                  onRangeChange={handleRangeChange}
                  startDateLabel="From Date"
                  endDateLabel="To Date"
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                <Box sx={{ display: "flex", marginTop: 3, gap: 1.5 }}>
                  <Box mt={0.75}>
                    <TouchButton text={"Reset"} onClick={handleResetFilters} />
                  </Box>
                  <Box
                    sx={{
                      ml: { xl: "auto", lg: "auto", md: 0, sm: 0, xs: 0 },
                    }}
                  >
                    <DropDown
                      isLabel
                      isSearch
                      style={{
                        background: "green",
                        width: "125px",
                      }}
                      value={Helpers.transformString(initialAccountTypes)}
                      data={dummyAccountTypes}
                      onChange={handleNavigations}
                    />
                  </Box>
                </Box>
              </Grid>
              {/* <Grid item mt={2.8} xl={3} lg={3} md={3} sm={3} xs={12}>
                
              </Grid> */}
            </Grid>
            <TableComponent
              heading={entriesHeading}
              rows={filteredEntries}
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
    </div>
  );
}
