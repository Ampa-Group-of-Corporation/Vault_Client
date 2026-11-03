import { Box, Button, Card, Dialog, Grid, Tooltip } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useRef, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { BsCollectionFill } from "react-icons/bs";
import { FaMoneyCheck } from "react-icons/fa";
import ModalComponent from "../../components/ModalComponent";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { IoIosArrowBack } from "react-icons/io";
import instance from "../../utills/instance";
import local from "../../utills/LocalDatabase";
import TouchButton from "../../components/Buttons/TouchButton";
import TabComponent from "../../components/Tabs/TabComponent";
import TooltipHover from "../../utills/Tooltip";
import Helpers from "../../utills/Helpers";
import { generateReceiptPDF } from "../../utills/templates/individualChargeReceipt";
import { collectionReceiptPDF } from "../../utills/templates/collectionAmountReceipt";
import { passbookReceiptPDF } from "../../utills/templates/passBookReceipt";
import {
  generatePreviewPages,
  ledgerReceiptPDF,
} from "../../utills/templates/ledgerReceipt";
import { generateFutureClosedGroupSummaryPDF } from "../../utills/templates/GroupSummary";
import Cookies from "universal-cookie";
import InputComponent from "../../components/InputComponent";
import moment from "moment";
import DateComponent from "../../components/DateComponent";
import { Edit } from "@mui/icons-material";
import { IconButton } from "@mui/material";

const tableHeading = [
  { id: 1, name: "All" },
  { id: 2, name: "Application/Transfer" },
  { id: 3, name: "Subscription Fees" },
  { id: 4, name: "Payment Charges" },
  { id: 5, name: "BRS" },
  { id: 6, name: "Individual Charges" },
];

const statusList = [
  { id: 1, name: "installment_collected" },
  { id: 2, name: "first_level_approved" },
  { id: 3, name: "final_level_approved" },
];

