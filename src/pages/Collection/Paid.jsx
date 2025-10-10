import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useState } from "react";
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
import moment from "moment";
import Helpers from "../../utills/Helpers";
import { generateReceiptPDF } from "../../utills/templates/individualChargeReceipt";
import { collectionReceiptPDF } from "../../utills/templates/collectionAmountReceipt";
import { passbookReceiptPDF } from "../../utills/templates/passBookReceipt";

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
  { id: 2, name: "installment_approved" },
  { id: 3, name: "first_level_approved" },
  { id: 4, name: "final_level_approved" },
];

const commonHead = [
  { id: 1, head: "receipt_no", change: () => "Receipt No" },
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
  { id: 7, head: "total_ins_due", change: () => "Ins Due" },
  {
    id: 8,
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
  { id: 8, head: "total_ins_due", change: () => "Ins Due" },
  {
    id: 9,
    head: "installments",
    transform: (e) => {
      return Helpers.transformString(e[0]?.ins_approval_status);
    },
    change: () => "Approval Status",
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

const commonCharges = [
  { id: 1, head: "chit_id" },
  { id: 2, head: "lot_no" },
  { id: 3, head: "applicant_id" },
  { id: 4, head: "amount_type" },
  { id: 5, head: "charge_type" },
];
const app_charges_head = [
  ...commonCharges,
  {
    id: 6,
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
    id: 7,
    head: "payment_charge_status",
  },
];

const app_indivual_charges_head = [
  ...commonCharges,
  { id: 6, head: "indiv_charge_status", change: () => "Charge Status" },
];

const bouncedReason = [
  { id: 1, name: "Signature Different" },
  { id: 2, name: "Fund Insufficient" },
  { id: 3, name: "Kindly Contact Drawer/Bank" },
  { id: 4, name: "Others" },
];

export default function Paid() {
  const [PaidShowForm, setPaidShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits")
  );
  const [selected, setSelected] = useState(0);
  const getPaid = useSelector((state) =>
    getResourceCode(state, "getAllPaidInstallments")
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
  // const [devApplication, setDevApplication] = useState(getPaid);

  const dispatch = useDispatch();

  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
    dropdownFilter: "",
  });
  const [isGenerating, setIsGenerating] = useState(false);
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

  const handleDropdown = (e) => {
    const drophValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      dropdownFilter: drophValue.toLowerCase(),
    }));
  };

  useEffect(() => {
    if (!application) {
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, application]);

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

  const basePaidinstallments = getPaid?.collections || [];
  const paymentChargeList =
    paymentCharges?.data?.filter(
      (item) => item.is_payment_charge_paid === true
    ) || [];

  const individualChargeList =
    individualCharge?.data?.filter(
      (item) => item.is_indiv_charge_paid === true
    ) || [];

  const {
    individuals = [],
    installments = [],
    payments = [],
  } = getAllCheques?.data || {};
  const allChequesList = [...individuals, ...installments, ...payments];

  const appTransfer = basePaidinstallments?.filter(
    (item) =>
      item?.installment_range?.min === 0 && item?.installment_range?.max === 0
  );
  const subScribtion = basePaidinstallments?.filter(
    (item) =>
      item?.installment_range?.min !== 0 && item?.installment_range?.max !== 0
  );
  const isSubscription = (item) => item.amount_type === "monthly_subscription";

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

      const dropDownData = filterState.dropdownFilter
        ? e?.installments[0].ins_approval_status?.toLowerCase() ===
          filterState.dropdownFilter.toLowerCase()
        : true;

      return chitMatch && nameMatch && dropDownData;
    });
  const filteredData = (() => {
    switch (selected) {
      case 0:
        return filterBySearch(basePaidinstallments); // All
      case 1:
        return filterBySearch(appTransfer); //Application Transfer
      case 2:
        return filterBySearch(subScribtion); // Subscription
      case 3:
        return filterBySearch(paymentChargeList); // Payment Charges
      case 4:
        return filterBySearch(
          allChequesList?.filter(
            (item) => item.payment_type.cheque_status !== "Bounced"
          )
        ); // BRS
      case 5:
        return filterBySearch(individualChargeList); // Individual Charges
      default:
        return [];
    }
  })();

  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
      dropdownFilter: "",
    });
  };

  useEffect(() => {
    handleReset();
  }, [selected]);

  useEffect(() => {
    if (!getPaid)
      dispatch(
        fetchDynamicResource({ resourceType: "getAllPaidInstallments" })
      );
  }, [dispatch, getPaid]);

  const updateData = async () => {
    try {
      const response = await instance.get("getAllPaidInstallments");
      if (response?.data) {
        // setDevApplication(response?.data);
        if (selectedRowData) {
          const updatedSelected = response?.data?.installments?.find(
            (row) => row.id === selectedRowData.id
          );
          setSelectedRowData(updatedSelected || {});
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  // const openTransferModal = () => {
  //   setModalType("payment_track");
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

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setPaidShowForm(true);
  };
  const closeModal = () => {
    setModalOpen(false);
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
  const handleGeneratePDF = async (receiptData) => {
    setIsGenerating(true);
    try {
      const result = await generateReceiptPDF(receiptData);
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
  const handleCollectReceipt = async (receiptData) => {
    setIsGenerating(true);
    try {
      const result = await collectionReceiptPDF(receiptData);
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
    const handlePassBookReceipt = async (receiptData) => {
    setIsGenerating(true);
    try {
      const result = await passbookReceiptPDF(receiptData);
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
            {!PaidShowForm && (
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
                  {[0, 1, 2].includes(selected) && (
                    <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                      <DropDown
                        isLabel
                        label={"Status"}
                        data={statusList}
                        value={Helpers.transformString(
                          filterState.dropdownFilter
                        )}
                        onChange={handleDropdown}
                      />
                    </Grid>
                  )}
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
                  selectedData={
                    [0, 1, 2].includes(selected)
                      ? openApplicationModel
                      : [3, 5].includes(selected)
                      ? openPaymentCharge
                      : openBRSCharge
                  }
                  onPageChange={handlePageChange}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  initialCurrentPage={currentPage}
                  initialRowsPerPage={rowsPerPage}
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
                  // openTransferModal={openTransferModal}
                  back={backwardModal}
                  updateData={updateData}
                  setShowForm={setPaidShowForm}
                  onPrint={handleCollectReceipt}
                  // onPrint={handlePassBookReceipt}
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
        applications={application}
        onPrint={modalType === "paymentCharge" ? handleGeneratePDF : null}
        // onSendMail={handleSendMail}
        dropDownData={[local.checkStatus, bouncedReason]}
      />
    </div>
  );
}
