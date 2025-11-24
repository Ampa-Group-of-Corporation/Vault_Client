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
const tableHeading = [
  { id: 1, name: "All" },
  { id: 2, name: "Application/Transfer" },
  { id: 3, name: "Subscription Fees" },
  { id: 4, name: "Payment Charges" },
  { id: 5, name: "BRS" },
  { id: 6, name: "Individual Charges" },
  { id: 7, name: "Grouped-Cheque" },
];
const canvasserList = [
  {
    id: 1,
    head: "branch",
    transform: (e, i) => {
      return i + 1;
    },
    change: () => "S.No",
  },
  { id: 2, head: "branch" },
  { id: 3, head: "message" },
  { id: 4, head: "canvasser_name" },
  { id: 5, head: "document_file" },
  {
    id: 6,
    head: "date",
    transform: (e) => {
      return moment(e).format("DD-MM-YYYY");
    },
  },
];

const bouncedReason = [
  { id: 1, name: "Signature Different" },
  { id: 2, name: "Fund Insufficient" },
  { id: 3, name: "Kindly Contact Drawer/Bank" },
  { id: 4, name: "Others" },
];
export default function Dues() {
  const [DueShowForm, setDueShowForm] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [installment, setIntallment] = useState([]);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [chitIds, setChitIds] = useState();
  const [selected, setSelected] = useState(0);
  const [selectBulk, setSelectedBulk] = useState(false);
  const [isWinnered, setIsWinner] = useState();
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);

  const cookies = new Cookies();
  const BankDetails = useSelector((state) =>
    getResourceCode(state, "getAllBankDetails")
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

  const getAllChits = useSelector(
    (state) => state.resource.globalStore.getAllChits
  );
  const getAllUnpaid = useSelector(
    (state) => state.resource.globalStore.getAllUnpaidDues
  );
  const application = useSelector(
    (state) => state.resource.globalStore.getAllApplications
  );

  const paymentCharges = useSelector((state) =>
    getResourceCode(state, "getAllPaymentCharges")
  );
  const individualCharge = useSelector((state) =>
    getResourceCode(state, "getAllIndividualCharges")
  );

  const getAllCheques = useSelector((state) =>
    getResourceCode(state, "getAllChequePayments")
  );

  const getAllCombineCheque = useSelector(
    (state) => state.resource.globalStore.getAllCombinecheque
  );

  const getAllBranch = useSelector(
    (state) => state.resource.globalStore.getAllBranches
  );

  const dispatch = useDispatch();
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
  });

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
    }));
  };
  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      searchFilter: searchValue.toLowerCase(),
    }));
  };

  const getInstaments = async (applicant_id) => {
    if (!applicant_id) return;
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getInstallmentsById",
          params: {
            applicant_id: applicant_id,
          },
        })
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
      dispatch(fetchDynamicResource({ resourceType: "getAllBankDetails" }));
    }
  }, [dispatch, BankDetails]);

  const branch = cookies.get("branch");
  const filterBank =
    BankDetails?.data?.filter((e) => e.branch === branch) || [];

  const bankList = filterBank?.map((item, i) => ({
    id: `${i + 1}`,
    name: `${item.deposit_bank_name}`,
  }));

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setDueShowForm(true);
    if (rowData?.applicant_id) {
      getInstaments(rowData.applicant_id);
    }
    const isWinner = application?.find(
      (app) => app.applicant_id === rowData?.applicant_id
    )?.is_auction_winner;
    setIsWinner(isWinner);
    setSelectedBulk(false);
  };

  useEffect(() => {
    if (!application) {
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, application]);

  useEffect(() => {
    if (!getAllUnpaid) {
      dispatch(fetchDynamicResource({ resourceType: "getAllUnpaidDues" }));
    }
  }, [dispatch, getAllUnpaid]);

  useEffect(() => {
    if (!getAllCombineCheque) {
      dispatch(fetchDynamicResource({ resourceType: "getAllCombinecheque" }));
    }
  }, [dispatch, getAllCombineCheque]);

  useEffect(() => {
    if (!paymentCharges) {
      dispatch(fetchDynamicResource({ resourceType: "getAllPaymentCharges" }));
    }
  }, [dispatch, paymentCharges]);

  useEffect(() => {
    if (!individualCharge) {
      dispatch(
        fetchDynamicResource({ resourceType: "getAllIndividualCharges" })
      );
    }
  }, [dispatch, individualCharge]);

  useEffect(() => {
    if (!getAllCheques) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChequePayments" }));
    }
  }, [dispatch, getAllCheques]);

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getAllBranch]);

  // const commonHead = [
  //   {
  //     id: 1,
  //     head: "id",
  //     change: () => (
  //       <div onClick={(event) => event.stopPropagation()}>
  //         <Checkbox
  //           sx={{ color: "white" }}
  //           onChange={toggleSelectionAll}
  //           checked={
  //             selectedIds.length === filteredIds.length &&
  //             filteredIds.length > 0
  //           }
  //         />
  //         <span>S.No</span>
  //       </div>
  //     ),
  //     transform: (value, index) => {
  //       const serialNo = (currentPage - 1) * currentRowPage + index + 1;
  //       return (
  //         <div onClick={(event) => event.stopPropagation()}>
  //           <Checkbox
  //             sx={{ color: "white" }}
  //             onChange={() => toggleSelection(value)}
  //             checked={selectedIds.includes(value)}
  //           />
  //           <span>{serialNo}</span>
  //         </div>
  //       );
  //     },
  //   },
  //   { id: 2, head: "branch" },
  //   { id: 3, head: "chit_id" },
  //   { id: 4, head: "lot_no" },
  //   { id: 5, head: "full_name", change: () => "Member Name" },
  // ];

  const getCommonHead = (withCheckbox = true) => {
    const base = [
      { id: 2, head: "branch" },
      { id: 3, head: "chit_id" },
      { id: 4, head: "lot_no" },
      { id: 5, head: "full_name", change: () => "Member Name" },
    ];

    if (!withCheckbox) return base;

    return [
      {
        id: 1,
        head: "S.No",
        change: () => (
          <div onClick={(event) => event.stopPropagation()}>
            <Checkbox
              sx={{ color: "white" }}
              onChange={toggleSelectionAll}
              checked={
                selectedIds.length === filteredIds.length &&
                filteredIds.length > 0
              }
            />
            <span>Select</span>
          </div>
        ),
        transform: (value) => (
          <div onClick={(event) => event.stopPropagation()}>
            <Checkbox
              sx={{ color: "white" }}
              onChange={() => toggleSelection(value)}
              checked={selectedIds.includes(value)}
            />
          </div>
        ),
      },
      ...base,
    ];
  };

  const app_transfer_head = [
    ...getCommonHead(false),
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
    ...getCommonHead(true),
    { id: 6, head: "ins_no" },
    {
      id: 8,
      head: "ins_actual_due",
      change: () => "Ins Due",
      transform: (e) => {
        return Helpers.priceFormate(e);
      },
    },
  ];

  const commonCharges = [
    { id: 1, head: "receipt_no" },
    { id: 2, head: "chit_id" },
    { id: 3, head: "lot_no" },
    { id: 4, head: "applicant_id" },
    { id: 5, head: "amount_type" },
    { id: 6, head: "charge_type" },
  ];
  const app_charges_head = [
    ...commonCharges,
    {
      id: 7,
      head: "charge_values",
      transform: (e) => {
        const totalAmount = JSON.parse(e);
        return totalAmount?.total_amt;
      },
      change: () => {
        return "Total Amount";
      },
    },
    {
      id: 8,
      head: "payment_charge_status",
    },
  ];
  const app_brs_head = [
    { id: 2, head: "receipt_no" },
    { id: 3, head: "chit_id" },
    { id: 4, head: "lot_no" },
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
  const app_indivual_charges_head = [
    ...commonCharges,
    { id: 1, head: "indiv_charge_status", change: () => "Charge Status" },
  ];

  const basePaidinstallments = getAllUnpaid?.installments || [];
  const paymentChargeList =
    paymentCharges?.data?.filter(
      (item) => item.is_payment_charge_paid === false
    ) || [];
  const individualChargeList =
    individualCharge?.data?.filter(
      (item) => item.is_indiv_charge_paid === false
    ) || [];

  const isSubscription = (item) =>
    item.amount_type === "monthly_subscription" && item.ins_no !== 0;

  const isChequeOrNEFT = (item) =>
    item.mode_of_payment === "Cheque" || item.mode_of_payment === "NEFT";

  const filterBySearch = (data) =>
    data?.filter((e) => {
      const chitMatch = filterState.filteredall
        ? e.chit_id
            ?.toLowerCase()
            .includes(filterState.filteredall.toLowerCase())
        : true;
      const nameMatch = filterState.searchFilter
        ? e.full_name
            ?.toLowerCase()
            .includes(filterState.searchFilter.toLowerCase())
        : true;

      return chitMatch && nameMatch;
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
  const filteredData = (() => {
    switch (selected) {
      case 0:
        return filterBySearch(basePaidinstallments); // All
      case 1:
        return filterBySearch(
          basePaidinstallments.filter((item) => item.ins_no === 0)
        ); //Application Transfer
      case 2:
        return filterBySearch(
          basePaidinstallments.filter((item) => item.ins_no !== 0)
        ); // Subscription
      case 3:
        return filterBySearch(paymentCharges?.data); // Payment Charges
      case 4:
        return filterBySearch(
          allChequesList?.filter(
            (item) => item.payment_type.cheque_status === "Bounced"
          )
        ); // BRS
      case 5:
        return filterBySearch(individualCharge?.data); // individualCharges
      case 6:
        return getAllCombineCheque?.data;
      default:
        return [];
    }
  })();

  const filteredIds = filteredData?.map((item) => item.id) || [];

  const updateChitIds = (selectedIds) => {
    const selectedFilteredData = basePaidinstallments?.filter((item) =>
      selectedIds.includes(item.id)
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
    selectedIds?.includes(item.id)
  );

  const handleConvert = () => {
    setSelectedRowData(getapplicantids);
    const allSame = getapplicantids?.every(
      (item) => item.applicant_id === getapplicantids[0]?.applicant_id
    );
    if (!allSame) {
      Helpers.notifyError("Selected rows must have the same Applicant ID");
      return;
    }
    setDueShowForm(true);
    setSelectedBulk(true);
  };

  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
    });
    setSelectedIds([]);
    setChitIds([]);
  };

  // const openTransferModal = () => {
  //   setModalType("charges & discount");
  //   setModalOpen(true);
  // };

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
    {
      icon: (
        <TooltipHover
          title={"Records"}
          icon={
            <MdFollowTheSigns
              size={hoverIndex === 4 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "records",
    },
  ];

  const calculateExcessAmount = (chit_id, installment) => {
    if (!chit_id || !installment || !installment.length) return 0;
    const getInsTotal = Helpers.convertValue(chit_id);
    const paidDueTotal = installment.reduce(
      (acc, item) => (item.ins_paid === "paid" ? acc + item.ins_due : acc),
      0
    );
    return Math.round(getInsTotal - paidDueTotal);
  };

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

  return (
    <div>
      {isGenerating && <Loader />}
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box>
            {!DueShowForm && (
              <Box>
                <TabComponent data={tableHeading} setSelected={setSelected} />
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
                  <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                    <SearchComponent
                      isLabel
                      labelSearch={"User Name"}
                      placeholder="Search Username"
                      value={filterState.searchFilter}
                      onChange={handleSearch}
                    />
                  </Grid>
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
                        text={"Add Groped Chit"}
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
                      : canvasserList
                  }
                  rows={filteredData}
                  openModal={true}
                  loading={loading}
                  getTotalPage={handleCurrentPage}
                  getTotalRowPage={handleCurrentRowPage}
                  onPageChange={handlePageChange}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  initialCurrentPage={currentPage}
                  initialRowsPerPage={rowsPerPage}
                  // getTotalPage={setPageion}
                  selectedData={
                    [0, 1, 2].includes(selected)
                      ? openApplicationModel
                      : [3, 5].includes(selected)
                      ? openPaymentCharge
                      : selected === 4
                      ? openBRSCharge
                      : openGroupChits
                  }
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
                  isWinner={isWinnered ? "Winner" : "Not Winner"}
                  bankingList={bankList}
                  excessAmount={installment?.excess_amount}
                  setShowForm={setDueShowForm}
                />
              </Box>
            )}
          </Box>
        </Grid>
      </Card>
      <ModalComponent
        open={modalOpen}
        selectedData={selectedRowData}
        onClose={closeModal}
        onPrint={handleCollectReceipt}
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
        applications={application}
        dropDownData={[local.checkStatus, getAllBranch, bouncedReason]}
      />
    </div>
  );
}
