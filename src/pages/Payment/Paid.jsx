import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import React, { useEffect, useState } from "react";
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
import TooltipHover from "../../utills/Tooltip";
import Helpers from "../../utills/Helpers";
import moment from "moment";
import Cookies from "universal-cookie";

export default function Paid() {
  const [showForm, setShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [isWinner, setIsWinner] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const gridRef = React.useRef();
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );

  const getPaymentCharge = useSelector((state) =>
    getResourceCode(state, "getAllPaymentCharges"),
  );

  const winnerList = useSelector((state) =>
    getResourceCode(state, "allAuctionWinnerDetails"),
  );
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const branch = cookies.get("branch");
  const headOffice = ["mayiladuturai", "head office"].includes(
    branch?.toLowerCase(),
  );

  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
    dropdownFilter: "",
    branchFilter: "",
    userFilter: "",
  });

  useEffect(() => {
    if (!getPaymentCharge) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllPaymentCharges",
        }),
      );
    }
  }, [dispatch, getPaymentCharge]);

  useEffect(() => {
    if (!winnerList) {
      dispatch(
        fetchDynamicResource({ resourceType: "allAuctionWinnerDetails" }),
      );
    }
  }, [dispatch, winnerList]);

  const latestListHead = [
    {
      id: 1,
      head: "updatedAt",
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
  ];

  const sortedChit = getAllChits?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.name,
    };
  });

  const winnerMap = Object.fromEntries(
    (winnerList || []).map((w) => [String(w.applicant_id), w]),
  );

  const filteredTransaction = (getPaymentCharge?.data || []).filter(
    (e) =>
      e?.trans_id &&
      (e.payment_status === "Final Level Approved" ||
        e.payment_status === "Payment Completed"),
  );

  const combinedTransactionData = filteredTransaction.map((txn) => {
    const applicantId = String(txn.applicant_id);

    const winner = winnerMap[applicantId];

    const auctionDate = winner?.auction_date;

    const gst = winner?.company_commission
      ? Math.round((winner.company_commission * 18) / 100)
      : 0;

    return {
      ...txn,

      branch: winner?.application_details?.branch || "",
      due_date: auctionDate
        ? moment(auctionDate).add(30, "days").format("DD-MM-YYYY")
        : "",
      trans_date: txn?.trans_date
        ? moment(txn.trans_date).format("DD-MM-YYYY")
        : "",
      chit_id: winner?.chit_id || "",
      lot_no: winner?.lot_no || "",
      full_name: winner?.full_name || "",
      auction_no: winner?.auction_no || "",
      prize_amount: winner?.prize_amount || "",
      gst: gst,
    };
  });
  const paymentPaidHeading = [
    ...latestListHead,
    { id: 1, head: "trans_id", change: () => "Transaction ID" },
    { id: 2, head: "branch" },
    { id: 3, head: "due_date" },
    { id: 4, head: "trans_date", change: () => "Transaction Date" },
    { id: 5, head: "chit_id" },
    { id: 6, head: "lot_no", change: () => "Lot Number" },
    { id: 7, head: "full_name", change: () => "Member Name" },
    { id: 8, head: "auction_no", change: () => "Auction Number" },
    { id: 9, head: "prize_amount" },
    { id: 10, head: "gst", change: () => "GST(-)" },
    { id: 11, head: "paying_amount" },
    { id: 12, head: "payment_status" },
  ];

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
      userFilter: "",
      searchFilter: "",
    }));
  };
  const handleStatusfilter = (e) => {
    const status = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      dropdownFilter: status,
    }));
  };
  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      searchFilter: searchValue.toLowerCase(),
    }));
  };

  const handleSelectBranch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      branchFilter: searchValue,
    }));
  };

  useEffect(() => {
    setFilterState((prev) => ({
      ...prev,
      branchFilter: headOffice ? "" : branch,
    }));
  }, [branch, headOffice]);

  useEffect(() => {
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getAllBranch]);

  const branchList = getAllBranch?.branches?.map((item) => ({
    id: item?.id,
    name: item?.branch,
  }));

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

  const filteredUserList = [
    ...new Map(
      combinedTransactionData
        .filter((item) =>
          filterState.filteredall
            ? String(item?.chit_id).toLowerCase() ===
              String(filterState.filteredall).toLowerCase()
            : true,
        )
        .filter((item) => item?.full_name)
        .map((item) => [
          String(item.full_name),
          {
            id: item.applicant_id,
            name: item.full_name,
          },
        ]),
    ).values(),
  ];

  // const applicationChitMatch = combinedTransactionData.filter((e) => {
  //   const chitIdMatch = filterState.filteredall
  //     ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
  //     : true;

  //   const filterdName = filterState.searchFilter
  //     ? e.full_name
  //         ?.toLowerCase()
  //         .includes(filterState.searchFilter.toLowerCase())
  //     : true;

  //   const fileredStatus = filterState?.dropdownFilter
  //     ? e.payment_status?.toLowerCase() ===
  //       filterState?.dropdownFilter?.toLowerCase()
  //     : true;

  //   const fileredBranch = filterState?.branchFilter
  //     ? e.branch?.toLowerCase() === filterState?.branchFilter?.toLowerCase()
  //     : true;

  //   return chitIdMatch && filterdName && fileredStatus && fileredBranch;
  // });

  const applicationChitMatch = combinedTransactionData.filter((e) => {
    const chitIdMatch = filterState.filteredall
      ? String(e.chit_id).toLowerCase() ===
        String(filterState.filteredall).toLowerCase()
      : true;

    const userNameMatch = filterState.userFilter
      ? String(e.full_name).toLowerCase() ===
        String(filterState.userFilter).toLowerCase()
      : true;

    const fileredStatus = filterState.dropdownFilter
      ? e.payment_status?.toLowerCase() ===
        filterState.dropdownFilter?.toLowerCase()
      : true;

    const fileredBranch = filterState.branchFilter
      ? e.branch?.toLowerCase() === filterState.branchFilter?.toLowerCase()
      : true;

    return chitIdMatch && userNameMatch && fileredStatus && fileredBranch;
  });

  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
      dropdownFilter: "",
      branchFilter: headOffice ? "" : branch,
      userFilter: "",
    });
  };

  const openTransferModal = () => {
    setModalType("payment_track");
    setModalOpen(true);
  };

  const openApplicationModel = (rowData) => {
    const winnerDetails = winnerList?.filter(
      (item) => item?.applicant_id === rowData?.applicant_id,
    );
    const paymentCharge = getPaymentCharge?.data?.filter(
      (item) => rowData?.applicant_id === item.applicant_id,
    );
    setIsWinner(winnerDetails);
    setSelectedRowData(paymentCharge);
    setShowForm(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
  };
  const backwardModal = () => {
    setShowForm(false);
  };
  const arr = [
    {
      icon: (
        <TooltipHover
          title={"Payment Paid Detail"}
          icon={
            <BsCollectionFill
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "payment_paid_detail",
    },
    {
      icon: (
        <TooltipHover
          title={"Payment Paid Track"}
          icon={
            <FaMoneyCheck
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "payment_paid_track",
    },
  ];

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
            {!showForm && (
              <Box>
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
                  {headOffice && (
                    <Grid item xl={2.5} lg={2.5} md={2.5} sm={2.5} xs={12}>
                      <DropDown
                        isLabel
                        label={"Branch"}
                        isSearch
                        data={branchList}
                        placeholder="Search Branches"
                        value={filterState.branchFilter}
                        onChange={handleSelectBranch}
                      />
                    </Grid>
                  )}
                  <Grid item xl={2.5} lg={2.5} md={2.5} sm={2.5} xs={12}>
                    <DropDown
                      isLabel
                      label="Chit Id"
                      isSearch
                      data={sortedChit}
                      value={filterState.filteredall}
                      onChange={handleAll}
                    />
                  </Grid>
                  <Grid item xl={2.5} lg={2.5} md={2.5} sm={2.5} xs={12}>
                    {/* <SearchComponent
                      isLabel
                      labelSearch={"User Name"}
                      placeholder="Search Username"
                      value={filterState.searchFilter}
                      onChange={handleSearch}
                    /> */}
                    <DropDown
                      isLabel
                      label="User Name"
                      isSearch
                      data={filteredUserList}
                      value={filterState.userFilter}
                      onChange={(e) => {
                        setFilterState((prev) => ({
                          ...prev,
                          userFilter: e.target.value,
                        }));
                      }}
                      disabled={!filterState.filteredall}
                    />
                  </Grid>
                  <Grid item xl={2.5} lg={2.5} md={2.5} sm={2.5} xs={12}>
                    <DropDown
                      isLabel
                      label="Payment Status"
                      isSearch
                      data={local.paymentStatus}
                      value={filterState.dropdownFilter}
                      onChange={handleStatusfilter}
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
                </Grid>
                <TableComponent
                  heading={paymentPaidHeading}
                  rows={applicationChitMatch}
                  loading={loading}
                  openModal={true}
                  selectedData={openApplicationModel}
                  getTotalPage={handleCurrentPage}
                  getTotalRowPage={handleCurrentRowPage}
                  onPageChange={handlePageChange}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  initialCurrentPage={currentPage}
                  initialRowsPerPage={rowsPerPage}
                />
              </Box>
            )}
            {showForm && (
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
                    setShowForm(false);
                  }}
                >
                  Back
                </Button>
                <ApplicationForm
                  data={arr}
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  // modelPaymentPaid
                  modalForm
                  openTransferModal={openTransferModal}
                  back={backwardModal}
                  isWinner={isWinner}
                  setShowForm={setShowForm}
                />
              </Box>
            )}
          </Box>
        </Grid>
      </Card>
      <ModalComponent
        open={modalOpen}
        key={modalOpen ? "open" : "closed"}
        selectedData={selectedRowData}
        onClose={closeModal}
        selectedProp={modalType === "payment_track" ? "paymentTrack" : ""}
        title={modalType === "payment_track" ? "Payment Track" : ""}
        width={"50%"}
      />
    </div>
  );
}
