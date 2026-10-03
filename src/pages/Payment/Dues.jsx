import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import React, { useEffect, useMemo, useRef, useState } from "react";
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
import Cookies from "universal-cookie";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { IoIosArrowBack } from "react-icons/io";
import local from "../../utills/LocalDatabase";
import TouchButton from "../../components/Buttons/TouchButton";
import TooltipHover from "../../utills/Tooltip";
import axios from "axios";
import Helpers from "../../utills/Helpers";
import moment from "moment";
import Swal from "sweetalert2";

const suretyStatus = [
  { id: 1, name: "Payment Surety Approved" },
  { id: 2, name: "Payment Surety Created" },
];

export default function Dues() {
  const [showForm, setShowForm] = useState(false);
  const [installment, setIntallment] = useState([]);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [winnerDetails, setWinnerDetails] = useState([]);
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [initiated, setInitiated] = useState(true);
  const gridRef = React.useRef();
  const getAllChits = useSelector(
    (state) => state.resource.globalStore.getAllChits,
  );

  const application = useSelector(
    (state) => state.resource.globalStore.getAllApplicationDetails,
  );

  const winnerList = useSelector((state) =>
    getResourceCode(state, "allAuctionWinnerDetails"),
  );

  const getPaymentCharge = useSelector((state) =>
    getResourceCode(state, "getAllPaymentCharges"),
  );
  const BankDetails = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );

  const dispatch = useDispatch();
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const branch = cookies.get("branch");
  const headOffice = ["mayiladuturai", "head office"].includes(
    branch?.toLowerCase(),
  );
  const [filterState, setFilterState] = useState({
    filteredall: "",
    userFilter: "",
    searchFilter: "",
    dropdownFilter: "",
  });

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
      userFilter: "",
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
      searchFilter: searchValue,
    }));
  };

  useEffect(() => {
    setFilterState((prev) => ({
      ...prev,
      searchFilter: headOffice ? "" : branch,
    }));
  }, [branch, headOffice]);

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

  useEffect(() => {
    if (!application) {
      dispatch(
        fetchDynamicResource({ resourceType: "getAllApplicationDetails" }),
      );
    }
  }, [dispatch, application]);

  useEffect(() => {
    if (!winnerList) {
      dispatch(
        fetchDynamicResource({ resourceType: "allAuctionWinnerDetails" }),
      );
    }
  }, [dispatch, winnerList]);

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
    if (!BankDetails) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, BankDetails]);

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

  const paymentMap = Object.fromEntries(
    (getPaymentCharge?.data || []).map((p) => [String(p.applicant_id), p]),
  );

  const winnerListMap = Object.fromEntries(
    (winnerList || []).map((w) => [String(w.applicant_id), w]),
  );

  const isWinner = (application?.data || [])?.filter((e) => {
    const status = paymentMap[String(e.applicant_id)]?.payment_status;

    return (
      e?.is_auction_winner &&
      e?.surety_details?.final_surety_status &&
      status !== "Payment Completed" &&
      status !== "Final Level Approved"
    );
  });

  const combinedData = isWinner.map((app) => {
    const applicantId = String(app.applicant_id);

    const winnerData = winnerListMap[applicantId];
    const payment = paymentMap[applicantId];

    const paymentStatus = payment?.payment_status;
    const auctionDate = winnerData?.auction_date;

    const gst = winnerData?.company_commission
      ? Math.round((winnerData.company_commission * 18) / 100)
      : 0;

    const totalPay = (winnerData?.prize_amount || 0) - gst;

    return {
      ...app,
      branch: app?.branch || "",
      auction_no: winnerData?.auction_no || "",
      due_date: auctionDate
        ? moment(auctionDate).add(30, "days").format("DD-MM-YYYY")
        : "",
      prize_amount: winnerData?.prize_amount || 0,
      gst: gst,
      total_amount_to_pay: totalPay,
      surety_status: Helpers.transformString(
        app?.surety_details?.final_surety_status ||
          "Payment Surety Not Initiated",
      ),
      payment_status: paymentStatus || "Payment Not Initiated",
    };
  });

  const duesHeading = [
    ...latestListHead,
    { id: 1, head: "chit_id" },
    { id: 2, head: "branch", change: () => "Branch" },
    { id: 3, head: "due_date", change: () => "Due Date" },
    { id: 4, head: "lot_no" },
    { id: 5, head: "full_name", change: () => "Member Name" },
    { id: 6, head: "auction_no", change: () => "Auction Number" },
    { id: 7, head: "prize_amount", change: () => "Prize Amount" },
    { id: 8, head: "gst", change: () => "GST(-)" },
    {
      id: 9,
      head: "total_amount_to_pay",
      change: () => "T.Amount to Pay",
    },
    {
      id: 10,
      head: "surety_status",
      change: () => "Surety Status",
    },
    {
      id: 11,
      head: "payment_status",
      change: () => "Payment Status",
    },
  ];

  const openApplicationModel = (rowData) => {
    if (
      rowData?.surety_details?.final_surety_status === "Payment_Surety_Created"
    ) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Payment Surety Not Approved. Cannot proceed to payment.",
      });
      return;
    }
    const winnerDetails = winnerList?.filter(
      (item) => item?.applicant_id === rowData?.applicant_id,
    );

    const paymentCharge = getPaymentCharge?.data?.filter(
      (item) => rowData?.applicant_id === item.applicant_id,
    );
    setInitiated(paymentCharge?.[0]?.payment_status);
    setWinnerDetails(winnerDetails);
    if (!paymentCharge?.[0]?.trans_id) {
      setSelectedRowData(winnerDetails);
    } else {
      setSelectedRowData(paymentCharge);
    }
    setShowForm(true);
  };

  const filteredUserList = [
    ...new Map(
      combinedData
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

  // const applicationChitMatch = combinedData?.filter((e) => {
  //   const chitIdMatch = filterState?.filteredall
  //     ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
  //     : true;

  //   const filterdName = filterState?.searchFilter
  //     ? e.branch?.toLowerCase() === filterState.searchFilter?.toLowerCase()
  //     : true;

  //   const fileredStatus = filterState?.dropdownFilter
  //     ? Helpers.transformString(
  //         e.surety_details?.final_surety_status,
  //       )?.toLowerCase() === filterState?.dropdownFilter?.toLowerCase()
  //     : true;
  //   return chitIdMatch && filterdName && fileredStatus;
  // });

  const applicationChitMatch = combinedData?.filter((e) => {
    const chitIdMatch = filterState?.filteredall
      ? String(e?.chit_id).toLowerCase() ===
        String(filterState.filteredall).toLowerCase()
      : true;

    const userNameMatch = filterState?.userFilter
      ? String(e?.full_name).toLowerCase() ===
        String(filterState.userFilter).toLowerCase()
      : true;

    const filterdName = filterState?.searchFilter
      ? e.branch?.toLowerCase() === filterState.searchFilter?.toLowerCase()
      : true;

    const fileredStatus = filterState?.dropdownFilter
      ? Helpers.transformString(
          e.surety_details?.final_surety_status,
        )?.toLowerCase() === filterState?.dropdownFilter?.toLowerCase()
      : true;

    return chitIdMatch && userNameMatch && filterdName && fileredStatus;
  });

  const handleReset = () => {
    setFilterState({
      filteredall: "",
      userFilter: "",
      searchFilter: headOffice ? "" : branch,
      dropdownFilter: "",
    });
  };
  const arr = [
    {
      icon: (
        <TooltipHover
          title={"Payment Due Details"}
          icon={
            <FaRegListAlt
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "payment_due_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Payment Track"}
          icon={
            <BsCollectionFill
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "payment_track",
    },
  ];

  const branchList = BankDetails?.branches?.map((item) => ({
    id: item?.id,
    name: item?.branch,
  }));

  const allBankDetails = headOffice
    ? [
        ...new Map(
          BankDetails?.branches
            ?.flatMap((b) => b.bank_details || [])
            .map((item) => [item.bank_account, item]), // unique key
        ).values(),
      ]
    : BankDetails?.branches?.find((b) => b.branch === branch)?.bank_details ||
      [];

  const bankList = allBankDetails?.map((item, i) => ({
    id: `${i + 1}`,
    name: item.bank_account,
  }));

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
                  {headOffice && (
                    <Grid item xl={2.5} lg={2.5} md={2.5} sm={2.5} xs={12}>
                      <DropDown
                        isLabel
                        isSearch
                        label={"Branch"}
                        data={branchList}
                        placeholder="Search Branches"
                        value={filterState.searchFilter}
                        onChange={handleSearch}
                      />
                    </Grid>
                  )}
                  <Grid item xl={2.5} lg={2.5} md={2.5} sm={2.5} xs={12}>
                    <DropDown
                      isLabel
                      label="Surety Status"
                      isSearch
                      data={suretyStatus}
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
                  heading={duesHeading}
                  rows={applicationChitMatch}
                  openModal
                  loading={loading}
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
                  isWinner={winnerDetails}
                  modalForm
                  openTransferModal
                  // getInstallment={installment}
                  setShowForm={setShowForm}
                  initiated={initiated}
                  bankingList={bankList}
                />
              </Box>
            )}
          </Box>
        </Grid>
      </Card>
    </div>
  );
}
