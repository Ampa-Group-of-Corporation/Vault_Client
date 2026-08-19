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
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import InputComponent from "../../components/InputComponent";
import ModalComponent from "../../components/ModalComponent";
import LocalDatabase from "../../utills/LocalDatabase";
import Cookies from "universal-cookie";

const transactionType = [
  { id: 1, name: "Cash Payment" },
  { id: 2, name: "Cash Receipt" },
  { id: 3, name: "Cash Deposit" },
  { id: 4, name: "Bank Payment" },
  { id: 5, name: "Bank Receipt" },
  { id: 5, name: "Bank Deposit" },
  { id: 6, name: "Bank to Bank" },
  { id: 7, name: "Journal Voucher" },
];

const entriesHeading = [
  { id: 1, head: "journal_id" },
  { id: 2, head: "branch" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "lot_no" },
  { id: 5, head: "full_name" },
  {
    id: 6,
    head: "entry_date",
    transform: (e) => {
      return moment(e).format("DD-MM-YYYY");
    },
  },
  { id: 7, head: "entry_type" },
  { id: 9, head: "credit" },
  { id: 10, head: "debit" },
  { id: 8, head: "ins_status" },
  // { id: 11, head: "remarks" },
];

const initialTransactionDetail = {
  branch: "",
  transaction_date: "",
  transaction_type: "",
  credit_bank: "",
  debit_bank: "",
  mode_of_payment: "",
  "cheque-trans_no": "",
  "cheque-trans_date": "",
  amount: "",
  remark: "",
};

const initialHeadDetail = {
  header: "",
  amount: "",
  entity_type: "",
  entity_name: "",
  chit_id: "",
  lot_no: "",
  remark: "",
};