export default function Paid() {
  const [PaidShowForm, setPaidShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modelCreation, setModelCreation] = useState(false);
  const [modalType, setModalType] = useState("");
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showPreview, setShowPreview] = useState(false);
  const [previewPages, setPreviewPages] = useState([]);
  const [installment, setIntallment] = useState([]);
  const [selectedEditData, setSelectedEditData] = useState(false);
  const gridRef = useRef(null);
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const [dateRange, setDateRange] = useState({
    startDate: null,
    endDate: null,
  });
  const STORAGE_KEY = "tab-selected-value";
  const [selected, setSelected] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved !== null ? Number(saved) : 0;
  });

  const [getallPaids, setGetAllpaids] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  const application = useSelector(
    (state) => state.resource.globalStore.getAllApplicationDetails,
  );
  const cookies = new Cookies();
  const branch = cookies.get("branch");
  const getGroup = useSelector((state) => getResourceCode(state, "getGroups"));
  const [rocNumber, getRocNumber] = useState({
    roc_no: "",
    branch: "",
  });

  const paymentCharges = useSelector((state) =>
    getResourceCode(state, "getAllPaymentCharges"),
  );
  const individualCharge = useSelector((state) =>
    getResourceCode(state, "getAllIndividualCharges"),
  );
  const getAllCheques = useSelector((state) =>
    getResourceCode(state, "getAllChequePayments"),
  );
  const getBrancheList = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );

  const headOffice = ["mayiladuturai", "head office"].includes(
    branch?.toLowerCase(),
  );

  const dispatch = useDispatch();

  const RECEIPT_PREFIX = "MFC-RCPT-";
  const onlyDigits = (v) => (v ?? "").toString().replace(/\D/g, "");

  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
    dropdownFilter: "",
    branchFilter: "",
    receiptFilter: "",
  });
  const [draftFilters, setDraftFilters] = useState({
    dropdownFilter: "",
    branchFilter: headOffice ? "" : branch,
  });
  const [draftDateRange, setDraftDateRange] = useState({
    startDate: null,
    endDate: null,
  });
  const [dateRangeError, setDateRangeError] = useState("");
  const [receiptInput, setReceiptInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [filterPopupOpen, setFilterPopupOpen] = useState(false);

  const removeName = (str) => str?.split("(")[0]?.trim();
  const sortedChit = getAllChits?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.name,
    };
  });

  const handleReceiptInputChange = (e) => {
    setReceiptInput(onlyDigits(e.target.value));
  };

  useEffect(() => {
    if (filterPopupOpen) {
      setDraftFilters({
        dropdownFilter: filterState.dropdownFilter,
        branchFilter: filterState.branchFilter,
      });
      setDraftDateRange({
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
      });
    }
  }, [filterPopupOpen]);

  const handleDraftDropdown = (e) => {
    const value = e.target.value;
    setDraftFilters((prev) => ({
      ...prev,
      dropdownFilter: value.toLowerCase(),
    }));
  };

  const handleDraftBranch = (e) => {
    setDraftFilters((prev) => ({
      ...prev,
      branchFilter: e.target.value,
    }));
  };

  const handleDraftRangeChange = ({ startDate, endDate }) => {
    setDraftDateRange({ startDate, endDate });

    // Clear error once both dates are selected
    if (startDate && endDate) {
      setDateRangeError("");
    }

    // If both are cleared, also clear error
    if (!startDate && !endDate) {
      setDateRangeError("");
    }
  };

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
      searchFilter: "",
      dropdownFilter: "",
      branchFilter: headOffice ? "" : branch,
    }));
  };
  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      searchFilter: removeName(searchValue.toUpperCase()),
    }));
  };

  const handleEnter = () => {
    const trimmed = receiptInput.trim();
    setFilterState((prev) => ({
      ...prev,
      receiptFilter: trimmed ? `${RECEIPT_PREFIX}${trimmed}` : "",
    }));
  };

  const handleDropdown = (e) => {
    const drophValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      dropdownFilter: drophValue.toLowerCase(),
    }));
  };

  const handleSelectBranch = (e) => {
    const branch = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      branchFilter: branch,
    }));
  };

  const handleRangeChange = ({ startDate, endDate }) => {
    setDateRange({ startDate, endDate });
    setFilterState((prev) => ({
      ...prev,
      branchFilter: headOffice ? "" : branch,
    }));
  };

  useEffect(() => {
    setFilterState((prev) => ({
      ...prev,
      branchFilter: headOffice ? "" : branch,
    }));
  }, [branch, headOffice]);

  useEffect(() => {
    if (!application) {
      dispatch(
        fetchDynamicResource({ resourceType: "getAllApplicationDetails" }),
      );
    }
  }, [dispatch, application]);

  useEffect(() => {
    if (!getBrancheList) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getBrancheList]);

  useEffect(() => {
    if (!getGroup) {
      dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
    }
  }, [dispatch, getGroup]);

  useEffect(() => {
    const resourceMapping = {
      3: ["getAllPaymentCharges"],
      4: ["getAllChequePayments"],
      5: ["getAllIndividualCharges"],
    };

    if (resourceMapping[selected]) {
      resourceMapping[selected].forEach((resourceType) => {
        dispatch(fetchDynamicResource({ resourceType }));
      });
    }
  }, [selected, dispatch]);

  const branchList = getBrancheList?.branches?.map((item, index) => ({
    id: index + 1,
    name: item.branch,
  }));

  const getInstaments = async (applicant_id) => {
    if (!applicant_id) return;
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getInstallmentsById",
          params: {
            applicant_id: applicant_id,
          },
        }),
      );
      setIntallment(response?.payload?.data);
    } catch (e) {
      console.error("Error fetching installments:", e);
    }
  };

  useEffect(() => {
    getInstaments();
  }, []);

  const allBankDetails = headOffice
    ? [
        ...new Map(
          getBrancheList?.branches
            ?.flatMap((b) => b.bank_details || [])
            .map((item) => [item.bank_account, item]),
        ).values(),
      ]
    : getBrancheList?.branches?.find((b) => b.branch === branch)
        ?.bank_details || [];

  const addDefaultDetails = getBrancheList?.branches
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

  const latestListHead = [
    {
      id: 1,
      head: "collected_on",
      change: () => "S.No",
      transform: (value, index) => {
        const serialNo = (currentPage - 1) * rowsPerPage + index + 1;
        return (
          <div onClick={(event) => event.stopPropagation()}>
            <span>{serialNo}</span>
          </div>
        );
      },
    },
  ];

  const latestChargeHead = [
    {
      id: 1,
      head: "updatedAt",
      change: () => "S.No",
      transform: (value, index) => {
        const serialNo = (currentPage - 1) * rowsPerPage + index + 1;
        return (
          <div onClick={(event) => event.stopPropagation()}>
            <span>{serialNo}</span>
          </div>
        );
      },
    },
  ];

  const commonHead = [
    ...latestListHead,
    {
      id: 1,
      head: "receipt_no",
      change: () => "Receipt No",
      transform: (e) => {
        return e?.at(-1);
      },
    },
    {
      id: 2,
      head: "installments",
      change: () => "Transaction Date",
      transform: (e) => {
        if (!e) return "-";
        return e ? moment(e[0]?.ins_paid_date).format("DD-MM-YYYY") : "-";
      },
    },
    { id: 2, head: "branch" },
    { id: 3, head: "chit_id" },
    { id: 4, head: "lot_no" },
    { id: 5, head: "full_name", change: () => "Member Name" },
  ];

  const app_transfer_head = [
    ...commonHead,
    {
      id: 6,
      head: "installment_range",
      transform: ({ min, max }) => (min === max ? min : `${min} - ${max}`),
      change: () => "Ins No",
    },
    { id: 7, head: "total_amount_paid", change: () => "Paid Amount" },
    { id: 7, head: "mode_of_payment" },
    {
      id: 8,
      head: "installments",
      transform: (e) => {
        return Helpers.transformString(e.at(-1)?.ins_status);
      },
      change: () => "Installment Status",
    },
    {
      id: 9,
      head: "installments",
      transform: (e) => {
        return Helpers.transformString(e[0]?.ins_approval_status);
      },
      change: () => "Approval Status",
    },
  ];

  const app_subscribe_head = [
    ...commonHead,
    {
      id: 6,
      head: "installment_range",
      transform: ({ min, max }) => (min === max ? min : `${min} - ${max}`),
      change: () => "Ins No",
    },
    { id: 7, head: "amount_type", change: () => "Charge Type" },
    { id: 8, head: "total_amount_paid", change: () => "Paid Amount" },
    {
      id: 9,
      head: "installments",
      transform: (e) => {
        return Helpers.transformString(e.at(-1)?.ins_status);
      },
      change: () => "Installment Status",
    },
    {
      id: 10,
      head: "installments",
      transform: (e) => {
        return Helpers.transformString(e[0]?.ins_approval_status);
      },
      change: () => "Approval Status",
    },
  ];

  const commonCharges = [
    ...latestChargeHead,
    { id: 1, head: "branch", transform: (e) => e || "-" },
    { id: 2, head: "receipt_no" },
    { id: 4, head: "chit_id" },
    { id: 5, head: "lot_no" },
    { id: 6, head: "applicant_id" },
    { id: 7, head: "amount_type" },
    { id: 8, head: "charge_type" },
  ];
  const app_charges_head = [
    ...commonCharges,
    // {
    //   id: 6,
    //   head: "charge_values",
    //   transform: (e) => {
    //     const totalAmount = JSON.parse(e);
    //     return totalAmount?.total_amt;
    //   },
    //   change: () => {
    //     return "Total Amount";
    //   },
    // },
    
{
  id: 7,
  head: "payment_charge_status",
  transform: (e) => {
    return (
      paymentCharges?.data?.incidental_charge_value?.payment_charge_approval === false ||
      paymentCharges?.data?.property_advocate_charge_value?.payment_charge_approval === false
    )
      ? "Pending"
      : Helpers.transformString(e);
  },
},
    // {
    //   id: 8,
    //   head: "Edit",
    //   transform: () => {
    //     return (
    //       <TouchButton text="Edit" success onClick={() => handleModalOpen()} />
    //     );
    //   },
    // },
  ];

  const app_indivual_charges_head = [
    ...latestChargeHead,
    {
      id: 0,
      head: "receipt_no",
      transform: (e) => {
        if (Array.isArray(e)) {
          return e.length > 0 ? e[e.length - 1] : "-";
        }
        return e || "-";
      },
    },
    { id: 1, head: "chit_id" },
    { id: 2, head: "lot_no" },
    { id: 3, head: "applicant_id" },
    { id: 4, head: "amount_type" },
    { id: 5, head: "charge_type" },
    { id: 6, head: "indiv_charge_status", change: () => "Charge Status" },
  ];

  // const handleCollectionUpdated = async () => {
  //   await fetchData(currentPage, rowsPerPage, selected);
  // };

  const handleCollectionUpdated = async () => {
    try {
      if (modalType === "BRSCharge") {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllChequePayments" }),
        );
      } else if (modalType === "paymentCharge") {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllPaymentCharges" }),
        );
      } else {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllPaidInstallments" }),
        );
        await fetchData(currentPage, rowsPerPage, selected);

        const applicantId =
          selectedRowData?.applicant_id ||
          installment?.application?.[0]?.applicant_id;

        if (applicantId) {
          await getInstaments(applicantId);
        }
      }
    } catch (error) {
      console.error("Failed to refresh after edit:", error);
    }
  };

  const handleSubmit = () => {
    const { startDate, endDate } = draftDateRange;

    const hasFromDate = moment(startDate).isValid();
    const hasToDate = moment(endDate).isValid();

    // One date selected without the other
    if (hasFromDate && !hasToDate) {
      setDateRangeError("To Date is required");
      return;
    }

    if (!hasFromDate && hasToDate) {
      setDateRangeError("From Date is required");
      return;
    }

    // Both dates are valid OR both are empty
    setDateRangeError("");

    setFilterState((prev) => ({
      ...prev,
      dropdownFilter: draftFilters.dropdownFilter,
      branchFilter: draftFilters.branchFilter,
    }));

    setDateRange({
      startDate: startDate,
      endDate: endDate,
    });

    setCurrentPage(1);

    setFilterPopupOpen(false);
  };

  const fetchData = async (page, limit, selected) => {
    try {
      const chitNo = filterState.filteredall;
      const lotNo = filterState.searchFilter;
      const status = filterState.dropdownFilter;
      const branch = filterState.branchFilter;
      const receiptNo = filterState?.receiptFilter?.trim();
      const fromDate = moment(dateRange.startDate).isValid()
        ? moment(dateRange.startDate).format("YYYY-MM-DD")
        : "";

      const toDate = moment(dateRange.endDate).isValid()
        ? moment(dateRange.endDate).format("YYYY-MM-DD")
        : "";

      const query = new URLSearchParams();

      query.append("page", page);
      query.append("limit", limit);
      if (chitNo) query.append("chit_id", chitNo);
      if (lotNo) query.append("lot_no", lotNo);
      if (status) query.append("status", status);
      if (branch) query.append("branch", branch);
      if (fromDate && toDate) {
        query.append("from_date", fromDate);
        query.append("to_date", toDate);
      }
      if (receiptNo) {
        query.append("receipt_no", receiptNo);
      }
      if (selected === 1) query.append("feeType", "applicantFees");
      if (selected === 2) query.append("feeType", "subscriptionFees");

      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAllPaidInstallments?${query.toString()}`,
        }),
      );
      const data = response?.payload?.data;
      const installments = data?.collections ?? [];

      setGetAllpaids(installments);
      setTotalPages(data?.pagination?.totalPages ?? 0);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleRowsPerPage = (event) => {
    const newLimit = Number(event.target.value);
    setRowsPerPage(newLimit);
    setCurrentPage(1);
  };

  const onPageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const prevFetchKey = useRef(null);

  useEffect(() => {
    if (![0, 1, 2].includes(selected)) return;
    const lotNo = filterState.searchFilter?.toUpperCase();
    if (lotNo && lotNo.length < 6) return;

    const fetchKey = JSON.stringify({
      page: currentPage,
      limit: rowsPerPage,
      chitNo: filterState.filteredall,
      lotNo: filterState.searchFilter,
      status: filterState.dropdownFilter,
      branch: filterState.branchFilter,
      receiptNo: filterState.receiptFilter,
      fromDate: dateRange.startDate,
      toDate: dateRange.endDate,
      tab: selected, // ✅ add selected to key
    });

    if (fetchKey === prevFetchKey.current) return;
    prevFetchKey.current = fetchKey;
    fetchData(currentPage, rowsPerPage, selected);
  }, [
    currentPage,
    rowsPerPage,
    filterState.filteredall,
    filterState.searchFilter,
    filterState.dropdownFilter,
    filterState.branchFilter,
    filterState.receiptFilter,
    dateRange.startDate && dateRange.endDate,
    selected,
  ]);

  const basePaidinstallments = getallPaids || [];

  const appMap = new Map(
    application?.data?.map((a) => [a.applicant_id, a.last_ins]),
  );

  const result = basePaidinstallments.filter((item) => {
    const lastIns = appMap?.get(item.applicant_id);
    // If null/undefined → allow all installments
    if (lastIns === null || lastIns === undefined) {
      return true;
    }

    const min = Number(item.installment_range?.min);
    return min > lastIns;
  });

  const collectedPaymentCharges = (paymentCharges?.data ?? [])?.flatMap(
    (item) => {
      const rows = [];

      // Incidental
      if (item?.incidental_charge_value) {
        const incidental = item.incidental_charge_value;

        if (incidental?.is_payment_charge_paid === true) {
          rows.push({
            ...item,
            receipt_no: incidental.receipt_no || "-",
            charge_type: incidental?.charge_type,
            incidental_charge_value: incidental,
            property_advocate_charge_value: null,
            branch: item?.incidental_charge_value?.branch,
            payment_charge_status:
              item?.incidental_charge_value?.payment_charge_status,
          });
        }
      }

      // Property Advocate
      if (item?.property_advocate_charge_value) {
        const advocate = item.property_advocate_charge_value;

        if (advocate?.is_payment_charge_paid === true) {
          rows.push({
            ...item,
            receipt_no: advocate.receipt_no || "-",
            charge_type: advocate?.charge_type,
            property_advocate_charge_value: advocate,
            incidental_charge_value: null,
            branch: item?.property_advocate_charge_value?.branch,
            payment_charge_status:
              item?.property_advocate_charge_value?.payment_charge_status,
          });
        }
      }

      return rows;
    },
  );

  const filteredPaymentCharge = headOffice
    ? collectedPaymentCharges
    : collectedPaymentCharges?.filter((item) => item.branch === branch);

  const collectedIndividualCharges = individualCharge?.data?.filter(
    (item) =>
      item.indiv_charge_status === "Individual Charges Collected" ||
      item.indiv_charge_status === "Individual Charges Approved",
  );

  const filteredIndividualCharge = headOffice
    ? collectedIndividualCharges
    : collectedIndividualCharges?.filter((item) => item.branch === branch);

  const brsArray = getAllCheques?.data?.brs || [];

  const modifiedList = brsArray.map((item) => ({
    ...item,
    mode_of_payment: "Cheque",
    payment_type: {
      "cheque-trans_date": item?.["cheque-trans_date"] || "",
      "cheque-trans_no": item?.["cheque-trans_no"] || "",
      "cheque-return_date": item?.cheque_return_date || "",
      deposit_bank: item?.deposit_bank || "",
      cheque_status: item?.cheque_status || "",
    },
  }));

  const paymentArray = getAllCheques?.data?.payments || [];

  const normalizedPayments = paymentArray?.flatMap((item) => {
    const rows = [];

    const baseItem = { ...item };
    delete baseItem.incidental_charge_value;
    delete baseItem.property_advocate_charge_value;

    // Incidental
    const inc = item?.incidental_charge_value;

    if (inc && inc?.payment_type && Object.keys(inc.payment_type).length > 0) {
      rows.push({
        ...baseItem,
        type: "incidental",
        receipt_no: inc?.receipt_no || "-",
        mode_of_payment: inc?.mode_of_payment || "",
        charge_type: inc?.charge_type,
        total_amt: inc?.total_amt,
        payment_type: inc.payment_type,
      });
    }

    // Advocate
    const adv = item?.property_advocate_charge_value;

    if (adv && adv?.payment_type && Object.keys(adv.payment_type).length > 0) {
      rows.push({
        ...baseItem,
        type: "advocate",
        receipt_no: adv?.receipt_no || "-",
        mode_of_payment: adv?.mode_of_payment || "",
        charge_type: adv?.charge_type,
        total_amt: adv?.total_amt,
        payment_type: adv.payment_type,
      });
    }

    return rows;
  });

  const { individuals = [], installments = [] } = getAllCheques?.data || {};

  // const partialInstallment = installments?.flatMap((item) => {
  //   if (!item?.partial_payment?.length) {
  //     return [item];
  //   }

  //   return item.partial_payment.map((payment) => ({
  //     ...item,
  //     mode_of_payment: payment?.mode_of_payment,
  //     payment_type: payment?.payment_type,
  //     receipt_no: payment?.receipt_no,
  //   }));
  // });

  // console.log(partialInstallment, "partcialInstallment");

  const allChequesList = [
    ...individuals,
    ...installments,
    ...normalizedPayments,
    ...modifiedList,
    // ...partialInstallment
  ];
  const filteredZeroDues = result?.filter(
    (item) => item?.installments[0].ins_due != 0,
  );
  const updatedZeroDuesPaidamount = filteredZeroDues?.map((item) => {
    return {
      ...item,
      total_amount_paid:
        Number(item.excess_amount) + Number(item.total_ins_due),
    };
  });

  const splitPartial = updatedZeroDuesPaidamount?.flatMap((item) => {
    if (
      Array.isArray(item.partial_payment) &&
      item.partial_payment.length > 0
    ) {
      return item.partial_payment.map((payment) => ({
        ...item,
        amount_paid: payment.amount_paid,
        amount_type: payment.amount_type,
        cashier_comment: payment.cashier_comment,
        cashier_executive: payment.cashier_executive,
        cheque_status: payment.cheque_status,
        excess_amount: payment.excess_amount,
        ins_paid_date: payment.ins_paid_date,
        ins_status: payment.ins_status,
        mode_of_payment: payment.mode_of_payment,
        receipt_no: [payment.receipt_no],
        partial_payment: payment, // optional: keep only this payment
      }));
    }

    return [item];
  });

  const appTransfer = result?.filter(
    (item) =>
      item?.installment_range?.min == 0 &&
      item?.installment_range?.max == 0 &&
      item?.installments[0].ins_due != 0,
  );

  const updatedAppTransPaidamount = appTransfer?.map((item) => {
    return {
      ...item,
      total_amount_paid:
        Number(item.excess_amount) + Number(item.total_ins_due),
    };
  });

  const subScribtion = result?.filter(
    (item) =>
      item?.installment_range?.min != 0 && item?.installment_range?.max != 0,
  );

  const updatedsubScribtionPaidamount = subScribtion?.map((item) => {
    return {
      ...item,
      total_amount_paid:
        Number(item.excess_amount) + Number(item.total_ins_due),
    };
  });

  const isSubscription = (item) => item.amount_type === "monthly_subscription";

  const isChequeOrNEFT = (item) =>
    item.mode_of_payment === "Cheque" || item.mode_of_payment === "NEFT";

  // const filterBySearch = (data) =>
  //   data?.filter((e) => {
  //     const chitMatch = filterState.filteredall
  //       ? e.chit_id
  //           ?.toLowerCase()
  //           .includes(filterState.filteredall.toLowerCase())
  //       : true;

  //     const filterdName = filterState.searchFilter
  //       ? e.lot_no?.toUpperCase().includes(filterState.searchFilter)
  //       : true;

  //     const branchName = filterState.branchFilter
  //       ? e.branch
  //           ?.toLowerCase()
  //           .includes(filterState.branchFilter?.toLowerCase())
  //       : true;

  //     const dropDownData = filterState.dropdownFilter
  //       ? e?.installments?.[0]?.ins_approval_status?.toLowerCase() ===
  //         filterState.dropdownFilter.toLowerCase()
  //       : true;

  //     return chitMatch && filterdName && dropDownData && branchName;
  //   });

  const filterBySearch = (data) =>
    data?.filter((e) => {
      const chitMatch = filterState.filteredall
        ? e.chit_id
            ?.toLowerCase()
            .includes(filterState.filteredall.toLowerCase())
        : true;

      const filterdName = filterState.searchFilter
        ? e.lot_no
            ?.toUpperCase()
            .includes(filterState.searchFilter.toUpperCase())
        : true;

      const branchName = filterState.branchFilter
        ? e.branch
            ?.toLowerCase()
            .includes(filterState.branchFilter.toLowerCase())
        : true;

      const dropDownData = filterState.dropdownFilter
        ? e?.installments?.[0]?.ins_approval_status?.toLowerCase() ===
          filterState.dropdownFilter.toLowerCase()
        : true;

      const receiptMatch = filterState.receiptFilter
        ? onlyDigits(e?.receipt_no).includes(
            onlyDigits(filterState.receiptFilter),
          )
        : true;

      // Date filter
      let dateMatch = true;

      if (dateRange?.startDate || dateRange?.endDate) {
        const paidDate = e?.installments?.[0]?.ins_paid_date;

        // No paid date -> don't show when date filter is applied
        if (!paidDate) {
          dateMatch = false;
        } else {
          const entryDate = moment(paidDate).startOf("day");

          const startDate = dateRange?.startDate
            ? moment(dateRange.startDate).startOf("day")
            : null;

          const endDate = dateRange?.endDate
            ? moment(dateRange.endDate).endOf("day")
            : null;

          if (startDate && entryDate.isBefore(startDate)) {
            dateMatch = false;
          }

          if (endDate && entryDate.isAfter(endDate)) {
            dateMatch = false;
          }
        }
      }

      return (
        chitMatch &&
        filterdName &&
        branchName &&
        dropDownData &&
        receiptMatch &&
        dateMatch
      );
    });

  const filteredData = (() => {
    switch (selected) {
      case 0:
        return filterBySearch(updatedZeroDuesPaidamount); // All
      case 1:
        return filterBySearch(updatedAppTransPaidamount); //Application Transfer
      case 2:
        return filterBySearch(updatedsubScribtionPaidamount); // Subscription
      case 3:
        return filterBySearch(filteredPaymentCharge); // Payment Charges
      // case 4:
      //   return filterBySearch(
      //     allChequesList?.filter((item) => {
      //       const status =
      //         item?.payment_type?.cheque_status || item?.cheque_status;

      //       return status && status !== "Bounced";
      //     }),
      //   ); // BRS
      case 4:
        return filterBySearch(
          allChequesList?.filter((item) => {
            const status =
              item?.payment_type?.cheque_status || item?.cheque_status;
            return (
              status &&
              status !== "Bounced" &&
              (headOffice ? true : item.branch === branch)
            );
          }),
        );
      case 5:
        return filterBySearch(filteredIndividualCharge); // Individual Charges
      default:
        return [];
    }
  })();

  const app_brs_head = [
    ...latestChargeHead,
    {
      id: 2,
      head: "receipt_no",
      transform: (e) => {
        if (Array.isArray(e)) {
          return e.length > 0 ? e[e.length - 1] : "";
        }
        return e || "";
      },
    },
    {
      id: 3,
      head: "branch",
      transform: (e) => {
        return e ? e : "-";
      },
    },
    { id: 3, head: "chit_id" },
    { id: 4, head: "lot_no" },
    { id: 3, head: "ins_no" },
    { id: 5, head: "full_name", change: () => "Member Name" },
    { id: 6, head: "mode_of_payment", change: () => "Payment Mode" },
    {
      id: 7,
      head: "payment_type",
      transform: (e) => e?.["cheque-trans_no"],
      change: () => "Cheque Number",
    },
    {
      id: 9,
      head: "payment_type",
      transform: (e) => e?.deposit_bank || "",
      change: () => "Deposit Bank",
    },
    {
      id: 10,
      head: "payment_type",
      transform: (e) => e?.cheque_status || "",
      change: () => "Cheque Status",
    },
  ];

  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
      branchFilter: headOffice ? "" : branch,
      dropdownFilter: "",
    });
    setReceiptInput("");
    setDateRange({ startDate: null, endDate: null });
  };

  const handleModalOpen = () => {
    setModelCreation(true);
    setModalOpen(false);
  };

  const openPaymentCharge = (rowData) => {
    setSelectedRowData(rowData);

    setModalType("paymentCharge");

    setModalOpen(true);
    getRocNumber((prev) => ({
      ...prev,
      roc_no: getGroup?.find((item) => item.chit_id === rowData?.chit_id)
        ?.rocDetails?.[0]?.registration_no,
      branch: application?.data?.find(
        (item) =>
          item.chit_id === rowData?.chit_id && item.lot_no === rowData.lot_no,
      )?.branch,
    }));
  };

  const openBRSCharge = (rowData) => {
    setSelectedRowData({
      ...rowData,
      is_brs: true,
    });
    setModalType("BRSCharge");
    setModalOpen(true);
    getRocNumber((prev) => ({
      ...prev,
      roc_no: getGroup?.find((item) => item.chit_id === rowData?.chit_id)
        ?.rocDetails?.[0]?.registration_no,
      branch: application?.data?.find(
        (item) =>
          item.chit_id === rowData?.chit_id && item.lot_no === rowData.lot_no,
      )?.branch,
    }));
  };

  const openApplicationModel = (rowData) => {
    if (rowData?.applicant_id) {
      getInstaments(rowData.applicant_id);
    }
    setSelectedRowData(rowData);
    setPaidShowForm(true);
    getRocNumber((prev) => ({
      ...prev,
      roc_no: getGroup?.find((item) => item.chit_id === rowData?.chit_id)
        ?.rocDetails?.[0]?.registration_no,
      branch: application?.data?.find(
        (item) =>
          item.chit_id === rowData?.chit_id && item.lot_no === rowData.lot_no,
      )?.branch,
    }));
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedRowData(null);
    setSelectedEditData(null);
    setModalType("");
  };
  const backwardModal = () => {
    setPaidShowForm(false);
  };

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

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(selected));
  }, [selected]);

  useEffect(() => {
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
    setRowsPerPage(10);
  }, [selected]);

  const arr = [
    {
      icon: (
        <TooltipHover
          title={"Collecting Details"}
          icon={
            <BsCollectionFill
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "collecting_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Payment & Receipt Records"}
          icon={
            <FaMoneyCheck
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "payment & receipt_records",
    },
  ];

  // const handlePreview = async () => {
  //   const result = await generatePreviewPages(sampleChitData);
  //   if (result.success) {
  //     setPreviewPages(result.pages); // Store in state
  //     setShowPreview(true);
  //   } else {
  //     console.error("Error:", result.error);
  //   }
  // };
  // const handlePassBookReceipt = async (receiptData) => {
  //   setIsGenerating(true);
  //   try {
  //     const result = await passbookReceiptPDF(receiptData);
  //     if (result.success) {
  //       Helpers.notifySuccess(`PDF generated successfully: ${result.filename}`);
  //     } else {
  //       Helpers.notifyError(`Error generating PDF: ${result.error}`);
  //     }
  //   } catch (error) {
  //     Helpers.notifyError(`Error: ${error.message}`);
  //   } finally {
  //     setIsGenerating(false);
  //     setModalOpen(false);
  //   }
  // };
  // const handleDownloadLedger = async () => {
  //   setIsGenerating(true);
  //   try {
  //     const result = await collectionReceiptPDF(sampleChitData);
  //     if (result.success) {
  //       Helpers.notifySuccess(`PDF generated successfully: ${result.filename}`);
  //     } else {
  //       Helpers.notifyError(`Error generating PDF: ${result.error}`);
  //     }
  //   } catch (error) {
  //     Helpers.notifyError(`Error: ${error.message}`);
  //   } finally {
  //     setIsGenerating(false);
  //     setModalOpen(false);
  //   }
  // };

  const handlePreview = async (receiptData, options = {}) => {
    setIsGenerating(true);
    try {
      const result = await collectionReceiptPDF(receiptData, {
        ...options,
        returnBlob: true,
      });

      if (result.success && result.blob) {
        const blobUrl = URL.createObjectURL(result.blob);
        setPreviewPages([blobUrl]);
        setShowPreview(true);
      } else {
        Helpers.notifyError(`Preview error: ${result.error}`);
      }
    } catch (error) {
      Helpers.notifyError(`Error: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  // const handleFutureCloseSummary = async () => {
  //   const result = await generateFutureClosedGroupSummaryPDF(
  //     SummaryreportData,
  //     {
  //       showMonthTotals: true,
  //       dateName: "Starting Date",
  //       title: "Future Closed Group Summary Report",
  //     }
  //   );
  //   if (result.success) {
  //     console.log("PDF generated:", result.filename);
  //   } else {
  //     console.error("Error:", result.error);
  //   }
  // };

  const handleCollectReceipt = async (receiptData, options = {}) => {
    setIsGenerating(true);
    try {
      const result = await collectionReceiptPDF(receiptData, options);
      if (result.success) {
        Helpers.notifySuccess(`PDF generated successfully`);
      } else {
        Helpers.notifyError(`Error generating PDF: ${result.error}`);
      }
    } catch (error) {
      Helpers.notifyError(`Error: ${error.message}`);
    } finally {
      setIsGenerating(false);
      setModalOpen(false);
    }
  };

  const lotList = application?.data
    ?.filter((item) => {
      return (
        item.chit_id === filterState.filteredall &&
        item.app_status === "Final Level Approved" &&
        item.lot_no !== "MFC-00" &&
        (headOffice || item.branch === branch)
      );
    })
    ?.map((item, index) => ({
      id: index + 1,
      name: `${item.lot_no} (${item.full_name})`,
    }));

  const sortedData = lotList?.sort((a, b) => {
    const numA = Number(a.name.match(/MFC-(\d+)/)?.[1] || 0);
    const numB = Number(b.name.match(/MFC-(\d+)/)?.[1] || 0);

    return numA - numB;
  });

  const handleResets = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
      branchFilter: headOffice ? "" : branch,
      dropdownFilter: "",
      receiptFilter: "", // was missing
    });
    setReceiptInput("");
    setDateRange({ startDate: null, endDate: null });
    setDraftFilters({
      dropdownFilter: "",
      branchFilter: headOffice ? "" : branch,
    });
    setDraftDateRange({ startDate: null, endDate: null });
    setCurrentPage(1);
  };

  return (
    <div className="scroll-to-top" ref={gridRef}>
      {isGenerating && <Loader />}
      <Card
        sx={{
          background: background_color,
          padding: "12px",
          backdropFilter: "blur(10px)",
        }}
      >
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box>
            {!PaidShowForm && (
              <Box>
                <TabComponent
                  data={tableHeading}
                  setSelected={setSelected}
                  selected={selected}
                />
                <Grid
                  container
                  spacing={2}
                  p={1}
                  sx={{
                    display: "flex",
                    alignItems: "flex-end", // aligns inputs+buttons on the same baseline
                    gap: "1rem",
                  }}
                >
                  <Grid item xl={3} lg={3} md={3} sm={5.5} xs={12}>
                    <DropDown
                      isLabel
                      label="Chit Id"
                      isSearch
                      data={sortedChit}
                      value={filterState.filteredall}
                      onChange={handleAll}
                    />
                  </Grid>

                  <Grid item xl={3} lg={3} md={3} sm={5.5} xs={12}>
                    <DropDown
                      isLabel
                      isSearch
                      label={"Member Name"}
                      data={sortedData}
                      placeholder="Search Lot No"
                      value={filterState.searchFilter.toUpperCase()}
                      onChange={handleSearch}
                    />
                  </Grid>

                  <Grid item xl={3} lg={3} md={3} sm={5.5} xs={12}>
                    <InputComponent
                      prefix={"MFC-RCPT-"}
                      placeholder="Enter Receipt No"
                      isLabel
                      label={"Receipt No"}
                      size={"small"}
                      name="receiptFilter"
                      value={receiptInput}
                      onChange={handleReceiptInputChange}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          handleEnter();
                        }
                      }}
                    />
                  </Grid>
                  <Grid
                    item
                    xl={2}
                    lg={2}
                    md={2}
                    sm={4}
                    xs={6}
                    sx={{
                      display: "flex",
                      gap: "1rem",
                    }}
                  >
                    <TouchButton
                      text={"Enter"}
                      onClick={handleEnter}
                      fullWidth
                    />
                    <TouchButton
                      error
                      text={"Reset"}
                      onClick={handleReset}
                      fullWidth
                    />
                  </Grid>
                  {headOffice && (
                    <Grid item xl={1.6} lg={1.8} md={3} sm={6} xs={6}>
                      <TouchButton
                        text={"Advance Filters"}
                        onClick={() => setFilterPopupOpen(true)}
                        fullWidth
                      />
                    </Grid>
                  )}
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
                        {[0, 1, 2].includes(selected) && (
                          <Grid item xs={12}>
                            <DropDown
                              isLabel
                              label={"Status"}
                              data={statusList}
                              value={Helpers.transformString(
                                draftFilters.dropdownFilter,
                              )}
                              onChange={handleDraftDropdown}
                            />
                          </Grid>
                        )}

                        {headOffice && (
                          <Grid item xs={12}>
                            <DropDown
                              isLabel
                              label="Branch"
                              isSearch
                              data={branchList}
                              value={draftFilters.branchFilter}
                              onChange={handleDraftBranch}
                            />
                          </Grid>
                        )}

                        {[0, 1, 2].includes(selected) && (
                          <Grid item xs={12}>
                            <DateComponent
                              isRangeFilter={true}
                              startDate={draftDateRange.startDate}
                              endDate={draftDateRange.endDate}
                              onRangeChange={handleDraftRangeChange}
                              startDateLabel="From Date"
                              endDateLabel="To Date"
                            />
                            {dateRangeError && (
                              <span
                                style={{
                                  color: "#f44336",
                                  fontSize: "13px",
                                  fontWeight: 600,
                                  marginLeft: 10,
                                }}
                              >
                                {dateRangeError}
                              </span>
                            )}
                          </Grid>
                        )}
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
                          onClick={() => {
                            handleResets();
                            // setFilterPopupOpen(false);
                          }}
                        />
                        <TouchButton
                          success
                          text={"Submit"}
                          onClick={() => {
                            handleSubmit();
                            // setFilterPopupOpen(false);
                          }}
                        />
                      </Box>
                    </Card>
                  </Dialog>
                </Grid>
                <TableComponent
                  heading={
                    selected === 0
                      ? app_transfer_head
                      : selected === 1
                        ? app_transfer_head
                        : selected === 2
                          ? app_subscribe_head
                          : selected === 3
                            ? app_charges_head
                            : selected === 4
                              ? app_brs_head
                              : app_indivual_charges_head
                  }
                  rows={filteredData}
                  openModal={true}
                  loading={loading}
                  sort={"desc"}
                  selectedData={
                    [0, 1, 2].includes(selected)
                      ? openApplicationModel
                      : [3, 5].includes(selected)
                        ? openPaymentCharge
                        : openBRSCharge
                  }
                  {...([0, 1, 2].includes(selected) && {
                    isPagination: true,
                    activePage: currentPage,
                    limit: rowsPerPage,
                    pageCount: totalPages,
                    handlePaginationPageChange: onPageChange,
                    handlePaginationRowsPerPageChange: handleRowsPerPage,
                  })}
                  {...(![0, 1, 2].includes(selected) && {
                    isPagination: false,
                    getTotalPage: handleCurrentPage,
                    getTotalRowPage: handleCurrentRowPage,
                    onPageChange: handlePageChange,
                    onRowsPerPageChange: handleRowsPerPageChange,
                    initialCurrentPage: currentPage,
                    initialRowsPerPage: rowsPerPage,
                  })}
                />
              </Box>
            )}
            {PaidShowForm && (
              <Box p={3}>
                <Button
                  variant="outlined"
                  startIcon={<IoIosArrowBack />}
                  sx={{
                    borderColor: "white",
                    color: "white",
                    "&:hover": {
                      borderColor: "white",
                    },
                  }}
                  onClick={() => {
                    setPaidShowForm(false);
                  }}
                >
                  Back
                </Button>
                <ApplicationForm
                  data={arr}
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  modalForm
                  back={backwardModal}
                  setShowForm={setPaidShowForm}
                  onPrint={handleCollectReceipt}
                  onPreview={handlePreview}
                  getInstallment={installment?.installments}
                  getSingleApplicant={installment?.application?.[0]}
                  rocNo={rocNumber}
                  bankingList={bankList}
                  setShowPreview={setShowPreview}
                  setPreviewPages={setPreviewPages}
                  previewPages={previewPages}
                  showPreview={showPreview}
                  onSaveSuccess={() =>
                    fetchData(currentPage, rowsPerPage, selected)
                  }
                />
              </Box>
            )}
          </Box>
        </Grid>
      </Card>
      <Box>
        <ModalComponent
          selectedProp="collectionEditCretion"
          title={"Collection Edit Modal"}
          open={modelCreation}
          onClose={() => setModelCreation(false)}
          width={"650px"}
          height={"280px"}
          selectedData={selectedRowData}
          setShowPreview={backwardModal}
          previewPages={previewPages}
          dropDownData={[local.checkStatus, modalType]}
          onUpdated={handleCollectionUpdated}
        />
      </Box>
      {/* <ModalComponent
        open={modalOpen}
        key={`${modalType}-${modalOpen}`}
        selectedData={selectedRowData}
        onClose={closeModal}
        rocNum={rocNumber}
        selectedProp={
          modalType === "payment_track"
            ? "paymentTrack"
            : modalType === "paymentCharge"
              ? "paymentChargeCreation"
              : modalType === "BRSCharge"
                ? "BRSChargeCreation"
                : ""
        }
        title={
          modalType === "payment_track" ? (
            "Payment Track"
          ) : modalType === "paymentCharge" ? (
            <Box
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              gap={1}
            >
              <span style={{ textAlign: "center", marginLeft: "170px" }}>
                Administrative Charges
              </span>
              <IconButton
                onClick={handleModalOpen}
                size="small"
                title={"Edit Payment Charges"}
                sx={{
                  color: "#e5e5e5",
                  fontSize: 16,
                  width: 30,
                  height: 30,
                  border: "1px solid rgba(255,255,255,0.25)",
                  borderRadius: "6px",
                  "&:hover": {
                    background: "rgba(255,255,255,0.12)",
                  },
                }}
              >
                ✎
              </IconButton>
            </Box>
          ) : modalType === "BRSCharge" ? (
            <Box
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              gap={1}
            >
              <span style={{ textAlign: "center", marginLeft: "210px" }}>
                BRS Charges
              </span>
              <IconButton
                onClick={handleModalOpen}
                size="small"
                title={"Edit BRS Charges"}
                sx={{
                  color: "#e5e5e5",
                  fontSize: 16,
                  width: 30,
                  height: 30,
                  border: "1px solid rgba(255,255,255,0.25)",
                  borderRadius: "6px",
                  "&:hover": {
                    background: "rgba(255,255,255,0.12)",
                  },
                }}
              >
                ✎
              </IconButton>
            </Box>
          ) : (
            ""
          )
        }
        width={"600px"}
        applications={application?.data}
        onPrint={handleCollectReceipt}
        onPreview={handlePreview}
        setShowPreview={setShowPreview}
        previewPages={previewPages}
        dropDownData={[local.checkStatus]}
      /> */}
      <ModalComponent
        open={modalOpen}
        key={`${modalType}-${modalOpen}`}
        selectedData={selectedRowData}
        onClose={closeModal}
        rocNum={rocNumber}
        selectedProp={
          modalType === "payment_track"
            ? "paymentTrack"
            : modalType === "paymentCharge"
              ? "paymentChargeCreation"
              : modalType === "BRSCharge"
                ? "BRSChargeCreation"
                : ""
        }
        title={
          modalType === "payment_track"
            ? "Payment Track"
            : modalType === "paymentCharge"
              ? "Administrative Charges"
              : modalType === "BRSCharge"
                ? "BRS Charges"
                : ""
        }
        width={"600px"}
        applications={application?.data}
        onPrint={handleCollectReceipt}
        onPreview={handlePreview}
        setShowPreview={setShowPreview}
        previewPages={previewPages}
        dropDownData={[local.checkStatus]}
        onEdit={handleModalOpen}
      />
      {showPreview && previewPages.length > 0 && (
        <Dialog
          open={showPreview}
          onClose={() => {
            previewPages.forEach((url) => URL.revokeObjectURL(url));
            setPreviewPages([]);
            setShowPreview(false);
          }}
          fullWidth
          PaperProps={{
            sx: { overflow: "hidden" },
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px 16px",
              background: "#1a2e5a",
            }}
          >
            <span style={{ color: "white", fontWeight: 600, fontSize: 16 }}>
              Receipt Preview
            </span>
            <Button
              variant="outlined"
              size="small"
              sx={{ color: "white", borderColor: "white" }}
              onClick={() => {
                previewPages.forEach((url) => URL.revokeObjectURL(url));
                setPreviewPages([]);
                setShowPreview(false);
              }}
            >
              Close
            </Button>
          </Box>
          <Box sx={{ height: "85vh", overflow: "hidden" }}>
            {previewPages[0] && (
              <iframe
                src={previewPages[0]}
                width="100%"
                height="100%"
                title="PDF Preview"
                style={{ border: "none" }}
              />
            )}
          </Box>
        </Dialog>
      )}
    </div>
  );
}
