import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import DropDown from "../../components/DropDown";
import TouchButton from "../../components/Buttons/TouchButton";
import TableComponent from "../../components/TableComponent";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { background_color, font_color } from "../../utills/style";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../components/loader/Loader";
import {
  generateDummyLedgerData,
  generateGeneralLedgerXLS,
} from "./GeneralLedgerXLS";
import generateGeneralLedgerPDF from "./GeneralLedgerPDF";
import Helpers from "../../utills/Helpers";
import DateComponent from "../../components/DateComponent";
import InputComponent from "../../components/InputComponent";

const heading = [
  { id: 1, head: "branch" },
  { id: 2, head: "journal_id", change: () => "Transaction ID" },
  {
    id: 3,
    head: "transaction_date",
    transform: (e) => {
      return moment(e).isValid() ? moment(e).format("DD-MM-YYYY") : "-";
    },
  },
  { id: 4, head: "acc_name" },
  { id: 5, head: "command", change: () => "Comments" },
  { id: 6, head: "debit_amt" },
  { id: 7, head: "credit_amt" },
];

const EMPTY_ADV_FILTERS = { journal_id: "", command: "" };

const GeneralLedger = () => {
  const [filteredData, setFilteredData] = useState(() => {
    const saved = sessionStorage.getItem("generalLedgerFilters");
    return saved
      ? JSON.parse(saved)
      : {
          branch: "",
          acc_code: "",
          startDate: null,
          endDate: null,
        };
  });
  const dispatch = useDispatch();
  const loadingRedux = useSelector((state) => state.resource.loading);
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );
  const getAllAccHeaders = useSelector((state) =>
    getResourceCode(state, "getAccounts"),
  );
  const [ledgerDetail, setLedgerDetail] = useState([]);
  const [openingBal, setOpeningBal] = useState({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [filterPopupOpen, setFilterPopupOpen] = useState(false);

  const [advDraft, setAdvDraft] = useState(EMPTY_ADV_FILTERS);
  const [advApplied, setAdvApplied] = useState(EMPTY_ADV_FILTERS);

  const navigate = useNavigate();

  const gridRef = React.useRef();

  useEffect(() => {
    sessionStorage.setItem(
      "generalLedgerFilters",
      JSON.stringify(filteredData),
    );
  }, [filteredData]);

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

  // const options = useMemo(() => {
  //   const list = Array.isArray(getAllAccHeaders?.data)
  //     ? getAllAccHeaders.data
  //     : [];
  //   const selectedBranch = (filteredData?.branch || "").trim().toLowerCase();

  //   return list
  //     .filter(
  //       (head) =>
  //         !selectedBranch ||
  //         selectedBranch === "all" ||
  //         (head.branch || "").trim().toLowerCase() === selectedBranch,
  //     )
  //     .map((item) => ({
  //       id: `${item.acc_code}|${item.branch}`,
  //       acc_code: item.acc_code,
  //       name: `${item.acc_name}`,
  //     }));
  // }, [getAllAccHeaders?.data, filteredData?.branch]);

  const options = useMemo(() => {
    const list = Array.isArray(getAllAccHeaders?.data)
      ? getAllAccHeaders.data
      : [];
    const selectedBranch = (filteredData?.branch || "").trim().toLowerCase();
    const isAllBranches = !selectedBranch || selectedBranch === "all";

    const filtered = list.filter(
      (head) =>
        isAllBranches ||
        (head.branch || "").trim().toLowerCase() === selectedBranch,
    );

    const unique = isAllBranches
      ? Array.from(
          new Map(
            filtered.map((item) => [
              (item.acc_name || "").trim().toLowerCase(),
              item,
            ]),
          ).values(),
        )
      : filtered;

    return unique.map((item) => ({
      id: isAllBranches
        ? `${item.acc_code}`
        : `${item.acc_code}|${item.branch}`,
      acc_code: item.acc_code,
      name: `${item.acc_name}`,
    }));
  }, [getAllAccHeaders?.data, filteredData?.branch]);

  const allBranchList = (getAllBranch?.branches || []).map((item) => ({
    id: item.branch_id,
    name: item.branch,
  }));

  const defaultBranch = {
    id: 0,
    name: "All",
  };

  const filteredBranchList = [defaultBranch, ...(allBranchList || [])];
  const handleGet = async () => {
    if (!filteredData.branch || !filteredData.acc_code) {
      toast.error("Please Select the Branch and Header Name...");
      return;
    }
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getGeneralLedger",
          params: {
            ...(filteredData.branch !== "All" && {
              branch: filteredData.branch,
            }),
            acc_code: filteredData.acc_code?.split("|")?.[0],
            from_date: moment(filteredData.startDate).isValid()
              ? moment(filteredData.startDate).format("YYYY-MM-DD")
              : "",
            to_date: moment(filteredData.endDate).isValid()
              ? moment(filteredData.endDate).format("YYYY-MM-DD")
              : "",
          },
        }),
      );
      const payload = response.payload.data.data || [];
      setOpeningBal(response.payload.data.opening_balance);
      if (payload.length > 0) {
        setLedgerDetail(response.payload.data.data);
      } else {
        setLedgerDetail([])
      }
    } catch (e) {
      console.log(e);
      setLedgerDetail([]);
    }
  };

  const updatedData = useMemo(
    () =>
      (ledgerDetail || []).map((item) => ({
        ...item,
        credit_amt: item.is_credit ? item.amount : 0,
        debit_amt: item.is_debit ? item.amount : 0,
      })),
    [ledgerDetail],
  );

  const filteredEntries = useMemo(() => {
    const journal = updatedData ?? [];
    let filtered = [...journal];

    if (filteredData.startDate || filteredData.endDate) {
      filtered = filtered.filter((entry) => {
        const entryDate = moment(entry.transaction_date);

        if (filteredData.startDate && !filteredData.endDate) {
          return entryDate.isSameOrAfter(moment(filteredData.startDate), "day");
        }
        if (!filteredData.startDate && filteredData.endDate) {
          return entryDate.isSameOrBefore(moment(filteredData.endDate), "day");
        }
        if (filteredData.startDate && filteredData.endDate) {
          return (
            entryDate.isSameOrAfter(moment(filteredData.startDate), "day") &&
            entryDate.isSameOrBefore(moment(filteredData.endDate), "day")
          );
        }

        return true;
      });
    }

    return filtered;
  }, [updatedData, filteredData.startDate, filteredData.endDate]);

  const tableEntries = useMemo(() => {
    const journalTerm = String(advApplied.journal_id || "")
      .trim()
      .toLowerCase();
    const commandTerm = String(advApplied.command || "")
      .trim()
      .toLowerCase();

    if (!journalTerm && !commandTerm) return filteredEntries;

    return filteredEntries.filter((entry) => {
      const matchJournal =
        !journalTerm ||
        String(entry.journal_id ?? "")
          .toLowerCase()
          .includes(journalTerm);

      const matchCommand =
        !commandTerm ||
        String(entry.command ?? "")
          .toLowerCase()
          .includes(commandTerm);

      return matchJournal && matchCommand;
    });
  }, [filteredEntries, advApplied]);

  const activeAdvCount =
    (advApplied.journal_id?.trim() ? 1 : 0) +
    (advApplied.command?.trim() ? 1 : 0);

  const handleRangeChange = ({ startDate, endDate }) => {
    setFilteredData((prev) => ({
      ...prev,
      startDate,
      endDate,
    }));
  };

  const openAdvancePopup = () => {
    setAdvDraft(advApplied);
    setFilterPopupOpen(true);
  };

  const handleAdvanceSubmit = () => {
    setAdvApplied({
      journal_id: advDraft.journal_id || "",
      command: advDraft.command || "",
    });
    setFilterPopupOpen(false);
  };

  const handleAdvanceReset = () => {
    setAdvDraft(EMPTY_ADV_FILTERS);
    setAdvApplied(EMPTY_ADV_FILTERS);
    setFilterPopupOpen(false);
  };

  const handleLedgerPDF = async () => {
    setIsGenerating(true);
    try {
      const data = generateDummyLedgerData(
        filteredEntries,
        openingBal,
        filteredData,
      );
      if (data?.transactions?.length === 0) {
        toast.info("No transactions found for the selected criteria.");
        return;
      }
      await generateGeneralLedgerPDF(data);
    } catch (e) {
      console.log(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLedgerXLS = async () => {
    setIsGenerating(true);
    try {
      const data = generateDummyLedgerData(
        filteredEntries,
        openingBal,
        filteredData,
      );
      await generateGeneralLedgerXLS(data);
    } catch (fallbackError) {
      console.log(fallbackError);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setFilteredData({
      branch: "",
      acc_code: "",
      startDate: null,
      endDate: null,
    });
    setLedgerDetail([]);
    setOpeningBal({});
    setAdvDraft(EMPTY_ADV_FILTERS);
    setAdvApplied(EMPTY_ADV_FILTERS);
  };

  const credit_amt = filteredEntries
    ?.filter((item) => item.is_credit)
    ?.reduce((acc, item) => acc + Number(item.amount), 0);

  const debit_amt = filteredEntries
    ?.filter((item) => item.is_debit)
    ?.reduce((acc, item) => acc + Number(item.amount), 0);

  const closing_amt =
    Number(openingBal.opening_balance) *
      (openingBal.opening_entry === "credit" ? 1 : -1) +
    (Number(credit_amt) - Number(debit_amt));

  const closingType = closing_amt > 0 ? "Cr" : closing_amt < 0 ? "Dr" : "";

  return (
    <div className="scroll-to-top" ref={gridRef}>
      {loadingRedux && <Loader />}
      <Card sx={{ background: background_color }}>
        <Box>
          <Grid container spacing={2} p={1}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label={"Branch"}
                isSearch
                data={filteredBranchList}
                value={filteredData.branch}
                onChange={(e) => {
                  setFilteredData((prev) => ({
                    ...prev,
                    branch: e.target.value,
                    acc_code: "",
                  }));
                  setLedgerDetail([]);
                }}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                isSearch
                label={"Header Name"}
                data={options}
                value={filteredData.acc_code}
                onChange={(e) =>
                  setFilteredData((prev) => ({
                    ...prev,
                    acc_code: e.target.value,
                  }))
                }
                valueKey="id"
              />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
              <DateComponent
                isRangeFilter={true}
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
                  justifyContent: "space-between",
                  width: "100%",
                  mt: 1,
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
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
                  <TouchButton success text="PDF" onClick={handleLedgerPDF} />
                  <TouchButton success text="XLS" onClick={handleLedgerXLS} />
                </Box>
                <Grid item xl={1.6} lg={1.8} md={3} sm={6} xs={6}>
                  <TouchButton
                    text={
                      activeAdvCount > 0
                        ? `Advance Filters (${activeAdvCount})`
                        : "Advance Filters"
                    }
                    onClick={openAdvancePopup}
                    fullWidth
                  />
                </Grid>
                <Dialog
                  open={filterPopupOpen}
                  onClose={() => setFilterPopupOpen(false)}
                  fullWidth
                  maxWidth="sm"
                  PaperProps={{
                    sx: {
                      backgroundColor: "rgba(255, 255, 255, 0.13)",
                    },
                  }}
                  slotProps={{
                    backdrop: {
                      sx: {
                        backgroundColor: "rgba(0, 10, 73, 0.70)",
                      },
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 16px",
                      background: "#122d69",
                    }}
                  >
                    <span
                      style={{
                        color: "white",
                        fontWeight: 600,
                        fontSize: 16,
                      }}
                    >
                      Advance Filters
                    </span>
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{ color: "white", borderColor: "white" }}
                      onClick={() => setFilterPopupOpen(false)}
                    >
                      Close
                    </Button>
                  </Box>
                  <Card
                    sx={{
                      background: background_color,
                      backdropFilter: "blur(10px)",
                      padding: "10px",
                      overflowY: "scroll",
                      scrollbarWidth: "none",
                      msOverflowStyle: "none",
                      "&::-webkit-scrollbar": {
                        width: "0",
                      },
                    }}
                  >
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <InputComponent
                          prefix={"JVL-2026-27-"}
                          placeholder="Enter Transaction ID"
                          isLabel
                          label={"Transaction ID"}
                          size={"small"}
                          name="journal_id"
                          value={advDraft.journal_id}
                          onChange={(e) =>
                            setAdvDraft((prev) => ({
                              ...prev,
                              journal_id: e.target.value,
                            }))
                          }
                          onKeyPress={(e) => {
                            if (e.key === "Enter") {
                              handleAdvanceSubmit();
                            }
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <InputComponent
                          placeholder="Enter Comments"
                          isLabel
                          label={"Comments"}
                          size={"small"}
                          name="command"
                          value={advDraft.command}
                          onChange={(e) =>
                            setAdvDraft((prev) => ({
                              ...prev,
                              command: e.target.value,
                            }))
                          }
                          onKeyPress={(e) => {
                            if (e.key === "Enter") {
                              handleAdvanceSubmit();
                            }
                          }}
                        />
                      </Grid>
                    </Grid>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mt: 3,
                      }}
                    >
                      <TouchButton
                        error
                        text={"Reset"}
                        onClick={handleAdvanceReset}
                      />
                      <TouchButton
                        success
                        text={"Submit"}
                        onClick={handleAdvanceSubmit}
                      />
                    </Box>
                  </Card>
                </Dialog>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginLeft: "auto",
                  }}
                >
                  <h2
                    style={{
                      color: font_color,
                      fontWeight: "bold",
                      margin: 0,
                    }}
                  >
                    Opening Balance:
                  </h2>
                  <h2
                    style={{
                      color: "#fff",
                      fontWeight: "bold",
                      margin: 0,
                    }}
                  >
                    {openingBal?.opening_balance
                      ? `${Helpers.priceFormate(openingBal.opening_balance)} (${openingBal?.opening_entry === "credit" ? "Cr" : "Dr"})`
                      : "0"}
                  </h2>
                </Box>
              </Box>
            </Grid>
          </Grid>
          <Box p={1}>
            <TableComponent
              heading={heading}
              rows={tableEntries}
              loading={loadingRedux}
              selectedData={(e) =>
                navigate(`/account/transaction/${e?.journal_group_no}`)
              }
              openModal
            />
          </Box>
          <Box
            sx={{
              marginRight: "auto",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              paddingBottom: "1rem",
              paddingRight: "0.5rem",
              float: "right",
            }}
          >
            <h2
              style={{
                color: font_color,
                fontWeight: "bold",
                margin: 0,
              }}
            >
              Closing Balance:
            </h2>

            <h2
              style={{
                color: "#fff",
                fontWeight: "bold",
                margin: 0,
              }}
            >
              {closing_amt
                ? `${Helpers.priceFormate(Math.abs(closing_amt))} (${closingType})`
                : "0"}
            </h2>
          </Box>
        </Box>
      </Card>
    </div>
  );
};

export default GeneralLedger;