export default function TransactionEntries() {
  const [transactionDetail, setTransactionDetail] = useState(
    initialTransactionDetail,
  );
  const [createHeadDetail, setCreateHeadDetail] = useState(initialHeadDetail);
  const [errorValidation, setErrorValidation] = useState({});
  const [dateRange, setDateRange] = useState({
    startDate: null,
    endDate: null,
  });
  const [filterState, setFilterState] = useState({
    accountFilter: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selectedRowData, setSelectedRowData] = useState({});
  const getAllTransactions = useSelector((state) =>
    getResourceCode(state, "getTransitionAccounts"),
  );
  const getAllApplications = useSelector((state) =>
    getResourceCode(state, "getAllApplicationDetails"),
  );
  const [isOpen, setIsOpen] = useState(false);
  const [openAcc, setOpenAcc] = useState(false);
  const [transactionModel, setTransactionModel] = useState(false);
  const loading = useSelector((state) => state.resource.loading);
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const branch = cookies.get("branch");
  const gridRef = useRef();
  const getAllAccHeaders = useSelector((state) =>
    getResourceCode(state, "getAccounts"),
  );
  const getGroup = useSelector((state) => getResourceCode(state, "getGroups"));

  useEffect(() => {
    if (!getGroup) {
      dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
    }
  }, [dispatch, getGroup]);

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
    if (!getAllApplications) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllApplicationDetails",
        }),
      );
    }
  }, [dispatch, getAllApplications]);

  useEffect(() => {
    if (!getAllTransactions) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getTransitionAccounts",
        }),
      );
    }
  }, [dispatch, getAllTransactions]);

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
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  const options = (getAllAccHeaders?.data || [])?.map((item, idx) => {
    return {
      id: item.acc_code,
      name: item.acc_name,
    };
  });

  const groupList = (getGroup || [])?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.chit_id,
    };
  });

  const headOffice = ["head office"].includes(
    transactionDetail.branch?.toLowerCase(),
  );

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

  const handleTransactionChange = (e) => {
    const { name, value } = e.target;

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    setTransactionDetail((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const splitText = (text) => {
    if (text.includes(" (")) {
      const [name, type] = text.split(" (");
      return {
        name,
        type: type.replace(")", ""),
      };
    }
    return {
      name: text,
      type: "",
    };
  };
  const handleHeadChange = (e) => {
    const { name, value } = e.target;

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    if (name === "header") {
      const selectedOption = options?.find((opt) => opt.id === value);

      setCreateHeadDetail((prev) => ({
        ...prev,
        header: value,
        entity_type: selectedOption?.subledger || "",
      }));
      return;
    }

    if (name === "lot_no") {
      const { name, type } = splitText(value);
      console.log(name, type, "lot, type");
      setCreateHeadDetail((prev) => ({
        ...prev,
        lot_no: name,
        entity_name: type || "",
      }));
      return;
    }

    setCreateHeadDetail((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const applicantOptions = (getAllApplications?.data || [])
    ?.filter(
      (app) =>
        !app.lot_no?.startsWith("MFC-00") &&
        app.chit_id === createHeadDetail.chit_id,
    )
    ?.map((application, i) => ({
      id: i,
      name: `${application.lot_no} (${application.full_name})`,
    }));

  const applications = applicantOptions?.sort((a, b) => {
    const numA = Number(a.name.match(/MFC-(\d+)/)?.[1] || 0);
    const numB = Number(b.name.match(/MFC-(\d+)/)?.[1] || 0);
    return numA - numB;
  });

  const updateTransactionDetails = () => {
    const { chit_id, lot_no, entity_name, entity_type, ...rest } =
      createHeadDetail;

    const { isValid, errorValidation } = Helpers.validateAllFields(rest);
    if (!isValid) {
      setErrorValidation(errorValidation);
      console.log(errorValidation, "error validaion");
      return;
    }
    console.log("Transaction details:", rest);
  };

  const addTransactionDetails = () => {
    const { credit_bank, debit_bank, ...rest } = transactionDetail;

    const payload = {
      ...rest,

      ...(transactionDetail.transaction_type === "bank_payment" && {
        credit_bank,
      }),

      ...(transactionDetail.transaction_type === "bank_receipt" && {
        debit_bank,
      }),

      ...(transactionDetail.transaction_type === "bank_to_bank" && {
        credit_bank,
        debit_bank,
      }),
    };
    const { isValid, errorValidation } = Helpers.validateAllFields(payload);
    if (!isValid) {
      setErrorValidation(errorValidation);
      console.log(errorValidation, "error validaion");
      return;
    }
    console.log("Transaction details:", payload);
  };

  const handleClearTransaction = () => {
    setTransactionDetail(initialTransactionDetail);
    setIsOpen(false);
    setErrorValidation({});
  };

  const handleClearHead = () => {
    setCreateHeadDetail(initialHeadDetail);
    setOpenAcc(false);
    setErrorValidation({});
  };

  const openApplicationModel = (e) => {
    setSelectedRowData(e);
    setTransactionModel(true);
    setOpenAcc(true);
    // navigate(`/account/transaction/${e.journal_group_id}`);
  };

  const branchList = getAllBranch?.branches?.map((item, index) => ({
    id: item.branch_id,
    name: item.branch,
  }));

  const allBankDetails = headOffice
    ? [
        ...new Map(
          getAllBranch?.branches
            ?.flatMap((b) => b.bank_details || [])
            .map((item) => [item.bank_account, item]),
        ).values(),
      ]
    : getAllBranch?.branches?.find((b) => b.branch === transactionDetail.branch)
        ?.bank_details || [];

  const addDefaultDetails = getAllBranch?.branches
    ?.find((item) => item.branch === "Mayiladuturai")
    ?.bank_details?.find(
      (item) => item.account_type?.trim().toUpperCase() === "DEFAULT",
    );

  const defaultMerge = [addDefaultDetails, ...allBankDetails];

  const uniqueBanks = [
    ...new Map(
      (defaultMerge || [])
        .filter(Boolean)
        .filter((item) => item?.bank_account)
        .map((item) => [item.bank_account, item]),
    ).values(),
  ];

  const bankList = uniqueBanks?.map((item, i) => ({
    id: `${i + 1}`,
    name: item.bank_account,
  }));

  const filteredEntries = useMemo(() => {
    const journal = getAllTransactions?.journal ?? [];
    let filtered = [...journal];

    if (filterState.accountFilter && filterState.accountFilter !== "") {
      filtered = filtered.filter(
        (entry) =>
          Helpers.transform(entry.account_type) === filterState.accountFilter,
      );
    }

    if (dateRange.startDate || dateRange.endDate) {
      filtered = filtered.filter((entry) => {
        const entryDate = moment(entry.entry_date);

        if (dateRange.startDate && !dateRange.endDate) {
          return entryDate.isSameOrAfter(moment(dateRange.startDate), "day");
        }
        if (!dateRange.startDate && dateRange.endDate) {
          return entryDate.isSameOrBefore(moment(dateRange.endDate), "day");
        }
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
  }, [
    getAllTransactions?.journal,
    filterState.accountFilter,
    dateRange.startDate,
    dateRange.endDate,
  ]);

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
              {/* <Grid mt={0.5} item xl={3} lg={3} md={3} sm={3} xs={12}>
                <DropDown
                  isLabel
                  isSearch
                  label={"Account Type"}
                  data={dummyAccountTypes}
                  value={Helpers.transformString(filterState.accountFilter)}
                  onChange={handleAccountTypeChange}
                />
              </Grid> */}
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
              <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <Box sx={{ display: "flex", marginTop: 3, gap: 1.5 }}>
                  <Box mt={0.75}>
                    <TouchButton text={"Reset"} onClick={handleResetFilters} />
                  </Box>
                  <Box mt={0.75}>
                    <TouchButton
                      text={"Add Transaction"}
                      onClick={() => {
                        setIsOpen(true);
                      }}
                      success
                    />
                  </Box>
                </Box>
              </Grid>
            </Grid>
            <TableComponent
              heading={entriesHeading}
              rows={filteredEntries}
              openModal
              getTotalPage={handleCurrentPage}
              getTotalRowPage={handleCurrentRowPage}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
              initialCurrentPage={currentPage}
              initialRowsPerPage={rowsPerPage}
              loading={loading}
              selectedData={openApplicationModel}
            />
          </Box>
        </Grid>
      </Card>
      {isOpen && (
        <ModalComponent
          selectedProp="add_transaction_details"
          title={"Transaction Details"}
          open={isOpen}
          onClose={handleClearTransaction}
          width={"600px"}
          state={transactionDetail}
          onSubmit={addTransactionDetails}
          onChange={handleTransactionChange}
          error={errorValidation}
          dropDownData={[
            branchList,
            transactionType,
            LocalDatabase.modeOfPayment.slice(0, 4),
            bankList,
          ]}
        />
      )}
      {openAcc && (
        <ModalComponent
          selectedProp="update_transaction_details"
          title={"Credit Head"}
          open={openAcc}
          onClose={handleClearHead}
          width={"600px"}
          state={createHeadDetail}
          onSubmit={updateTransactionDetails}
          onChange={handleHeadChange}
          error={errorValidation}
          dropDownData={[options, groupList, applications]}
          selectedData={selectedRowData}
        />
      )}
    </div>
  );
}
