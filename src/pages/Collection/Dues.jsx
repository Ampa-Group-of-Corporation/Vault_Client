import { Box, Button, Card, Checkbox, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useMemo, useRef, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { FaRegListAlt } from "react-icons/fa";
import { MdFollowTheSigns } from "react-icons/md";
import { BsCollectionFill } from "react-icons/bs";
import ModalComponent from "../../components/ModalComponent";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getGlobalStoreData,
  getResourceCode,
} from "../../redux/resourceSlice";
import { IoIosArrowBack } from "react-icons/io";
import Helpers from "../../utills/Helpers";
import local from "../../utills/LocalDatabase";
import TouchButton from "../../components/Buttons/TouchButton";
import TooltipHover from "../../utills/Tooltip";
import TabComponent from "../../components/Tabs/TabComponent";
import Cookies from "universal-cookie";
import moment from "moment";
import { collectionReceiptPDF } from "../../utills/templates/collectionAmountReceipt";
import { toast } from "react-toastify";
import InputComponent from "../../components/InputComponent";
const tableHeading = [
  { id: 1, name: "All" },
  { id: 2, name: "Application/Transfer" },
  { id: 3, name: "Subscription Fees" },
  { id: 4, name: "Payment Charges" },
  { id: 5, name: "BRS" },
  { id: 6, name: "Individual Charges" },
  { id: 7, name: "Grouped-Cheque" },
];

