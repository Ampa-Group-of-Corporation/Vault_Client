import React, { useEffect, useMemo, useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import DropDown from "../../components/DropDown";
import TouchButton from "../../components/Buttons/TouchButton";
import TableComponent from "../../components/TableComponent";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { background_color } from "../../utills/style";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../components/loader/Loader";
import DateComponent from "../../components/DateComponent";
import {
  generateTrialBalancePDF,
  generateTrialBalanceXLS,
} from "./TrialBalanceExport.js";
import { generateProfitLossPDF, generateProfitLossXLS } from "./Profit&Loss.js";

const heading = [
  { id: 1, head: "id" },
  { id: 2, head: "acc_name" },
  { id: 3, head: "debit_amt" },
  { id: 4, head: "credit_amt" },
];

const EMPTY_FILTERS = { branch: "", startDate: null, endDate: null };

const FILTERS_KEY = "trialBalanceFilters";
const DATA_KEY = "trialBalanceData";

// safe read from sessionStorage
const readStorage = (key, fallback) => {
  try {
    const saved = sessionStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const ProfitLoss = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [filteredData, setFilteredData] = useState(() =>
    readStorage(FILTERS_KEY, EMPTY_FILTERS),
  );
  // restored from sessionStorage, so the table is still there after coming back
  const [trialData, setTrialData] = useState(() => readStorage(DATA_KEY, []));

  const loadingRedux = useSelector((state) => state.resource.loading);
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );

  useEffect(() => {
    sessionStorage.setItem(FILTERS_KEY, JSON.stringify(filteredData));
  }, [filteredData]);

  // keep the table data saved whenever it changes
  useEffect(() => {
    sessionStorage.setItem(DATA_KEY, JSON.stringify(trialData));
  }, [trialData]);

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getAllBranch]);

  const filteredBranchList = useMemo(
    () => [
      //   { id: 0, name: "All" },
      ...(getAllBranch?.branches || []).map((item) => ({
        id: item.branch_id,
        name: item.branch,
      })),
    ],
    [getAllBranch],
  );

  const handleGet = async () => {
    if (!filteredData.branch) {
      toast.error("Please select the Branch...");
      return;
    }

    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getProfitLoss",
          params: {
            ...(filteredData.branch !== "All" && {
              branch: filteredData.branch,
            }),
            from_date: moment(filteredData.startDate).isValid()
              ? moment(filteredData.startDate).format("YYYY-MM-DD")
              : "",
            to_date: moment(filteredData.endDate).isValid()
              ? moment(filteredData.endDate).format("YYYY-MM-DD")
              : "",
          },
        }),
      );

      // handles both [ ... ] and { data: [ ... ] } response shapes
      const raw = response?.payload?.data;
      const list = Array.isArray(raw) ? raw : raw?.data;
      setTrialData(Array.isArray(list) ? list : []);
    } catch (e) {
      console.log(e);
      setTrialData([]);
    }
  };

  // map API fields (credit / debit) to the table columns (credit_amt / debit_amt)
  const tableEntries = useMemo(
    () =>
      trialData.map((item) => ({
        ...item,
        debit_amt: Number(item.debit) || 0,
        credit_amt: Number(item.credit) || 0,
      })),
    [trialData],
  );

  const totals = useMemo(() => {
    const debit = tableEntries.reduce((sum, r) => sum + (r.debit_amt || 0), 0);
    const credit = tableEntries.reduce(
      (sum, r) => sum + (r.credit_amt || 0),
      0,
    );
    return { debit, credit };
  }, [tableEntries]);

  const formatAmount = (val) =>
    Number(val || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const handleRangeChange = ({ startDate, endDate }) => {
    setFilteredData((prev) => ({ ...prev, startDate, endDate }));
  };

  // Reset is the only place (besides changing branch) that clears the saved data
  const handleReset = () => {
    setFilteredData(EMPTY_FILTERS);
    setTrialData([]);
    sessionStorage.removeItem(FILTERS_KEY);
    sessionStorage.removeItem(DATA_KEY);
  };

  const handleTrialPDF = async () => {
    if (tableEntries.length === 0) {
      toast.info("No data to export. Please click GET first.");
      return;
    }
    try {
      await generateProfitLossPDF(tableEntries, filteredData);
    } catch (e) {
      console.log(e);
      toast.error("Failed to generate PDF");
    }
  };

  const handleTrialXLS = async () => {
    if (tableEntries.length === 0) {
      toast.info("No data to export. Please click GET first.");
      return;
    }
    try {
      await generateProfitLossXLS(tableEntries, filteredData);
    } catch (e) {
      console.log(e);
      toast.error("Failed to generate XLS");
    }
  };

  const handleRowClick = (row) => {
    if (!row?.acc_code) return;
    navigate(`/account/transactions/${encodeURIComponent(row.acc_code)}`, {
      state: {
        branch: filteredData.branch,
        startDate: filteredData.startDate,
        endDate: filteredData.endDate,
        acc_name: row.acc_name,
      },
    });
  };

  return (
    <div className="scroll-to-top">
      {loadingRedux && <Loader />}
      <Card sx={{ background: background_color }}>
        <Box>
          <Grid container spacing={2} p={1}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label="Branch"
                isSearch
                data={filteredBranchList}
                value={filteredData.branch}
                onChange={(e) => {
                  setFilteredData((prev) => ({
                    ...prev,
                    branch: e.target.value,
                  }));
                  setTrialData([]);
                }}
              />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
              <DateComponent
                isRangeFilter
                startDate={filteredData.startDate}
                endDate={filteredData.endDate}
                onRangeChange={handleRangeChange}
                startDateLabel="From Date"
                endDateLabel="To Date"
              />
            </Grid>
            <Grid item xs={12}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1em",
                  flexWrap: "wrap",
                }}
              >
                <TouchButton success text="GET" onClick={handleGet} />
                <TouchButton error text="Reset" onClick={handleReset} />
                <TouchButton success text="PDF" onClick={handleTrialPDF} />
                <TouchButton success text="XLS" onClick={handleTrialXLS} />
              </Box>
            </Grid>
          </Grid>

          <Box p={1}>
            <TableComponent
              heading={heading}
              rows={tableEntries}
              loading={loadingRedux}
              selectedData={handleRowClick}
              openModal
              selectedPagination
              initialRowsPerPage={Math.max(tableEntries.length, 10)}
            />
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 4,
              mt: 1,
              px: 2,
              py: 1.5,
              fontFamily: "Garet",
              background: "rgba(255,255,255,0.07)",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                marginRight: "8em",
              }}
            >
              <span
                style={{
                  color: "#e5e5e5",
                  fontWeight: 600,
                  fontSize: 18,
                  marginRight: "3em",
                }}
              >
                Total:
              </span>
              <span
                style={{
                  color: "#e4bb6d",
                  fontWeight: 700,
                  fontSize: 20,
                  marginRight: "1em",
                }}
              >
                ₹ {formatAmount(totals.debit)}
              </span>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                marginRight: "8em",
              }}
            >
              <span style={{ color: "#e4bb6d", fontWeight: 700, fontSize: 20 }}>
                ₹ {formatAmount(totals.credit)}
              </span>
            </Box>
          </Box>
        </Box>
      </Card>
    </div>
  );
};

export default ProfitLoss;
