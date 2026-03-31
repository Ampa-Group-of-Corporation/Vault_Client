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
import ModalComponent from "../../components/ModalComponent";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";

export default function ForemanProfit() {
  const [dateRange, setDateRange] = useState({
    startDate: null,
    endDate: null,
  });

  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [open, setOpen] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const loading = useSelector((state) => state.resource.loading);
  const getDivident = useSelector((state) =>
    getResourceCode(state, "getAllForemanDividendDetails"),
  );
  const gridRef = useRef();
  const dispatch = useDispatch();

  const entriesHeading = [
    {
      id: 1,
      head: "auction_no",
      change: () => "S.No",
      transform: (value, index) => {
        const serialNo = (currentPage - 1) * currentRowPage + index + 1;
        return (
          <div onClick={(event) => event.stopPropagation()}>
            <span>{serialNo}</span>
          </div>
        );
      },
    },
    { id: 2, head: "branch" },
    { id: 3, head: "full_name" },
    { id: 4, head: "chit_id" },
    { id: 5, head: "foreman_dividend" },
    { id: 6, head: "foreman_div_date" },
  ];

  useEffect(() => {
    if (!getDivident) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllForemanDividendDetails",
        }),
      );
    }
  }, [getDivident, dispatch]);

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

  const openApplicationModel = (e) => {
    setSelectedRowData(e);
    setOpen((prev) => !prev);
  };

  const formattedData = getDivident?.map((item) => ({
    ...item,
    foreman_div_date: item.foreman_div_date
      ? moment(item.foreman_div_date).format("DD-MM-YYYY")
      : null,
  }));

  const filteredEntries = useMemo(() => {
    let filtered = [...formattedData];

    // Filter by date range
    if (dateRange.startDate || dateRange.endDate) {
      filtered = filtered.filter((entry) => {
        const entryDate = moment(entry.foreman_div_date, "DD-MM-YYYY");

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
  }, [dateRange.startDate, dateRange.endDate]);

  // Reset filters function
  const handleResetFilters = () => {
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
                    <TouchButton
                      text={"Add"}
                      success
                      onClick={() => setOpen(true)}
                    />
                  </Box>
                </Box>
              </Grid>
            </Grid>
            <TableComponent
              heading={entriesHeading}
              rows={filteredEntries}
              openModal={true}
              getTotalPage={handleCurrentPage}
              setSelectedRowData={selectedRowData}
              getTotalRowPage={handleCurrentRowPage}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
              initialCurrentPage={currentPage}
              initialRowsPerPage={rowsPerPage}
              loading={loading}
              selectedData={openApplicationModel}
            />
            <ModalComponent
              open={open}
              onClose={() => setOpen(false)}
              title={"Foreman Dividend Profit"}
              selectedProp="ForemanCreation"
            />
          </Box>
        </Grid>
      </Card>
    </div>
  );
}