export default function Dues() {
  const [DueShowForm, setDueShowForm] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [installment, setIntallment] = useState([]);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [chitIds, setChitIds] = useState();
  const STORAGE_KEY = "tab-selected-value";
  const [selected, setSelected] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved !== null ? Number(saved) : 0;
  });
  const [selectBulk, setSelectedBulk] = useState(false);
  const [isWinnered, setIsWinner] = useState("");
  const [isDivident, setIsDivident] = useState(false);
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewPages, setPreviewPages] = useState([]);
  const [showPreview, setShowPreview] = useState(false);
  const gridRef = useRef(null);
  const cookies = new Cookies();
  const branch = cookies.get("branch");
  const BankDetails = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );

  const getGroup = useSelector((state) => getResourceCode(state, "getGroups"));
  const [rocNumber, getRocNumber] = useState({
    roc_no: "",
    branch: "",
  });
  const getAllChits = useSelector(
    (state) => state.resource.globalStore.getAllChits,
  );
  const [getUnPaids, setGetUnpaids] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  // const application = useSelector(
  //   (state) => state.resource.globalStore.getAllApplications,
  // );

  const application = useSelector((state) =>
    getResourceCode(state, "getAllApplications"),
  );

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

  const getAllCombineCheque = useSelector(
    (state) => state.resource.globalStore.getAllCombinecheque,
  );

  const getAllBranch = useSelector(
    (state) => state.resource.globalStore.getAllBranches,
  );

  const dispatch = useDispatch();
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
    branchFilter: "",
  });

  const removeName = (str) => str?.split("(")[0]?.trim();

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      searchFilter: "",
      branchFilter: headOffice ? "" : branch,
      filteredall: chitId,
    }));
  };

  const handleBranch = (e) => {
    const branch = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      branchFilter: branch,
    }));
  };

  const headOffice = ["mayiladuturai", "head office"].includes(
    branch?.toLowerCase(),
  );

  useEffect(() => {
    setFilterState((prev) => ({
      ...prev,
      branchFilter: headOffice ? "" : branch,
    }));
  }, [branch, headOffice]);

  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      searchFilter: removeName(searchValue.toUpperCase()),
    }));
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(selected));
  }, [selected]);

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
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
    setRowsPerPage(10);
  }, [selected]);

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

  useEffect(() => {
    if (!BankDetails) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, BankDetails]);

  useEffect(() => {
    if (!getGroup) {
      dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
    }
  }, [dispatch, getGroup]);

  const allBankDetails = headOffice
    ? [
        ...new Map(
          BankDetails?.branches
            ?.flatMap((b) => b.bank_details || [])
            .map((item) => [item.bank_account, item]),
        ).values(),
      ]
    : BankDetails?.branches?.find((b) => b.branch === branch)?.bank_details ||
      [];

  const addDefaultDetails = BankDetails?.branches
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

  // const openApplicationModel = async (rowData) => {
  //   setSelectedRowData(rowData);
  //   // if (rowData?.applicant_id) {
  //   //   getInstaments(rowData.applicant_id);
  //   // }
  //   // const lastIns = Number(
  //   //   application?.find((item) => item.applicant_id === rowData.applicant_id)
  //   //     ?.last_ins || 0,
  //   // );

  //   // if (lastIns > 0 && rowData.ins_no === lastIns + 1) {
  //   // } else {
  //   //   const previousInstallment = installment.installments?.find(
  //   //     (item) => item.ins_no === rowData.ins_no - 1,
  //   //   );

  //   //   if (previousInstallment && previousInstallment.ins_paid !== "paid") {
  //   //     toast.error(
  //   //       `${previousInstallment?.member_name || previousInstallment?.full_name}'s Installment ${previousInstallment.ins_no} must be paid first.`,
  //   //     );
  //   //     return;
  //   //   }
  //   // }

  //   if (rowData?.applicant_id) {
  //     getInstaments(rowData.applicant_id);
  //   }

  //   const lastIns = Number(
  //     application?.find((item) => item.applicant_id === rowData.applicant_id)
  //       ?.last_ins || 0,
  //   );
  //   console.log(installments, "installments-=-=-");
  //   // if (!(lastIns > 0 && rowData.ins_no === lastIns + 1)) {
  //   //   const previousInstallment = installments.find(
  //   //     (item) => item.ins_no === rowData.ins_no - 1,
  //   //   );

  //   //   if (previousInstallment && previousInstallment.ins_paid !== "paid") {
  //   //     toast.error(
  //   //       `${previousInstallment.member_name || previousInstallment.full_name}'s Installment ${previousInstallment.ins_no} must be paid first.`,
  //   //     );
  //   //     return;
  //   //   }
  //   // }
  // setDueShowForm(true);
  // getRocNumber((prev) => ({
  //   ...prev,
  //   roc_no: getGroup?.find((item) => item.chit_id === rowData?.chit_id)
  //     ?.rocDetails?.[0]?.registration_no,
  //   branch: application?.find(
  //     (item) =>
  //       item.chit_id === rowData?.chit_id &&
  //       item.applicant_id === rowData.applicant_id,
  //   )?.branch,
  // }));
  // const isWinner = application?.find(
  //   (app) => app.applicant_id === rowData?.applicant_id,
  // )?.is_auction_winner;
  // setIsWinner(isWinner);
  // const filteredSubsuite = application.filter(
  //   (item) =>
  //     item.chit_id === rowData.chit_id &&
  //     item.applicant_id === rowData.applicant_id &&
  //     item.substitute_application,
  // );
  // const dues = filteredSubsuite?.[0]?.installment_dues || [];

  // const selectedDue =
  //   dues
  //     .filter((d) => Number(d.ins_no) !== 0)
  //     .sort((a, b) => Number(a.ins_no) - Number(b.ins_no))[0] || dues[0];

  // const isMatched = Number(selectedDue?.ins_no) === Number(rowData?.ins_no);

  // setIsDivident(isMatched);
  // setSelectedBulk(false);
  // };

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    getInstaments(rowData.applicant_id);
    getRocNumber((prev) => ({
      ...prev,
      roc_no: getGroup?.find((item) => item.chit_id === rowData?.chit_id)
        ?.rocDetails?.[0]?.registration_no,
      branch: application?.find(
        (item) =>
          item.chit_id === rowData?.chit_id &&
          item.applicant_id === rowData.applicant_id,
      )?.branch,
    }));
    const isWinner = application?.find(
      (app) => app.applicant_id === rowData?.applicant_id,
    )?.is_auction_winner;
    setIsWinner(isWinner);
    const filteredSubsuite = application.filter(
      (item) =>
        item.chit_id === rowData.chit_id &&
        item.applicant_id === rowData.applicant_id &&
        item.substitute_application,
    );
    const dues = filteredSubsuite?.[0]?.installment_dues || [];

    const selectedDue =
      dues
        .filter((d) => Number(d.ins_no) !== 0)
        .sort((a, b) => Number(a.ins_no) - Number(b.ins_no))[0] || dues[0];

    const isMatched = Number(selectedDue?.ins_no) === Number(rowData?.ins_no);

    setIsDivident(isMatched);
    setSelectedBulk(false);
  };

  useEffect(() => {
    if (!selectedRowData || !installment?.installments?.length) return;

    const lastIns = Number(
      application?.find(
        (item) => item.applicant_id === selectedRowData.applicant_id,
      )?.last_ins || 0,
    );

    if (!(lastIns > 0 && selectedRowData.ins_no === lastIns + 1)) {
      const previousInstallment = installment.installments.find(
        (item) => item.ins_no === selectedRowData.ins_no - 1,
      );
      if (
        previousInstallment &&
        previousInstallment.ins_paid == "paid" &&
        !previousInstallment?.ins_final_approval
      ) {
        toast.error(
          `Approve Installment ${previousInstallment.ins_no} before collecting the next installment.`,
        );
        return;
      }
      if (previousInstallment && previousInstallment.ins_paid !== "paid") {
        toast.error(
          `${previousInstallment.member_name || previousInstallment.full_name}'s Installment ${previousInstallment.ins_no} must be paid first.`,
        );
        return;
      }
    }

    setDueShowForm(true);
  }, [installment]);

  useEffect(() => {
    if (!application) {
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, application]);

  useEffect(() => {
    if (!getBrancheList) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getBrancheList]);

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getAllBranch]);

  useEffect(() => {
    const resourceMapping = {
      3: ["getAllPaymentCharges"],
      4: ["getAllChequePayments"],
      5: ["getAllIndividualCharges"],
      6: ["getAllCombinecheque"],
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

  const commonHead = [
    { id: 1, head: "branch" },
    { id: 2, head: "chit_id" },
    { id: 3, head: "lot_no" },
    { id: 4, head: "full_name", change: () => "Member Name" },
  ];

  const serialNumberHead = {
    id: 1,
    head: "id",
    change: () => (
      <div onClick={(event) => event.stopPropagation()}>
        <Checkbox
          sx={{ color: "white" }}
          onChange={toggleSelectionAll}
          checked={
            selectedIds.length === filteredIds.length && filteredIds.length > 0
          }
        />
        <span>S.No</span>
      </div>
    ),
    transform: (value, index) => {
      const serialNo = (currentPage - 1) * rowsPerPage + index + 1;
      return (
        <div
          onClick={(event) => event.stopPropagation()}
          style={{ display: "flex", gap: "10px", alignItems: "center" }}
        >
          <Checkbox
            sx={{ color: "white" }}
            onChange={() => toggleSelection(value)}
            checked={selectedIds.includes(value)}
          />
          <span style={{ marginLeft: -10 }}>{serialNo}</span>
        </div>
      );
    },
    noSort: true,
  };

  const latestListHead = [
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

  const latestGroupedCheque = [
    {
      id: 1,
      head: "date",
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

  const app_transfer_head = [
    ...latestListHead,
    ...commonHead,
    { id: 6, head: "ins_no" },
    {
      id: 7,
      head: "ins_due",
      transform: (e) => {
        return Helpers.priceFormate(e);
      },
    },
  ];

  const app_subscribe_head = [
    serialNumberHead,
    ...commonHead,
    { id: 6, head: "ins_no" },
    {
      id: 8,
      head: "ins_due",
      transform: (e) => {
        return Helpers.priceFormate(e);
      },
    },
  ];
  const commonCharges = [
    // ...latestListHead,
    { id: 1, head: "chit_id" },
    { id: 2, head: "branch", transform: (e) => e || "-" },
    { id: 3, head: "lot_no" },
    { id: 4, head: "applicant_id" },
    { id: 5, head: "amount_type" },
    { id: 6, head: "charge_type" },
  ];
  const app_charges_head = [
    ...commonCharges,
    // {
    //   id: 7,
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
      id: 8,
      head: "payment_charge_status",
    },
  ];
  const app_brs_head = [
    ...latestListHead,
    { id: 2, head: "receipt_no" },
    {
      id: 3,
      head: "branch",
      transform: (e) => {
        return e ? e : "-";
      },
    },
    { id: 3, head: "chit_id" },
    { id: 4, head: "lot_no" },
    { id: 5, head: "full_name", change: () => "Member Name" },
    {
      id: 6,
      head: "cheque-trans_no",
      transform: (e) => {
        return e;
      },
      change: () => "Cheque Number",
    },
    {
      id: 7,
      head: "cheque-trans_date",
      transform: (e) => moment(e).format("DD-MM-YYYY"),
      change: () => "Cheque Date",
    },
    {
      id: 8,
      head: "deposit_bank",
    },
    {
      id: 9,
      head: "cheque_status",
    },
  ];
  const app_indivual_charges_head = [
    ...commonCharges,
    { id: 1, head: "indiv_charge_status", change: () => "Charge Status" },
  ];

  const groupedChequeHead = [
    ...latestGroupedCheque,
    { id: 1, head: "branch" },
    { id: 2, head: "message" },
    { id: 3, head: "canvasser_name" },
    { id: 4, head: "document_file" },
    {
      id: 5,
      head: "date",
      transform: (e) => {
        return moment(e).format("DD-MM-YYYY");
      },
    },
  ];

  const fetchData = async (page, limit, selected) => {
    try {
      const chitNo = filterState.filteredall;
      const lotNo = filterState.searchFilter;
      const branch = filterState.branchFilter;

      const query = new URLSearchParams();
      query.append("page", page);
      query.append("limit", limit);
      if (chitNo) query.append("chit_id", chitNo);
      if (lotNo) query.append("lot_no", lotNo);
      if (branch) query.append("branch", branch);
      if (selected === 1) query.append("feeType", "applicantFees");
      if (selected === 2) query.append("feeType", "subscriptionFees");

      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAllUnpaidDues?${query.toString()}`,
        }),
      );

      const data = response?.payload?.data;
      const installments = data?.installments ?? [];
      setGetUnpaids(installments);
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
      branch: filterState.branchFilter,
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
    filterState.branchFilter,
    selected,
  ]);

  const basePaidinstallments = getUnPaids || [];

  const result = application?.flatMap((app) => {
    if (app.last_ins === null || app.last_ins === undefined) {
      return basePaidinstallments?.filter(
        (item) => item.applicant_id === app.applicant_id,
      );
    }
    return basePaidinstallments?.filter(
      (item) =>
        item.applicant_id === app.applicant_id &&
        Number(item.ins_no) > Number(app.last_ins),
    );
  });

  const filterBySearch = (data) =>
    data?.filter((e) => {
      const chitMatch = filterState.filteredall
        ? e.chit_id
            ?.toLowerCase()
            .includes(filterState.filteredall.toLowerCase())
        : true;
      const branchMatch = filterState.branchFilter
        ? e.branch
            ?.toLowerCase()
            .includes(filterState.branchFilter.toLowerCase())
        : true;
      const nameMatch = filterState.searchFilter
        ? e.lot_no
            ?.toLowerCase()
            .includes(filterState.searchFilter.toLowerCase())
        : true;
      return chitMatch && nameMatch && branchMatch;
    });

  useEffect(() => {
    setDueShowForm(false);
  }, [selected]);

  const {
    individuals = [],
    installments = [],
    payments = [],
  } = getAllCheques?.data || {};
  const allChequesList = [...individuals, ...installments, ...payments];
  const filteredCheques = getAllCheques?.data?.brs?.filter(
    (item) => item.cheque_status === "Bounced",
  );
  const filteredWithBranch = headOffice
    ? filteredCheques
    : filteredCheques?.filter((item) => item.branch === branch);
  const createPayments = (paymentCharges?.data ?? [])?.flatMap((item) => {
    const rows = [];

    if (item?.incidental_charge_value) {
      const incidental = item.incidental_charge_value;

      if (incidental?.is_payment_charge_paid !== true) {
        rows.push({
          ...item,
          charge_type: incidental?.charge_type,
          incidental_charge_value: incidental,
          property_advocate_charge_value: null,
          payment_charge_status:
            item?.incidental_charge_value?.payment_charge_status,
        });
      }
    }

    if (item?.property_advocate_charge_value) {
      const advocate = item.property_advocate_charge_value;

      if (advocate?.is_payment_charge_paid !== true) {
        rows.push({
          ...item,
          charge_type: advocate?.charge_type,
          property_advocate_charge_value: advocate,
          incidental_charge_value: null,
          payment_charge_status:
            item?.property_advocate_charge_value?.payment_charge_status,
        });
      }
    }

    return rows;
  });
  const createIndividualCharges = individualCharge?.data?.filter(
    (item) =>
      item.indiv_charge_status === "Notice Charge Created" ||
      item.indiv_charge_status === "Suit Charge Created",
  );

  const filteredIndividualCharge = headOffice
    ? createIndividualCharges
    : createIndividualCharges?.filter((item) => item.branch === branch);

  const incidentalData = createPayments
    ?.filter((item) => item?.incidental_charge_value)
    ?.map((item) => ({
      ...item,
      charge_type: "Incidental Charges",
      branch: item.incidental_charge_value.branch,
    }));

  const advocateData = createPayments
    ?.filter((item) => item?.property_advocate_charge_value)
    ?.map((item) => ({
      ...item,
      charge_type: "Property Advocate Charges",
      branch: item.property_advocate_charge_value.branch,
    }));

  const paymentChargeList = [...incidentalData, ...advocateData];

  const filteredPaymentChargeList = headOffice
    ? paymentChargeList
    : paymentChargeList.filter((item) => item.branch === branch);

  const filteredCombineCheque = headOffice
    ? getAllCombineCheque?.data
    : getAllCombineCheque?.data?.filter((item) => item.branch === branch);

  const filteredData = (() => {
    switch (selected) {
      case 0:
        return filterBySearch(basePaidinstallments); // All
      case 1:
        return filterBySearch(
          basePaidinstallments?.filter((item) => item.ins_no === 0),
        ); //Application Transfer
      case 2:
        return filterBySearch(
          basePaidinstallments?.filter((item) => item.ins_no !== 0),
        ); // Subscription
      case 3:
        return filterBySearch(filteredPaymentChargeList);
      case 4:
        return filterBySearch(filteredWithBranch);
      case 5:
        return filterBySearch(createIndividualCharges);
      case 6:
        return filterBySearch(filteredCombineCheque);
      default:
        return [];
    }
  })();

  const filteredIds = filteredData?.map((item) => item.id) || [];

  const updateChitIds = (selectedIds) => {
    const selectedFilteredData = basePaidinstallments?.filter((item) =>
      selectedIds.includes(item.id),
    );
    const applicantIds = selectedFilteredData?.map((item) => item.applicant_id);
    setChitIds(applicantIds || []);
  };

  const toggleSelectionAll = () => {
    if (selectedIds.length === filteredIds.length) {
      setSelectedIds([]);
      setChitIds([]);
    } else {
      setSelectedIds(filteredIds);
      updateChitIds(filteredIds);
    }
  };

  const toggleSelection = (id) => {
    setSelectedIds((prevSelectedIds) => {
      const updatedSelectedIds = prevSelectedIds.includes(id)
        ? prevSelectedIds.filter((selectedId) => selectedId !== id)
        : [...prevSelectedIds, id];

      updateChitIds(updatedSelectedIds);
      return updatedSelectedIds;
    });
  };

  const getapplicantids = filteredData?.filter((item) =>
    selectedIds?.includes(item.id),
  );

  const handleConvert = () => {
    setSelectedRowData(getapplicantids);
    const allSame = getapplicantids?.every(
      (item) => item.applicant_id === getapplicantids[0]?.applicant_id,
    );
    if (!allSame) {
      Helpers.notifyError("Selected rows must have the same Applicant ID");
      return;
    }

    const selectedInsNums = getapplicantids
      .map((i) => i.ins_no)
      .sort((a, b) => a - b);

    const minSelected = Math.min(...selectedInsNums);
    const previousUnpaid = getUnPaids?.find(
      (item) => item.ins_no < minSelected && item.ins_paid !== "paid",
    );

    if (previousUnpaid) {
      toast.error(`Installment ${previousUnpaid.ins_no} must be paid first`);
      return;
    }

    let missingUnpaid = null;

    for (let i = 0; i < selectedInsNums.length - 1; i++) {
      const start = selectedInsNums[i];
      const end = selectedInsNums[i + 1];

      for (let num = start + 1; num < end; num++) {
        const found = getUnPaids?.find((item) => item.ins_no === num);

        if (found && found.ins_paid !== "paid") {
          missingUnpaid = num;
          break;
        }
      }

      if (missingUnpaid) break;
    }

    if (missingUnpaid) {
      toast.error(`Installment ${missingUnpaid} is not paid`);
      return;
    }

    if (allSame) {
      getInstaments(getapplicantids?.[0]?.applicant_id);
    }

    setDueShowForm(true);
    setSelectedBulk(true);
  };

  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
      branchFilter: headOffice ? "" : branch,
    });
    setSelectedIds([]);
    setChitIds([]);
    // setSelectedRowData([])
  };

  const openPaymentCharge = (rowData) => {
    setSelectedRowData(rowData);
    setModalType("paymentCharge");
    setModalOpen(true);
  };

  const openBRSCharge = (rowData) => {
    setSelectedRowData(rowData);
    setModalType("BRSCharge");
    setModalOpen(true);
  };

  const openGroupChits = (rowData) => {
    setSelectedRowData(rowData);
    setModalType("GroupedChits");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
  };

  const arr = [
    {
      icon: (
        <TooltipHover
          title={"Dues Latest Details"}
          icon={
            <FaRegListAlt
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "dues_latest_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Collection Details"}
          icon={
            <BsCollectionFill
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "collection_details",
    },
  ];

  const lotList = (application || [])
    ?.filter((item) => {
      return (
        item.chit_id === filterState.filteredall &&
        ![
          "Application Removed",
          "Application Transfered",
          "Application Rejected",
          "Application Reconsider",
          "Application Created",
        ].includes(item.app_status) &&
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

  const handleCollectReceipt = async (receiptData, options = {}) => {
    setIsGenerating(true);
    try {
      const result = await collectionReceiptPDF(receiptData, options);
      if (result.success) {
        Helpers.notifySuccess(`PDF generated successfully: ${result.filename}`);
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
            {!DueShowForm && (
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
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  {selected !== 6 && (
                    <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                      <DropDown
                        isLabel
                        label="Chit Id"
                        isSearch
                        data={getAllChits}
                        value={filterState.filteredall}
                        onChange={handleAll}
                      />
                    </Grid>
                  )}
                  {selected !== 6 && (
                    <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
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
                  )}
                  {/* {[0, 1, 2, 6].includes(selected) && ( */}
                  {(headOffice || selected === 6) && (
                    <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                      <DropDown
                        isLabel
                        label="Branch"
                        isSearch
                        data={branchList}
                        value={filterState.branchFilter}
                        onChange={handleBranch}
                      />
                    </Grid>
                  )}
                  {/* )} */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "2rem",
                      marginTop: 5,
                    }}
                  >
                    <TouchButton error text={"Reset"} onClick={handleReset} />
                  </Box>
                  {selected === 6 && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "2rem",
                        marginTop: 5,
                        ml: "auto",
                      }}
                    >
                      <TouchButton
                        success
                        text={"Add Grouped Cheque"}
                        onClick={openGroupChits}
                      />
                    </Box>
                  )}
                  {getapplicantids?.length > 1 && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "2rem",
                        marginTop: 5,
                      }}
                    >
                      <TouchButton
                        text={"Bulk Collect"}
                        onClick={handleConvert}
                      />
                    </Box>
                  )}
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
                              : selected === 5
                                ? app_indivual_charges_head
                                : groupedChequeHead
                  }
                  rows={filteredData}
                  openModal={true}
                  sort={"desc"}
                  loading={loading}
                  selectedData={
                    [0, 1, 2].includes(selected)
                      ? openApplicationModel
                      : [3, 5].includes(selected)
                        ? openPaymentCharge
                        : selected === 4
                          ? openBRSCharge
                          : openGroupChits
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
            {DueShowForm && (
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
                    setDueShowForm(false);
                    // setSelectedIds([]);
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
                  selectBulk={selectBulk}
                  // openTransferModal={openTransferModal}
                  getInstallment={installment?.installments}
                  getSingleApplicant={installment?.application?.[0]}
                  isWinner={isWinnered ? "Winner" : "Not Winner"}
                  bankingList={bankList}
                  excessAmount={installment?.excess_amount}
                  setShowForm={setDueShowForm}
                  onPrint={handleCollectReceipt}
                  onPreview={handlePreview}
                  rocNo={rocNumber}
                  divident={isDivident}
                  onSaveSuccess={() =>
                    fetchData(currentPage, rowsPerPage, selected)
                  }
                />
              </Box>
            )}
          </Box>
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
                <span
                  style={{
                    color: "white",
                    fontWeight: 600,
                    fontSize: 16,
                  }}
                >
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
        </Grid>
      </Card>
      <ModalComponent
        open={modalOpen}
        key={modalOpen ? "open" : "closed"}
        selectedData={selectedRowData}
        onClose={closeModal}
        onPrint={handleCollectReceipt}
        rocNum={rocNumber}
        selectedProp={
          modalType === "paymentCharge"
            ? "paymentChargeCreation"
            : modalType === "BRSCharge"
              ? "BRSChargeCreation"
              : "GroupedChitCreation"
        }
        title={
          modalType === "paymentCharge"
            ? "Administrative Charges"
            : modalType === "BRSCharge"
              ? "BRS Charges"
              : "Grouped Chits"
        }
        width={"600px"}
        height={modalType === "GroupedChits" && "auto"}
        applications={application}
        dropDownData={[local.checkStatus, getAllBranch]}
        bankingList={bankList}
      />
    </div>
  );
}
