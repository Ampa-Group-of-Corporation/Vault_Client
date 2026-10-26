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
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import ModalComponent from "../../components/ModalComponent";
import LocalDatabase from "../../utills/LocalDatabase";
import Cookies from "universal-cookie";
import { toast } from "react-toastify";

const transactionType = [
  { id: 1, name: "Cash Payment" },
  { id: 2, name: "Cash Receipt" },
  { id: 3, name: "Cash Deposit" },
  { id: 4, name: "Bank Payment" },
  { id: 5, name: "Bank Receipt" },
  { id: 6, name: "Bank to Bank" },
  { id: 7, name: "Journal Voucher" },
];

const formLabel = [
  { id: 1, name: "Subscriber" },
  { id: 2, name: "Employee" },
  { id: 3, name: "Vendor" },
  { id: 4, name: "None" },
];

const entryType = [
  { id: 1, name: "debit" },
  { id: 2, name: "credit" },
];

const entriesHeading = [
  { id: 1, head: "journal_id" },
  { id: 2, head: "branch" },
  {
    id: 3,
    head: "transaction_date",
    transform: (e) => {
      return moment(e).format("DD-MM-YYYY");
    },
  },
  { id: 4, head: "transaction_type" },
  { id: 5, head: "amount" },
  { id: 6, head: "transaction_status" },
  { id: 7, head: "remark" },
];

const initialTransactionDetail = {
  branch: "",
  transaction_date: "",
  transaction_type: "",
  credit_bank_name: "",
  debit_bank_name: "",
  mode_of_payment: "",
  cheque_no: "",
  cheque_date: "",
  amount: "",
  remark: "",
};

const initialHeadDetail = {
  journal_group_id: "",
  acc_code: "",
  amount: "",
  entry_mode: "",
  vendor_name: "",
  employee_name: "",
  full_name: null,
  chit_id: null,
  lot_no: null,
  applicant_id: null,
  entry_type: "",
  command: "",
};

