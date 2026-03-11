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
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [initiated, setInitiated] = useState(true);
  const gridRef = React.useRef();
  const getAllChits = useSelector(
    (state) => state.resource.globalStore.getAllChits,
  );
  const getAllUnpaid = useSelector(
    (state) => state.resource.globalStore.getAllUnpaidDues,
  );
  const application = useSelector(
    (state) => state.resource.globalStore.getAllApplications,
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
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
    dropdownFilter: "",
  });

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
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
  // const getInstaments = async (applicant_id) => {
  //   if (!applicant_id) return;
  //   try {
  //     const response = await dispatch(
  //       fetchDynamicResource({
  //         resourceType: "getInstallmentsById",
  //         params: {
  //           applicant_id: applicant_id,
  //         },
  //       })
  //     );
  //     setIntallment(response.payload.data.installments);
  //   } catch (e) {
  //     console.error("Error fetching installments:", e);
  //   }
  // };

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

  const isWinner = application?.filter((e) => {
    const status = getPaymentCharge?.data?.find(
      (i) => i.applicant_id === e.applicant_id,
    )?.payment_status;
    return (
      e?.is_auction_winner &&
      e?.surety_details &&
      e?.surety_details?.final_surety_status &&
      status !== "Payment Completed" &&
      status !== "Final Level Approved"
    );
  });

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

  const duesHeading = [
    ...latestListHead,
    { id: 1, head: "chit_id" },
    {
      id: 2,
      head: "applicant_id",
      transform: (e) => {
        let auctionNum;
        auctionNum = isWinner?.find(
          (winner) => winner.applicant_id === e,
        )?.branch;
        return auctionNum;
      },
      change: () => "Branch",
    },
    {
      id: 3,
      head: "applicant_id",
      transform: (e) => {
        let auctionDate;
        auctionDate = winnerList?.find(
          (winner) => winner.applicant_id === e,
        )?.auction_date;
        return auctionDate
          ? moment(auctionDate).add(30, "days").format("DD-MM-YYYY")
          : "";
      },
      change: () => "Due Date",
    },
    { id: 4, head: "lot_no" },
    { id: 5, head: "full_name", change: () => "Member Name" },
    {
      id: 6,
      head: "applicant_id",
      transform: (e) => {
        let auctionNum;
        auctionNum = winnerList?.find(
          (winner) => winner.applicant_id === e,
        )?.auction_no;
        return auctionNum;
      },
      change: () => "Auction Number",
    },
    {
      id: 7,
      head: "applicant_id",
      transform: (e) => {
        let priceAmt;
        priceAmt = winnerList?.find(
          (winner) => winner.applicant_id === e,
        )?.prize_amount;
        return Helpers.priceFormate(priceAmt);
      },
      change: () => "Price Amount",
    },
    {
      id: 8,
      head: "applicant_id",
      transform: (e) => {
        let GST;
        GST = winnerList?.find(
          (winner) => winner.applicant_id === e,
        )?.company_commission;
        if (!GST) {
          return 0;
        }
        return Helpers.priceFormate(Math.round((GST * 18) / 100));
      },
      change: () => "GST(-)",
    },
    {
      id: 9,
      head: "applicant_id",
      change: () => "T.Amount to Pay",
      transform: (rowData) => {
        const matchedGroup = winnerList?.find((item) => {
          return item?.applicant_id === rowData;
        });
        if (matchedGroup) {
          return Helpers.priceFormate(
            matchedGroup.prize_amount -
              Math.round((matchedGroup.company_commission * 18) / 100),
          );
        }
      },
    },
    {
      id: 9,
      head: "applicant_id",
      transform: (e) => {
        let auctionNum;
        auctionNum = isWinner?.find((winner) => winner.applicant_id === e)
          ?.surety_details?.final_surety_status;
        if (!auctionNum) {
          return "Payment Surety Not Initiated";
        }
        return Helpers.transformString(auctionNum);
      },
      change: () => "Surety Status",
    },
    {
      id: 9,
      head: "applicant_id",
      transform: (e) => {
        let auctionNum;
        auctionNum = getPaymentCharge?.data?.find(
          (winner) => winner.applicant_id === e,
        );
        return auctionNum?.payment_status || "Payment Not Initiated";
      },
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
  console.log(initiated, "!paymentCharge[0]?.payment_status=-=");
  const applicationChitMatch = isWinner?.filter((e) => {
    const chitIdMatch = filterState?.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const filterdName = filterState?.searchFilter
      ? e.branch?.toLowerCase().includes(filterState.searchFilter)
      : true;

    const fileredStatus = filterState?.dropdownFilter
      ? Helpers.transformString(
          e.surety_details?.final_surety_status,
        )?.toLowerCase() === filterState?.dropdownFilter?.toLowerCase()
      : true;
    return chitIdMatch && filterdName && fileredStatus;
  });
  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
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

  const allBankDetails =
    branch?.toLowerCase() === "mayiladuturai"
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
                      labelSearch={"Branch"}
                      placeholder="Search Branches"
                      value={filterState.searchFilter}
                      onChange={handleSearch}
                    />
                  </Grid>
                  <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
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