export default function TransactionEntries() {
  const [transactionDetail, setTransactionDetail] = useState(
    initialTransactionDetail,
  );
  const [createHeadDetail, setCreateHeadDetail] = useState(initialHeadDetail);
  const [errorValidation, setErrorValidation] = useState({});
  const [filterState, setFilterState] = useState(() => {
    const saved = sessionStorage.getItem("AccountTransactionFilters");
    return saved
      ? JSON.parse(saved)
      : {
          accountFilter: "",
          startDate: null,
          endDate: null,
        };
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selectedRowData, setSelectedRowData] = useState({});
  const getAllTransactions = useSelector((state) =>
    getResourceCode(state, "getAllTransation"),
  );
  const getAllApplications = useSelector((state) =>
    getResourceCode(state, "getAllApplicationDetails"),
  );
  const getAllEmployees = useSelector((state) =>
    getResourceCode(state, "getAllEmployees"),
  );
  const [isOpen, setIsOpen] = useState(false);
  const [openAcc, setOpenAcc] = useState(false);
  const [headTitle, setHeadTitle] = useState("");
  const [transactionModel, setTransactionModel] = useState(false);
  const loading = useSelector((state) => state.resource.loading);
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const employee_id = cookies.get("emp_id");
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
    if (!getAllEmployees) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllEmployees",
        }),
      );
    }
  }, [dispatch, getAllEmployees]);

  useEffect(() => {
    sessionStorage.setItem(
      "AccountTransactionFilters",
      JSON.stringify(filterState),
    );
  }, [filterState]);

  useEffect(() => {
    if (!getAllTransactions) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllTransation",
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

  const options = (getAllAccHeaders?.data || [])
    ?.filter((item) => item.branch === selectedRowData.branch)
    ?.map((item, idx) => {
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

  const employeeList = (getAllEmployees || [])?.map((item, idx) => {
    return {
      id: item.emp_id,
      name: item.full_name,
    };
  });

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
    setFilterState({ startDate, endDate });
    console.log(startDate, endDate, "startDate");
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

      if (value?.toString().trim()) {
        delete updatedErrors[name];
      }

      return updatedErrors;
    });

    setTransactionDetail((prev) => {
      if (name === "transaction_type") {
        const isCashTransaction = [
          "Cash Payment",
          "Cash Deposit",
          "Cash Receipt",
        ].includes(value);

        return {
          ...prev,
          transaction_type: value,
          mode_of_payment: isCashTransaction ? "Cash" : "",
        };
      }

      return {
        ...prev,
        [name]: value,
      };
    });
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

    if (name === "acc_code") {
      const selectedOption = options?.find((opt) => opt.id === value);

      setCreateHeadDetail((prev) => ({
        ...prev,
        acc_code: value,
        // entity_type: selectedOption?.subledger || "",
      }));
      return;
    }

    if (name === "lot_no") {
      const { name, type } = splitText(value);
      setCreateHeadDetail((prev) => ({
        ...prev,
        lot_no: name,
        full_name: type || "",
      }));
      return;
    }

    if (name === "amount") {
      const enteredAmount = Number(value);
      const maxAmount = Number(selectedRowData?.amount || 0);

      if (enteredAmount > maxAmount) {
        toast.info(`Amount cannot exceed ${maxAmount}`);
        return;
      }

      setCreateHeadDetail((prev) => ({
        ...prev,
        amount: value,
      }));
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

  const getTransactionDetails = async (id) => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getTransationByID",
          params: { id },
        }),
      );

      const journalData = response?.payload.data.data[0].entry_details || [];

      return journalData;
    } catch (error) {
      console.error("Something went wrong:", error);
      return [];
    }
  };

  const BANK_FIELDS_BY_TRANSACTION_TYPE = {
    bank_to_bank: ["credit_bank_name", "debit_bank_name"],
    bank_payment: ["credit_bank_name"],
    bank_receipt: ["debit_bank_name"],
    cash_deposit: ["debit_bank_name"],
  };

  const transactionTypeKey = transactionDetail.transaction_type
    ?.toLowerCase()
    .trim()
    .replace(/\s+/g, "_");

  const activeBankFields =
    BANK_FIELDS_BY_TRANSACTION_TYPE[transactionTypeKey] || [];

  const bankFieldsPayload = activeBankFields.reduce((acc, field) => {
    acc[field] = transactionDetail[field];
    return acc;
  }, {});

  const addTransactionDetails = async () => {
    const {
      credit_bank_name,
      debit_bank_name,
      cheque_date,
      cheque_no,
      mode_of_payment,
      ...rest
    } = transactionDetail;
    const payload = {
      ...rest,
      transaction_date: moment(transactionDetail.transaction_date).isValid()
        ? moment(transactionDetail.transaction_date).format("DD-MM-YYYY")
        : null,
      ...(transactionDetail.mode_of_payment
        ? {
            mode_of_payment: transactionDetail.mode_of_payment,
          }
        : {}),
      amount:
        Number(transactionDetail.amount) == 0
          ? ""
          : Number(transactionDetail.amount),
      ...bankFieldsPayload,
      ...(["Cheque", "NEFT", "Client Transfer"].includes(
        transactionDetail.mode_of_payment,
      ) && {
        cheque_date: transactionDetail.cheque_date,
        cheque_no: transactionDetail.cheque_no,
      }),
      emp_id: employee_id,
    };
    const { isValid, errorValidation } = Helpers.validateAllFields(payload);
    if (!isValid) {
      console.log(errorValidation, "error");
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createTransation",
          data: payload,
        }),
      );
      if (response.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllTransation",
          }),
        );
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAccounts",
          }),
        );
        handleClearTransaction();
        const createdTransaction = response.payload.data.data;
        setSelectedRowData(createdTransaction.data);
        setOpenAcc(
          !["Bank to Bank", "Cash Deposit"].includes(
            createdTransaction.data?.transaction_type,
          ),
        );
        setHeadTitle(
          ["Cash Receipt", "Bank Receipt"].includes(
            createdTransaction.data?.transaction_type,
          )
            ? "Credit Head"
            : ["Cash Payment", "Bank Payment"].includes(
                  createdTransaction.data?.transaction_type,
                )
              ? "Debit Head"
              : "Credit or Debit Head",
        );
      }
    } catch (e) {
      console.log(e, "Something went wrong");
    }
  };

  const updateTransactionDetails = async () => {
    const {
      chit_id,
      lot_no,
      entry_type,
      applicant_id,
      full_name,
      vendor_name,
      employee_name,
      journal_group_id,
      command,
      ...rest
    } = createHeadDetail;

    const accountId = (getAllAccHeaders?.data || [])?.find(
      (item) =>
        item.acc_code === createHeadDetail.acc_code &&
        item.branch === selectedRowData.branch,
    )?.acc_id;

    const matchedId = getAllApplications?.data?.find(
      (item) => item.chit_id === chit_id && item.lot_no === lot_no,
    )?.applicant_id;

    const matchedEmpId = getAllEmployees?.filter(
      (item) => item.emp_id === createHeadDetail.employee_name,
    );
    const payload = {
      ...rest,
      amount:
        Number(createHeadDetail.amount) == 0
          ? ""
          : Number(createHeadDetail.amount),
      ...(createHeadDetail.entry_mode === "Subscriber" && {
        chit_id,
        lot_no,
        full_name,
        applicant_id: matchedId ?? null,
      }),
      ...(createHeadDetail.entry_mode === "Vendor" && {
        vendor_name,
      }),
      ...(createHeadDetail.entry_mode === "Employee" && {
        emp_name: matchedEmpId?.[0]?.full_name,
        emp_code: matchedEmpId?.[0]?.emp_id,
      }),
      entry_type: ["Cash Receipt", "Bank Receipt"].includes(
        selectedRowData?.transaction_type,
      )
        ? "credit"
        : ["Cash Payment", "Bank Payment", "Bank to Bank"].includes(
              selectedRowData?.transaction_type,
            )
          ? "debit"
          : selectedRowData?.transaction_type === "Journal Voucher"
            ? createHeadDetail.entry_type
            : "credit & debit",
      emp_id: employee_id,
      branch: selectedRowData?.branch,
      acc_id: accountId,
      command:
        createHeadDetail?.command ||
        selectedRowData?.command ||
        selectedRowData?.remark,
      journal_group_id:
        Number(selectedRowData?.id) || Number(selectedRowData?.transaction_id),
    };

    const { isValid, errorValidation } = Helpers.validateAllFields(payload);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createCreditDebitEntry",
          data: payload,
        }),
      );
      if (response.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllTransation",
          }),
        );
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAccounts",
          }),
        );
        handleClearHead();
      }
    } catch (e) {
      console.log(e, "somthing went wrong");
    }
  };

  const openApplicationModel = async (row) => {
    setSelectedRowData(row);
    const journalData = await getTransactionDetails(Number(row.id));
    if (
      journalData?.length > 1 ||
      (row.transaction_type === "Journal Voucher" && journalData?.length > 0)
    ) {
      const debitAmount = journalData
        ?.filter((item) => item?.is_debit === true)
        ?.reduce((total, item) => total + Number(item?.amount || 0), 0);

      const creditAmount = journalData
        ?.filter((item) => item?.is_credit === true)
        ?.reduce((total, item) => total + Number(item?.amount || 0), 0);

      const isMatched = debitAmount === creditAmount;

      navigate(`/account/transaction/${row.id}`, {
        state: {
          isAmountMatched: isMatched,
          journalData,
        },
      });
    } else {
      setTransactionModel(true);
      setOpenAcc(true);
      setHeadTitle(
        ["Cash Receipt", "Bank Receipt"].includes(row?.transaction_type)
          ? "Credit Head"
          : ["Cash Payment", "Bank Payment", "Bank to Bank"].includes(
                row?.transaction_type,
              )
            ? "Debit Head"
            : "Credit or Debit Head",
      );
    }
  };

  const allBranchList = (getAllBranch?.branches || []).map((item) => ({
    id: item.branch_id,
    name: item.branch,
  }));

  const defaultBranch = {
    id: 0,
    name: "All",
  };

  const bankDetails =
    transactionDetail?.branch === "All"
      ? getAllBranch?.branches?.flatMap(
          (branch) => branch.bank_details || [],
        ) || []
      : getAllBranch?.branches?.find(
          (branch) => branch.branch === transactionDetail?.branch,
        )?.bank_details || [];

  const allBankDet = [
    ...new Map(bankDetails.map((item) => [item.bank_account, item])).values(),
  ];

  const addDefaultDetails = getAllBranch?.branches
    ?.find((item) => item.branch === "Mayiladuturai")
    ?.bank_details?.find(
      (item) => item.account_type?.trim().toUpperCase() === "DEFAULT",
    );

  const mainBranchAccount = addDefaultDetails
    ? [
        {
          id: 1,
          name: addDefaultDetails.bank_account,
        },
      ]
    : [];

  const defaultMerge = [addDefaultDetails, ...allBankDet];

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
    const journal = getAllTransactions?.data ?? [];
    let filtered = [...journal];

    if (filterState.accountFilter && filterState.accountFilter !== "") {
      filtered = filtered.filter(
        (entry) =>
          entry.branch.toLowerCase() ===
          filterState.accountFilter.toLowerCase(),
      );
    }

    if (filterState.startDate || filterState.endDate) {
      filtered = filtered.filter((entry) => {
        const entryDate = moment(entry.transaction_date);

        if (filterState.startDate && !filterState.endDate) {
          return entryDate.isSameOrAfter(moment(filterState.startDate), "day");
        }
        if (!filterState.startDate && filterState.endDate) {
          return entryDate.isSameOrBefore(moment(filterState.endDate), "day");
        }
        if (filterState.startDate && filterState.endDate) {
          return (
            entryDate.isSameOrAfter(moment(filterState.startDate), "day") &&
            entryDate.isSameOrBefore(moment(filterState.endDate), "day")
          );
        }

        return true;
      });
    }

    return filtered;
  }, [
    getAllTransactions?.data,
    filterState.accountFilter,
    filterState.startDate,
    filterState.endDate,
  ]);

  const handleResetFilters = () => {
    setFilterState({ accountFilter: "", startDate: null, endDate: null });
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
                  label={"Branch"}
                  isSearch
                  data={allBranchList}
                  value={filterState.accountFilter}
                  onChange={handleAccountTypeChange}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
                <DateComponent
                  isRangeFilter={true}
                  startDate={filterState.startDate}
                  endDate={filterState.endDate}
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
            allBranchList,
            transactionType,
            LocalDatabase.modeOfPayment.slice(0, 4),
            bankList,
            mainBranchAccount,
          ]}
        />
      )}
      {openAcc && (
        <ModalComponent
          selectedProp="update_transaction_details"
          title={headTitle}
          open={openAcc}
          onClose={handleClearHead}
          width={"600px"}
          state={createHeadDetail}
          onSubmit={updateTransactionDetails}
          onChange={handleHeadChange}
          error={errorValidation}
          dropDownData={[
            options,
            groupList,
            applications,
            formLabel,
            employeeList,
            entryType,
          ]}
          selectedData={selectedRowData}
        />
      )}
    </div>
  );
}
